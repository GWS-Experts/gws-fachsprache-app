"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { bookSlot, cancelBooking } from "@/app/actions/live";

// Buchen-Knopf: klappt ein kleines Formular auf (Wunschthema optional), dann verbindlich buchen.
export function BookSlotForm({ slotId, disabled }: { slotId: string; disabled?: boolean }) {
  const t = useTranslations("live");
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(bookSlot, undefined);

  if (state?.ok) return <p role="status" className="text-sm font-semibold text-success">✓ {t("booked")}</p>;
  if (!open) {
    return (
      <button type="button" className="btn-primary shrink-0" disabled={disabled} onClick={() => setOpen(true)}>
        {t("book")}
      </button>
    );
  }
  return (
    <form action={action} className="w-full space-y-2">
      <input type="hidden" name="slot_id" value={slotId} />
      <label className="block">
        <span className="label">{t("noteLabel")}</span>
        <textarea name="note" maxLength={1000} className="input min-h-16" placeholder={t("notePlaceholder")} />
      </label>
      {state?.error && <p role="alert" className="text-sm text-danger">{t(`errors.${state.error}`)}</p>}
      <div className="flex flex-wrap gap-2">
        <button className="btn-primary" disabled={pending}>{pending ? t("booking") : t("confirmBook")}</button>
        <button type="button" className="btn-outline" onClick={() => setOpen(false)} disabled={pending}>{t("abort")}</button>
      </div>
    </form>
  );
}

export function CancelBookingForm({ bookingId }: { bookingId: string }) {
  const t = useTranslations("live");
  const [state, action, pending] = useActionState(cancelBooking, undefined);
  if (state?.ok) return <p role="status" className="text-sm text-success">{t("cancelled")}</p>;
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(t("cancelConfirm"))) e.preventDefault();
      }}
    >
      <input type="hidden" name="booking_id" value={bookingId} />
      <button className="btn-outline text-sm" disabled={pending}>{t("cancel")}</button>
      {state?.error && <p role="alert" className="mt-1 text-sm text-danger">{t(`errors.${state.error}`)}</p>}
    </form>
  );
}
