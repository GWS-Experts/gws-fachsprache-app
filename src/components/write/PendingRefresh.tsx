"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Lädt die Seite alle paar Sekunden neu, solange die KI-Korrektur läuft (höchstens ca. 4 Minuten).
export function PendingRefresh({ every = 4000, max = 60 }: { every?: number; max?: number }) {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const i = setInterval(() => {
      n++;
      if (n > max) clearInterval(i);
      else router.refresh();
    }, every);
    return () => clearInterval(i);
  }, [router, every, max]);
  return null;
}
