import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/learn/AuthForm";
import { SignupIntro } from "@/components/learn/SignupIntro";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return (
    <>
      <Suspense fallback={<div className="mb-8 h-36 animate-pulse rounded-2xl bg-brand-50" />}><SignupIntro /></Suspense>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-brand-50" />}><AuthForm mode="signup" /></Suspense>
    </>
  );
}
