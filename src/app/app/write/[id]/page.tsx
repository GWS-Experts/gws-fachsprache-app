import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { deleteReport, retryReport } from "@/app/actions/report";
import { PENDING_TIMEOUT_MS, getWritingTask, type Report } from "@/lib/report";
import { CaseCard } from "@/components/write/CaseCard";
import { ReportResult } from "@/components/write/ReportResult";
import { PendingRefresh } from "@/components/write/PendingRefresh";
import { StartButton } from "@/components/talk/StartButton";
import { ConfirmButton } from "@/components/ConfirmButton";

export default async function WriteResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = await requireCustomer();
  const t = await getTranslations("write");
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const supabase = await createClient();
  const { data } = await supabase.from("reports").select("*").eq("id", id).eq("user_id", profile.id).maybeSingle();
  if (!data) notFound();
  const report = data as Report;
  const task = getWritingTask(report.task);
  if (!task) notFound();

  const done = report.status === "done" && report.feedback;
  // Date.now() ist hier gewollt: Die Seite wird bei jedem Aufruf frisch auf dem Server erstellt.
  // eslint-disable-next-line react-hooks/purity
  const stuck = report.status === "pending" && Date.now() - Date.parse(report.queued_at) > PENDING_TIMEOUT_MS;
  const canRetry = report.status === "failed" || stuck;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link href="/app/write" className="text-sm font-semibold text-primary hover:underline">
        ← {t("back")}
      </Link>
      <CaseCard task={task} open={false} />

      {done ? (
        <>
          <h2 className="text-xl font-bold text-primary">{t("result")}</h2>
          <ReportResult report={report} />
          <div className="flex flex-wrap gap-2">
            <Link href={`/app/write/task/${task.slug}?from=${report.id}`} className="btn-primary">
              ✏️ {t("revise")}
            </Link>
            <Link href={`/app/write/task/${task.slug}`} className="btn-outline">
              🔁 {t("again")}
            </Link>
            {(report.feedback?.corrections.length ?? 0) > 0 && (
              <Link href="/app/mistakes" className="btn-outline">
                🎯 {t("toMistakes")}
              </Link>
            )}
          </div>
          {(report.feedback?.corrections.length ?? 0) > 0 && <p className="text-sm text-muted">{t("correctionsHint")}</p>}
        </>
      ) : canRetry ? (
        <section className="card space-y-3 border-danger">
          <p className="text-danger">{t("failed")}</p>
          <form action={retryReport}>
            <input type="hidden" name="id" value={report.id} />
            <StartButton label={`🔁 ${t("retry")}`} pending={t("retrying")} />
          </form>
          <details>
            <summary className="cursor-pointer text-sm font-semibold text-primary">{t("yourText")}</summary>
            <p className="mt-2 whitespace-pre-wrap text-sm">{report.text}</p>
          </details>
        </section>
      ) : (
        <section className="card space-y-3 text-center" aria-live="polite">
          <PendingRefresh />
          <p className="text-4xl motion-safe:animate-pulse" aria-hidden>
            ✍️
          </p>
          <p className="font-semibold text-primary">{t("pendingTitle")}</p>
          <p className="text-sm text-muted">{t("pendingText")}</p>
        </section>
      )}

      <form action={deleteReport} className="pt-4 text-right">
        <input type="hidden" name="id" value={report.id} />
        <ConfirmButton message={t("deleteConfirm")} className="text-sm text-muted hover:text-danger hover:underline">
          🗑 {t("delete")}
        </ConfirmButton>
      </form>
    </div>
  );
}
