import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { AuthShell } from "@/components/AuthShell";
import { FormMessage } from "@/components/FormMessage";
import { unsubscribeAction } from "@/app/actions/weekly-report";
import { isValidToken } from "@/lib/weekly-report-prefs";

export const dynamic = "force-dynamic";

// Öffentliche Seite für den Abbestellen-Link im Wochenbericht. Abbestellt wird erst per Knopfdruck,
// damit Linkprüfer von Mailprogrammen nicht versehentlich abbestellen.
export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ t?: string; erledigt?: string; ungueltig?: string }> }) {
  const t = await getTranslations("weekly");
  const { t: token, erledigt, ungueltig } = await searchParams;
  const valid = !erledigt && !ungueltig && (await isValidToken(token));

  return (
    <AuthShell title={t("unsubTitle")}>
      <div className="space-y-4">
        {erledigt && <FormMessage success={t("unsubDone")} />}
        {(ungueltig || (!erledigt && !valid)) && <FormMessage error={t("unsubInvalid")} />}
        {valid && (
          <form action={unsubscribeAction} className="space-y-4">
            <p className="text-sm">{t("unsubText")}</p>
            <input type="hidden" name="t" value={token} />
            <button className="btn-primary w-full">{t("unsubButton")}</button>
          </form>
        )}
        <Link href="/app/profile" className="block text-center text-sm text-primary hover:underline">{t("toApp")}</Link>
      </div>
    </AuthShell>
  );
}
