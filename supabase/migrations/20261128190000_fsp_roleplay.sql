-- KI-Gesprächspartner: Rollenspiele (Patient, Ärztin/Arzt, Übergabe) mit sofortigem Feedback.
-- Neu: Tabelle fsp.roleplays. Geändert: fsp.mistakes erlaubt die zusätzliche Quelle "talk"
-- (Korrekturen aus dem Gesprächs-Feedback landen im Fehlertrainer).
-- Die Szenarien selbst stehen im Code (src/lib/roleplay.ts), nicht in der Datenbank.

create table fsp.roleplays (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references fsp.profiles (id) on delete cascade,
  scenario text not null check (scenario ~ '^[a-z0-9-]{1,60}$'),
  -- Verlauf: [{ "role": "partner" | "learner", "text": "…", "at": "…" }]
  turns jsonb not null default '[]'::jsonb check (jsonb_typeof(turns) = 'array'),
  -- Auswertung der KI nach dem Gespräch (Punkte, Korrekturen, bessere Redemittel, Tipp)
  feedback jsonb,
  score int check (score between 0 and 100),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  created_at timestamptz not null default now()
);
create index roleplays_user_idx on fsp.roleplays (user_id, started_at desc);

-- Ausgewertetes Gespräch zählt als Lernzeit (höchstens 30 Minuten pro Gespräch).
create or replace function fsp_private.on_roleplay_finished()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.finished_at is not null and old.finished_at is null then
    perform fsp_private.log_study_activity(
      new.user_id,
      least(greatest(extract(epoch from (new.finished_at - new.started_at))::int, 60), 1800),
      0, 0);
  end if;
  return new;
end;
$$;
revoke execute on function fsp_private.on_roleplay_finished() from public, anon, authenticated;

create trigger roleplays_log_activity after update on fsp.roleplays
  for each row execute function fsp_private.on_roleplay_finished();

-- Rechte: Schreiben nur über den Server der App (Service-Rolle), damit Verlauf und
-- Bewertung nicht im Browser verändert werden können. Lesen: eigene Gespräche, GWS alle.
grant all on fsp.roleplays to service_role;
grant select, delete on fsp.roleplays to authenticated;

alter table fsp.roleplays enable row level security;

create policy "roleplays_select_own_or_staff" on fsp.roleplays
  for select to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));
create policy "roleplays_delete_own_or_staff" on fsp.roleplays
  for delete to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));

-- Fehlertrainer: neue Quelle "talk" ---------------------------------------------
alter table fsp.mistakes drop constraint if exists mistakes_source_check;
alter table fsp.mistakes add constraint mistakes_source_check
  check (source in ('lesson', 'exam', 'writing', 'talk'));
