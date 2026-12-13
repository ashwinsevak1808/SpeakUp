import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { STEPS } from "@/lib/data";
import { FREE_UNTIL_LABEL } from "@/lib/access";
import { Container } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Illustration } from "@/components/Illustration";
import { FaqList } from "@/components/FaqList";
import { TryLesson } from "@/components/home/TryLesson";
import { Nudges } from "@/components/Nudges";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/* Prices are not shown on the home page on purpose: learners see the plan inside their dashboard after registering. */

/* Real fixes taught in the lessons (lib/path-data.ts), for the scrolling strip. */
const FIXES = [
  ["Myself Rahul.", "My name is Rahul."],
  ["She is engineer.", "She is an engineer."],
  ["I waited for a hour.", "I waited for an hour."],
  ["He is a good in maths.", "He is good at maths."],
  ["The life is beautiful.", "Life is beautiful."],
  ["Does he likes tea?", "Does he like tea?"],
  ["Sun is very hot today.", "The sun is very hot today."],
];

const PATHS = [
  {
    illo: "path-daily", icon: "book", tag: "Free", title: "Daily lessons",
    text: "One short lesson a day. Learn on your phone, whenever it suits you.",
    points: ["60 lessons + 44 grammar topics", "Speaking practice with instant checks", "Weekly tests to track progress"],
    cta: "Start free", href: "/signup?goal=daily", dark: false,
  },
  {
    illo: "path-live", icon: "users", tag: "With trainers", title: "Live classes",
    text: "Speak with a real trainer on Google Meet and get corrected on the spot.",
    points: ["Live classes with trainers", "Personal feedback on your speaking", "Certificate of Completion"],
    cta: "Register for live classes", href: "/signup?goal=live", dark: true,
  },
];

const FOR_WHO = [
  { illo: "who-student", icon: "graduation", title: "Students", text: "Speak up in class and college interviews." },
  { illo: "who-jobseeker", icon: "briefcase", title: "Job seekers", text: "Nail “Tell me about yourself.”" },
  { illo: "who-professional", icon: "presentation", title: "Working people", text: "Talk in meetings without the fear." },
  { illo: "who-home", icon: "smile", title: "Total beginners", text: "Start from simple sentences. Zero stress." },
];

