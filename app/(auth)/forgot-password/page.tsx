import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/learn/AuthForm";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default function ForgotPage() {
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-950 sm:text-5xl">Forgot your password?</h1>
      <p className="mb-8 mt-3 text-lg text-muted">Enter your email and we will send you a 6-digit code. Then you can choose a new password.</p>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-brand-50" />}><AuthForm mode="forgot" /></Suspense>
    </>
  );
}
