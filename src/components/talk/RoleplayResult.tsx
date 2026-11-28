import { getTranslations } from "next-intl/server";
import type { Roleplay } from "@/lib/roleplay";

const LEVEL_STYLE = {
  ready: "bg-success-light text-success",
  almost: "bg-accent-light text-accent",
  practise: "bg-danger-light text-danger",
} as const;

// Auswertung eines beendeten Gesprächs (für Kunden und, kompakter, für GWS).
export async function RoleplayResult({ roleplay, partnerName, showTranscript = true }: { roleplay: Roleplay; partnerName: string; showTranscript?: boolean }) {
  const t = await getTranslations("talk");
  const f = roleplay.feedback;
  if (!f) return null;

  return (
    <div className="space-y-4">
      <section className="card flex flex-wrap items-center gap-4">
        <div className="text-center">
          <p className="text-4xl font-bold text-primary tabular-nums">{roleplay.score ?? 0}</p>
          <p className="text-xs text-muted">{t("score")} / 100</p>
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <span className={`badge ${LEVEL_STYLE[f.level] ?? ""}`}>{t(`level.${f.level}`)}</span>
          <p>{f.summary}</p>
        </div>
      </section>

      <section className="card space-y-3">
        {f.criteria.map((c) => (
          <div key={c.key}>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-semibold">{t(`criteria.${c.key}`)}</p>
              <p className="text-sm text-muted tabular-nums" aria-label={`${c.score} / 5`}>
                {"●".repeat(c.score)}
                <span className="opacity-30">{"●".repeat(5 - c.score)}</span>
              </p>
            </div>
            <p className="text-sm text-muted">{c.comment}</p>
          </div>
        ))}
      </section>

      {f.goals.length > 0 && (
        <section className="card space-y-2">
          <h3 className="font-bold text-primary">{t("goalsTitle")}</h3>
          <ul className="space-y-1.5 text-sm">
            {f.goals.map((g, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden>{g.reached ? "✅" : "⭕"}</span>
                <span>
                  <span className="font-semibold">{g.goal}</span>
                  {g.comment && <span className="block text-muted">{g.comment}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {f.corrections.length > 0 && (
        <section className="card space-y-2">
          <h3 className="font-bold text-primary">{t("corrections")}</h3>
          <ul className="divide-y divide-line text-sm">
            {f.corrections.map((c, i) => (
              <li key={i} className="py-2">
                <p>
                  <span className="text-danger line-through">{c.wrong}</span> → <span className="font-semibold text-success">{c.right}</span>
                </p>
                {c.explanation && <p className="text-muted">{c.explanation}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {f.phrases.length > 0 && (
        <section className="card space-y-2">
          <h3 className="font-bold text-primary">💬 {t("betterPhrases")}</h3>
          <ul className="space-y-1.5 text-sm">
            {f.phrases.map((p, i) => (
              <li key={i}>
                <span className="text-muted">{p.situation}: </span>„{p.phrase}“
              </li>
            ))}
          </ul>
        </section>
      )}

      {f.tip && (
        <section className="card border-accent">
          <h3 className="font-bold text-primary">🎯 {t("tip")}</h3>
          <p className="text-sm">{f.tip}</p>
        </section>
      )}

      {showTranscript && (
        <details className="card">
          <summary className="cursor-pointer font-bold text-primary">{t("transcript")}</summary>
          <ol className="mt-3 space-y-2 text-sm">
            {roleplay.turns.map((turn, i) => (
              <li key={i}>
                <span className={`font-semibold ${turn.role === "learner" ? "text-primary" : "text-accent"}`}>
                  {turn.role === "learner" ? t("you") : partnerName}:
                </span>{" "}
                {turn.text}
              </li>
            ))}
          </ol>
        </details>
      )}

      <p className="text-xs text-muted">{t("aiNote")}</p>
    </div>
  );
}