function Pill({ href, children, variant = "dark", className }: { href: string; children: React.ReactNode; variant?: "dark" | "light" | "outline" | "outlineLight"; className?: string }) {
  const v = {
    dark: "bg-brand-700 text-white hover:bg-brand-800",
    light: "bg-white text-brand-900 hover:bg-brand-100",
    outline: "border-2 border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",
    outlineLight: "border-2 border-white/40 text-white hover:bg-white/10",
  }[variant];
  return (
    <Link href={href} className={cn("group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-bold transition-all duration-200 active:scale-[0.98]", v, className)}>
      {children}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={cn("mb-4 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]", light ? "bg-white/10 text-brand-200" : "bg-brand-100 text-brand-700")}>{children}</p>;
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="pb-10 pt-8 sm:pt-14 lg:pb-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-brand-900 px-3 py-1 text-sm font-bold text-brand-900"><span className="h-2 w-2 animate-pulse rounded-full bg-brand-600" />Free until {FREE_UNTIL_LABEL}</p>
              <h1 className="font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.04em] text-brand-950 sm:text-7xl lg:text-[86px]">
                Speak English with{" "}
                <span className="mt-2 inline-block -rotate-2 rounded-full bg-brand-600 px-4 pb-2 pt-1 text-white sm:px-6">confidence.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted sm:text-xl">Short daily lessons, simple grammar and live classes with real trainers.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Pill href="/signup">Register for free</Pill>
                <Pill href="#choose" variant="outline">How it works</Pill>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <Illustration name="hero-learner" icon="chat" priority alt="A young learner speaking English confidently on a video class" className="aspect-[4/3] w-full rounded-[2rem] bg-brand-100" />
              {/* Stickers */}
              <div className="absolute -left-3 top-6 rotate-[-6deg] rounded-2xl bg-white px-4 py-3 shadow-xl shadow-brand-900/15 sm:-left-6" aria-hidden>
                <p className="text-xs font-semibold text-muted line-through">Myself Rahul.</p>
                <p className="flex items-center gap-1.5 font-bold text-brand-900"><span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>My name is Rahul.</p>
              </div>
              <div className="absolute -bottom-5 right-4 grid h-24 w-24 rotate-[10deg] place-items-center rounded-full bg-brand-900 text-center text-xs font-extrabold uppercase leading-tight tracking-wide text-white shadow-xl sm:h-28 sm:w-28 sm:text-sm" aria-hidden>
                Live<br />classes<br />on Meet
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ================= SCROLLING STRIP: common mistakes, fixed ================= */}
      <div className="my-8 -rotate-1 bg-brand-900 py-4 sm:my-12" aria-label="Common English mistakes and their fixes">
        <div className="se-marquee flex w-max gap-10 whitespace-nowrap">
          {[...FIXES, ...FIXES].map(([bad, good], i) => (
            <span key={i} className="inline-flex items-center gap-3 text-lg font-bold sm:text-xl" aria-hidden={i >= FIXES.length}>
              <span className="text-brand-300 line-through decoration-2">{bad}</span>
              <ArrowRight className="h-4 w-4 text-brand-400" aria-hidden />
              <span className="text-white">{good}</span>
              <span className="ml-6 text-brand-500" aria-hidden>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ================= TWO WAYS TO LEARN ================= */}
      <section id="choose" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Pick your vibe</Eyebrow>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-brand-950 sm:text-6xl">Two ways to learn. Both easy.</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {PATHS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className={cn("group flex flex-col overflow-hidden rounded-[2rem] transition-transform duration-300 hover:-translate-y-1", p.dark ? "bg-brand-900 text-white" : "bg-brand-50 text-brand-950")}>
                <div className="p-3 pb-0">
                  <Illustration name={p.illo} icon={p.icon} className={cn("aspect-[16/9] rounded-[1.5rem]", p.dark ? "bg-brand-800" : "bg-brand-100")} />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className={cn("w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider", p.dark ? "bg-brand-600 text-white" : "bg-white text-brand-800")}>{p.tag}</span>
                  <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h3>
                  <p className={cn("mt-2 text-[17px]", p.dark ? "text-brand-100" : "text-muted")}>{p.text}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 font-medium">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{pt}
                      </li>
                    ))}
                  </ul>
                  <Pill href={p.href} variant={p.dark ? "light" : "dark"} className="mt-8 w-full">{p.cta}</Pill>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= MADE FOR YOU ================= */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Made for you</Eyebrow>
              <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-brand-950 sm:text-6xl">Start from where you are.</h2>
            </div>
            <Link href="/signup" className="group inline-flex shrink-0 items-center gap-2 font-bold text-brand-700">Start at your level <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
        </Container>
        {/* Swipe on phones, grid on desktop */}
        <div className="mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {FOR_WHO.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05} className={cn("w-[72%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] border-2 border-brand-100 bg-white transition-transform duration-300 hover:-translate-y-1 sm:w-[45%] lg:w-auto", i % 2 ? "hover:rotate-1" : "hover:-rotate-1")}>
              <Illustration name={w.illo} icon={w.icon} className="aspect-square rounded-none" />
              <div className="p-5">
                <h3 className="font-display text-xl font-extrabold text-brand-950">{w.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-brand-950 sm:text-6xl">4 steps. That’s it.</h2>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => {
              const last = i === STEPS.length - 1;
              return (
                <Reveal key={s.title} delay={i * 0.06} className={cn("relative flex flex-col overflow-hidden rounded-[1.75rem] p-6", last ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-950")}>
                  <span className={cn("font-display text-7xl font-extrabold leading-none tracking-tighter", last ? "text-brand-500" : "text-brand-200")}>0{i + 1}</span>
                  <span className="mt-6 grid h-11 w-11 place-items-center rounded-full bg-white text-brand-700"><Icon name={s.icon} /></span>
                  <h3 className="mt-4 font-display text-xl font-extrabold">{s.title}</h3>
                  <p className={cn("mt-2 text-[15px]", last ? "text-brand-100" : "text-muted")}>{s.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ================= TRY IT ================= */}
      <section className="py-10 sm:py-16">
        <Container>
          <div className="grid items-center gap-10 rounded-[2.5rem] bg-brand-900 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
            <Reveal>
              <Eyebrow light>Try it now · no sign-up</Eyebrow>
              <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">Can you get 3 out of 3?</h2>
              <p className="mt-5 max-w-md text-lg text-brand-100">This is how every lesson feels: a quick question, instant feedback and a reason you will remember.</p>
            </Reveal>
            <Reveal delay={0.1}><TryLesson /></Reveal>
          </div>
        </Container>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal className="mb-8 text-center">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-brand-950 sm:text-5xl">Quick answers</h2>
          </Reveal>
          <FaqList limit={5} searchable={false} hidePrices />
          <p className="mt-8 text-center"><Link href="/faq" className="group inline-flex items-center gap-2 font-bold text-brand-700">See all questions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></p>
        </Container>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="pb-16 pt-4 sm:pb-24">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-brand-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <span aria-hidden className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-600" />
            <span aria-hidden className="absolute -bottom-16 -right-8 h-56 w-56 rounded-full bg-brand-800" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-7xl">Your English glow-up starts today.</h2>
              <p className="mx-auto mt-5 max-w-md text-lg text-brand-100">Register free and do lesson 1 in the next few minutes.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Pill href="/signup" variant="light">Register for free</Pill>
                <Pill href="/how-it-works" variant="outlineLight">See how it works</Pill>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <Nudges />
    </div>
  );
}
