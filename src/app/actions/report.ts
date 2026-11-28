"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { aiConfigured, reportFeedback } from "@/lib/report-ai";
import { correctionQuestion, hashText } from "@/lib/mistakes";
import {
  MAX_REPORT_CHARS,
  MAX_REPORTS_PER_DAY,
  MIN_WORDS_FOR_FEEDBACK,
  PENDING_TIMEOUT_MS,
  countWords,
  getWritingTask,
  totalScore,
  type Report,
} from "@/lib/report";

// Schreibtraining. Gespeichert wird nur über den Server (Secret Key), damit Text und Bewertung
// nicht im Browser verändert werden können. Die KI-Korrektur läuft nach der Antwort im Hintergrund
// (sie dauert oft länger als eine Minute); die Ergebnisseite lädt sich bis dahin selbst neu.

type ErrorCode = "noAi" | "limit" | "tooLong" | "tooShort" | "save";

const REPORT_PROMPT = "Aus deinem Bericht – welche Form ist richtig?";

const submitSchema = z.object({
  task: z.string(),
  text: z.string(),
  /** Schreibzeit in Sekunden (aus dem Browser, wird begrenzt). */
  seconds: z.number().int().min(0).optional(),
  revisionOf: z.string().uuid().optional(),
});

export async function submitReport(input: z.input<typeof submitSchema>): Promise<{ ok: true; id: string } | { ok: false; error: ErrorCode }> {
  const profile = await requireCustomer();
  const v = submitSchema.parse(input);
  const task = getWritingTask(v.task);
  if (!task) return { ok: false, error: "save" };
  const text = v.text.replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length > MAX_REPORT_CHARS) return { ok: false, error: "tooLong" };
  const words = countWords(text);
  if (words < MIN_WORDS_FOR_FEEDBACK) return { ok: false, error: "tooShort" };
  if (!aiConfigured() || !hasAdminKey()) return { ok: false, error: "noAi" };

  const admin = createAdminClient();
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await admin.from("reports").select("id", { count: "exact", head: true }).eq("user_id", profile.id).gte("submitted_at", since);
  if ((count ?? 0) >= MAX_REPORTS_PER_DAY) return { ok: false, error: "limit" };

  // Schreibzeit aus dem Browser höchstens 3 Stunden anrechnen.
  const nowMs = Date.now();
  const startedAt = new Date(nowMs - Math.min(v.seconds ?? 0, 3 * 60 * 60) * 1000).toISOString();

  // Überarbeitung nur zu einem eigenen Text desselben Fallbeispiels.
  let revisionOf: string | null = null;
  if (v.revisionOf) {
    const { data } = await admin.from("reports").select("id").eq("id", v.revisionOf).eq("user_id", profile.id).eq("task", task.slug).maybeSingle();
    revisionOf = data?.id ?? null;
  }

  const { data, error } = await admin
    .from("reports")
    .insert({ user_id: profile.id, task: task.slug, text, word_count: words, revision_of: revisionOf, started_at: startedAt, submitted_at: new Date(nowMs).toISOString(), queued_at: new Date(nowMs).toISOString() })
    .select("id")
    .single();
  if (error || !data) return { ok: false, error: "save" };

  after(() => correctReport(data.id, profile.id));
  revalidatePath("/app/write");
  return { ok: true, id: data.id };
}

// KI-Korrektur ausführen und speichern. Läuft im Hintergrund.
async function correctReport(id: string, userId: string) {
  const admin = createAdminClient();
  const { data } = await admin.from("reports").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  const report = data as Report | null;
  if (!report || report.status === "done") return;
  const task = getWritingTask(report.task);
  const feedback = task ? await reportFeedback(task, report.text) : null;
  if (!feedback) {
    await admin.from("reports").update({ status: "failed" }).eq("id", id).eq("user_id", userId);
    return;
  }
  const { error } = await admin
    .from("reports")
    .update({ status: "done", feedback, score: totalScore(feedback.criteria), corrected_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", userId);
  if (error) {
    await admin.from("reports").update({ status: "failed" }).eq("id", id).eq("user_id", userId);
    return;
  }

  // Korrekturen in den Fehlertrainer übernehmen. Fehler hier dürfen das Feedback nicht verhindern.
  try {
    const seen = new Set<string>();
    const rows = feedback.corrections
      .map((c) => ({ wrong: c.wrong.trim(), right: c.right.trim(), explanation: c.explanation.trim() || undefined }))
      .filter((c) => c.wrong && c.right && c.wrong !== c.right && c.wrong.length <= 160 && c.right.length <= 160)
      .map((c) => ({
        user_id: userId,
        item_key: `r:${id}:${hashText(`${c.wrong}→${c.right}`)}`,
        source: "writing",
        question: correctionQuestion(c, REPORT_PROMPT),
      }))
      .filter((r) => !seen.has(r.item_key) && seen.add(r.item_key));
    if (rows.length) await admin.from("mistakes").upsert(rows, { onConflict: "user_id,item_key", ignoreDuplicates: true });
  } catch (e) {
    console.error("Fehlertrainer: Korrekturen aus dem Schreibtraining konnten nicht übernommen werden", e);
  }
}

// Korrektur erneut anstoßen, wenn sie fehlgeschlagen ist oder hängen geblieben ist.
export async function retryReport(formData: FormData) {
  const profile = await requireCustomer();
  const id = z.string().uuid().parse(formData.get("id"));
  const admin = createAdminClient();
  const { data } = await admin.from("reports").select("id, status, queued_at").eq("id", id).eq("user_id", profile.id).maybeSingle();
  if (!data) redirect("/app/write");
  const stuck = data.status === "pending" && Date.now() - Date.parse(data.queued_at) > PENDING_TIMEOUT_MS;
  if ((data.status === "failed" || stuck) && aiConfigured()) {
    await admin.from("reports").update({ status: "pending", queued_at: new Date().toISOString() }).eq("id", id).eq("user_id", profile.id);
    after(() => correctReport(id, profile.id));
  }
  redirect(`/app/write/${id}`);
}

export async function deleteReport(formData: FormData) {
  await requireCustomer();
  const id = z.string().uuid().parse(formData.get("id"));
  const supabase = await createClient();
  await supabase.from("reports").delete().eq("id", id);
  revalidatePath("/app/write");
  redirect("/app/write");
}
