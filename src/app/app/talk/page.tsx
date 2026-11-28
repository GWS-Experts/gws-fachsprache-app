import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { startRoleplay } from "@/app/actions/roleplay";
import { CATEGORY_ORDER, SCENARIOS, getScenario, type Roleplay } from "@/lib/roleplay";
import { StartButton } from "@/components/talk/StartButton";

const ERRORS = ["noAi", "limit", "save"] as const;
const isError = (e: string | undefined): e is (typeof ERRORS)[number] => (ERRORS as readonly string[]).includes(e ?? "");

export default async function TalkPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const profile = await requireCustomer();
  const t = await getTranslations("talk");
  const format = await getFormatter();
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase
    .from("roleplays")
    .select("id, scenario, score, started_at, finished_at")
    .eq("user_id", profile.id)
    .order("started_at", { ascending: false })
    .limit(20);
  const history = (data ?? []) as Pick<Roleplay, "id" | "scenario" | "score" | "started_at" | "finished_at">[];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary">🗣️ {t("title")}</h1>
        <p className="text-muted">{t("intro")}</p>
        <ol className="grid gap-2 text-sm sm:grid-cols-3">
          {[t("how1"), t("how2"), t("how3")].map((step, i) => (
            <li key={i} className="rounded-md bg-primary-light/60 px-3 py-2">
              <span className="font-bold text-primary">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
      </header>

      {isError(error) && <p className="card border-danger text-danger">{t(`errors.${error}`)}</p>}

      {CATEGORY_ORDER.map((cat) => (
        <section key={cat} className="space-y-3">
          <h2 className="text-lg font-bold text-primary">{t(`categories.${cat}`)}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SCENARIOS.filter((s) => s.category === cat).map((s) => (
              <li key={s.slug} className="card flex flex-col gap-2">
                <p className="text-lg font-bold">
                  <span aria-hidden>{s.icon}</span> {s.title}
                </p>
                <p className="text-xs font-semibold text-accent">{s.partnerName}</p>
                <p className="flex-1 text-sm text-muted">{s.teaser}</p>
                <form action={startRoleplay}>
                  <input type="hidden" name="scenario" value={s.slug} />
                  <StartButton label={t("start")} pending={t("starting")} />
                </form>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-primary">{t("history")}</h2>
        {history.length === 0 ? (
          <p className="card text-sm text-muted">{t("historyEmpty")}</p>
        ) : (
          <ul className="card divide-y divide-line">
            {history.map((h) => {
              const s = getScenario(h.scenario);
              return (
                <li key={h.id}>
                  <Link href={`/app/talk/${h.id}`} className="flex items-center justify-between gap-3 py-2 hover:text-primary">
                    <span>
                      <span className="font-semibold">
                        {s?.icon} {s?.title ?? h.scenario}
                      </span>
                      <span className="block text-xs text-muted">{format.dateTime(new Date(h.started_at), { dateStyle: "medium", timeStyle: "short" })}</span>
                    </span>
                    <span className="shrink-0 text-sm">
                      {h.finished_at ? (
                        <span className="badge bg-primary-light text-primary">{t("points", { score: h.score ?? 0 })}</span>
                      ) : (
                        <span className="text-muted">
                          {t("notFinished")} · <span className="text-primary">{t("continue")} →</span>
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <p className="text-xs text-muted">{t("privacyNote")}</p>
    </div>
  );
}
