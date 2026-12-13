import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Photo } from "./Photo";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({ children, className, id, tone = "white" }: { children: ReactNode; className?: string; id?: string; tone?: "white" | "soft" | "dark" }) {
  const tones = { white: "bg-white", soft: "bg-brand-50", dark: "bg-brand-900 text-white" };
  return (
    <section id={id} className={cn("py-16 sm:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, align = "left", dark, className }: { eyebrow?: string; title: ReactNode; text?: string; align?: "center" | "left"; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("mb-10 max-w-2xl sm:mb-12", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("mb-4 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]", dark ? "bg-white/10 text-brand-200" : "bg-brand-100 text-brand-700")}>{eyebrow}</p>}
      <h2 className={cn("font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl", dark ? "text-white" : "text-brand-950")}>{title}</h2>
      {text && <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-brand-100" : "text-muted")}>{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, text, children, image, imageAlt, crumb }: { eyebrow: string; title: ReactNode; text?: string; children?: ReactNode; image?: string; imageAlt?: string; crumb?: string }) {
  return (
    <section className="pb-6 pt-6 sm:pt-10">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-50 px-6 py-12 sm:px-12 sm:py-16">
          <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-100" />
          <span aria-hidden className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-brand-100/70" />
          <div className={cn("relative grid items-center gap-10", image && "lg:grid-cols-[1.1fr_0.9fr]")}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm font-medium text-muted">
                <Link href="/" className="hover:text-brand-700">Home</Link>
                <span aria-hidden>/</span>
                <span className="text-brand-800">{crumb ?? eyebrow}</span>
              </nav>
              <p className="mb-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">{eyebrow}</p>
              <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-brand-950 sm:text-6xl">{title}</h1>
              {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{text}</p>}
              {children && <div className="mt-8">{children}</div>}
            </div>
            {image && <Photo name={image} alt={imageAlt ?? ""} className="aspect-[4/3] rounded-[2rem]" priority />}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ButtonLink({ href, children, variant = "primary", className, external, size = "md" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light" | "ghost"; className?: string; external?: boolean; size?: "sm" | "md" | "lg" }) {
  const v = {
    primary: "bg-brand-700 text-white hover:bg-brand-800",
    outline: "border-2 border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",
    light: "bg-white text-brand-800 hover:bg-brand-100",
    ghost: "border-2 border-white/40 text-white hover:bg-white/10",
  }[variant];
  const s = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-[15px]", lg: "px-8 py-4 text-base" }[size];
  const cls = cn("inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 active:scale-[0.98]", v, s, className);
  return external ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a> : <Link href={href} className={cls}>{children}</Link>;
}

export function Arrow() {
  return <span aria-hidden>→</span>;
}
