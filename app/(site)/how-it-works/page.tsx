import type { Metadata } from "next";
import { STEPS } from "@/lib/data";
import { ButtonLink, PageHero, Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = { alternates: { canonical: "/how-it-works" }, title: "How It Works", description: "Register free, do one short lesson a day, join live online classes with our trainers, and earn your certificate." };


export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="Fluency is a habit, so we build one." text="Four simple steps, all online.">
        <ButtonLink href="/signup" size="lg">Register for free</ButtonLink>
      </PageHero>

      <Section>
        <div className="space-y-6">
          {STEPS.map((s, i) => (
            <Reveal key={s.title}>
              <div className="grid items-start gap-6 rounded-lg border border-line bg-white p-7 sm:grid-cols-[auto_1fr] sm:p-8">
                <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-brand-100 text-brand-700"><Icon name={s.icon} className="h-6 w-6" /></span>
                  <span className="font-display text-3xl font-bold text-brand-200">0{i + 1}</span>
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-brand-900">{s.title}</h2>
                  <p className="mt-2 max-w-2xl text-lg text-muted">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
