import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About SpeakEasy", description: "SpeakEasy helps people across India speak English with confidence through daily online lessons and live classes with skilled trainers." };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="English you can actually use." text="SpeakEasy is an online English programme for people who understand English but freeze when they have to speak it: at interviews, in meetings, on calls and in everyday life." />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Why we exist" title="Most people do not need more theory. They need practice." className="!mb-6" />
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>Many of us studied English for years at school and still hesitate to speak. The problem is rarely knowledge. It is the lack of safe, regular practice and clear feedback.</p>
              <p>SpeakEasy fixes that with a short lesson every day that ends in speaking, every grammar topic explained simply with the common mistakes, and live online classes where our skilled trainers help you speak and correct you kindly.</p>
              <p>We are 100% online, so you can learn from anywhere in India, on your phone or computer.</p>
            </div>
          </Reveal>        </div>
      </Section>
      <CTA />
    </>
  );
}
