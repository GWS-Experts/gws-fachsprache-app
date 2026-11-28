import { getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { ProfileForms } from "@/components/ProfileForms";
import { DeletionRequest } from "@/components/privacy/DeletionRequest";
import { InstallApp } from "@/components/pwa/InstallApp";
import { PushToggle } from "@/components/pwa/PushToggle";
import { pushConfigured, vapidPublicKey } from "@/lib/push";
import { hasAdminKey } from "@/lib/supabase/admin";
import { getWeeklyReportEnabled } from "@/lib/weekly-report-prefs";
import { toggleWeeklyReport } from "@/app/actions/weekly-report";

export default async function CustomerProfilePage() {
  const profile = await requireCustomer();
  const t = await getTranslations("profile");
  const tw = await getTranslations("weekly");
  const weekly = hasAdminKey() ? await getWeeklyReportEnabled(profile.id) : null;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-primary">{t("title")}</h1>
      <ProfileForms profile={profile} />
      <div className="grid gap-6 lg:grid-cols-2">
        <InstallApp variant="card" />
        {pushConfigured() && (
          <section className="card space-y-2">
            <PushToggle publicKey={vapidPublicKey()} />
            <p className="text-xs text-muted">{t("pushInfo")}</p>
          </section>
        )}
        {weekly !== null && (
          <section className="card space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-bold text-primary">📊 {tw("toggleTitle")}</h2>
              <span className={`badge ${weekly ? "bg-success-light text-success" : "bg-primary-light text-muted"}`}>{weekly ? tw("on") : tw("off")}</span>
            </div>
            <p className="text-sm text-muted">{tw("toggleInfo")}</p>
            <form action={toggleWeeklyReport}>
              <input type="hidden" name="enabled" value={weekly ? "0" : "1"} />
              <button className={weekly ? "btn-outline" : "btn-primary"}>{weekly ? tw("turnOff") : tw("turnOn")}</button>
            </form>
          </section>
        )}
      </div>
      <DeletionRequest />
    </div>
  );
}
