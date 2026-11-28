#!/usr/bin/env bash
# Richtet die zeitgesteuerten Aufrufe der App auf dem VPS ein. Läuft automatisch bei jedem Update
# (scripts/deploy.sh), darf beliebig oft laufen und ändert nur die eigenen crontab-Einträge.
#   - Wochenbericht per E-Mail: stündlich montags und dienstags (verschickt wird nur einmal pro Woche)
#   - Lern-Erinnerungen: alle 15 Minuten (nur, falls noch kein Eintrag dafür existiert)
#   - Erinnerungen an gebuchte Live-Termine: alle 15 Minuten
# Fehlt in .env.local das CRON_SECRET (Passwort für diese Aufrufe), wird es hier erzeugt.
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
ENV_FILE="$APP_DIR/.env.local"
APP_PORT="${APP_PORT:-3010}"
LOG_DIR="${BACKUP_DIR:-/var/backups/gws}"

if ! command -v crontab >/dev/null 2>&1; then
  echo "    crontab ist nicht installiert, zeitgesteuerte Aufrufe übersprungen."
  exit 0
fi
if [ ! -f "$ENV_FILE" ]; then echo "FEHLER: $ENV_FILE fehlt."; exit 1; fi

# 1. CRON_SECRET anlegen, falls es fehlt oder leer ist
if ! grep -qE '^CRON_SECRET=.+' "$ENV_FILE"; then
  secret="$(openssl rand -hex 32 2>/dev/null || node -e 'console.log(require("crypto").randomBytes(32).toString("hex"))')"
  sed -i '/^CRON_SECRET=/d' "$ENV_FILE"
  [ -n "$(tail -c1 "$ENV_FILE")" ] && echo >> "$ENV_FILE"
  echo "CRON_SECRET=$secret" >> "$ENV_FILE"
  echo "    CRON_SECRET in .env.local angelegt."
fi

mkdir -p "$LOG_DIR"
chmod 700 "$LOG_DIR"

AUTH="-H \"Authorization: Bearer \$(grep ^CRON_SECRET= $ENV_FILE | cut -d= -f2-)\""
BASE="http://127.0.0.1:$APP_PORT/api/cron"
WEEKLY_LINE="7 * * * 1,2 curl -sS -m 600 $AUTH $BASE/weekly-report >> $LOG_DIR/weekly-report.log 2>&1; echo >> $LOG_DIR/weekly-report.log # gws-weekly-report"
LIVE_LINE="2-59/15 * * * * curl -fsS -m 300 $AUTH $BASE/live-reminders > /dev/null 2>&1 # gws-live-reminders"
REMIND_LINE="*/15 * * * * curl -fsS -m 300 $AUTH $BASE/study-reminders > /dev/null 2>&1 # gws-study-reminders"

current="$(crontab -l 2>/dev/null || true)"
{
  printf '%s\n' "$current" | grep -v -e '# gws-weekly-report$' -e '# gws-live-reminders$' -e '^$' || true
  echo "$WEEKLY_LINE"
  echo "$LIVE_LINE"
  if ! printf '%s\n' "$current" | grep -q 'study-reminders'; then echo "$REMIND_LINE"; fi
} | crontab -

echo "    Zeitgesteuerte Aufrufe eingerichtet (Wochenbericht, Lern-Erinnerungen, Live-Termine)."
