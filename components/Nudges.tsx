"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { InstagramIcon } from "@hugeicons/core-free-icons";
import { useEffect, useState } from "react";
import { INSTAGRAM_URL } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { Icon } from "./Icon";

/**
 * Two gentle pop-ups while scrolling the home page, never both at once:
 *  1. "Register" (live classes or daily lessons): at about a third of the page, for visitors who are not logged in.
 *  2. "Follow us on Instagram": near the bottom, only if SITE.instagram is set and pop-up 1 is not open.
 * Both show on every visit to the page (once each per visit). Views and clicks go to Analytics as events.
 */
type Kind = "register" | "insta";

const track = (event: string, nudge: Kind, choice?: string) => {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, nudge, ...(choice ? { choice } : {}) });
};

export function Nudges() {
  const { status } = useAuth();
  const [open, setOpen] = useState<Kind | null>(null);
  const [seen, setSeen] = useState<Record<Kind, boolean>>({ register: false, insta: false });

  useEffect(() => {
    if (status === "loading") return;
    const authed = status === "auth";
    const onScroll = () => {
      if (open) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const at = max > 0 ? window.scrollY / max : 0;
      if (!seen.register && !authed && at > 0.33) show("register");
      else if (!seen.insta && INSTAGRAM_URL && at > 0.82) show("insta");
    };
    const show = (k: Kind) => { setOpen(k); setSeen((s) => ({ ...s, [k]: true })); track("nudge_view", k); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [status, open, seen]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { track("nudge_close", open); setOpen(null); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const close = () => { if (open) track("nudge_close", open); setOpen(null); };
  const go = (choice: string) => { if (open) track("nudge_click", open, choice); setOpen(null); };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key={open}
          role="dialog"
          aria-label={open === "register" ? "Register for free" : "Follow us on Instagram"}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-[60] rounded-t-2xl border border-line bg-white p-5 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl shadow-brand-900/20 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[380px] sm:rounded-2xl sm:pb-5"
        >
          <button onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-brand-50 hover:text-brand-800"><X className="h-5 w-5" /></button>

          {open === "register" ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Free registration</p>
              <h2 className="mt-1 pr-8 font-display text-xl font-bold text-brand-900">How would you like to learn?</h2>
              <div className="mt-4 grid gap-2.5">
                <Link href="/signup?goal=live" onClick={() => go("live")} className="flex items-center gap-3 rounded-xl border border-brand-700 bg-brand-50 p-3.5 transition-colors hover:bg-brand-100">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-700 text-white"><Icon name="users" /></span>
                  <span><b className="block text-brand-900">Join live classes</b><span className="text-sm text-muted">Speak with a trainer on Google Meet</span></span>
                </Link>
                <Link href="/signup?goal=daily" onClick={() => go("daily")} className="flex items-center gap-3 rounded-xl border border-line p-3.5 transition-colors hover:border-brand-400 hover:bg-brand-50">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700"><Icon name="book" /></span>
                  <span><b className="block text-brand-900">Daily lessons, free</b><span className="text-sm text-muted">One short lesson a day, at your own pace</span></span>
                </Link>
              </div>
              <button onClick={close} className="mt-3 w-full py-1 text-sm font-medium text-muted hover:text-brand-800">Maybe later</button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 pr-8">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700"><HugeiconsIcon icon={InstagramIcon} size={24} /></span>
                <div>
                  <h2 className="font-display text-lg font-bold text-brand-900">One English tip a day</h2>
                  <p className="text-sm text-muted">Short reels: common mistakes, new words and speaking tips.</p>
                </div>
              </div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => go("follow")} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 py-3.5 font-bold text-white transition-colors hover:bg-brand-800">
                <HugeiconsIcon icon={InstagramIcon} size={20} /> Follow on Instagram
              </a>
              <button onClick={close} className="mt-2 w-full py-1 text-sm font-medium text-muted hover:text-brand-800">Not now</button>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
