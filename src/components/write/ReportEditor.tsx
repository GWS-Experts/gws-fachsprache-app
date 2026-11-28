"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { submitReport } from "@/app/actions/report";
import { MAX_REPORT_CHARS, MIN_WORDS_FOR_FEEDBACK, countWords } from "@/lib/report";

// Schreibfeld mit Wortzähler, Uhr und automatisch gespeichertem Entwurf (nur in diesem Browser).

const draftKey = (task: string) => `gws-write-draft-${task}`;
const noopSubscribe = () => () => {};

function readDraft(task: string) {
  try {
    return localStorage.getItem(draftKey(task)) ?? "";
  } catch {
    return "";
  }
}
function saveDraft(task: string, text: string) {
  try {
    if (text.trim()) localStorage.setItem(draftKey(task), text);
    else localStorage.removeItem(draftKey(task));
  } catch {}
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function ReportEditor({
  task,
  minWords,
  maxWords,
  minutes,
  initialText = "",
  revisionOf,
}: {
  task: string;
  minWords: number;
  maxWords: number;
  minutes: number;
  initialText?: string;
  revisionOf?: string;
}) {
  const t = useTranslations("write");
  const router = useRouter();
  const [text, setText] = useState(initialText);
  const [seconds, setSeconds] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restoreDismissed, setRestoreDismissed] = useState(false);
  // Gespeicherten Entwurf nur bei einem neuen Text anbieten (nicht beim Überarbeiten).
  const storedDraft = useSyncExternalStore(noopSubscribe, () => (revisionOf ? "" : readDraft(task)), () => "");
  const offerRestore = !restoreDismissed && !text && storedDraft.trim().length > 0;

  useEffect(() => {
    const i = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(i);
  }, []);

  const words = countWords(text);
  const over = seconds > minutes * 60;
  const wordState = words < minWords ? "text-muted" : words > maxWords ? "text-accent" : "text-success";

  function change(value: string) {
    setText(value);
    if (!revisionOf) saveDraft(task, value);
  }

  async function submit() {
    if (sending) return;
    if (words < MIN_WORDS_FOR_FEEDBACK) {
      setError(t("errors.tooShort", { n: MIN_WORDS_FOR_FEEDBACK }));
      return;
    }
    if (words < minWords && !window.confirm(t("shortConfirm", { n: words, min: minWords }))) return;
    setError(null);
    setSending(true);
    const res = await submitReport({ task, text, seconds, revisionOf }).catch(() => ({ ok: false as const, error: "save" as const }));
    if (res.ok) {
      saveDraft(task, "");
      router.push(`/app/write/${res.id}`);
      return;
    }
    setSending(false);
    setError(t(`errors.${res.error}`, { n: MIN_WORDS_FOR_FEEDBACK }));
  }

  return (
    <section className="card space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-bold text-primary">{revisionOf ? t("reviseTitle") : t("yourText")}</h2>
        <p className={`text-sm tabular-nums ${over ? "text-accent" : "text-muted"}`} title={t("timeHint", { n: minutes })}>
          ⏱ {mmss(seconds)} / {minutes}:00
        </p>
      </div>

      {revisionOf && <p className="text-sm text-muted">{t("reviseHint")}</p>}

      {offerRestore && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-primary-light/60 px-3 py-2 text-sm">
          <span>{t("draftFound", { n: countWords(storedDraft) })}</span>
          <span className="flex gap-2">
            <button type="button" className="font-semibold text-primary hover:underline" onClick={() => setText(storedDraft)}>
              {t("draftRestore")}
            </button>
            <button
              type="button"
              className="text-muted hover:underline"
              onClick={() => {
                saveDraft(task, "");
                setRestoreDismissed(true);
              }}
            >
              {t("draftDiscard")}
            </button>
          </span>
        </div>
      )}

      <label htmlFor="report-text" className="sr-only">
        {t("yourText")}
      </label>
      <textarea
        id="report-text"
        className="input min-h-[22rem] font-[inherit] leading-relaxed"
        value={text}
        onChange={(e) => change(e.target.value)}
        maxLength={MAX_REPORT_CHARS}
        placeholder={t("placeholder")}
        lang="de"
        spellCheck={false}
        disabled={sending}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={`text-sm tabular-nums ${wordState}`}>{t("wordCount", { n: words, min: minWords, max: maxWords })}</p>
        <button type="button" className="btn-primary" onClick={submit} disabled={sending || words === 0}>
          {sending ? t("submitting") : `✅ ${t("submit")}`}
        </button>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <p className="text-xs text-muted">{t("spellNote")}</p>
    </section>
  );
}
