"use client";
import { useSearchParams } from "next/navigation";
import { FREE_UNTIL_LABEL } from "@/lib/access";

/** Register heading that matches the button the visitor pressed (?goal=live or ?goal=daily). */
export function SignupIntro() {
  const live = useSearchParams().get("goal") === "live";
  return (
    <>
      <p className="mb-4 inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">Free account · 1 minute</p>
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-950 sm:text-5xl">{live ? "Join live classes" : "Start learning free"}</h1>
      <p className="mb-8 mt-3 text-lg text-muted">
        {live
          ? "Create your free account first. You will choose your live class plan inside your dashboard."
          : `Every lesson is free until ${FREE_UNTIL_LABEL}. It takes less than a minute.`}
      </p>
    </>
  );
}
