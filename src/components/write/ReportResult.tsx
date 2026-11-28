import { getTranslations } from "next-intl/server";
import type { Report, ReportCorrection } from "@/lib/report";

const LEVEL_STYLE = {
  ready: "bg-success-light text-success",
  almost: "bg-accent-light text-accent",
  practise: "bg-danger-light text-danger",
} as const;

const POINT_ICON = { yes: "✅", partly: "🟡", no: "⭕" } as const;

// Fehlerstellen im eigenen Text finden (erste passende Stelle, ohne Überschneidungen).
function markRanges(text: string, corrections: ReportCorrection[]) {
  const ranges: { start: number; end: number; n: number }[] = [];
  corrections.forEach((c, i) => {
    const needle = c.wrong.trim();
    if (!needle) return;
    let from = 0;
    while (from <= text.length) {
      const start = text.indexOf(needle, from);
      if (start < 0) return;
      const end = start + needle.length;
      if (!ranges.some((r) => start < r.end && end > r.start)) {
        ranges.push({ start, end, n: i + 1 });
        return;
      }
      from = start + 1;
    }
  });
  return ranges.sort((a, b) => a.start - b.start);
}

function MarkedText({ text, corrections }: { text: string; corrections: ReportCorrection[] }) {
  const ranges = markRanges(text, corrections);
  const parts: React.ReactNode[] = [];
  let pos = 0;
  for (const r of ranges) {
    if (r.start > pos) parts.push(text.slice(pos, r.start));
    parts.push(
      <mark key={r.start} className="rounded bg-danger-light px-0.5 text-ink" title={corrections[r.n - 1].right}>
        {text.slice(r.start, r.end)}
        <sup className="ml-0.5 font-bold text-danger">{r.n}</sup>
      </mark>,
    );
    pos = r.end;
  }
  parts.push(text.slice(pos));
  return <p className="whitespace-pre-wrap leading-relaxed">{parts}</p>;
}

// Auswertung eines korrigierten Textes (für Kunden und für GWS).
export async function ReportResult({ report }: { report: Report }) {
  const t = await getTranslations("write");
  const f = report.feedback;
  if (!f) return null;

  return (
    <div className="space-y-4">
      <section className="card flex flex-wrap items-center gap-4">
        <div className="text-center">
          <p className="text-4xl font-bold text-primary tabular-nums">{report.score ?? 0}</p>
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

      <section className="card space-y-2">
        <h3 className="font-bold text-primary">
          {t("yourText")} <span className="text-sm font-normal text-muted">· {t("words", { n: report.word_count })}</span>
        </h3>
        <MarkedText text={report.text} corrections={f.corrections} />
        {f.corrections.length > 0 && <p className="text-xs text-muted">{t("markHint")}</p>}
      </section>

      {f.points.length > 0 && (
        <section className="card space-y-2">
          <h3 className="font-bold text-primary">{t("pointsTitle")}</h3>
          <ul className="space-y-1.5 text-sm">
            {f.points.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span aria-label={t(`pointStatus.${p.status}`)}>{POINT_ICON[p.status] ?? "•"}</span>
                <span>
                  <span className="font-semibold">{p.point}</span>
                  {p.comment && <span className="block text-muted">{p.comment}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {f.corrections.length > 0 && (
        <section className="card space-y-2">
          <h3 className="font-bold text-primary">{t("corrections")}</h3>
          <ol className="divide-y divide-line text-sm">
            {f.corrections.map((c, i) => (
              <li key={i} className="flex gap-2 py-2">
                <span className="font-bold text-danger">{i + 1}</span>
                <span>
                  <span className="text-danger line-through">{c.wrong}</span> → <span className="font-semibold text-success">{c.right}</span>
                  {c.explanation && <span className="block text-muted">{c.explanation}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {f.improved && (
        <details className="card" open>
          <summary className="cursor-pointer font-bold text-primary">✨ {t("improved")}</summary>
          <p className="mt-1 text-xs text-muted">{t("improvedHint")}</p>
          <p className="mt-3 whitespace-pre-wrap rounded-md bg-success-light/40 p-3 text-sm leading-relaxed">{f.improved}</p>
        </details>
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

      <p className="text-xs text-muted">{t("aiNote")}</p>
    </div>
  );
}
