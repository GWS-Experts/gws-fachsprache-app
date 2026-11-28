import { getTranslations } from "next-intl/server";
import type { WritingTask } from "@/lib/report";

// Fallbeispiel: Situation, Notizen aus dem Dienst, Aufgabe, Inhaltspunkte und Spickzettel.
export async function CaseCard({ task, open = true, showPhrases = true }: { task: WritingTask; open?: boolean; showPhrases?: boolean }) {
  const t = await getTranslations("write");
  return (
    <details className="card space-y-3" open={open}>
      <summary className="cursor-pointer font-bold text-primary">
        {task.icon} {t("case")}: {task.title}
      </summary>
      <div className="space-y-3 pt-2 text-sm">
        <p className="text-xs font-semibold text-accent">
          {task.textType} · {t("length", { min: task.minWords, max: task.maxWords })} · {t("minutes", { n: task.minutes })}
        </p>
        <div>
          <p className="font-semibold">{t("situation")}</p>
          <p className="text-muted">{task.situation}</p>
        </div>
        <div className="rounded-md border border-dashed border-line bg-page p-3">
          <p className="font-semibold">📝 {t("notes")}</p>
          <ul className="mt-1 space-y-0.5 font-mono text-[0.8rem] leading-relaxed">
            {task.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">{t("task")}</p>
          <p className="text-muted">{task.task}</p>
        </div>
        <div>
          <p className="font-semibold">{t("points")}</p>
          <ul className="list-disc space-y-0.5 pl-5 text-muted">
            {task.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        {showPhrases && (
          <details className="rounded-md bg-primary-light/50 p-3">
            <summary className="cursor-pointer font-semibold text-primary">💡 {t("phrases")}</summary>
            <ul className="mt-2 space-y-1">
              {task.phrases.map((p) => (
                <li key={p}>„{p}“</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </details>
  );
}
