"use client";
/**
 * Phone tab bar for the student app and the admin panel (lg:hidden).
 * Native style: full width, attached to the bottom edge, white down through the safe area.
 * The active tab gets a soft green pill behind its icon that slides between tabs.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import type { IconType } from "@/components/learn/icons";
import { cn } from "@/lib/utils";

export type TabItem = { key: string; label: string; icon: IconType; on: boolean; href?: string; onClick?: () => void; count?: number; dot?: boolean };

const tick = () => { try { navigator.vibrate?.(8); } catch {} };

export function TabBar({ tabs, id, label }: { tabs: TabItem[]; id: string; label: string }) {
  return (
    <nav aria-label={label} className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden">
      <ul className="mx-auto grid max-w-lg" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((t) => {
          const inner = (
            <>
              <span className="relative grid h-8 w-14 place-items-center">
                {t.on && <motion.span layoutId={id} aria-hidden className="absolute inset-0 rounded-full bg-[var(--accent-subtle)]" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                <motion.span className="relative z-10" animate={t.on ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={{ duration: 0.3 }}>
                  <t.icon className={cn("h-[22px] w-[22px]", t.on ? "text-[var(--accent-text)]" : "text-[var(--text-muted)]")} strokeWidth={t.on ? 2.2 : 1.8} />
                </motion.span>
                {!!t.count && <span className="absolute -top-0.5 left-[34px] z-20 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-white ring-2 ring-white">{t.count > 99 ? "99+" : t.count}</span>}
                {!t.count && t.dot && <span className="absolute left-[36px] top-0.5 z-20 size-2.5 animate-pulse rounded-full bg-[var(--accent)] ring-2 ring-white" />}
              </span>
              <span className={cn("text-[11.5px] leading-none", t.on ? "font-bold text-[var(--text-primary)]" : "font-medium text-[var(--text-muted)]")}>{t.label}</span>
            </>
          );
          const cls = "flex h-[62px] w-full flex-col items-center justify-center gap-1 transition-transform active:scale-95";
          return (
            <li key={t.key}>
              {t.href
                ? <Link href={t.href} onClick={tick} aria-current={t.on ? "page" : undefined} className={cls}>{inner}</Link>
                : <button onClick={() => { tick(); t.onClick?.(); }} aria-expanded={t.on} aria-haspopup="dialog" className={cls}>{inner}</button>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
