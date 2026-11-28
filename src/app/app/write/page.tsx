import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { CATEGORY_ORDER, WRITING_TASKS, getWritingTask, type Report } from "@/lib/report";

type HistoryRow = Pick<Report, "id" | "task" | "score" | "status" | "submitted_at" | "word_count">;

export default async function WritePage() {
  const profile = await requireCustomer();
  const t = await getTranslations("write");
  const format = await getFormatter();
  const supabase = await createClient();
  const { data } = await supabase
    .from("reports")
    .select("id, task, score, status, submitted_at, word_count")
    .eq("user_id", profile.id)
    .order("submitted_at", { ascending: false })
    .limit(30);
  const history = (data ?? []) as HistoryRow[];

  // Bester Wert je Fallbeispiel für die Karten.
  const best = new Map<string, number>();
  for (const h of history) if (h.status === "done" && h.score != null) best.set(h.task, Math.max(best.get(h.task) ?? 0, h.score));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-primary">✍️ {t("title")}</h1>
        <p className="text-muted">{t("intro")}</p>
        <ol className="grid gap-2 text-sm sm:grid-cols-3">
          {[t("how1"), t("how2"), t("how3")].map((step, i) => (
            <li key={i} className="rounded-md bg-primary-light/60 px-3 py-2">
              <span className="font-bold text-primary">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
      </header>

      {CATEGORY_ORDER.map((cat) => (
        <section key={cat} className="space-y-3">
          <h2 className="text-lg font-bold text-primary">{t(`categories.${cat}`)}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {WRITING_TASKS.filter((s) => s.category === cat).map((s) => (
              <li key={s.slug} className="card flex flex-col gap-2">
                <p className="text-lg font-bold">
                  <span aria-hidden>{s.icon}</span> {s.title}
                </p>
                <p className="text-xs font-semibold text-accent">
                  {s.textType} · {t("minutes", { n: s.minutes })}
                </p>
                <p className="flex-1 text-sm text-muted">{s.teaser}</p>
                <div className="flex items-center justify-between gap-2">
                  <Link href={`/app/write/task/${s.slug}`} className="btn-primary">
                    {t("start")}
                  </Link>
                  {best.has(s.slug) && <span className="badge bg-primary-light text-primary">{t("best", { score: best.get(s.slug) ?? 0 })}</span>}
                </div>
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
              const s = getWritingTask(h.task);
              return (
                <li key={h.id}>
                  <Link href={`/app/write/${h.id}`} className="flex items-center justify-between gap-3 py-2 hover:text-primary">
                    <span>
                      <span className="font-semibold">
                        {s?.icon} {s?.title ?? h.task}
                      </span>
                      <span className="block text-xs text-muted">
                        {format.dateTime(new Date(h.submitted_at), { dateStyle: "medium", timeStyle: "short" })} · {t("words", { n: h.word_count })}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm">
                      {h.status === "done" ? (
                        <span className="badge bg-primary-light text-primary">{t("pointsShort", { score: h.score ?? 0 })}</span>
                      ) : h.status === "failed" ? (
                        <span className="text-danger">{t("statusFailed")}</span>
                      ) : (
                        <span className="text-muted">{t("statusPending")}</span>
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
