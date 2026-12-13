import type { Metadata } from "next";
import { FAQS, MAIL_LINK, SITE } from "@/lib/data";
import { ButtonLink, PageHero, Section } from "@/components/Section";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = { alternates: { canonical: "/faq" }, title: "FAQ", description: "Answers to common questions about SpeakEasy English: free lessons, live classes, fees, certificates and how easy English learning works." };

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions." text="Search, or browse by topic. Cannot find your answer? Just ask us." />
      <Section>
        <FaqList />
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-brand-50 p-7 sm:p-9 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-brand-950">Still have a question?</h3>
              <p className="text-muted">Email {SITE.email}. We usually reply within a few hours.</p>
            </div>
            <div className="flex gap-3">
              <ButtonLink href={MAIL_LINK()} external>Email us</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
      <CTA />
    </>
  );
}
