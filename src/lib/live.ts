// Live-Termine (Sprechtraining mit GWS): Typen, Regeln und Zeit-Hilfen. Läuft auf Server und im Browser.

export const LIVE_TIMEZONE = "Europe/Berlin";

/** Höchstzahl gleichzeitig offener (zukünftiger) Buchungen pro Kunde. */
export const MAX_OPEN_BOOKINGS = 2;
/** Buchen ist bis so viele Minuten vor Beginn möglich. */
export const BOOK_UNTIL_MIN = 60;
/** Kostenlos stornieren bis so viele Stunden vor Beginn; danach bitte per Nachricht an GWS. */
export const CANCEL_UNTIL_HOURS = 24;
/** Termine werden höchstens so weit im Voraus angezeigt. */
export const SHOW_DAYS_AHEAD = 60;

export const DURATION_OPTIONS = [15, 20, 30, 45, 60, 90];

export interface LiveSlot {
  id: string;
  starts_at: string;
  duration_min: number;
  title: string;
  note: string;
  meeting_url: string;
  created_by: string | null;
  cancelled_at: string | null;
  cancel_reason: string;
  created_at: string;
}

export interface LiveBooking {
  id: string;
  slot_id: string;
  user_id: string;
  customer_note: string;
  booked_at: string;
  cancelled_at: string | null;
  cancelled_by: "customer" | "staff" | null;
  reminded_day_at: string | null;
  reminded_soon_at: string | null;
}

export const endsAt = (slot: Pick<LiveSlot, "starts_at" | "duration_min">) => new Date(new Date(slot.starts_at).getTime() + slot.duration_min * 60_000);

export function canBook(slot: Pick<LiveSlot, "starts_at" | "cancelled_at">, now = new Date()) {
  return !slot.cancelled_at && new Date(slot.starts_at).getTime() - now.getTime() >= BOOK_UNTIL_MIN * 60_000;
}

export function canCancel(slot: Pick<LiveSlot, "starts_at">, now = new Date()) {
  return new Date(slot.starts_at).getTime() - now.getTime() >= CANCEL_UNTIL_HOURS * 3600_000;
}

/** Läuft gerade oder beginnt in den nächsten 15 Minuten (dann wird der Online-Link hervorgehoben). */
export function isJoinable(slot: Pick<LiveSlot, "starts_at" | "duration_min">, now = new Date()) {
  const start = new Date(slot.starts_at).getTime();
  return now.getTime() >= start - 15 * 60_000 && now.getTime() <= endsAt(slot).getTime();
}

/** Nur http(s)-Links zulassen. */
export function safeUrl(url: string) {
  const u = url.trim();
  if (!u) return "";
  try {
    const parsed = new URL(u);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

// Versatz einer Zeitzone zu UTC in Minuten zum Zeitpunkt `at` (z. B. Berlin im Winter: 60).
function offsetMinutes(at: Date, timeZone: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
      .formatToParts(at)
      .map((x) => [x.type, x.value]),
  );
  const asUtc = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour) % 24, Number(p.minute), Number(p.second));
  return Math.round((asUtc - at.getTime()) / 60_000);
}

/**
 * Wandelt Datum (YYYY-MM-DD) und Uhrzeit (HH:MM) in deutscher Zeit in einen UTC-Zeitpunkt um.
 * Berücksichtigt Sommer- und Winterzeit. Gibt null bei ungültiger Eingabe zurück.
 */
export function berlinToDate(date: string, time: string, timeZone = LIVE_TIMEZONE): Date | null {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})$/.exec(time);
  if (!d || !t) return null;
  const [y, mo, da, h, mi] = [Number(d[1]), Number(d[2]), Number(d[3]), Number(t[1]), Number(t[2])];
  if (mo < 1 || mo > 12 || da < 1 || da > 31 || h > 23 || mi > 59) return null;
  const naive = Date.UTC(y, mo - 1, da, h, mi);
  if (new Date(naive).getUTCDate() !== da) return null; // z. B. 31.02.
  let guess = naive - offsetMinutes(new Date(naive), timeZone) * 60_000;
  guess = naive - offsetMinutes(new Date(guess), timeZone) * 60_000;
  return new Date(guess);
}

