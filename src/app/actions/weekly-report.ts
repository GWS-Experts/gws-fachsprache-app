"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireCustomer, requireStaff } from "@/lib/auth";
import { mailConfigured, sendMail } from "@/lib/mail";
import { reportWeekFor } from "@/lib/weekly-report";
import { loadCustomerWeeks } from "@/lib/weekly-report-data";
import { renderCustomerMail, renderStaffMail } from "@/lib/weekly-report-mail";
import { setWeeklyReportEnabled, unsubscribeByToken } from "@/lib/weekly-report-prefs";

// Abbestellen über den Link in der E-Mail (ohne Anmeldung, der geheime Schlüssel im Link genügt).
export async function unsubscribeAction(formData: FormData) {
  const token = String(formData.get("t") ?? "");
  const ok = await unsubscribeByToken(token);
  redirect(ok ? "/abbestellen?erledigt=1" : "/abbestellen?ungueltig=1");
}

// Kunde schaltet den Wochenbericht im Profil ein oder aus.
export async function toggleWeeklyReport(formData: FormData) {
  const profile = await requireCustomer();
  await setWeeklyReportEnabled(profile.id, formData.get("enabled") === "1");
  revalidatePath("/app/profile");
}

// GWS: Wochenbericht (GWS-Übersicht + Kunden-E-Mail eines Kunden) als Test an sich selbst schicken.
export async function sendWeeklyTest(formData: FormData) {
  const me = await requireStaff();
  const customerId = String(formData.get("customer") ?? "");
  if (!mailConfigured()) redirect(`/admin/weekly?c=${encodeURIComponent(customerId)}&test=failed`);
  const week = reportWeekFor();
  const customers = await loadCustomerWeeks(week);
  const staffMail = await renderStaffMail(customers, week, me.locale === "en" ? "en" : "de");
  let ok = await sendMail({ to: me.email, ...staffMail, subject: `[Test] ${staffMail.subject}` });
  const customer = customers.find((c) => c.profile.id === customerId);
  if (customer) {
    const mail = await renderCustomerMail({ ...customer, token: customer.token }, week);
    ok = (await sendMail({ to: me.email, ...mail, subject: `[Test] ${mail.subject}` })) && ok;
  }
  redirect(`/admin/weekly?c=${encodeURIComponent(customerId)}&test=${ok ? "sent" : "failed"}`);
}
