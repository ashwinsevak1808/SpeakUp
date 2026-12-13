import type { Metadata } from "next";
import { STEPS } from "@/lib/data";
import { ButtonLink, PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/how-it-works" }, title: "How It Works", description: "Register free, do one short lesson a day, join live online classes with our trainers, and earn your certificate." };

/* The five parts of every daily lesson (from the course's own "How the course works" card). */
const LESSON = [
  { icon: "coffee", title: "Warm-up", text: "One useful phrase to get going." },
  { icon: "bulb", title: "Learn", text: "One clear rule with examples." },
  { icon: "check", title: "Try it", text: "Quick questions, instant feedback." },
  { icon: "mic", title: "Speak", text: "Say it out loud. We check it." },
  { icon: "award", title: "Finish", text: "Keep your streak going." },
];

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="Fluency is a habit. We help you build it." text="Four simple steps, all online, on your phone or computer.">
        <ButtonLink href="/signup" size="lg">Register for free →</ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="The journey" title="4 steps. That’s it." />
        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <Reveal key={s.title} delay={i * 0.05} className={cn("flex flex-col rounded-[2rem] p-7 sm:p-9", last ? "bg-brand-900 text-white" : "bg-brand-50 text-brand-950")}>
                <div className="flex items-start justify-between">
                  <span className={cn("grid h-12 w-12 place-items-center rounded-full", last ? "bg-brand-600 text-white" : "bg-white text-brand-700")}><Icon name={s.icon} className="h-6 w-6" /></span>
                  <span className={cn("font-display text-7xl font-extrabold leading-none tracking-tighter", last ? "text-brand-700" : "text-brand-200")}>0{i + 1}</span>
                </div>
                <h2 className="mt-8 font-display text-2xl font-extrabold sm:text-3xl">{s.title}</h2>
                <p className={cn("mt-2 text-lg", last ? "text-brand-100" : "text-muted")}>{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow="Every day" title="What one lesson looks like" text="About 20 minutes, in five short parts." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {LESSON.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.05} className={cn("rounded-[1.75rem] border-2 border-brand-100 bg-white p-5 transition-transform duration-300 hover:-translate-y-1", i === 4 && "col-span-2 sm:col-span-1")}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-700 text-white"><Icon name={l.icon} /></span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-brand-950">{l.title}</h3>
              <p className="mt-1 text-[15px] text-muted">{l.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
