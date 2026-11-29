"use client";
/**
 * Phones only: the top bar of a lesson or checkpoint in "focus mode" (no tab bar, no menus).
 * ✕ leaves to the path; the bar shows how far through you are, like a native learning app.
 */
import Link from "next/link";
import { X } from "@/components/learn/icons";
import { cn } from "@/lib/utils";

export function FocusBar({ value, total, label }: { value: number; total: number; label?: string }) {
  const pct = total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0;
  return (
    <div className="sticky top-0 z-30 -mx-4 flex items-center gap-3 bg-[color-mix(in_srgb,#fff_90%,transparent)] px-4 backdrop-blur-xl pb-3 pt-[calc(12px+env(safe-area-inset-top))] sm:-mx-6 sm:px-6 lg:hidden print:hidden">
      <Link href="/learn/path" aria-label="Close and go back to my path" className="-ml-2 grid size-10 shrink-0 place-items-center rounded-full text-[var(--text-muted)] active:bg-[var(--surface-hover)]">
        <X className="h-6 w-6" />
      </Link>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={value} aria-label="Progress" className="h-3.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-sunken)]">
        <div className={cn("h-full rounded-full bg-[var(--accent)] transition-[width] duration-500 ease-out", pct > 0 && "min-w-3.5")} style={{ width: `${pct}%` }} />
      </div>
      {label && <span className="ty-label ty-mono shrink-0 text-[var(--text-muted)]">{label}</span>}
    </div>
  );
}
