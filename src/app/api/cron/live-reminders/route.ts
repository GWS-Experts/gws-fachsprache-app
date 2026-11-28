import { NextResponse } from "next/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { mailConfigured } from "@/lib/mail";
import { pushConfigured } from "@/lib/push";
import type { LiveBooking, LiveSlot } from "@/lib/live";
import { remindCustomer, type LiveCustomer } from "@/lib/live-notify";

export const dynamic = "force-dynamic";

// Erinnerungen an gebuchte Live-Termine. Wird vom Server alle 15 Minuten aufgerufen (crontab, richtet
// scripts/ops/ensure-cron.sh bei jedem Update automatisch ein):
//   curl -fsS -H "Authorization: Bearer $CRON_SECRET" http://127.0.0.1:3010/api/cron/live-reminders
// - Am Vortag (ab 24 Stunden vorher): E-Mail + Push. Entfällt, wenn erst innerhalb der letzten 24 Stunden
//   gebucht wurde (dann kam gerade erst die Bestätigung).
// - Kurz vorher (ab 60 Minuten vorher): nur Push.
const DAY_MS = 24 * 3600_000;
const SOON_MS = 60 * 60_000;

type Row = LiveBooking & { slot: LiveSlot; profile: (LiveCustomer & { role: string }) | null };

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasAdminKey() || (!mailConfigured() && !pushConfigured())) {
    return NextResponse.json({ error: "not configured", mail: mailConfigured(), push: pushConfigured(), adminKey: hasAdminKey() }, { status: 503 });
  }

  const supabase = createAdminClient();
  const now = Date.now();
  const { data, error } = await supabase
    .from("live_bookings")
    .select("*, slot:live_slots!inner(*), profile:profiles(id, email, first_name, last_name, locale, role)")
    .is("cancelled_at", null)
    .is("slot.cancelled_at", null)
    .gt("slot.starts_at", new Date(now).toISOString())
    .lte("slot.starts_at", new Date(now + DAY_MS).toISOString());
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let day = 0;
  let soon = 0;
  for (const b of (data as Row[]) ?? []) {
    if (!b.profile || b.profile.role !== "customer") continue;
    const start = new Date(b.slot.starts_at).getTime();

    if (start - now <= SOON_MS) {
      if (b.reminded_soon_at) continue;
      // Kurz-Erinnerung nur einmal versuchen (Push kommt an oder eben nicht)
      if (await remindCustomer(b.slot, b.profile, "soon")) soon++;
      await supabase.from("live_bookings").update({ reminded_soon_at: new Date().toISOString(), reminded_day_at: b.reminded_day_at ?? new Date().toISOString() }).eq("id", b.id);
      continue;
    }

    if (b.reminded_day_at) continue;
    if (start - new Date(b.booked_at).getTime() < DAY_MS) {
      await supabase.from("live_bookings").update({ reminded_day_at: new Date().toISOString() }).eq("id", b.id);
      continue;
    }
    // Bei Fehlern im nächsten Lauf erneut versuchen
    if (await remindCustomer(b.slot, b.profile, "day")) {
      day++;
      await supabase.from("live_bookings").update({ reminded_day_at: new Date().toISOString() }).eq("id", b.id);
    }
  }

  return NextResponse.json({ checked: data?.length ?? 0, day, soon });
}
