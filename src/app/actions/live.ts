"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { requireCustomer, requireStaff } from "@/lib/auth";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import {
  DURATION_OPTIONS,
  MAX_OPEN_BOOKINGS,
  addDaysIso,
  berlinToDate,
  canBook,
  canCancel,
  endsAt,
  safeUrl,
  type LiveBooking,
  type LiveSlot,
} from "@/lib/live";
import { notifyBooked, notifyCustomerCancelled, notifyStaffCancelled, type LiveCustomer } from "@/lib/live-notify";

// Live-Termine. Geschrieben wird nur über den Server (Secret Key) nach Prüfung von Rolle und Regeln.
// E-Mails und Push laufen nach der Antwort (after), damit die Seite nicht auf den Versand wartet.

export type LiveState =
  | {
      ok?: boolean;
      error?: "invalid" | "past" | "time" | "tooMany" | "link" | "taken" | "limit" | "notBookable" | "late" | "notFound" | "booked" | "noKey" | "save";
      created?: number;
    }
  | undefined;

const uuid = z.string().uuid();
const CUSTOMER_COLS = "id, email, first_name, last_name, locale";

function refresh() {
  revalidatePath("/admin/live");
  revalidatePath("/app/live");
  revalidatePath("/app");
}

// GWS ---------------------------------------------------------------------------

const slotSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  times: z.string().min(4).max(400),
  duration_min: z.coerce.number().int().refine((n) => DURATION_OPTIONS.includes(n)),
  repeat_weeks: z.coerce.number().int().min(0).max(12),
  title: z.string().trim().min(1).max(120),
  note: z.string().trim().max(1000),
  meeting_url: z.string().trim().max(500),
});

/** Legt einen oder mehrere freie Termine an (mehrere Uhrzeiten, optional wöchentlich wiederholt). */
export async function createSlots(_prev: LiveState, formData: FormData): Promise<LiveState> {
  const staff = await requireStaff();
  const parsed = slotSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "invalid" };
  const v = parsed.data;
  const url = safeUrl(v.meeting_url);
  if (url === null) return { error: "link" };

  const times = [...new Set(v.times.split(/[\s,;]+/).filter(Boolean).map((t) => t.replace(".", ":")).map((t) => (/^\d:\d{2}$/.test(t) ? `0${t}` : t)))];
  if (times.length === 0 || times.some((t) => !/^\d{2}:\d{2}$/.test(t))) return { error: "time" };

  const now = new Date();
  const rows: Partial<LiveSlot>[] = [];
  for (let w = 0; w <= v.repeat_weeks; w++) {
    const date = addDaysIso(v.date, w * 7);
    for (const time of times) {
      const start = berlinToDate(date, time);
      if (!start) return { error: "time" };
      if (start <= now) return { error: "past" };
      rows.push({ starts_at: start.toISOString(), duration_min: v.duration_min, title: v.title, note: v.note, meeting_url: url, created_by: staff.id });
    }
  }
  if (rows.length > 100) return { error: "tooMany" };

  const supabase = await createClient();
  const client = hasAdminKey() ? createAdminClient() : supabase;
  const { error } = await client.from("live_slots").insert(rows);
  if (error) return { error: "save" };
  refresh();
  return { ok: true, created: rows.length };
}

const editSchema = z.object({
  id: uuid,
  title: z.string().trim().min(1).max(120),
  note: z.string().trim().max(1000),
  meeting_url: z.string().trim().max(500),
});

/** Titel, Hinweis und Online-Link eines Termins ändern (Uhrzeit bleibt, damit Buchungen stimmen). */
export async function updateSlot(_prev: LiveState, formData: FormData): Promise<LiveState> {
  await requireStaff();
  if (!hasAdminKey()) return { error: "noKey" };
  const parsed = editSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "invalid" };
  const url = safeUrl(parsed.data.meeting_url);
  if (url === null) return { error: "link" };
  const { error } = await createAdminClient()
    .from("live_slots")
    .update({ title: parsed.data.title, note: parsed.data.note, meeting_url: url })
    .eq("id", parsed.data.id);
  if (error) return { error: "save" };
  refresh();
  return { ok: true };
}

