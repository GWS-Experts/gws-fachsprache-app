import { NextResponse } from "next/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { mailConfigured, sendMail } from "@/lib/mail";
import { inSendWindow, reportWeekFor } from "@/lib/weekly-report";
import { ensurePrefs, loadCustomerWeeks } from "@/lib/weekly-report-data";
import { oneClickUnsubscribeUrl, renderCustomerMail, renderStaffMail } from "@/lib/weekly-report-mail";

export const dynamic = "force-dynamic";

// Wochenbericht per E-Mail. Der Server ruft diese Adresse stündlich auf (crontab, wird von
// scripts/deploy.sh automatisch eingerichtet):
//   curl -fsS -H "Authorization: Bearer $CRON_SECRET" http://127.0.0.1:3010/api/cron/weekly-report
// Verschickt wird montags ab 7 Uhr (deutsche Zeit), verpasste Berichte noch am Dienstag. Jeder Kunde
// und die GWS-Übersicht bekommen höchstens einen Bericht pro Woche, egal wie oft der Aufruf läuft.
// ?dry=1 zeigt nur, wer einen Bericht bekäme, und verschickt nichts.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const dry = new URL(request.url).searchParams.get("dry") === "1";
  if (!hasAdminKey() || (!dry && !mailConfigured())) {
    return NextResponse.json({ error: "not configured", mail: mailConfigured(), adminKey: hasAdminKey() }, { status: 503 });
  }

  const now = new Date();
  const week = reportWeekFor(now);
  if (!dry && !inSendWindow(now)) return NextResponse.json({ week: week.start, skipped: "not monday" });

  const db = createAdminClient();
  const customers = await loadCustomerWeeks(week);
  const due = customers.filter((c) => c.mail === "send" && (!c.lastSentWeek || c.lastSentWeek < week.sendWeek));

  if (dry) {
    return NextResponse.json({
      week: week.start,
      customers: customers.length,
      due: due.length,
      reasons: Object.fromEntries(["send", "disabled", "neverStarted", "dormant", "tooNew"].map((k) => [k, customers.filter((c) => c.mail === k).length])),
    });
  }

  await ensurePrefs(due.map((c) => c.profile.id));

  let sent = 0;
  let failed = 0;
  for (const c of due) {
    // Erst "reservieren", dann senden: Laufen zwei Aufrufe gleichzeitig, verschickt nur einer.
    const { data: claimed } = await db
      .from("weekly_report_prefs")
      .update({ last_sent_week: week.sendWeek })
      .eq("user_id", c.profile.id)
      .eq("enabled", true)
      .or(`last_sent_week.is.null,last_sent_week.lt.${week.sendWeek}`)
      .select("token")
      .maybeSingle();
    if (!claimed) continue;
    const token = (claimed as { token: string }).token;
    const mail = await renderCustomerMail({ ...c, token }, week);
    const ok = await sendMail({ to: c.profile.email, ...mail, unsubscribeUrl: oneClickUnsubscribeUrl(token) });
    if (ok) sent++;
    else {
      failed++;
      // Beim nächsten stündlichen Lauf erneut versuchen.
      await db.from("weekly_report_prefs").update({ last_sent_week: c.lastSentWeek }).eq("user_id", c.profile.id);
    }
  }

  // GWS-Übersicht (einmal pro Woche)
  let staff: "sent" | "already" | "failed" | "no address" = "no address";
  const staffTo = process.env.STAFF_NOTIFY_EMAIL;
  await db.from("weekly_report_runs").upsert({ week: week.sendWeek }, { onConflict: "week", ignoreDuplicates: true });
  if (sent > 0) {
    const { data: run } = await db.from("weekly_report_runs").select("customers_sent").eq("week", week.sendWeek).maybeSingle();
    await db
      .from("weekly_report_runs")
      .update({ customers_sent: ((run as { customers_sent: number } | null)?.customers_sent ?? 0) + sent })
      .eq("week", week.sendWeek);
  }
  if (staffTo) {
    const { data: claimed } = await db
      .from("weekly_report_runs")
      .update({ staff_sent_at: now.toISOString() })
      .eq("week", week.sendWeek)
      .is("staff_sent_at", null)
      .select("week")
      .maybeSingle();
    if (!claimed) staff = "already";
    else {
      const ok = await sendMail({ to: staffTo, ...(await renderStaffMail(customers, week)) });
      staff = ok ? "sent" : "failed";
      if (!ok) await db.from("weekly_report_runs").update({ staff_sent_at: null }).eq("week", week.sendWeek);
    }
  }

  return NextResponse.json({ week: week.start, customers: customers.length, due: due.length, sent, failed, staff });
}
