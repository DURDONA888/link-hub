"use client";

import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="glass-card flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-slate-900 shadow-xl dark:text-white">
        <CheckCircle2
          className="h-4 w-4 shrink-0 text-emerald-500"
          aria-hidden="true"
        />
        <span className="whitespace-nowrap">{message}</span>
      </div>
    </div>
  );
}
