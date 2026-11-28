import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { siteUrl } from "@/lib/env";
import { buildIcs, endsAt, type LiveBooking, type LiveSlot } from "@/lib/live";

export const dynamic = "force-dynamic";

// Kalenderdatei (.ics) für eine eigene Buchung. Gelesen wird mit der Anmeldung des Kunden (RLS).
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = z.string().uuid().safeParse((await params).id);
  if (!id.success) return NextResponse.json({ error: "not found" }, { status: 404 });
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data } = await supabase
    .from("live_bookings")
    .select("*, slot:live_slots!inner(*)")
    .eq("id", id.data)
    .eq("user_id", userId)
    .maybeSingle();
  const booking = data as (LiveBooking & { slot: LiveSlot }) | null;
  if (!booking) return NextResponse.json({ error: "not found" }, { status: 404 });

  const slot = booking.slot;
  const body = buildIcs({
    uid: `${booking.id}@gws-fachsprache`,
    start: new Date(slot.starts_at),
    end: endsAt(slot),
    summary: `GWS: ${slot.title}`,
    description: [slot.note, slot.meeting_url ? `Online: ${slot.meeting_url}` : "", `${siteUrl()}/app/live`].filter(Boolean).join("\n\n"),
    location: slot.meeting_url || undefined,
    url: slot.meeting_url || undefined,
    cancelled: Boolean(booking.cancelled_at || slot.cancelled_at),
    sequence: booking.cancelled_at || slot.cancelled_at ? 1 : 0,
  });
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="gws-termin.ics"',
      "Cache-Control": "private, no-store",
    },
  });
}
