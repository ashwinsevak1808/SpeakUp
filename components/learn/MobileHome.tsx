"use client";
/**
 * The Home screen on phones (lg:hidden). Calm and white, like a native app:
 * greeting · today's lesson (the one thing to do) · a summary card · the week · grouped lists.
 * Green is kept for the main button, progress and ticks only. Desktop keeps the full dashboard.
 */
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { CalendarDays, Check, ChevronRight, Flame, Lightbulb, Lock, PenLine, Play, RotateCcw, Video, Zap, type IconType } from "@/components/learn/icons";
import { Avatar as UserAvatar } from "@/components/learn/Avatar";
import { LiveBadge } from "@/components/learn/live";
import { ReminderCard } from "@/components/learn/Reminders";
import { Ring } from "@/components/learn/ui";
import { fmtDate, fmtTime, type SessionView } from "@/lib/live";
import { cn } from "@/lib/utils";

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } } };
const rise: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.2, 0.8, 0.2, 1] } } };
const STEP_NAMES = ["Warm-up", "Learn", "Try it", "Speak", "Finish"];
const card = "rounded-[22px] bg-white shadow-[0_1px_2px_rgba(19,26,22,.05),0_0_0_1px_rgba(19,26,22,.045)]";

export type MobileHomeProps = {
  name: string; photo: string; avatar: string; dateLabel: string; greet: string;
  lesson: null | { title: string; meta: string; isLesson: boolean; step: number; href: string; cta: string; paywall: boolean };
  pct: number; streak: number; xp: number; review: number;
  week: { label: string; iso: string; today: boolean; active: boolean }[];
  live?: SessionView; nextClass?: SessionView; canJoin: boolean; now: Date;
  onUnlock: () => void;
};

