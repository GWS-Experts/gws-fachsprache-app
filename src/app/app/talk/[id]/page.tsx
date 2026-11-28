import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { deleteRoleplay, startRoleplay } from "@/app/actions/roleplay";
import { getScenario, type Roleplay } from "@/lib/roleplay";
import { publicScenario } from "@/components/talk/types";
import { RoleCard } from "@/components/talk/RoleCard";
import { RoleplayChat } from "@/components/talk/RoleplayChat";
import { RoleplayResult } from "@/components/talk/RoleplayResult";
import { StartButton } from "@/components/talk/StartButton";
import { ConfirmButton } from "@/components/ConfirmButton";

export default async function TalkSessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = await requireCustomer();
  const t = await getTranslations("talk");
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const supabase = await createClient();
  const { data } = await supabase.from("roleplays").select("*").eq("id", id).eq("user_id", profile.id).maybeSingle();
  if (!data) notFound();
  const roleplay = data as Roleplay;
  const scenario = getScenario(roleplay.scenario);
  if (!scenario) notFound();
  const finished = Boolean(roleplay.finished_at && roleplay.feedback);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link href="/app/talk" className="text-sm font-semibold text-primary hover:underline">
        ← {t("back")}
      </Link>
      <RoleCard scenario={publicScenario(scenario)} open={!finished} />

      {finished ? (
        <>
          <h2 className="text-xl font-bold text-primary">{t("result")}</h2>
          <RoleplayResult roleplay={roleplay} partnerName={scenario.partnerName} />
          <div className="flex flex-wrap gap-2">
            <form action={startRoleplay}>
              <input type="hidden" name="scenario" value={scenario.slug} />
              <StartButton label={`🔁 ${t("again")}`} pending={t("starting")} />
            </form>
            {(roleplay.feedback?.corrections.length ?? 0) > 0 && (
              <Link href="/app/mistakes" className="btn-outline">
                🎯 {t("toMistakes")}
              </Link>
            )}
          </div>
          {(roleplay.feedback?.corrections.length ?? 0) > 0 && <p className="text-sm text-muted">{t("correctionsHint")}</p>}
        </>
      ) : (
        <RoleplayChat id={roleplay.id} partnerName={scenario.partnerName} initialTurns={roleplay.turns} />
      )}

      <form action={deleteRoleplay} className="pt-4 text-right">
        <input type="hidden" name="id" value={roleplay.id} />
        <ConfirmButton message={t("deleteConfirm")} className="text-sm text-muted hover:text-danger hover:underline">
          🗑 {t("delete")}
        </ConfirmButton>
      </form>
    </div>
  );
}
