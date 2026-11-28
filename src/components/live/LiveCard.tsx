import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { getNextBooking } from "@/lib/live-data";
import { formatSlot } from "@/lib/live";

// Hinweis auf das Live-Sprechtraining (Startseite): nächster Termin oder "Termin buchen".
export async function LiveCard({ userId }: { userId: string }) {
  const t = await getTranslations("live");
  const locale = (await getLocale()) === "en" ? "en" : "de";
  const next = await getNextBooking(userId).catch(() => null);
  return (
    <Link href="/app/live" className={`card flex items-center justify-between gap-3 transition hover:border-primary hover:shadow-md ${next ? "border-primary" : ""}`}>
      <span className="flex items-center gap-3">
        <span className="text-3xl" aria-hidden>🎧</span>
        <span>
          <span className="block font-bold text-primary">{t("homeTitle")}</span>
          <span className="block text-sm text-muted">{next ? t("homeNext", { when: formatSlot(next.slot, locale) }) : t("homeText")}</span>
        </span>
      </span>
      <span className="btn-primary shrink-0">{next ? t("homeNextButton") : t("homeButton")}</span>
    </Link>
  );
}
