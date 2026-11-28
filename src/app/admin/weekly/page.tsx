import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { requireStaff } from "@/lib/auth";
import { mailConfigured } from "@/lib/mail";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { reportWeekFor, sortForStaff } from "@/lib/weekly-report";
import { loadCustomerWeeks } from "@/lib/weekly-report-data";
import { formatRange, renderCustomerMail, renderStaffMail } from "@/lib/weekly-report-mail";
import { sendWeeklyTest } from "@/app/actions/weekly-report";
import { FormMessage } from "@/components/FormMessage";

export const dynamic = "force-dynamic";

// GWS: Vorschau des Wochenberichts (GWS-Übersicht und Kunden-E-Mail) und Testversand.
export default async function WeeklyReportPage({ searchParams }: { searchParams: Promise<{ c?: string; test?: string }> }) {
  const me = await requireStaff();
  const t = await getTranslations("weeklyStaff");
  const tw = await getTranslations("weekly");
  const format = await getFormatter();
  const locale = (await getLocale()) === "en" ? "en" : "de";
  const { c, test } = await searchParams;

  if (!hasAdminKey()) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-primary">{t("title")}</h1>
        <FormMessage error="SUPABASE_SECRET_KEY fehlt." />
      </div>
    );
  }

  const week = reportWeekFor();
  const customers = sortForStaff(await loadCustomerWeeks(week));
  const selected = customers.find((x) => x.profile.id === c) ?? customers[0];
  const [staffMail, customerMail] = await Promise.all([
    renderStaffMail(customers, week, locale),
    selected ? renderCustomerMail(selected, week) : null,
  ]);
  const { data: run } = await createAdminClient().from("weekly_report_runs").select("*").eq("week", week.sendWeek).maybeSingle();
  const staffEmail = process.env.STAFF_NOTIFY_EMAIL;
  const nameOf = (x: (typeof customers)[number]) => `${x.profile.first_name} ${x.profile.last_name}`.trim() || x.profile.email;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary">📊 {t("title")}</h1>
        <p className="text-sm text-muted">{staffEmail ? t("intro", { email: staffEmail }) : t("noStaffEmail")}</p>
        <p className="text-sm">
          <strong>{t("week", { range: formatRange(week, locale) })}</strong>
          {" · "}
          {run?.staff_sent_at
            ? t("lastRun", { date: format.dateTime(new Date(run.staff_sent_at), { dateStyle: "medium", timeStyle: "short" }), count: run.customers_sent })
            : t("noRun")}
        </p>
        {!mailConfigured() && <FormMessage error={t("noMail")} />}
        {test === "sent" && <FormMessage success={t("testSent", { email: me.email })} />}
        {test === "failed" && <FormMessage error={t("testFailed")} />}
      </header>

      <section className="card space-y-3">
        <form className="flex flex-wrap items-end gap-2">
          <div className="min-w-56 flex-1">
            <label className="label" htmlFor="c">{t("previewCustomer")}</label>
            <select id="c" name="c" defaultValue={selected?.profile.id} className="input">
              {customers.map((x) => (
                <option key={x.profile.id} value={x.profile.id}>
                  {nameOf(x)} ({t(`mailState.${x.mail}`)})
                </option>
              ))}
            </select>
          </div>
          <button className="btn-outline">{t("show")}</button>
        </form>
        <form action={sendWeeklyTest}>
          <input type="hidden" name="customer" value={selected?.profile.id ?? ""} />
          <button className="btn-primary" disabled={!mailConfigured()}>{t("sendTest")}</button>
        </form>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-2">
          <h2 className="font-bold text-primary">{t("previewCustomer")} {selected ? nameOf(selected) : ""}</h2>
          {customerMail ? (
            <>
              <p className="text-sm text-muted">✉️ {customerMail.subject}</p>
              <iframe title={tw("headingWeek")} srcDoc={customerMail.html} sandbox="" className="h-[900px] w-full rounded-lg border border-line bg-white" />
            </>
          ) : (
            <p className="card text-sm text-muted">{t("noCustomers")}</p>
          )}
        </section>
        <section className="space-y-2">
          <h2 className="font-bold text-primary">{t("previewStaff")}</h2>
          <p className="text-sm text-muted">✉️ {staffMail.subject}</p>
          <iframe title={t("previewStaff")} srcDoc={staffMail.html} sandbox="" className="h-[900px] w-full rounded-lg border border-line bg-white" />
        </section>
      </div>
    </div>
  );
}
