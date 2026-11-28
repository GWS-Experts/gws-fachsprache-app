import { getTranslations } from "next-intl/server";
import type { PublicScenario } from "@/components/talk/types";

// Rollenkarte: Situation, bekannte Informationen, Aufgabe und Spickzettel.
export async function RoleCard({ scenario, open = true }: { scenario: PublicScenario; open?: boolean }) {
  const t = await getTranslations("talk");
  return (
    <details className="card space-y-3" open={open}>
      <summary className="cursor-pointer font-bold text-primary">
        {scenario.icon} {t("roleCard")}: {scenario.title}
      </summary>
      <div className="space-y-3 pt-2 text-sm">
        <div>
          <p className="font-semibold">{t("situation")}</p>
          <p className="text-muted">{scenario.situation}</p>
        </div>
        {scenario.facts && scenario.facts.length > 0 && (
          <div>
            <p className="font-semibold">{t("facts")}</p>
            <ul className="list-disc space-y-0.5 pl-5 text-muted">
              {scenario.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <p className="font-semibold">{t("goals")}</p>
          <ul className="list-disc space-y-0.5 pl-5 text-muted">
            {scenario.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <details className="rounded-md bg-primary-light/50 p-3">
          <summary className="cursor-pointer font-semibold text-primary">💡 {t("phrases")}</summary>
          <ul className="mt-2 space-y-1">
            {scenario.phrases.map((p) => (
              <li key={p}>„{p}“</li>
            ))}
          </ul>
        </details>
      </div>
    </details>
  );
}
