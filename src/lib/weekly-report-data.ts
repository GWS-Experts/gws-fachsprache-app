import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { addDays } from "@/lib/study";
import type { Lesson } from "@/lib/types";
import type { Exam } from "@/lib/exam";
import { buildCustomerWeeks, type CustomerWeek, type ReportWeek, type WeekData } from "@/lib/weekly-report";

// Holt alle Daten für den Wochenbericht mit dem Server-Schlüssel (umgeht RLS).
// Nur im Cron-Aufruf und auf GWS-Seiten verwenden, nachdem die Berechtigung geprüft wurde.
// Fehlt eine Tabelle (Migration noch nicht eingespielt), zählt sie einfach als leer.
export async function loadWeekData(week: ReportWeek): Promise<WeekData> {
  const db = createAdminClient();
  // Zeitstempel: großzügig ab dem Vortag laden, genau gefiltert wird nach deutscher Zeit.
  const since = `${addDays(week.start, -8)}T00:00:00Z`;
  // Supabase liefert höchstens 1000 Zeilen pro Abfrage, deshalb seitenweise laden.
  type Query = { range: (from: number, to: number) => PromiseLike<{ data: unknown; error: unknown }> };
  const PAGE = 1000;
  const rows = async <T>(query: Query): Promise<T[]> => {
    const out: T[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await query.range(from, from + PAGE - 1);
      if (error) {
        console.error("Wochenbericht: Abfrage fehlgeschlagen", error);
        break;
      }
      const page = (data as T[] | null) ?? [];
      out.push(...page);
      if (page.length < PAGE) break;
    }
    return out;
  };

  const [profiles, prefs, modules, lessons, exams, progress, submissions, activity, plans, attempts, roleplays, reports, mistakes, unreadMessages] =
    await Promise.all([
      rows<WeekData["profiles"][number]>(db.from("profiles").select("*").order("id")),
      rows<WeekData["prefs"][number]>(db.from("weekly_report_prefs").select("user_id, enabled, token, last_sent_week")),
      rows<{ id: string; published: boolean }>(db.from("modules").select("id, published")),
      rows<Lesson>(db.from("lessons").select("*").eq("published", true).order("sort").order("title_de")),
      rows<Exam>(db.from("exams").select("*")),
      rows<WeekData["progress"][number]>(db.from("progress").select("user_id, lesson_id, score, max_score, completed_at").order("id")),
      rows<WeekData["submissions"][number]>(db.from("submissions").select("user_id, lesson_id, feedback, created_at").order("id")),
      rows<WeekData["activity"][number]>(
        db.from("study_activity").select("user_id, day, seconds, lessons, cards").gte("day", addDays(week.end, -70)).order("user_id").order("day"),
      ),
      rows<WeekData["plans"][number]>(db.from("study_plans").select("user_id, daily_minutes, days")),
      rows<WeekData["attempts"][number]>(
        db.from("exam_attempts").select("id, user_id, exam_id, finished_at, answers, staff_points, reviewed_at").not("finished_at", "is", null),
      ),
      rows<WeekData["roleplays"][number]>(
        db.from("roleplays").select("user_id, score, feedback, finished_at").gte("finished_at", since),
      ),
      rows<WeekData["reports"][number]>(
        db.from("reports").select("user_id, score, feedback, corrected_at").eq("status", "done").gte("corrected_at", since),
      ),
      rows<WeekData["mistakes"][number]>(db.from("mistakes").select("user_id, mastered_at, created_at").order("id")),
      rows<WeekData["unreadMessages"][number]>(db.from("messages").select("customer_id, sender_id").is("read_at", null)),
    ]);

  const examModules = new Set(exams.map((e) => e.module_id));
  const publishedModules = new Set(modules.filter((m) => m.published).map((m) => m.id));
  return {
    week,
    profiles,
    prefs,
    // Lernstoff = veröffentlichte Lektionen veröffentlichter Module (wie auf der Kundenübersicht)
    lessons: lessons.filter((l) => publishedModules.has(l.module_id) && !examModules.has(l.module_id)),
    examLessons: lessons.filter((l) => examModules.has(l.module_id)),
    exams,
    progress,
    submissions,
    activity,
    plans,
    attempts,
    roleplays,
    reports,
    mistakes,
    unreadMessages,
  };
}

export async function loadCustomerWeeks(week: ReportWeek): Promise<CustomerWeek[]> {
  return buildCustomerWeeks(await loadWeekData(week));
}

// Legt für jeden Kunden ohne Einstellung eine an (eingeschaltet, mit Abbestellen-Schlüssel).
export async function ensurePrefs(userIds: string[]) {
  if (!userIds.length) return;
  const db = createAdminClient();
  const { error } = await db
    .from("weekly_report_prefs")
    .upsert(userIds.map((user_id) => ({ user_id })), { onConflict: "user_id", ignoreDuplicates: true });
  if (error) throw new Error(`weekly_report_prefs: ${error.message}`);
}
