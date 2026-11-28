"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { finishRoleplay, sendRoleplayTurn } from "@/app/actions/roleplay";
import { speak, stopSpeaking, useSpeechSupported } from "@/components/lesson/speech";
import { MAX_LEARNER_TURNS, MAX_TURN_CHARS, MIN_LEARNER_TURNS_FOR_FEEDBACK, type RoleplayTurn } from "@/lib/roleplay";

// Minimaler Typ für die Spracherkennung des Browsers (Chrome/Edge: webkitSpeechRecognition, Safari ebenso).
interface RecognitionResultEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
const noopSubscribe = () => () => {};
const useRecognitionSupported = () => useSyncExternalStore(noopSubscribe, () => recognitionCtor() !== null, () => true);

const AUTO_SPEAK_KEY = "gws-talk-autospeak";
function readAutoSpeak() {
  try {
    return localStorage.getItem(AUTO_SPEAK_KEY) !== "0";
  } catch {
    return true;
  }
}

export function RoleplayChat({ id, partnerName, initialTurns }: { id: string; partnerName: string; initialTurns: RoleplayTurn[] }) {
  const t = useTranslations("talk");
  const router = useRouter();
  const [turns, setTurns] = useState(initialTurns);
  const [draft, setDraft] = useState("");
  const [listening, setListening] = useState(false);
  const [sending, setSending] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const storedAutoSpeak = useSyncExternalStore(noopSubscribe, readAutoSpeak, () => true);
  const [autoSpeakChoice, setAutoSpeak] = useState<boolean | null>(null);
  const autoSpeak = autoSpeakChoice ?? storedAutoSpeak;
  const recognition = useRef<Recognition | null>(null);
  const baseText = useRef("");
  const bottom = useRef<HTMLDivElement | null>(null);
  const ttsSupported = useSpeechSupported();
  const sttSupported = useRecognitionSupported();

  const learnerCount = turns.filter((x) => x.role === "learner").length;
  const busy = sending || finishing;

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns.length, sending]);

  useEffect(
    () => () => {
      recognition.current?.abort();
      stopSpeaking();
    },
    [],
  );

  function toggleAutoSpeak() {
    const next = !autoSpeak;
    setAutoSpeak(next);
    if (!next) stopSpeaking();
    try {
      localStorage.setItem(AUTO_SPEAK_KEY, next ? "1" : "0");
    } catch {}
  }

  function startListening() {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    stopSpeaking();
    setError(null);
    const rec = new Ctor();
    rec.lang = "de-DE";
    rec.continuous = true;
    rec.interimResults = true;
    baseText.current = draft.trim() ? `${draft.trim()} ` : "";
    let finalText = "";
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += `${r[0].transcript.trim()} `;
        else interim += r[0].transcript;
      }
      setDraft((baseText.current + finalText + interim).slice(0, MAX_TURN_CHARS));
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") setError(t("micError"));
    };
    rec.onend = () => {
      setListening(false);
      recognition.current = null;
    };
    try {
      rec.start();
      recognition.current = rec;
      setListening(true);
    } catch {
      setError(t("micError"));
    }
  }

  function stopListening() {
    recognition.current?.stop();
  }

  async function send() {
    const text = draft.replace(/\s+/g, " ").trim();
    if (!text || busy) return;
    recognition.current?.stop();
    stopSpeaking();
    setError(null);
    setSending(true);
    const mine: RoleplayTurn = { role: "learner", text, at: new Date().toISOString() };
    setTurns((prev) => [...prev, mine]);
    setDraft("");
    const res = await sendRoleplayTurn({ id, text }).catch(() => ({ ok: false as const, error: "save" as const }));
    setSending(false);
    if (res.ok) {
      setTurns((prev) => [...prev, { role: "partner", text: res.reply, at: new Date().toISOString() }]);
      if (autoSpeak && ttsSupported) speak(res.reply, { rate: 0.95 });
    } else {
      // Beitrag zurück ins Eingabefeld, damit nichts verloren geht.
      setTurns((prev) => prev.filter((x) => x !== mine));
      setDraft(text);
      setError(t(`errors.${res.error}`));
    }
  }

  async function finish() {
    if (busy) return;
    if (!window.confirm(t("finishConfirm"))) return;
    recognition.current?.abort();
    stopSpeaking();
    setError(null);
    setFinishing(true);
    const res = await finishRoleplay(id).catch(() => ({ ok: false as const, error: "save" as const }));
    if (res.ok) {
      router.refresh();
      return;
    }
    setFinishing(false);
    setError(t(`errors.${res.error}`));
  }

  return (
    <div className="space-y-4">
      <ol className="space-y-3" aria-live="polite">
        {turns.map((turn, i) => (
          <li key={i} className={`flex ${turn.role === "learner" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-lg px-4 py-2.5 ${
                turn.role === "learner" ? "bg-primary text-white" : "border border-line bg-surface"
              }`}
            >
              <p className={`text-xs font-semibold ${turn.role === "learner" ? "text-white/80" : "text-accent"}`}>
                {turn.role === "learner" ? t("you") : partnerName}
              </p>
              <p className="whitespace-pre-wrap">{turn.text}</p>
              {turn.role === "partner" && ttsSupported && (
                <button type="button" className="mt-1 text-xs font-semibold text-primary hover:underline" onClick={() => speak(turn.text, { rate: 0.95 })}>
                  🔊 {t("replay")}
                </button>
              )}
            </div>
          </li>
        ))}
        {sending && (
          <li className="flex justify-start">
            <p className="animate-pulse rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-muted">{t("thinking", { name: partnerName })}</p>
          </li>
        )}
      </ol>
      <div ref={bottom} />

      {finishing ? (
        <p className="card animate-pulse text-center font-semibold text-primary">⏳ {t("finishing")}</p>
      ) : (
        <div className="card sticky bottom-[calc(6.75rem+env(safe-area-inset-bottom))] z-10 space-y-3 xl:bottom-4">
          {!sttSupported && <p className="text-sm text-muted">{t("noSpeech")}</p>}
          <textarea
            className="input min-h-20"
            value={draft}
            maxLength={MAX_TURN_CHARS}
            placeholder={listening ? t("listening") : t("placeholder")}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            disabled={busy || learnerCount >= MAX_LEARNER_TURNS}
            aria-label={t("placeholder")}
          />
          <div className="flex flex-wrap items-center gap-2">
            {sttSupported &&
              (listening ? (
                <button type="button" className="btn-danger" onClick={stopListening}>
                  ⏹ {t("stop")}
                </button>
              ) : (
                <button type="button" className="btn-primary" onClick={startListening} disabled={busy || learnerCount >= MAX_LEARNER_TURNS}>
                  🎙️ {t("record")}
                </button>
              ))}
            {listening && <span className="h-3 w-3 animate-pulse rounded-full bg-danger" aria-hidden />}
            <button type="button" className="btn-accent" onClick={send} disabled={busy || !draft.trim() || learnerCount >= MAX_LEARNER_TURNS}>
              {t("send")} ➤
            </button>
            <span className="ml-auto text-xs text-muted">{t("turns", { n: learnerCount, max: MAX_LEARNER_TURNS })}</span>
          </div>
          {sttSupported && !listening && learnerCount === 0 && <p className="text-xs text-muted">{t("speakHint")}</p>}
          {error && <p className="text-sm text-danger">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            {ttsSupported ? (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={autoSpeak} onChange={toggleAutoSpeak} />
                🔊 {t("readAloud")}
              </label>
            ) : (
              <span />
            )}
            <button type="button" className="btn-outline" onClick={finish} disabled={busy || learnerCount < MIN_LEARNER_TURNS_FOR_FEEDBACK}>
              ✅ {t("finish")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
