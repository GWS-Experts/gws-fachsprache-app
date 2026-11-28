import { getTranslations } from "next-intl/server";
import { getCustomerBookingsForStaff } from "@/lib/live-data";
import { endsAt, formatSlot } from "@/lib/live";

// Für GWS auf der Kundenseite: gebuchte Live-Termine des Kunden.
export async function StaffLiveBookings({ customerId }: { customerId: string }) {
  const t = await getTranslations("live");
  const list = await getCustomerBookingsForStaff(customerId).catch(() => null);
  if (!list) return null; // Tabelle noch nicht angelegt
  const now = new Date();
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-primary">{t("staffTitle")}</h2>
      {list.length === 0 ? (
        <p className="card text-sm text-muted">{t("staffNone")}</p>
      ) : (
        <ul className="card divide-y divide-line">
          {list.map((b) => {
            const status = b.cancelled_by === "customer" ? "cancelledCustomer" : b.cancelled_at || b.slot.cancelled_at ? "cancelledStaff" : endsAt(b.slot) > now ? "booked" : "done";
            return (
              <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                <span>
                  <span className="font-semibold">{formatSlot(b.slot, "de")}</span> · {b.slot.title}
                  {b.customer_note && <span className="block text-xs text-muted">{t("admin.customerNote", { note: b.customer_note })}</span>}
                </span>
                <span className={`badge ${status === "booked" ? "bg-success-light text-success" : status === "done" ? "bg-primary-light text-primary" : "bg-page text-muted"}`}>
                  {t(`status.${status}`)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
