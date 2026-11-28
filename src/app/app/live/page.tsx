import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { getMyBookings, getOpenSlots } from "@/lib/live-data";
import { CANCEL_UNTIL_HOURS, MAX_OPEN_BOOKINGS, berlinDay, canCancel, endsAt, formatSlot, isJoinable, LIVE_TIMEZONE } from "@/lib/live";
import { BookSlotForm, CancelBookingForm } from "@/components/live/CustomerLiveForms";

export const dynamic = "force-dynamic";

export default async function LivePage() {
  const profile = await requireCustomer();
  const t = await getTranslations("live");
  const locale = (await getLocale()) === "en" ? "en" : "de";
  const [bookings, open] = await Promise.all([getMyBookings(profile.id), getOpenSlots()]);
  const now = new Date();

  const upcoming = bookings.filter((b) => !b.cancelled_at && !b.slot.cancelled_at && endsAt(b.slot) > now);
  const past = bookings.filter((b) => !upcoming.includes(b)).reverse();
  const limitReached = upcoming.length >= MAX_OPEN_BOOKINGS;
  const mySlotIds = new Set(upcoming.map((b) => b.slot_id));

  const days = new Map<string, typeof open>();
  for (const s of open.filter((s) => !mySlotIds.has(s.id))) {
    const d = berlinDay(s.starts_at);
    days.set(d, [...(days.get(d) ?? []), s]);
  }
  const loc = locale === "en" ? "en-GB" : "de-DE";
  const dayFmt = new Intl.DateTimeFormat(loc, { timeZone: LIVE_TIMEZONE, weekday: "long", day: "numeric", month: "long" });
  const timeFmt = new Intl.DateTimeFormat(loc, { timeZone: LIVE_TIMEZONE, hour: "2-digit", minute: "2-digit" });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary">🎧 {t("title")}</h1>
        <p className="text-muted">{t("intro")}</p>
        <ol className="grid gap-2 text-sm sm:grid-cols-3">
          {[t("how1"), t("how2"), t("how3")].map((step, i) => (
            <li key={i} className="rounded-md bg-primary-light/60 px-3 py-2">
              <span className="font-bold text-primary">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted">{t("rules", { max: MAX_OPEN_BOOKINGS, hours: CANCEL_UNTIL_HOURS })}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-primary">{t("mine")}</h2>
        {upcoming.length === 0 ? (
          <p className="card text-sm text-muted">{t("mineEmpty")}</p>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((b) => {
              const joinable = isJoinable(b.slot, now);
              return (
                <li key={b.id} className={`card space-y-3 ${joinable ? "border-accent" : "border-primary"}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-lg font-bold text-primary">{formatSlot(b.slot, locale)}</p>
                      <p className="text-sm font-semibold">{b.slot.title}</p>
                    </div>
                    <span className="badge bg-success-light text-success">{t("status.booked")}</span>
                  </div>
                  {b.slot.note && <p className="text-sm text-muted">{b.slot.note}</p>}
                  {b.customer_note && <p className="text-sm text-muted">{t("yourNote", { note: b.customer_note })}</p>}
                  {b.slot.meeting_url ? (
                    <p className="text-sm">
                      {joinable ? (
                        <a href={b.slot.meeting_url} target="_blank" rel="noopener noreferrer" className="btn-accent">
                          ▶ {t("join")}
                        </a>
                      ) : (
                        <>
                          <span className="font-semibold">{t("link")}: </span>
                          <a href={b.slot.meeting_url} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline">
                            {b.slot.meeting_url}
                          </a>
                        </>
                      )}
                    </p>
                  ) : (
                    <p className="text-sm text-muted">{t("linkLater")}</p>
                  )}
                  <div className="flex flex-wrap items-start gap-3">
                    <a href={`/api/live/ics/${b.id}`} className="btn-outline text-sm">📅 {t("calendar")}</a>
                    {canCancel(b.slot, now) ? (
                      <CancelBookingForm bookingId={b.id} />
                    ) : (
                      <p className="text-sm text-muted">
                        {t("cancelLate", { hours: CANCEL_UNTIL_HOURS })}{" "}
                        <Link href="/app/messages" className="text-primary underline">{t("writeUs")}</Link>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-primary">{t("free")}</h2>
        {limitReached && <p className="card border-accent text-sm">{t("limitReached", { max: MAX_OPEN_BOOKINGS })}</p>}
        {days.size === 0 ? (
          <p className="card text-sm text-muted">{t("freeEmpty")}</p>
        ) : (
          <div className="space-y-4">
            {[...days.entries()].map(([day, slots]) => (
              <div key={day} className="space-y-2">
                <h3 className="font-bold">{dayFmt.format(new Date(slots[0].starts_at))}</h3>
                <ul className="card divide-y divide-line p-0">
                  {slots.map((s) => (
                    <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                      <span>
                        <span className="font-semibold">
                          {timeFmt.format(new Date(s.starts_at))}–{timeFmt.format(endsAt(s))}
                        </span>
                        <span className="ml-2 text-sm">{s.title}</span>
                        <span className="ml-2 text-xs text-muted">{t("minutes", { min: s.duration_min })}</span>
                        {s.note && <span className="block text-xs text-muted">{s.note}</span>}
                      </span>
                      <BookSlotForm slotId={s.id} disabled={limitReached} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-primary">{t("past")}</h2>
          <ul className="card divide-y divide-line">
            {past.map((b) => {
              const status = b.cancelled_by === "customer" ? "cancelledCustomer" : b.cancelled_at || b.slot.cancelled_at ? "cancelledStaff" : "done";
              return (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                  <span>
                    <span className="font-semibold">{formatSlot(b.slot, locale)}</span> · {b.slot.title}
                    {status === "cancelledStaff" && b.slot.cancel_reason && (
                      <span className="block text-xs text-muted">{t("reason", { reason: b.slot.cancel_reason })}</span>
                    )}
                  </span>
                  <span className={`badge ${status === "done" ? "bg-primary-light text-primary" : "bg-page text-muted"}`}>{t(`status.${status}`)}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
