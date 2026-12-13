import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/learn/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-950 sm:text-5xl">Welcome back</h1>
      <p className="mb-8 mt-3 text-lg text-muted">Log in to continue your practice.</p>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-50" />}><AuthForm mode="login" /></Suspense>
    </>
  );
}
