"use client";
/** Speaking tips, laid out like short posts: tip of the day on top, then one card per tip. */
import { Fragment, useState } from "react";
import { BookOpen, Mic, PenLine, Sparkles, Target, Volume2, type IconType } from "@/components/learn/icons";
import { TIPS, type Tip } from "@/lib/learn-data";
import { PageTitle, Tabs } from "@/components/learn/ui";
import { cn } from "@/lib/utils";

/** One icon per tip category. The app uses a single accent colour, so categories differ by icon and label only. */
const CAT_ICON: Record<Tip["cat"], IconType> = { Speaking: Mic, Listening: Volume2, Vocabulary: BookOpen, Confidence: Sparkles, Grammar: PenLine, Interviews: Target };
const CATS = ["All", ...Array.from(new Set(TIPS.map((t) => t.cat)))] as ("All" | Tip["cat"])[];

/** Phrases in 'single quotes' are things to say: show them as highlighted chips. Apostrophes inside words are left alone. */
function Said({ text, dark }: { text: string; dark?: boolean }) {
  const parts = text.split(/((?:^|(?<=[\s(:]))'.+?'(?=[\s.,;:)!?]|$))/g);
  return (
    <>
      {parts.map((p, i) => /^'.+'$/.test(p)
        ? <span key={i} className={cn("rounded-md px-1.5 py-0.5 font-semibold [box-decoration-break:clone]", dark ? "bg-white/12 text-[#8fd3ad]" : "bg-[var(--accent-subtle)] text-[var(--accent-text)]")}>{p.slice(1, -1)}</span>
        : <Fragment key={i}>{p}</Fragment>)}
    </>
  );
}

export default function Tips() {
  const [cat, setCat] = useState<"All" | Tip["cat"]>("All");
  const [day] = useState(() => Math.floor(Date.now() / 86400000)); // same tip all day, a new one tomorrow
  const list = TIPS.filter((t) => cat === "All" || t.cat === cat);
  const today = TIPS[day % TIPS.length];
  const TI = CAT_ICON[today.cat];

  return (
    <div className="nx-page">
      <PageTitle eyebrow={`${TIPS.length} tips · one small habit at a time`} title="Speaking tips" text="Short, practical advice you can use today. Pick one and try it before you sleep." />

      {cat === "All" && (
        <section aria-label="Tip of the day" className="relative overflow-hidden rounded-[24px] bg-[#131a16] p-6 text-white sm:p-8">
          <span aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-white/[0.06]" />
          <div className="relative flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white/60"><TI className="h-4 w-4 text-[#8fd3ad]" />Tip of the day · {today.cat}</div>
          <h2 className="relative mt-3 max-w-2xl text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[36px]">{today.title}</h2>
          <p className="relative mt-3 max-w-2xl text-[16.5px] leading-[1.65] text-white/80"><Said text={today.text} dark /></p>
          <p className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white/90"><Sparkles className="h-3.5 w-3.5 text-[#8fd3ad]" />Try it once today</p>
        </section>
      )}

      <div className="nx-card px-5 max-lg:overflow-x-auto">
        <Tabs label="Tip categories" value={cat} onChange={setCat} className="pt-2" tabs={CATS.map((c) => ({ id: c, label: c, count: c === "All" ? TIPS.length : TIPS.filter((t) => t.cat === c).length }))} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => {
          const I = CAT_ICON[t.cat];
          const n = TIPS.indexOf(t) + 1;
          return (
            <article key={t.id} className="nx-card flex flex-col p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[var(--surface-sunken)] text-[var(--text-secondary)]"><I className="h-[18px] w-[18px]" /></span>
                <span className="text-[13px] font-semibold text-[var(--text-secondary)]">{t.cat}</span>
                <span className="ty-mono ml-auto text-[12px] font-semibold text-[var(--text-subtle)]">#{String(n).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-4 text-[20px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)]">{t.title}</h2>
              <p className="mt-2 text-[15.5px] leading-[1.65] text-[var(--text-secondary)]"><Said text={t.text} /></p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
