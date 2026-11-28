import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireStaff } from "@/lib/auth";
import { getStaffSlots, type StaffSlot } from "@/lib/live-data";
import { LIVE_TIMEZONE, berlinDay, endsAt, formatSlot } from "@/lib/live";
import { CancelSlotForm, DeleteSlotForm, EditSlotForm, NewSlotsForm } from "@/components/live/StaffLiveForms";

export const dynamic = "force-dynamic";

const customerName = (s: StaffSlot) => {
  const c = s.booking?.customer;
  return c ? `${c.first_name} ${c.last_name}`.trim() || c.email : "–";
};

export default async function AdminLivePage() {
  await requireStaff();
  const t = await getTranslations("live");
  const [upcoming, past] = await Promise.all([getStaffSlots("upcoming"), getStaffSlots("past")]);

  const dayFmt = new Intl.DateTimeFormat("de-DE", { timeZone: LIVE_TIMEZONE, weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const timeFmt = new Intl.DateTimeFormat("de-DE", { timeZone: LIVE_TIMEZONE, hour: "2-digit", minute: "2-digit" });
  const days = new Map<string, StaffSlot[]>();
  for (const s of upcoming) {
    const d = berlinDay(s.starts_at);
    days.set(d, [...(days.get(d) ?? []), s]);
  }
  const active = upcoming.filter((s) => !s.cancelled_at);
  const booked = active.filter((s) => s.booking).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-primary">{t("admin.title")}</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted">{t("admin.intro")}</p>
      </header>

      <NewSlotsForm today={berlinDay(new Date())} />

      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-primary">{t("admin.upcoming")}</h2>
          {active.length > 0 && <p className="text-sm text-muted">{t("admin.stats", { free: active.length - booked, booked })}</p>}
        </div>
        {days.size === 0 ? (
          <p className="card text-sm text-muted">{t("admin.upcomingEmpty")}</p>
        ) : (
          [...days.entries()].map(([day, slots]) => (
            <div key={day} className="space-y-2">
              <h3 className="font-bold">{dayFmt.format(new Date(slots[0].starts_at))}</h3>
              <ul className="space-y-2">
                {slots.map((s) => (
                  <li key={s.id} className={`card p-4 ${s.cancelled_at ? "opacity-60" : s.booking ? "border-primary" : ""}`}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">
                          {timeFmt.format(new Date(s.starts_at))}–{timeFmt.format(endsAt(s))} · {s.title}
                        </p>
                        {s.booking?.customer_note && <p className="text-sm text-muted">{t("admin.customerNote", { note: s.booking.customer_note })}</p>}
                        <p className="text-xs text-muted">
                          {s.meeting_url ? (
                            <a href={s.meeting_url} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline">{s.meeting_url}</a>
                          ) : (
                            t("admin.noLink")
                          )}
                          {s.history > 0 && <> · {t("admin.history", { count: s.history })}</>}
                        </p>
                      </div>
                      {s.cancelled_at ? (
                        <span className="badge bg-page text-muted">{t("admin.cancelled")}</span>
                      ) : s.booking ? (
                        <Link href={`/admin/customers/${s.booking.user_id}`} className="badge bg-success-light text-success hover:underline">
                          {t("admin.bookedBy", { name: customerName(s) })}
                        </Link>
                      ) : (
                        <span className="badge bg-primary-light text-primary">{t("admin.free")}</span>
                      )}
                    </div>
                    {!s.cancelled_at && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-sm font-semibold text-primary">{t("admin.edit")}</summary>
                        <EditSlotForm slot={s} />
                        <div className="flex flex-wrap items-end gap-3">
                          <CancelSlotForm slotId={s.id} booked={Boolean(s.booking)} />
                          {!s.booking && s.history === 0 && <DeleteSlotForm slotId={s.id} />}
                        </div>
                      </details>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
        <p className="text-xs text-muted">{t("admin.reminderNote")}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-primary">{t("admin.pastTitle")}</h2>
        {past.length === 0 ? (
          <p className="card text-sm text-muted">{t("admin.pastEmpty")}</p>
        ) : (
          <div className="card overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="bg-primary-light text-left text-primary">
                <tr>
                  <th className="px-4 py-2">{t("admin.when")}</th>
                  <th className="px-4 py-2">{t("admin.customer")}</th>
                  <th className="px-4 py-2">{t("admin.status")}</th>
                </tr>
              </thead>
              <tbody>
                {past.map((s) => (
                  <tr key={s.id} className="border-t border-line">
                    <td className="px-4 py-2">{formatSlot(s, "de")} · {s.title}</td>
                    <td className="px-4 py-2">
                      {s.booking ? <Link href={`/admin/customers/${s.booking.user_id}`} className="text-primary underline">{customerName(s)}</Link> : "–"}
                    </td>
                    <td className="px-4 py-2">
                      {s.cancelled_at ? t("admin.cancelled") : s.booking ? t("status.done") : t("admin.free")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
