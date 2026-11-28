// Wochenbericht: Auswertung einer Kalenderwoche (Montag–Sonntag, deutsche Zeit) pro Kunde.
// Reine Berechnung ohne Datenbank, damit sie leicht nachvollziehbar und testbar bleibt.
// Daten holen: lib/weekly-report-data.ts, E-Mail bauen: lib/weekly-report-mail.ts.

import type { Lesson, LessonKind, Profile } from "@/lib/types";
import { computeReadiness, type Readiness } from "@/lib/readiness";
import { addDays, localParts, type StudyPlan } from "@/lib/study";
import { summarize, type Exam, type ExamAttempt } from "@/lib/exam";

export const REPORT_TZ = "Europe/Berlin";
// Versand: montags ab 7 Uhr; wer Montag verpasst wurde (Server aus), bekommt den Bericht noch am Dienstag.
export const SEND_HOUR = 7;
// Wer so lange gar nicht mehr gelernt hat, bekommt keinen Wochenbericht mehr (GWS sieht ihn weiter in der Übersicht).
export const DORMANT_DAYS = 56;
const WEAK_PERCENT = 70;
const MANY_MISTAKES = 10;
const WEAK_CRITERION = 3; // Ø unter 3 von 5 Punkten

export interface ReportWeek {
  /** Montag der Berichtswoche (YYYY-MM-DD) */
  start: string;
  /** Sonntag der Berichtswoche */
  end: string;
  /** Montag der laufenden Woche = Kennung des Versands */
  sendWeek: string;
}

// Berichtswoche = die letzte abgeschlossene Woche vor "now" (deutsche Zeit).
export function reportWeekFor(now = new Date()): ReportWeek {
  const p = localParts(REPORT_TZ, now);
  const sendWeek = addDays(p.date, -(p.weekday - 1));
  return { start: addDays(sendWeek, -7), end: addDays(sendWeek, -1), sendWeek };
}

export function inSendWindow(now = new Date()) {
  const p = localParts(REPORT_TZ, now);
  return (p.weekday === 1 && p.hour >= SEND_HOUR) || p.weekday === 2;
}

/** Kalendertag (deutsche Zeit) eines Zeitstempels */
export const dayOf = (ts: string) => localParts(REPORT_TZ, new Date(ts)).date;
const inRange = (day: string, from: string, to: string) => day >= from && day <= to;
const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

// ---------------------------------------------------------------------------------------------
// Eingangsdaten (so, wie sie aus der Datenbank kommen)

export interface WeekData {
  week: ReportWeek;
  profiles: (Profile & { created_at: string })[];
  prefs: { user_id: string; enabled: boolean; token: string; last_sent_week: string | null }[];
  lessons: Lesson[]; // nur veröffentlichte Lektionen veröffentlichter Module
  examLessons: Lesson[]; // Prüfungsteile (veröffentlichte Lektionen der Prüfungsmodule)
  exams: Exam[];
  progress: { user_id: string; lesson_id: string; score: number; max_score: number; completed_at: string }[];
  submissions: { user_id: string; lesson_id: string; feedback: string | null; created_at: string }[];
  activity: { user_id: string; day: string; seconds: number; lessons: number; cards: number }[];
  plans: Pick<StudyPlan, "user_id" | "daily_minutes" | "days">[];
  attempts: Pick<ExamAttempt, "id" | "user_id" | "exam_id" | "finished_at" | "answers" | "staff_points" | "reviewed_at">[];
  roleplays: { user_id: string; score: number | null; feedback: { criteria?: { key: string; score: number }[] } | null; finished_at: string }[];
  reports: { user_id: string; score: number | null; feedback: { criteria?: { key: string; score: number }[] } | null; corrected_at: string }[];
  mistakes: { user_id: string; mastered_at: string | null; created_at: string }[];
  unreadMessages: { customer_id: string; sender_id: string }[];
}

// ---------------------------------------------------------------------------------------------
// Ergebnis pro Kunde

