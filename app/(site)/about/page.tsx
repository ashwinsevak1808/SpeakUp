import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About SpeakEasy", description: "SpeakEasy helps people across India speak English with confidence through daily online lessons and live classes with skilled trainers." };

const BELIEFS = [
  { icon: "mic", title: "Practice beats theory", text: "Every lesson ends with you speaking, not just reading." },
  { icon: "smile", title: "Mistakes are welcome", text: "No scores, no failing. Get it wrong, try again, learn why." },
  { icon: "calendar", title: "Small and daily", text: "One short lesson a day beats a long one once a month." },
  { icon: "pin", title: "From anywhere", text: "100% online. Your phone or computer is your classroom." },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="English you can actually use." text="For people who understand English but freeze when they have to speak it: at interviews, in meetings, on calls and in everyday life." />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <SectionHeading eyebrow="Why we exist" title="You don’t need more theory. You need practice." className="mb-0!" />
          <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Many of us studied English for years at school and still hesitate to speak. The problem is rarely knowledge. It is the lack of safe, regular practice and clear feedback.</p>
            <p>SpeakEasy fixes that with a short lesson every day that ends in speaking, every grammar topic explained simply, and live online classes where our trainers help you speak and correct you kindly.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="What we believe" title="Four simple ideas" />
        <div className="grid gap-4 sm:grid-cols-2">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05} className={cn("rounded-[2rem] p-7 sm:p-9", i === 0 ? "bg-brand-900 text-white" : "bg-brand-50 text-brand-950")}>
              <span className={cn("grid h-12 w-12 place-items-center rounded-full", i === 0 ? "bg-brand-600 text-white" : "bg-white text-brand-700")}><Icon name={b.icon} className="h-6 w-6" /></span>
              <h3 className="mt-6 font-display text-2xl font-extrabold">{b.title}</h3>
              <p className={cn("mt-2 text-lg", i === 0 ? "text-brand-100" : "text-muted")}>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
