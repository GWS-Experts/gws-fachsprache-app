"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { cancelSlot, createSlots, deleteSlot, updateSlot } from "@/app/actions/live";
import { DURATION_OPTIONS, type LiveSlot } from "@/lib/live";

export function NewSlotsForm({ today }: { today: string }) {
  const t = useTranslations("live");
  const [state, action, pending] = useActionState(createSlots, undefined);
  return (
    <form action={action} className="card grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <h2 className="text-lg font-bold text-primary sm:col-span-2 lg:col-span-4">{t("admin.new")}</h2>
      <label className="block">
        <span className="label">{t("admin.date")}</span>
        <input name="date" type="date" required min={today} defaultValue={today} className="input" />
      </label>
      <label className="block">
        <span className="label">{t("admin.times")}</span>
        <input name="times" required className="input" placeholder="09:00, 10:00" />
        <span className="mt-1 block text-xs text-muted">{t("admin.timesHint")}</span>
      </label>
      <label className="block">
        <span className="label">{t("admin.duration")}</span>
        <select name="duration_min" defaultValue={30} className="input">
          {DURATION_OPTIONS.map((m) => (
            <option key={m} value={m}>{t("minutes", { min: m })}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">{t("admin.repeat")}</span>
        <select name="repeat_weeks" defaultValue={0} className="input">
          <option value={0}>{t("admin.repeatNone")}</option>
          {[2, 4, 6, 8, 12].map((n) => (
            <option key={n} value={n - 1}>{t("admin.repeatWeeks", { count: n })}</option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="label">{t("admin.titleLabel")}</span>
        <input name="title" required maxLength={120} defaultValue={t("admin.titleDefault")} className="input" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label">{t("admin.meetingUrl")}</span>
        <input name="meeting_url" type="url" maxLength={500} placeholder="https://" className="input" />
        <span className="mt-1 block text-xs text-muted">{t("admin.meetingUrlHint")}</span>
      </label>
      <label className="block sm:col-span-2 lg:col-span-4">
        <span className="label">{t("admin.noteLabel")}</span>
        <textarea name="note" maxLength={1000} className="input min-h-16" />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4">
        <button className="btn-primary" disabled={pending}>{t("admin.create")}</button>
        {state?.ok && <span role="status" className="text-sm text-success">{t("admin.created", { count: state.created ?? 0 })}</span>}
        {state?.error && <span role="alert" className="text-sm text-danger">{t(`errors.${state.error}`)}</span>}
      </div>
    </form>
  );
}

export function EditSlotForm({ slot }: { slot: Pick<LiveSlot, "id" | "title" | "note" | "meeting_url"> }) {
  const t = useTranslations("live");
  const [state, action, pending] = useActionState(updateSlot, undefined);
  return (
    <form action={action} className="mt-3 grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="id" value={slot.id} />
      <label className="block">
        <span className="label">{t("admin.titleLabel")}</span>
        <input name="title" required maxLength={120} defaultValue={slot.title} className="input" />
      </label>
      <label className="block">
        <span className="label">{t("admin.meetingUrl")}</span>
        <input name="meeting_url" type="url" maxLength={500} defaultValue={slot.meeting_url} placeholder="https://" className="input" />
      </label>
      <label className="block sm:col-span-2">
        <span className="label">{t("admin.noteLabel")}</span>
        <textarea name="note" maxLength={1000} defaultValue={slot.note} className="input min-h-16" />
      </label>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button className="btn-primary" disabled={pending}>{t("admin.save")}</button>
        {state?.ok && <span className="text-sm text-success">{t("admin.saved")}</span>}
        {state?.error && <span className="text-sm text-danger">{t(`errors.${state.error}`)}</span>}
      </div>
    </form>
  );
}

export function CancelSlotForm({ slotId, booked }: { slotId: string; booked: boolean }) {
  const t = useTranslations("live");
  const [state, action, pending] = useActionState(cancelSlot, undefined);
  if (state?.ok) return null;
  return (
    <form
      action={action}
      className="mt-3 flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        if (!window.confirm(booked ? t("admin.cancelConfirmBooked") : t("admin.cancelConfirm"))) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={slotId} />
      {booked && (
        <label className="block min-w-60 flex-1">
          <span className="label">{t("admin.cancelReason")}</span>
          <input name="reason" maxLength={500} className="input" />
        </label>
      )}
      <button className="btn-danger" disabled={pending}>{t("admin.cancelSlot")}</button>
      {state?.error && <span className="w-full text-sm text-danger">{t(`errors.${state.error}`)}</span>}
    </form>
  );
}

export function DeleteSlotForm({ slotId }: { slotId: string }) {
  const t = useTranslations("live");
  const [state, action, pending] = useActionState(deleteSlot, undefined);
  if (state?.ok) return null;
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(t("admin.deleteConfirm"))) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={slotId} />
      <button className="btn-outline text-sm" disabled={pending}>{t("admin.delete")}</button>
      {state?.error && <span className="ml-2 text-sm text-danger">{t(`errors.${state.error}`)}</span>}
    </form>
  );
}
