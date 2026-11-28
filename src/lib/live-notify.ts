import "server-only";
import { getTranslations } from "next-intl/server";
import { sendMail } from "@/lib/mail";
import { sendPush, staffIds } from "@/lib/push";
import { siteUrl } from "@/lib/env";
import { CANCEL_UNTIL_HOURS, buildIcs, endsAt, formatSlot, type LiveSlot } from "@/lib/live";

// Benachrichtigungen rund um Live-Termine (E-Mail an Kunde und GWS, Push aufs Handy).
// Fehler beim Versand brechen die Buchung nie ab, sie werden nur protokolliert.

export interface LiveCustomer {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  locale: string;
}

const loc = (c: LiveCustomer) => (c.locale === "en" ? "en" : "de");
const fullName = (c: LiveCustomer) => [c.first_name, c.last_name].filter(Boolean).join(" ") || c.email;

function ics(slot: LiveSlot, bookingId: string, summary: string, cancelled = false) {
  return {
    filename: cancelled ? "absage.ics" : "termin.ics",
    contentType: `text/calendar; charset=utf-8; method=${cancelled ? "CANCEL" : "PUBLISH"}`,
    content: buildIcs({
      uid: `${bookingId}@gws-fachsprache`,
      start: new Date(slot.starts_at),
      end: endsAt(slot),
      summary,
      description: [slot.note, slot.meeting_url ? `Online: ${slot.meeting_url}` : "", `${siteUrl()}/app/live`].filter(Boolean).join("\n\n"),
      location: slot.meeting_url || undefined,
      url: slot.meeting_url || undefined,
      cancelled,
      sequence: cancelled ? 1 : 0,
    }),
  };
}

async function toStaff(subject: string, text: string, push: { title: string; body: string }) {
  await staffIds()
    .then((ids) => sendPush(ids, { ...push, url: "/admin/live", tag: "live-bookings" }))
    .catch(() => 0);
  const to = process.env.STAFF_NOTIFY_EMAIL;
  if (to) await sendMail({ to, subject, text }).catch(() => false);
}

/** Kunde hat gebucht: Bestätigung mit Kalenderdatei an den Kunden, Hinweis an GWS. */
export async function notifyBooked(slot: LiveSlot, bookingId: string, customer: LiveCustomer, customerNote: string) {
  const locale = loc(customer);
  const t = await getTranslations({ locale, namespace: "live.mail" });
  const when = formatSlot(slot, locale);
  await sendMail({
    to: customer.email,
    subject: t("bookedSubject", { when }),
    text: t("bookedBody", {
      name: customer.first_name || customer.email,
      title: slot.title,
      when,
      link: slot.meeting_url || t("linkLater"),
      note: slot.note || "-",
      hours: CANCEL_UNTIL_HOURS,
      app: `${siteUrl()}/app/live`,
    }),
    attachments: [ics(slot, bookingId, `GWS: ${slot.title}`)],
  }).catch(() => false);

  const ts = await getTranslations({ locale: "de", namespace: "live.mail" });
  const tp = await getTranslations({ locale: "de", namespace: "live.push" });
  const whenDe = formatSlot(slot, "de");
  await toStaff(
    ts("staffBookedSubject", { name: fullName(customer), when: whenDe }),
    ts("staffBookedBody", { name: fullName(customer), title: slot.title, when: whenDe, note: customerNote || "-", link: `${siteUrl()}/admin/live` }),
    { title: tp("staffBookedTitle"), body: tp("staffBookedBody", { name: fullName(customer), when: whenDe }) },
  );
}

/** Kunde hat storniert: Hinweis an GWS (Termin ist wieder frei). */
export async function notifyCustomerCancelled(slot: LiveSlot, customer: LiveCustomer) {
  const ts = await getTranslations({ locale: "de", namespace: "live.mail" });
  const tp = await getTranslations({ locale: "de", namespace: "live.push" });
  const when = formatSlot(slot, "de");
  await toStaff(
    ts("staffCancelledSubject", { name: fullName(customer), when }),
    ts("staffCancelledBody", { name: fullName(customer), title: slot.title, when, link: `${siteUrl()}/admin/live` }),
    { title: tp("staffCancelledTitle"), body: tp("staffCancelledBody", { name: fullName(customer), when }) },
  );
}

/** GWS hat den Termin abgesagt: Kunde bekommt E-Mail (mit Absage für den Kalender) und Push. */
export async function notifyStaffCancelled(slot: LiveSlot, bookingId: string, customer: LiveCustomer, reason: string) {
  const locale = loc(customer);
  const t = await getTranslations({ locale, namespace: "live.mail" });
  const tp = await getTranslations({ locale, namespace: "live.push" });
  const when = formatSlot(slot, locale);
  await sendPush([customer.id], { title: tp("cancelledTitle"), body: tp("cancelledBody", { when }), url: "/app/live", tag: `live-${slot.id}` }).catch(() => 0);
  await sendMail({
    to: customer.email,
    subject: t("cancelledSubject", { when }),
    text: t("cancelledBody", { name: customer.first_name || customer.email, title: slot.title, when, reason: reason || "-", app: `${siteUrl()}/app/live` }),
    attachments: [ics(slot, bookingId, `GWS: ${slot.title}`, true)],
  }).catch(() => false);
}

/** Erinnerung am Vortag (E-Mail + Push) bzw. kurz vorher (nur Push). Gibt zurück, ob etwas ankam. */
export async function remindCustomer(slot: LiveSlot, customer: LiveCustomer, kind: "day" | "soon") {
  const locale = loc(customer);
  const tp = await getTranslations({ locale, namespace: "live.push" });
  const when = formatSlot(slot, locale);
  const minutes = Math.max(1, Math.round((new Date(slot.starts_at).getTime() - Date.now()) / 60_000));
  const pushed = await sendPush([customer.id], {
    title: kind === "day" ? tp("dayTitle") : tp("soonTitle"),
    body: kind === "day" ? tp("dayBody", { when }) : tp("soonBody", { minutes }),
    url: "/app/live",
    tag: `live-${slot.id}`,
  }).catch(() => 0);
  if (kind === "soon") return pushed > 0;

  const t = await getTranslations({ locale, namespace: "live.mail" });
  const mailed = await sendMail({
    to: customer.email,
    subject: t("reminderSubject", { when }),
    text: t("reminderBody", {
      name: customer.first_name || customer.email,
      title: slot.title,
      when,
      link: slot.meeting_url || t("linkLater"),
      note: slot.note || "-",
      app: `${siteUrl()}/app/live`,
    }),
  }).catch(() => false);
  return mailed || pushed > 0;
}
