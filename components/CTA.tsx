import { Reveal } from "./Reveal";
import { ButtonLink, Container } from "./Section";

export function CTA({ title = "Your English glow-up starts today.", text = "Register free and do lesson 1 in the next few minutes." }: { title?: string; text?: string }) {
  return (
    <section className="pb-16 pt-6 sm:pb-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-brand-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <span aria-hidden className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-600" />
          <span aria-hidden className="absolute -bottom-16 -right-8 h-56 w-56 rounded-full bg-brand-800" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-brand-100">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/signup" variant="light" size="lg">Register for free →</ButtonLink>
              <ButtonLink href="/how-it-works" variant="ghost" size="lg">See how it works</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