export function MobileHome(p: MobileHomeProps) {
  const first = p.name.trim().split(/\s+/)[0];
  const doneDays = p.week.filter((d) => d.active).length;
  const cls = p.live ?? p.nextClass;

  return (
    <motion.div variants={list} initial="hidden" animate="show" className="flex flex-col gap-5 lg:hidden">
      {/* greeting */}
      <motion.header variants={rise} className="flex items-center justify-between gap-3 px-1 pt-1">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[var(--text-muted)]">{p.dateLabel}</p>
          <h1 className="mt-0.5 truncate text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-[var(--text-primary)]">{p.greet}, {first}</h1>
        </div>
        <Link href="/learn/settings" aria-label="Your profile and settings" className="press shrink-0 rounded-full">
          <UserAvatar name={p.name} photo={p.photo} avatar={p.avatar} size={44} />
        </Link>
      </motion.header>

      {/* today's lesson */}
      <motion.section variants={rise} aria-label="Today's lesson" className={cn(card, "p-5")}>
        {p.lesson ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--accent-text)]">{p.lesson.isLesson ? "Today’s lesson" : "Checkpoint"}</span>
              <span className="rounded-full bg-[var(--surface-sunken)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)]">{p.lesson.meta}</span>
            </div>
            <h2 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">{p.lesson.title}</h2>
            {p.lesson.isLesson && (
              <div className="mt-4">
                <div className="flex gap-1.5" aria-hidden>
                  {STEP_NAMES.map((s, n) => (
                    <span key={s} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-sunken)]">
                      <motion.span className="block h-full rounded-full bg-[var(--accent)]" initial={{ width: 0 }} animate={{ width: n < p.lesson!.step ? "100%" : 0 }} transition={{ delay: 0.25 + n * 0.07, duration: 0.45 }} />
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-[13px] text-[var(--text-muted)]">{p.lesson.step > 0 ? <>Step {p.lesson.step + 1} of 5 · <b className="font-semibold text-[var(--text-secondary)]">{STEP_NAMES[p.lesson.step]}</b></> : "5 short steps · about 20 minutes"}</p>
              </div>
            )}
            {p.lesson.paywall ? (
              <button onClick={p.onUnlock} className="press mt-5 flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] text-[16px] font-bold text-white"><Lock className="h-5 w-5" />Unlock to continue</button>
            ) : (
              <Link href={p.lesson.href} className="press mt-5 flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] text-[16px] font-bold text-white shadow-[0_8px_18px_-10px_var(--accent)]">
                <Play className="h-[18px] w-[18px]" />{p.lesson.cta}
              </Link>
            )}
          </>
        ) : (
          <div className="py-2 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--accent-subtle)] text-[var(--accent-text)]"><Check className="h-6 w-6" strokeWidth={2.5} /></span>
            <h2 className="mt-3 text-[20px] font-bold text-[var(--text-primary)]">All caught up</h2>
            <p className="mt-1 text-[14px] text-[var(--text-muted)]">New lessons appear here as your trainers add them.</p>
          </div>
        )}
      </motion.section>

      {/* summary: streak · points · course, then the week */}
      <motion.section variants={rise} aria-label="Your progress" className={cn(card, "p-5")}>
        <div className="grid grid-cols-3 divide-x divide-[var(--border)]">
          <Fig icon={Flame} value={p.streak} label="day streak" hot={p.streak > 0} />
          <Fig icon={Zap} value={p.xp.toLocaleString("en-IN")} label="points" />
          <div className="flex flex-col items-center gap-1">
            <Ring value={p.pct} size={34} stroke={4}><span className="sr-only">{Math.round(p.pct)}%</span></Ring>
            <span className="ty-mono text-[18px] font-bold leading-none text-[var(--text-primary)]">{Math.round(p.pct)}%</span>
            <span className="text-[11.5px] text-[var(--text-muted)]">of course</span>
          </div>
        </div>
        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold text-[var(--text-primary)]">This week</span>
            <span className="text-[12.5px] font-medium text-[var(--text-muted)]">{doneDays} of 7 days</span>
          </div>
          <div className="mt-3 flex justify-between">
            {p.week.map((d, i) => (
              <span key={d.iso} className="flex flex-col items-center gap-1.5">
                <span className={cn("text-[11px]", d.today ? "font-bold text-[var(--text-primary)]" : "font-medium text-[var(--text-subtle)]")}>{d.label}</span>
                <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 + i * 0.035, type: "spring", stiffness: 420, damping: 24 }}
                  className={cn("grid size-8 place-items-center rounded-full", d.active ? "bg-[var(--accent)] text-white" : d.today ? "shadow-[inset_0_0_0_2px_var(--accent)]" : "bg-[var(--surface-sunken)]")}>
                  {d.active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </motion.span>
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* classes */}
      <motion.section variants={rise} aria-label="Classes">
        <h2 className="mb-2 px-1 text-[13px] font-semibold text-[var(--text-muted)]">Classes</h2>
        <div className={cn(card, "overflow-hidden")}>
          {cls ? (
            <Row href="/learn/live" icon={Video} title={cls.title}
              sub={p.live ? `Happening now · ${p.live.trainer}` : `${fmtDate(cls.start)} · ${fmtTime(cls.start)} · ${cls.trainer}`}
              lead={p.live ? <LiveBadge /> : undefined}
              trail={p.live && p.canJoin ? <span className="rounded-full bg-[var(--accent)] px-3 py-1.5 text-[13px] font-bold text-white">Join</span> : undefined} />
          ) : <Row href="/learn/live" icon={CalendarDays} title="Live classes" sub="See the schedule" />}
        </div>
      </motion.section>

      {/* practice */}
      <motion.section variants={rise} aria-label="Practice">
        <h2 className="mb-2 px-1 text-[13px] font-semibold text-[var(--text-muted)]">Practice</h2>
        <div className={cn(card, "divide-y divide-[var(--border)] overflow-hidden")}>
          <Row href="/learn/review" icon={RotateCcw} title="Review" sub={p.review ? `${p.review} ${p.review === 1 ? "exercise" : "exercises"} to practise` : "Nothing waiting. Nice."} count={p.review} />
          <Row href="/learn/grammar" icon={PenLine} title="Grammar guide" sub="Every topic, explained simply" />
          <Row href="/learn/tips" icon={Lightbulb} title="Speaking tips" sub="Small habits, big difference" />
        </div>
      </motion.section>

      <motion.div variants={rise}><ReminderCard /></motion.div>
    </motion.div>
  );
}

function Fig({ icon: I, value, label, hot }: { icon: IconType; value: React.ReactNode; label: string; hot?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={cn("grid size-[34px] place-items-center rounded-full", hot ? "bg-[var(--accent-subtle)] text-[var(--accent-text)]" : "bg-[var(--surface-sunken)] text-[var(--text-muted)]")}><I className="h-[18px] w-[18px]" /></span>
      <span className="ty-mono text-[18px] font-bold leading-none text-[var(--text-primary)]">{value}</span>
      <span className="text-[11.5px] text-[var(--text-muted)]">{label}</span>
    </div>
  );
}

function Row({ href, icon: I, title, sub, count, lead, trail }: { href: string; icon: IconType; title: string; sub: string; count?: number; lead?: React.ReactNode; trail?: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-3.5 px-4 py-3.5 transition-colors active:bg-[var(--surface-hover)]">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--surface-sunken)] text-[var(--text-secondary)]"><I className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1">
        {lead}
        <span className="block truncate text-[15.5px] font-semibold text-[var(--text-primary)]">{title}</span>
        <span className="block truncate text-[13px] text-[var(--text-muted)]">{sub}</span>
      </span>
      {trail ?? (count ? <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[var(--accent)] px-1.5 text-[12px] font-bold text-white">{count > 99 ? "99+" : count}</span> : null)}
      <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
    </Link>
  );
}