export type Issue =
  | { key: "noActivity" }
  | { key: "belowGoal"; minutes: number; goal: number }
  | { key: "weakLesson"; lessonId: string; title: string; titleEn: string; percent: number }
  | { key: "partMissing"; parts: LessonKind[] }
  | { key: "weakCriterion"; area: "talk" | "write"; criterion: string; score: number }
  | { key: "openMistakes"; count: number }
  | { key: "examFailed"; title: string; titleEn: string };

export type Tip =
  | { key: "start"; href: string }
  | { key: "part"; part: LessonKind; href: string }
  | { key: "repeat"; title: string; titleEn: string; href: string }
  | { key: "mistakes"; count: number; href: string }
  | { key: "talk"; href: string }
  | { key: "write"; href: string }
  | { key: "exam"; href: string }
  | { key: "keepGoing"; href: string };

export interface CustomerWeek {
  profile: Profile;
  token: string | null;
  enabled: boolean;
  lastSentWeek: string | null;
  readiness: Readiness;
  minutes: number;
  prevMinutes: number;
  activeDays: number;
  goal: { minutesPerDay: number; plannedDays: number; reachedDays: number } | null;
  lessonsDone: number;
  lessonsAvg: number | null;
  cards: number;
  talks: { count: number; avg: number | null };
  writes: { count: number; avg: number | null };
  mistakes: { open: number; mastered: number; added: number };
  exams: { title: string; titleEn: string; percent: number | null; passed: boolean | null }[];
  openSubmissions: number;
  unreadMessages: number;
  pendingExamReviews: number;
  lastActive: string | null; // Kalendertag
  issues: Issue[];
  tip: Tip;
  /** Bekommt diese Woche eine E-Mail? (sonst Grund) */
  mail: "send" | "disabled" | "neverStarted" | "dormant" | "tooNew";
}

