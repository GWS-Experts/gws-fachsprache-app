import { getFormatter, getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { getWritingTask, type Report } from "@/lib/report";
import { ReportResult } from "@/components/write/ReportResult";

// Für GWS auf der Kundenseite: korrigierte Berichte und Übergaben mit KI-Feedback.
export async function StaffReports({ customerId }: { customerId: string }) {
  const t = await getTranslations("write");
  const format = await getFormatter();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reports")
    .select("*")
    .eq("user_id", customerId)
    .eq("status", "done")
    .order("submitted_at", { ascending: false })
    .limit(20);
  if (error) return null; // Tabelle noch nicht angelegt
  const list = (data ?? []) as Report[];
  const avg = list.length ? Math.round(list.reduce((a, r) => a + (r.score ?? 0), 0) / list.length) : 0;

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold text-primary">{t("staffTitle")}</h2>
        {list.length > 0 && <p className="text-sm text-muted">{t("staffSummary", { count: list.length, avg })}</p>}
      </div>
      {list.length === 0 ? (
        <p className="card text-sm text-muted">{t("staffNone")}</p>
      ) : (
        <ul className="space-y-2">
          {list.map((r) => {
            const s = getWritingTask(r.task);
            return (
              <li key={r.id}>
                <details className="card">
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">
                      {s?.icon} {s?.title ?? r.task}
                      {r.revision_of && <span className="ml-2 badge bg-accent-light text-accent">{t("revision")}</span>}
                      <span className="ml-2 text-xs font-normal text-muted">{format.dateTime(new Date(r.submitted_at), { dateStyle: "medium", timeStyle: "short" })}</span>
                    </span>
                    <span className="badge bg-primary-light text-primary">{t("pointsShort", { score: r.score ?? 0 })}</span>
                  </summary>
                  <div className="mt-3">
                    <ReportResult report={r} />
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
