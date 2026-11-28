import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Wochenbericht per Link aus der E-Mail abbestellen (ohne Anmeldung). true = Link gültig.
export async function unsubscribeByToken(token: string | null | undefined): Promise<boolean> {
  if (!token || !UUID.test(token)) return false;
  const { data, error } = await createAdminClient()
    .from("weekly_report_prefs")
    .update({ enabled: false })
    .eq("token", token)
    .select("user_id")
    .maybeSingle();
  if (error) console.error("Wochenbericht abbestellen fehlgeschlagen", error);
  return Boolean(data);
}

export async function isValidToken(token: string | null | undefined): Promise<boolean> {
  if (!token || !UUID.test(token)) return false;
  const { data } = await createAdminClient().from("weekly_report_prefs").select("user_id").eq("token", token).maybeSingle();
  return Boolean(data);
}

export async function getWeeklyReportEnabled(userId: string): Promise<boolean> {
  const { data } = await createAdminClient().from("weekly_report_prefs").select("enabled").eq("user_id", userId).maybeSingle();
  return (data as { enabled: boolean } | null)?.enabled ?? true;
}

export async function setWeeklyReportEnabled(userId: string, enabled: boolean) {
  const { error } = await createAdminClient()
    .from("weekly_report_prefs")
    .upsert({ user_id: userId, enabled }, { onConflict: "user_id" });
  return !error;
}
