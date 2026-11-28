-- Schreibtraining "Übergabe und Pflegebericht": Kundinnen und Kunden schreiben anhand von
-- Fallbeispielen einen Bericht, die KI korrigiert ihn sofort.
-- Neu: Tabelle fsp.reports. Die Fallbeispiele selbst stehen im Code (src/lib/report.ts).
-- Korrekturen landen im Fehlertrainer unter der vorhandenen Quelle "writing".

create table fsp.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references fsp.profiles (id) on delete cascade,
  task text not null check (task ~ '^[a-z0-9-]{1,60}$'),
  text text not null check (char_length(text) between 1 and 6000),
  word_count int not null default 0 check (word_count >= 0),
  -- pending = KI korrigiert gerade, done = Feedback da, failed = Korrektur fehlgeschlagen
  status text not null default 'pending' check (status in ('pending', 'done', 'failed')),
  -- Auswertung der KI (Punkte, Inhaltspunkte, Korrekturen, überarbeitete Fassung, Tipp)
  feedback jsonb,
  score int check (score between 0 and 100),
  -- Überarbeitung eines früheren Textes zum selben Fallbeispiel
  revision_of uuid references fsp.reports (id) on delete set null,
  started_at timestamptz not null default now(),
  submitted_at timestamptz not null default now(),
  -- Wann die KI-Korrektur zuletzt gestartet wurde (zum Erkennen hängengebliebener Korrekturen)
  queued_at timestamptz not null default now(),
  corrected_at timestamptz,
  created_at timestamptz not null default now()
);
create index reports_user_idx on fsp.reports (user_id, submitted_at desc);
create index reports_revision_idx on fsp.reports (revision_of) where revision_of is not null;

-- Korrigierter Text zählt als Lernzeit (Schreibzeit, mindestens 1, höchstens 60 Minuten).
-- Gezählt wird beim Wechsel auf "done", damit eine Wiederherstellung aus dem Backup nichts doppelt zählt.
create or replace function fsp_private.on_report_corrected()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'done' and old.status is distinct from 'done' then
    perform fsp_private.log_study_activity(
      new.user_id,
      least(greatest(extract(epoch from (new.submitted_at - new.started_at))::int, 60), 3600),
      0, 0);
  end if;
  return new;
end;
$$;
revoke execute on function fsp_private.on_report_corrected() from public, anon, authenticated;

create trigger reports_log_activity after update on fsp.reports
  for each row execute function fsp_private.on_report_corrected();

-- Rechte: Schreiben nur über den Server der App (Service-Rolle), damit Text und Bewertung
-- nicht im Browser verändert werden können. Lesen: eigene Texte, GWS alle.
grant all on fsp.reports to service_role;
grant select, delete on fsp.reports to authenticated;

alter table fsp.reports enable row level security;

create policy "reports_select_own_or_staff" on fsp.reports
  for select to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));
create policy "reports_delete_own_or_staff" on fsp.reports
  for delete to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));