export function buildCustomerWeeks(d: WeekData): CustomerWeek[] {
  const { week } = d;
  const prevStart = addDays(week.start, -7);
  const prevEnd = addDays(week.start, -1);
  const lessonById = new Map(d.lessons.map((l) => [l.id, l]));
  const examById = new Map(d.exams.map((e) => [e.id, e]));
  const prefsBy = new Map(d.prefs.map((p) => [p.user_id, p]));
  const planBy = new Map(d.plans.map((p) => [p.user_id, p]));
  const by = <T extends { user_id: string }>(rows: T[]) => {
    const m = new Map<string, T[]>();
    for (const r of rows) m.set(r.user_id, [...(m.get(r.user_id) ?? []), r]);
    return m;
  };
  const progressBy = by(d.progress);
  const submissionsBy = by(d.submissions);
  const activityBy = by(d.activity);
  const attemptsBy = by(d.attempts);
  const roleplaysBy = by(d.roleplays);
  const reportsBy = by(d.reports);
  const mistakesBy = by(d.mistakes);

  return d.profiles
    .filter((p) => p.role === "customer")
    .map((profile) => {
      const id = profile.id;
      // Nur, was bis Sonntagabend passiert ist (der Bericht kann auch erst am Dienstag rausgehen).
      const progress = (progressBy.get(id) ?? []).filter((p) => dayOf(p.completed_at) <= week.end);
      const submissions = (submissionsBy.get(id) ?? []).filter((s) => dayOf(s.created_at) <= week.end);
      const activity = activityBy.get(id) ?? [];
      const readiness = computeReadiness(d.lessons, progress, submissions, new Date(`${addDays(week.end, 1)}T00:00:00Z`));

      const weekActivity = activity.filter((a) => inRange(a.day, week.start, week.end));
      const seconds = weekActivity.reduce((s, a) => s + a.seconds, 0);
      const prevSeconds = activity.filter((a) => inRange(a.day, prevStart, prevEnd)).reduce((s, a) => s + a.seconds, 0);
      const activeDays = weekActivity.filter((a) => a.seconds > 0 || a.lessons > 0 || a.cards > 0).length;
      const cards = weekActivity.reduce((s, a) => s + a.cards, 0);

      const plan = planBy.get(id);
      let goal: CustomerWeek["goal"] = null;
      if (plan) {
        const plannedDays = Array.from({ length: 7 }, (_, i) => i + 1).filter((wd) => plan.days.includes(wd)).length;
        const reachedDays = weekActivity.filter((a) => a.seconds >= plan.daily_minutes * 60).length;
        goal = { minutesPerDay: plan.daily_minutes, plannedDays, reachedDays };
      }

      const weekProgress = progress.filter((p) => inRange(dayOf(p.completed_at), week.start, week.end));
      const lessonsAvg = avg(weekProgress.filter((p) => p.max_score > 0).map((p) => (p.score / p.max_score) * 100));

      const talks = (roleplaysBy.get(id) ?? []).filter((r) => inRange(dayOf(r.finished_at), week.start, week.end));
      const writes = (reportsBy.get(id) ?? []).filter((r) => inRange(dayOf(r.corrected_at), week.start, week.end));

      const mistakes = mistakesBy.get(id) ?? [];
      const mistakeStats = {
        open: mistakes.filter((m) => !m.mastered_at).length,
        mastered: mistakes.filter((m) => m.mastered_at && inRange(dayOf(m.mastered_at), week.start, week.end)).length,
        added: mistakes.filter((m) => inRange(dayOf(m.created_at), week.start, week.end)).length,
      };

      const attempts = attemptsBy.get(id) ?? [];
      const summaries = attempts.map((a) => {
        const exam = examById.get(a.exam_id);
        const parts = exam ? d.examLessons.filter((l) => l.module_id === exam.module_id) : [];
        return { a, exam, s: exam ? summarize(a, parts, exam.pass_percent) : null };
      });
      const exams = summaries
        .filter(({ a, exam }) => exam && a.finished_at && inRange(dayOf(a.finished_at), week.start, week.end))
        .map(({ exam, s }) => ({
          title: exam!.title_de,
          titleEn: exam!.title_en || exam!.title_de,
          percent: s?.total.percent ?? null,
          passed: s?.passed ?? null,
        }));
      const pendingExamReviews = summaries.filter(({ a, s }) => a.finished_at && !a.reviewed_at && s?.pending).length;

      const lastDays = [
        readiness.lastActivity ? dayOf(readiness.lastActivity) : null,
        ...activity.filter((a) => a.seconds > 0 || a.lessons > 0 || a.cards > 0).map((a) => a.day),
        ...talks.map((r) => dayOf(r.finished_at)),
        ...writes.map((r) => dayOf(r.corrected_at)),
      ].filter((x): x is string => x !== null && x <= week.end);
      const lastActive = lastDays.reduce<string | null>((acc, x) => (!acc || x > acc ? x : acc), null);

      // --- Wo hakt es? -----------------------------------------------------------------------
      const issues: Issue[] = [];
      const minutes = Math.round(seconds / 60);
      const active = activeDays > 0 || weekProgress.length > 0 || talks.length > 0 || writes.length > 0;
      if (!active) issues.push({ key: "noActivity" });
      else if (goal && goal.plannedDays > 0 && minutes < goal.minutesPerDay * goal.plannedDays) {
        issues.push({ key: "belowGoal", minutes, goal: goal.minutesPerDay * goal.plannedDays });
      }

      for (const e of exams) if (e.passed === false) issues.push({ key: "examFailed", title: e.title, titleEn: e.titleEn });

      const missing = readiness.parts.filter((p) => p.total > 0 && p.done === 0).map((p) => p.kind);
      if (missing.length) issues.push({ key: "partMissing", parts: missing });

      const best = new Map<string, number>();
      for (const p of progress) {
        if (p.max_score <= 0 || !lessonById.has(p.lesson_id)) continue;
        best.set(p.lesson_id, Math.max(best.get(p.lesson_id) ?? 0, Math.round((p.score / p.max_score) * 100)));
      }
      const weak = [...best.entries()]
        .filter(([, pct]) => pct < WEAK_PERCENT)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 2)
        .map(([lessonId, percent]) => {
          const l = lessonById.get(lessonId)!;
          return { lessonId, title: l.title_de, titleEn: l.title_en || l.title_de, percent };
        });
      for (const w of weak) issues.push({ key: "weakLesson", ...w });

      const weakCriterion = weakestCriterion(talks, "talk") ?? weakestCriterion(writes, "write");
      if (weakCriterion) issues.push({ key: "weakCriterion", ...weakCriterion });

      if (mistakeStats.open >= MANY_MISTAKES) issues.push({ key: "openMistakes", count: mistakeStats.open });

      // --- Tipp für die neue Woche -----------------------------------------------------------
      let tip: Tip;
      if (!active) tip = { key: "start", href: "/app/plan" };
      else if (missing.length) tip = { key: "part", part: missing[0], href: "/app" };
      else if (weak.length) tip = { key: "repeat", title: weak[0].title, titleEn: weak[0].titleEn, href: `/app/lesson/${weak[0].lessonId}` };
      else if (mistakeStats.open >= 5) tip = { key: "mistakes", count: mistakeStats.open, href: "/app/mistakes" };
      else if (weakCriterion?.area === "write") tip = { key: "write", href: "/app/write" };
      else if (weakCriterion?.area === "talk" || talks.length === 0) tip = { key: "talk", href: "/app/talk" };
      else if (writes.length === 0) tip = { key: "write", href: "/app/write" };
      else if (readiness.status === "ready" && exams.length === 0) tip = { key: "exam", href: "/app/exam" };
      else tip = { key: "keepGoing", href: "/app/plan" };

      const pref = prefsBy.get(id);
      const enabled = pref?.enabled ?? true;
      let mail: CustomerWeek["mail"] = "send";
      if (!enabled) mail = "disabled";
      else if (dayOf(profile.created_at) > week.end) mail = "tooNew";
      else if (!lastActive) mail = "neverStarted";
      else if (lastActive < addDays(week.end, -DORMANT_DAYS)) mail = "dormant";

      return {
        profile,
        token: pref?.token ?? null,
        enabled,
        lastSentWeek: pref?.last_sent_week ?? null,
        readiness,
        minutes,
        prevMinutes: Math.round(prevSeconds / 60),
        activeDays,
        goal,
        lessonsDone: weekProgress.length,
        lessonsAvg,
        cards,
        talks: { count: talks.length, avg: avg(talks.map((r) => r.score).filter((s): s is number => s !== null)) },
        writes: { count: writes.length, avg: avg(writes.map((r) => r.score).filter((s): s is number => s !== null)) },
        mistakes: mistakeStats,
        exams,
        openSubmissions: (submissionsBy.get(id) ?? []).filter((s) => !s.feedback).length,
        unreadMessages: d.unreadMessages.filter((m) => m.customer_id === id && m.sender_id === id).length,
        pendingExamReviews,
        lastActive,
        issues: issues.slice(0, 5),
        tip,
        mail,
      };
    });
}

