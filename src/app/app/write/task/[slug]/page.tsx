import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { requireCustomer } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getWritingTask } from "@/lib/report";
import { CaseCard } from "@/components/write/CaseCard";
import { ReportEditor } from "@/components/write/ReportEditor";

export default async function WriteTaskPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ from?: string }> }) {
  const [{ slug }, { from }] = await Promise.all([params, searchParams]);
  const profile = await requireCustomer();
  const t = await getTranslations("write");
  const task = getWritingTask(slug);
  if (!task) notFound();

  // Überarbeiten: eigenen früheren Text zum selben Fallbeispiel vorausfüllen.
  let initialText = "";
  let revisionOf: string | undefined;
  if (from && /^[0-9a-f-]{36}$/.test(from)) {
    const supabase = await createClient();
    const { data } = await supabase.from("reports").select("id, text").eq("id", from).eq("user_id", profile.id).eq("task", task.slug).maybeSingle();
    if (data) {
      initialText = data.text as string;
      revisionOf = data.id as string;
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <Link href="/app/write" className="text-sm font-semibold text-primary hover:underline">
        ← {t("back")}
      </Link>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-4">
          <CaseCard task={task} />
        </div>
        <ReportEditor task={task.slug} minWords={task.minWords} maxWords={task.maxWords} minutes={task.minutes} initialText={initialText} revisionOf={revisionOf} />
      </div>
    </div>
  );
}
