"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminKey } from "@/lib/supabase/admin";
import { aiConfigured, partnerReply, roleplayFeedback } from "@/lib/roleplay-ai";
import { correctionQuestion, hashText } from "@/lib/mistakes";
import {
  MAX_LEARNER_TURNS,
  MAX_ROLEPLAYS_PER_DAY,
  MAX_TURN_CHARS,
  MIN_LEARNER_TURNS_FOR_FEEDBACK,
  getScenario,
  learnerTurns,
  totalScore,
  type Roleplay,
  type RoleplayTurn,
} from "@/lib/roleplay";

// KI-Gesprächspartner. Gespeichert wird nur über den Server (Secret Key), damit Verlauf und
// Bewertung nicht im Browser verändert werden können. Jede Aktion prüft vorher, wem das Gespräch gehört.

type ErrorCode = "noAi" | "limit" | "tooLong" | "empty" | "finished" | "maxTurns" | "tooShort" | "ai" | "save";

const TALK_PROMPT = "Aus deinem Gespräch – welche Form ist richtig?";
const now = () => new Date().toISOString();

async function loadOwn(id: string, userId: string) {
  const { data } = await createAdminClient().from("roleplays").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  return (data as Roleplay | null) ?? null;
}

export async function startRoleplay(formData: FormData) {
  const profile = await requireCustomer();
  const scenario = getScenario(String(formData.get("scenario") ?? ""));
  if (!scenario) redirect("/app/talk");
  if (!aiConfigured() || !hasAdminKey()) redirect("/app/talk?error=noAi");

  const admin = createAdminClient();
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await admin.from("roleplays").select("id", { count: "exact", head: true }).eq("user_id", profile.id).gte("started_at", since);
  if ((count ?? 0) >= MAX_ROLEPLAYS_PER_DAY) redirect("/app/talk?error=limit");

  const turns: RoleplayTurn[] = [{ role: "partner", text: scenario.opening, at: now() }];
  const { data, error } = await admin
    .from("roleplays")
    .insert({ user_id: profile.id, scenario: scenario.slug, turns })
    .select("id")
    .single();
  if (error || !data) redirect("/app/talk?error=save");
  redirect(`/app/talk/${data.id}`);
}

const turnSchema = z.object({ id: z.string().uuid(), text: z.string() });

export async function sendRoleplayTurn(input: z.input<typeof turnSchema>): Promise<{ ok: true; reply: string } | { ok: false; error: ErrorCode }> {
  const profile = await requireCustomer();
  const v = turnSchema.parse(input);
  const text = v.text.replace(/\s+/g, " ").trim();
  if (!text) return { ok: false, error: "empty" };
  if (text.length > MAX_TURN_CHARS) return { ok: false, error: "tooLong" };
  if (!aiConfigured() || !hasAdminKey()) return { ok: false, error: "noAi" };

  const rp = await loadOwn(v.id, profile.id);
  if (!rp) return { ok: false, error: "save" };
  if (rp.finished_at) return { ok: false, error: "finished" };
  if (learnerTurns(rp.turns) >= MAX_LEARNER_TURNS) return { ok: false, error: "maxTurns" };
  const scenario = getScenario(rp.scenario);
  if (!scenario) return { ok: false, error: "save" };

  const turns: RoleplayTurn[] = [...rp.turns, { role: "learner", text, at: now() }];
  const reply = await partnerReply(scenario, turns);
  if (!reply) return { ok: false, error: "ai" };
  turns.push({ role: "partner", text: reply, at: now() });

  const { error } = await createAdminClient().from("roleplays").update({ turns }).eq("id", rp.id).eq("user_id", profile.id).is("finished_at", null);
  if (error) return { ok: false, error: "save" };
  return { ok: true, reply };
}

export async function finishRoleplay(id: string): Promise<{ ok: true } | { ok: false; error: ErrorCode }> {
  const profile = await requireCustomer();
  const rid = z.string().uuid().parse(id);
  if (!aiConfigured() || !hasAdminKey()) return { ok: false, error: "noAi" };
  const rp = await loadOwn(rid, profile.id);
  if (!rp) return { ok: false, error: "save" };
  if (rp.finished_at) return { ok: true };
  if (learnerTurns(rp.turns) < MIN_LEARNER_TURNS_FOR_FEEDBACK) return { ok: false, error: "tooShort" };
  const scenario = getScenario(rp.scenario);
  if (!scenario) return { ok: false, error: "save" };

  const feedback = await roleplayFeedback(scenario, rp.turns);
  if (!feedback) return { ok: false, error: "ai" };

  const admin = createAdminClient();
  const { error } = await admin
    .from("roleplays")
    .update({ feedback, score: totalScore(feedback.criteria), finished_at: now() })
    .eq("id", rp.id)
    .eq("user_id", profile.id);
  if (error) return { ok: false, error: "save" };

  // Korrekturen in den Fehlertrainer übernehmen. Fehler hier dürfen das Feedback nicht verhindern.
  try {
    const seen = new Set<string>();
    const rows = feedback.corrections
      .map((c) => ({ wrong: c.wrong.trim(), right: c.right.trim(), explanation: c.explanation.trim() || undefined }))
      .filter((c) => c.wrong && c.right && c.wrong !== c.right && c.wrong.length <= 160 && c.right.length <= 160)
      .map((c) => ({
        user_id: profile.id,
        item_key: `t:${rp.id}:${hashText(`${c.wrong}→${c.right}`)}`,
        source: "talk",
        question: correctionQuestion(c, TALK_PROMPT),
      }))
      .filter((r) => !seen.has(r.item_key) && seen.add(r.item_key));
    if (rows.length) await admin.from("mistakes").upsert(rows, { onConflict: "user_id,item_key", ignoreDuplicates: true });
  } catch (e) {
    console.error("Fehlertrainer: Gesprächskorrekturen konnten nicht übernommen werden", e);
  }

  revalidatePath("/app", "layout");
  return { ok: true };
}

export async function deleteRoleplay(formData: FormData) {
  await requireCustomer();
  const id = z.string().uuid().parse(formData.get("id"));
  const supabase = await createClient();
  await supabase.from("roleplays").delete().eq("id", id);
  revalidatePath("/app/talk");
  redirect("/app/talk");
}