/** Datum (YYYY-MM-DD) eines Zeitpunkts in deutscher Zeit, z. B. zum Gruppieren nach Tagen. */
export function berlinDay(at: Date | string, timeZone = LIVE_TIMEZONE) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(at)).map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}`;
}

/** Datum plus n Tage (YYYY-MM-DD). */
export function addDaysIso(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Zweite Zeitzone, die überall mit angezeigt wird (Kunden aus Indien). */
export const INDIA_TIMEZONE = "Asia/Kolkata";

const intlLocale = (locale: "de" | "en") => (locale === "en" ? "en-GB" : "de-DE");

/** Uhrzeit von–bis in einer Zeitzone, z. B. "14:00–14:30". */
export function timeRange(slot: Pick<LiveSlot, "starts_at" | "duration_min">, timeZone: string, locale: "de" | "en") {
  const fmt = new Intl.DateTimeFormat(intlLocale(locale), { timeZone, hour: "2-digit", minute: "2-digit" });
  return `${fmt.format(new Date(slot.starts_at))}–${fmt.format(endsAt(slot))}`;
}

/**
 * Indische Uhrzeit eines Termins, z. B. "18:30–19:00 Uhr indische Zeit". Fällt der Beginn in Indien auf
 * einen anderen Kalendertag als in Deutschland, steht das Datum dabei ("Mi., 2. Dez., 00:30–01:00 …").
 */
export function indiaTime(slot: Pick<LiveSlot, "starts_at" | "duration_min">, locale: "de" | "en") {
  const range = timeRange(slot, INDIA_TIMEZONE, locale);
  const otherDay = berlinDay(slot.starts_at) !== berlinDay(slot.starts_at, INDIA_TIMEZONE);
  const day = otherDay
    ? new Intl.DateTimeFormat(intlLocale(locale), { timeZone: INDIA_TIMEZONE, weekday: "short", day: "numeric", month: "short" }).format(new Date(slot.starts_at)) + ", "
    : "";
  return locale === "en" ? `${day}${range} India time` : `${day}${range} Uhr indische Zeit`;
}

/** Deutsche Uhrzeit eines Termins, z. B. "14:00–14:30 Uhr deutsche Zeit". */
export function germanTime(slot: Pick<LiveSlot, "starts_at" | "duration_min">, locale: "de" | "en") {
  const range = timeRange(slot, LIVE_TIMEZONE, locale);
  return locale === "en" ? `${range} German time` : `${range} Uhr deutsche Zeit`;
}

/**
 * Termin lesbar in deutscher und indischer Zeit, z. B.
 * "Di., 1. Dez. 2026, 14:00–14:30 Uhr deutsche Zeit / 18:30–19:00 Uhr indische Zeit".
 */
export function formatSlot(slot: Pick<LiveSlot, "starts_at" | "duration_min">, locale: "de" | "en") {
  const day = new Intl.DateTimeFormat(intlLocale(locale), { timeZone: LIVE_TIMEZONE, weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(
    new Date(slot.starts_at),
  );
  return `${day}, ${germanTime(slot, locale)} / ${indiaTime(slot, locale)}`;
}

// Kalenderdatei (.ics) ----------------------------------------------------------

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");

// Zeilen über 75 Zeichen nach RFC 5545 umbrechen.
function fold(line: string) {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = " " + rest.slice(74);
  }
  out.push(rest);
  return out.join("\r\n");
}

export interface IcsEvent {
  uid: string;
  start: Date;
  end: Date;
  summary: string;
  description?: string;
  location?: string;
  url?: string;
  cancelled?: boolean;
  sequence?: number;
}

/** Erzeugt eine Kalenderdatei mit einem Termin (für E-Mail-Anhang oder Download). */
export function buildIcs(ev: IcsEvent) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GWS language GmbH//Fachsprache Training//DE",
    "CALSCALE:GREGORIAN",
    `METHOD:${ev.cancelled ? "CANCEL" : "PUBLISH"}`,
    "BEGIN:VEVENT",
    `UID:${ev.uid}`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(ev.start)}`,
    `DTEND:${icsDate(ev.end)}`,
    `SEQUENCE:${ev.sequence ?? 0}`,
    `SUMMARY:${icsText(ev.summary)}`,
    ...(ev.description ? [`DESCRIPTION:${icsText(ev.description)}`] : []),
    ...(ev.location ? [`LOCATION:${icsText(ev.location)}`] : []),
    ...(ev.url ? [`URL:${ev.url}`] : []),
    `STATUS:${ev.cancelled ? "CANCELLED" : "CONFIRMED"}`,
    ...(ev.cancelled
      ? []
      : ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Erinnerung", "TRIGGER:-PT30M", "END:VALARM"]),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
