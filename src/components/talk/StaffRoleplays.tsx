import { getFormatter, getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { getScenario, type Roleplay } from "@/lib/roleplay";
import { RoleplayResult } from "@/components/talk/RoleplayResult";

// Für GWS auf der Kundenseite: beendete Gespräche mit KI-Feedback und Verlauf.
export async function StaffRoleplays({ customerId }: { customerId: string }) {
  const t = await getTranslations("talk");
  const format = await getFormatter();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("roleplays")
    .select("*")
    .eq("user_id", customerId)
    .not("finished_at", "is", null)
    .order("started_at", { ascending: false })
    .limit(20);
  if (error) return null; // Tabelle noch nicht angelegt
  const list = (data ?? []) as Roleplay[];
  const avg = list.length ? Math.round(list.reduce((a, r) => a + (r.score ?? 0), 0) / list.length) : 0;

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold text-primary">{t("staffTitle")}</h2>
        {list.length > 0 && <p className="text-sm text-muted">{t("staffSummary", { count: list.length, avg })}</p>}
      </div>
      {list.length === 0 ? (
        <p className="card text-sm text-muted">{t("staffNone")}</p>
      ) : (
        <ul className="space-y-2">
          {list.map((r) => {
            const s = getScenario(r.scenario);
            return (
              <li key={r.id}>
                <details className="card">
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">
                      {s?.icon} {s?.title ?? r.scenario}
                      <span className="ml-2 text-xs font-normal text-muted">{format.dateTime(new Date(r.started_at), { dateStyle: "medium", timeStyle: "short" })}</span>
                    </span>
                    <span className="badge bg-primary-light text-primary">{t("points", { score: r.score ?? 0 })}</span>
                  </summary>
                  <div className="mt-3">
                    <RoleplayResult roleplay={r} partnerName={s?.partnerName ?? ""} />
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
