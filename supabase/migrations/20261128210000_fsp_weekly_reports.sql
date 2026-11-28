-- Wochenbericht per E-Mail: Kunden bekommen jeden Montag ihren Lernstand der Vorwoche,
-- GWS bekommt eine Übersicht über alle Kunden.

-- Einstellung pro Kunde. Fehlt die Zeile, ist der Wochenbericht eingeschaltet.
-- token: geheimer Schlüssel für den Abbestellen-Link in der E-Mail (ohne Anmeldung).
create table fsp.weekly_report_prefs (
  user_id uuid primary key references fsp.profiles (id) on delete cascade,
  enabled boolean not null default true,
  token uuid not null unique default gen_random_uuid(),
  -- Montag der Woche, in der zuletzt ein Bericht verschickt wurde (verhindert doppelten Versand)
  last_sent_week date,
  updated_at timestamptz not null default now()
);

create trigger weekly_report_prefs_touch before update on fsp.weekly_report_prefs
  for each row execute function fsp_private.touch_updated_at();

-- Versandprotokoll der GWS-Übersicht (eine Zeile pro Woche).
create table fsp.weekly_report_runs (
  week date primary key,
  staff_sent_at timestamptz,
  customers_sent int not null default 0 check (customers_sent >= 0),
  created_at timestamptz not null default now()
);

-- Rechte: Kunden dürfen ihre eigene Einstellung lesen. Ändern (Profil, Abbestellen-Link) und
-- Versand laufen über den Server der App (Service-Rolle), nach Prüfung von Anmeldung bzw. Link.
grant all on fsp.weekly_report_prefs to service_role;
grant all on fsp.weekly_report_runs to service_role;
grant select on fsp.weekly_report_prefs to authenticated;

alter table fsp.weekly_report_prefs enable row level security;
alter table fsp.weekly_report_runs enable row level security;

create policy "weekly_report_prefs_select_own_or_staff" on fsp.weekly_report_prefs
  for select to authenticated
  using (user_id = (select auth.uid()) or (select fsp_private.is_staff()));
-- weekly_report_runs: keine Policies, nur die Service-Rolle hat Zugriff.