// Schwächstes Bewertungskriterium der KI-Rückmeldungen dieser Woche (Ø unter 3 von 5).
function weakestCriterion(rows: { feedback: { criteria?: { key: string; score: number }[] } | null }[], area: "talk" | "write") {
  const sums = new Map<string, number[]>();
  for (const r of rows) for (const c of r.feedback?.criteria ?? []) sums.set(c.key, [...(sums.get(c.key) ?? []), c.score]);
  let worst: { area: "talk" | "write"; criterion: string; score: number } | null = null;
  for (const [criterion, xs] of sums) {
    const score = Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10;
    if (score < WEAK_CRITERION && (!worst || score < worst.score)) worst = { area, criterion, score };
  }
  return worst;
}

// Reihenfolge in der GWS-Übersicht: wer Hilfe braucht, steht oben.
const STATUS_ORDER = { behind: 0, inactive: 1, onTrack: 2, ready: 3 } as const;
export function needsAttention(c: CustomerWeek) {
  return c.readiness.status === "behind" || c.readiness.status === "inactive" || c.issues.some((i) => i.key === "noActivity" || i.key === "examFailed");
}
export function sortForStaff(rows: CustomerWeek[]) {
  return [...rows].sort(
    (a, b) =>
      Number(needsAttention(b)) - Number(needsAttention(a)) ||
      STATUS_ORDER[a.readiness.status] - STATUS_ORDER[b.readiness.status] ||
      `${a.profile.last_name} ${a.profile.first_name}`.localeCompare(`${b.profile.last_name} ${b.profile.first_name}`, "de"),
  );
}
