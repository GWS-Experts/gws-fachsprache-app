import "server-only";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { SHOW_DAYS_AHEAD, canBook, endsAt, type LiveBooking, type LiveSlot } from "@/lib/live";
import type { Profile } from "@/lib/types";

// Daten für die Seiten "Live-Termine" (Kunde) und "Termine" (GWS).

export type OpenSlot = Pick<LiveSlot, "id" | "starts_at" | "duration_min" | "title" | "note">;
export type MyBooking = LiveBooking & { slot: LiveSlot };
export type StaffSlot = LiveSlot & {
  booking: (LiveBooking & { customer: Pick<Profile, "id" | "first_name" | "last_name" | "email"> | null }) | null;
  history: number; // abgesagte bzw. stornierte Buchungen
};


/** Buchungen des Kunden (aktive, inkl. vergangener und abgesagter der letzten 60 Tage). */
export async function getMyBookings(userId: string): Promise<MyBooking[]> {
  const supabase = await createClient();
  const since = new Date(Date.now() - SHOW_DAYS_AHEAD * 86400_000).toISOString();
  const { data } = await supabase
    .from("live_bookings")
    .select("*, slot:live_slots!inner(*)")
    .eq("user_id", userId)
    .gte("slot.starts_at", since)
    .order("booked_at", { ascending: false })
    .limit(100);
  return ((data ?? []) as MyBooking[]).sort((a, b) => a.slot.starts_at.localeCompare(b.slot.starts_at));
}

/** Freie, buchbare Termine (ohne Online-Link, den sieht erst der gebuchte Kunde). */
export async function getOpenSlots(): Promise<OpenSlot[]> {
  if (!hasAdminKey()) return [];
  const now = new Date();
  const until = new Date(now.getTime() + SHOW_DAYS_AHEAD * 86400_000).toISOString();
  const { data } = await createAdminClient()
    .from("live_slots")
    .select("id, starts_at, duration_min, title, note, cancelled_at, bookings:live_bookings(id, cancelled_at)")
    .is("cancelled_at", null)
    .gte("starts_at", now.toISOString())
    .lte("starts_at", until)
    .order("starts_at")
    .limit(500);
  return ((data ?? []) as (OpenSlot & { cancelled_at: string | null; bookings: { cancelled_at: string | null }[] })[])
    .filter((s) => canBook(s, now) && !s.bookings.some((b) => !b.cancelled_at))
    .map(({ id, starts_at, duration_min, title, note }) => ({ id, starts_at, duration_min, title, note }));
}

/** Alle Termine für GWS: kommende (inkl. heute) bzw. vergangene der letzten 60 Tage. */
export async function getStaffSlots(which: "upcoming" | "past"): Promise<StaffSlot[]> {
  const supabase = await createClient();
  const now = new Date();
  const dayStart = new Date(now.getTime() - 12 * 3600_000).toISOString();
  let q = supabase.from("live_slots").select("*, bookings:live_bookings(*)");
  q = which === "upcoming"
    ? q.gte("starts_at", dayStart).order("starts_at").limit(500)
    : q.lt("starts_at", now.toISOString()).gte("starts_at", new Date(now.getTime() - SHOW_DAYS_AHEAD * 86400_000).toISOString()).order("starts_at", { ascending: false }).limit(300);
  const { data } = await q;
  let slots = (data ?? []) as (LiveSlot & { bookings: LiveBooking[] })[];
  // "kommend" = noch nicht zu Ende; "vergangen" = schon zu Ende
  slots = slots.filter((s) => (which === "upcoming" ? endsAt(s) > now : endsAt(s) <= now));

  const ids = [...new Set(slots.flatMap((s) => s.bookings.map((b) => b.user_id)))];
  const { data: profiles } = ids.length
    ? await supabase.from("profiles").select("id, first_name, last_name, email").in("id", ids)
    : { data: [] };
  const byId = new Map(((profiles ?? []) as Pick<Profile, "id" | "first_name" | "last_name" | "email">[]).map((p) => [p.id, p]));

  return slots.map(({ bookings, ...slot }) => {
    const active = bookings.find((b) => !b.cancelled_at) ?? null;
    return {
      ...slot,
      booking: active ? { ...active, customer: byId.get(active.user_id) ?? null } : null,
      history: bookings.filter((b) => b.cancelled_at).length,
    };
  });
}

/** Buchungen eines Kunden für die Kundenseite im Admin-Bereich. */
export async function getCustomerBookingsForStaff(customerId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("live_bookings")
    .select("*, slot:live_slots!inner(*)")
    .eq("user_id", customerId)
    .order("booked_at", { ascending: false })
    .limit(30);
  return ((data ?? []) as MyBooking[]).sort((a, b) => b.slot.starts_at.localeCompare(a.slot.starts_at));
}

/** Nächster gebuchter Termin des Kunden (für die Startseite). */
export async function getNextBooking(userId: string): Promise<MyBooking | null> {
  const now = new Date();
  const list = await getMyBookings(userId);
  return list.find((b) => !b.cancelled_at && !b.slot.cancelled_at && endsAt(b.slot) > now) ?? null;
}