/** GWS sagt einen Termin ab. Ist er gebucht, wird der Kunde per E-Mail und Push benachrichtigt. */
export async function cancelSlot(_prev: LiveState, formData: FormData): Promise<LiveState> {
  await requireStaff();
  if (!hasAdminKey()) return { error: "noKey" };
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "invalid" };
  const reason = String(formData.get("reason") ?? "").trim().slice(0, 500);
  const admin = createAdminClient();

  const { data: slot } = await admin.from("live_slots").select("*").eq("id", id.data).is("cancelled_at", null).maybeSingle();
  if (!slot) return { error: "notFound" };
  const at = new Date().toISOString();
  const { error } = await admin.from("live_slots").update({ cancelled_at: at, cancel_reason: reason }).eq("id", slot.id);
  if (error) return { error: "save" };

  const { data: booking } = await admin
    .from("live_bookings")
    .update({ cancelled_at: at, cancelled_by: "staff" })
    .eq("slot_id", slot.id)
    .is("cancelled_at", null)
    .select("id, user_id")
    .maybeSingle();
  if (booking && endsAt(slot as LiveSlot) > new Date()) {
    const { data: customer } = await admin.from("profiles").select(CUSTOMER_COLS).eq("id", booking.user_id).maybeSingle();
    if (customer) after(() => notifyStaffCancelled(slot as LiveSlot, booking.id, customer as LiveCustomer, reason));
  }
  refresh();
  return { ok: true };
}

/** Löscht einen Termin, der nie gebucht wurde (z. B. versehentlich angelegt). */
export async function deleteSlot(_prev: LiveState, formData: FormData): Promise<LiveState> {
  await requireStaff();
  if (!hasAdminKey()) return { error: "noKey" };
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return { error: "invalid" };
  const admin = createAdminClient();
  const { count } = await admin.from("live_bookings").select("id", { count: "exact", head: true }).eq("slot_id", id.data);
  if ((count ?? 0) > 0) return { error: "booked" };
  const { error } = await admin.from("live_slots").delete().eq("id", id.data);
  if (error) return { error: "save" };
  refresh();
  return { ok: true };
}

// Kunde -------------------------------------------------------------------------

/** Kunde bucht einen freien Termin. */
export async function bookSlot(_prev: LiveState, formData: FormData): Promise<LiveState> {
  const profile = await requireCustomer();
  if (!hasAdminKey()) return { error: "noKey" };
  const id = uuid.safeParse(formData.get("slot_id"));
  if (!id.success) return { error: "invalid" };
  const note = String(formData.get("note") ?? "").trim().slice(0, 1000);
  const admin = createAdminClient();

  const { data: slot } = await admin.from("live_slots").select("*").eq("id", id.data).maybeSingle();
  if (!slot || !canBook(slot as LiveSlot)) return { error: "notBookable" };

  // Höchstzahl offener Buchungen (Termine, die noch nicht vorbei sind)
  const { data: mine } = await admin
    .from("live_bookings")
    .select("id, slot:live_slots!inner(starts_at, duration_min)")
    .eq("user_id", profile.id)
    .is("cancelled_at", null);
  const now = new Date();
  const open = ((mine ?? []) as unknown as { slot: Pick<LiveSlot, "starts_at" | "duration_min"> }[]).filter((b) => endsAt(b.slot) > now);
  if (open.length >= MAX_OPEN_BOOKINGS) return { error: "limit" };

  const { data: booking, error } = await admin
    .from("live_bookings")
    .insert({ slot_id: slot.id, user_id: profile.id, customer_note: note })
    .select("id")
    .single();
  // 23505 = eindeutiger Index: jemand anderes war schneller
  if (error) return { error: error.code === "23505" ? "taken" : "save" };

  after(() => notifyBooked(slot as LiveSlot, booking.id, profile as LiveCustomer, note));
  refresh();
  return { ok: true };
}

/** Kunde storniert die eigene Buchung (bis 24 Stunden vorher). Der Termin ist danach wieder frei. */
export async function cancelBooking(_prev: LiveState, formData: FormData): Promise<LiveState> {
  const profile = await requireCustomer();
  if (!hasAdminKey()) return { error: "noKey" };
  const id = uuid.safeParse(formData.get("booking_id"));
  if (!id.success) return { error: "invalid" };
  const admin = createAdminClient();

  const { data } = await admin
    .from("live_bookings")
    .select("*, slot:live_slots!inner(*)")
    .eq("id", id.data)
    .eq("user_id", profile.id)
    .is("cancelled_at", null)
    .maybeSingle();
  const booking = data as (LiveBooking & { slot: LiveSlot }) | null;
  if (!booking) return { error: "notFound" };
  if (!canCancel(booking.slot)) return { error: "late" };

  const { error } = await admin
    .from("live_bookings")
    .update({ cancelled_at: new Date().toISOString(), cancelled_by: "customer" })
    .eq("id", booking.id)
    .is("cancelled_at", null);
  if (error) return { error: "save" };

  after(() => notifyCustomerCancelled(booking.slot, profile as LiveCustomer));
  refresh();
  return { ok: true };
}
