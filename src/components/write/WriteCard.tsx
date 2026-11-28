import Link from "next/link";
import { getTranslations } from "next-intl/server";

// Hinweis auf das Schreibtraining (Startseite).
export async function WriteCard() {
  const t = await getTranslations("write");
  return (
    <Link href="/app/write" className="card flex items-center justify-between gap-3 transition hover:border-primary hover:shadow-md">
      <span className="flex items-center gap-3">
        <span className="text-3xl" aria-hidden>✍️</span>
        <span>
          <span className="block font-bold text-primary">{t("homeTitle")}</span>
          <span className="block text-sm text-muted">{t("homeText")}</span>
        </span>
      </span>
      <span className="btn-primary shrink-0">{t("homeButton")}</span>
    </Link>
  );
}
