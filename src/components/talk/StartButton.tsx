"use client";

import { useFormStatus } from "react-dom";

// Startknopf mit Ladeanzeige (das Anlegen des Gesprächs dauert einen Moment).
export function StartButton({ label, pending, className = "btn-primary" }: { label: string; pending: string; className?: string }) {
  const { pending: isPending } = useFormStatus();
  return (
    <button className={className} disabled={isPending}>
      {isPending ? pending : label}
    </button>
  );
}
