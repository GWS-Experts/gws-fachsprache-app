-- Live-Termine: GWS legt freie Termine für Sprechtrainings an, Kunden buchen und stornieren sie
-- direkt in der App. Bestätigung und Erinnerung kommen per E-Mail und Push.
-- Neu: Tabellen fsp.live_slots (Termine) und fsp.live_bookings (Buchungen, mit Verlauf).

create table fsp.live_slots (
  id uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null,
  duration_min int not null default 30 check (duration_min between 10 and 240),
  title text not null default 'Sprechtraining' check (char_length(title) between 1 and 120),
  -- Hinweis für Kunden, z. B. "Bitte Kopfhörer bereithalten"
  note text not null default '' check (char_length(note) <= 1000),
  -- Online-Link (Zoom, Teams, Jitsi …) oder leer; nur der gebuchte Kunde sieht ihn
  meeting_url text not null default '' check (char_length(meeting_url) <= 500),
  created_by uuid references fsp.profiles (id) on delete set null,
  -- Von GWS abgesagt (der gebuchte Kunde wird benachrichtigt)
  cancelled_at timestamptz,
  cancel_reason text not null default '' check (char_length(cancel_reason) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index live_slots_starts_idx on fsp.live_slots (starts_at);

create trigger live_slots_touch before update on fsp.live_slots
  for each row execute function fsp_private.touch_updated_at();

create table fsp.live_bookings (
  id uuid primary key default gen_random_uuid(),
  slot_id uuid not null references fsp.live_slots (id) on delete cascade,
  user_id uuid not null references fsp.profiles (id) on delete cascade,
  -- Was der Kunde üben möchte (optional)
  customer_note text not null default '' check (char_length(customer_note) <= 1000),
  booked_at timestamptz not null default now(),
  cancelled_at timestamptz,
  cancelled_by text check (cancelled_by in ('customer', 'staff')),
  -- Erinnerungen (verhindern doppelten Versand)
  reminded_day_at timestamptz,
  reminded_soon_at timestamptz
);
-- Ein Termin kann nur einmal gleichzeitig gebucht sein (schützt auch vor gleichzeitigem Klicken).
create unique index live_bookings_one_active_idx on fsp.live_bookings (slot_id) where cancelled_at is null;
create index live_bookings_user_idx on fsp.live_bookings (user_id, booked_at desc);

-- Rechte: Schreiben nur über den Server der App (Service-Rolle), nach Prüfung von Rolle und Regeln
-- (Stornofrist, Höchstzahl offener Buchungen). Lesen: GWS alles, Kunden ihre eigenen Buchungen
-- und die Termine dazu. Freie Termine (ohne Online-Link) liest der Server für die Kunden.
grant all on fsp.live_slots to service_role;
grant all on fsp.live_bookings to service_role;
grant select on fsp.live_slots to authenticated;
grant select on fsp.live_bookings to authenticated;

alter table fsp.live_slots enable row level security;
alter table fsp.live_bookings enable row level security;

create policy "live_bookings_select_own_or_staff" on fsp.live_bookings
  for select to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));

create policy "live_slots_select_booked_or_staff" on fsp.live_slots
  for select to authenticated
  using (
    (select fsp_private.is_staff())
    or exists (
      select 1 from fsp.live_bookings b
      where b.slot_id = live_slots.id and b.user_id = (select auth.uid())
    )
  );
