"use client";
/**
 * Log in, sign up, forgot password and new password.
 * Log in = email + password. Sign up = name, email, password, then a 6-digit code from the email confirms it.
 * Forgot password = email, then the code from the email, then the new password (on /reset-password).
 * The codes are sent by Supabase through our own SMTP (Brevo); see SETUP-SUPABASE.md.
 */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { isStaff, login, NOT_CONFIRMED, requestPasswordReset, resendSignupCode, signup, updatePassword, useAuth, verifyResetCode, verifySignupCode } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/Spinner";
import { Eye, EyeOff } from "@/components/learn/icons";

type Mode = "login" | "signup" | "forgot" | "reset";
const BUSY: Record<Mode, string> = { login: "Logging in…", signup: "Creating your account…", forgot: "Sending the code…", reset: "Saving your password…" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const inputCls = "w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const linkError = params.get("error") === "link";
  const { status, user } = useAuth();
  const dest = next && (next.startsWith("/learn") || next.startsWith("/admin")) ? next : isStaff(user?.role) ? "/admin" : "/learn";
  const [v, setV] = useState({ name: "", email: "", password: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState(linkError ? "That link has expired or was already used. Please try again." : "");
  /** Waiting for a code: "confirm" = sign-up code, "reset" = forgot-password code. */
  const [codeFor, setCodeFor] = useState<"" | "confirm" | "reset">("");
  const [busy, setBusy] = useState(false);
  /** Signed in: keep the button busy until the dashboard has opened, so it never looks stuck. */
  const [left, setLeaving] = useState(false);
  const leaving = left || (status === "auth" && mode !== "reset");
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (status !== "auth") return;
    if (mode === "forgot") router.replace("/reset-password"); // code accepted: choose the new password
    else if (mode !== "reset") router.replace(dest);
  }, [status, dest, router, mode]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === "signup" && v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (mode !== "reset" && !EMAIL.test(v.email.trim())) e.email = "Please enter a valid email address.";
    if (mode === "signup" || mode === "reset") { if (v.password.length < 8) e.password = "Use at least 8 characters."; }
    else if (mode === "login" && !v.password) e.password = "Please enter your password.";
    return e;
  };

  async function submit(ev: FormEvent) {
    ev.preventDefault(); setFormErr("");
    const e = validate(); setErrs(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    if (mode === "signup") {
      const r = await signup(v.name, v.email, v.password);
      if (r.error) setFormErr(r.error); else if (r.confirm) setCodeFor("confirm"); else setLeaving(true);
    } else if (mode === "login") {
      const err = await login(v.email, v.password);
      if (err === NOT_CONFIRMED) { const e2 = await resendSignupCode(v.email); if (e2) setFormErr(e2); else setCodeFor("confirm"); }
      else if (err) setFormErr(err); else setLeaving(true);
    } else if (mode === "forgot") {
      const err = await requestPasswordReset(v.email); if (err) setFormErr(err); else setCodeFor("reset");
    } else {
      const err = await updatePassword(v.password); if (err) setFormErr(err); else { setLeaving(true); router.replace(dest); }
    }
    setBusy(false);
  }

  if (codeFor) {
    return (
      <CodeStep
        email={v.email.trim()} purpose={codeFor} leaving={leaving}
        verify={(c) => (codeFor === "confirm" ? verifySignupCode(v.email, c) : verifyResetCode(v.email, c))}
        resend={() => (codeFor === "confirm" ? resendSignupCode(v.email) : requestPasswordReset(v.email))}
        back={() => { setCodeFor(""); setFormErr(""); }}
      />
    );
  }
  if (mode === "reset" && status === "anon") {
    return <p className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">To choose a new password, first get a code by email. <Link href="/forgot-password" className="font-semibold underline underline-offset-4">Send me a code</Link>.</p>;
  }

  const field = (name: "name" | "email" | "password", label: string, type: string, auto: string) => (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={`a-${name}`} className="block text-sm font-semibold text-ink">{label}</label>
        {name === "password" && mode === "login" && <Link href="/forgot-password" className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline">Forgot password?</Link>}
      </div>
      <div className="relative">
        <input
          id={`a-${name}`} name={name} type={name === "password" && show ? "text" : type} autoComplete={auto} value={v[name]}
          inputMode={name === "email" ? "email" : undefined}
          onChange={(e) => setV({ ...v, [name]: e.target.value })}
          aria-invalid={!!errs[name]} aria-describedby={errs[name] ? `a-${name}-err` : undefined}
          className={cn(inputCls, name === "password" && "pr-12", errs[name] ? "border-red-600" : "border-brand-200 hover:border-brand-300")}
        />
        {name === "password" && (
          <button type="button" onClick={() => setShow((x) => !x)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} aria-controls={`a-${name}`}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-2xl text-[var(--text-subtle,#8c968f)] transition-colors hover:text-brand-800">
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
      {errs[name] && <p id={`a-${name}-err`} role="alert" className="mt-1 text-sm font-medium text-red-600">{errs[name]}</p>}
    </div>
  );
  const label = { signup: "Create my account", login: "Log in", forgot: "Email me a code", reset: "Save new password" }[mode];

  return (
    <form onSubmit={submit} noValidate aria-busy={busy || leaving} className="space-y-4">
      <fieldset disabled={busy || leaving} className="space-y-4">
        {mode === "signup" && field("name", "Full name", "text", "name")}
        {mode !== "reset" && field("email", "Email", "email", "email")}
        {mode !== "forgot" && field("password", mode === "reset" ? "New password" : "Password", "password", mode === "login" ? "current-password" : "new-password")}
      </fieldset>
      {formErr && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{formErr}</p>}
      {mode === "signup" && <p className="text-xs leading-relaxed text-muted">We will email you a 6-digit code to confirm your email. By creating an account you agree to our <Link href="/terms" target="_blank" className="underline underline-offset-2">Terms</Link> and <Link href="/privacy" target="_blank" className="underline underline-offset-2">Privacy Policy</Link>.</p>}
      <button disabled={busy || leaving} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-700 py-4 text-base font-bold text-white transition-all hover:bg-brand-800 active:scale-[0.99] disabled:cursor-wait disabled:opacity-90">
        {(busy || leaving) && <Spinner />}
        <span aria-live="polite">{leaving ? (mode === "reset" ? "Saved. Opening your dashboard…" : "Opening your dashboard…") : busy ? BUSY[mode] : label}</span>
      </button>
      <p className="text-center text-sm text-muted">
        {mode === "signup" ? <>Already have an account? <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-brand-700 underline underline-offset-4">Log in</Link></>
          : mode === "login" ? <>New here? <Link href="/signup" className="font-semibold text-brand-700 underline underline-offset-4">Create a free account</Link></>
            : <>Remembered it? <Link href="/login" className="font-semibold text-brand-700 underline underline-offset-4">Log in</Link></>}
      </p>
    </form>
  );
}

/** "Enter the code we emailed you", with resend (30 s wait) and "use a different email". */
function CodeStep({ email, purpose, leaving, verify, resend, back }: {
  email: string; purpose: "confirm" | "reset"; leaving: boolean;
  verify: (code: string) => Promise<string | null>; resend: () => Promise<string | null>; back: () => void;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [wait, setWait] = useState(30);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => { ref.current?.focus(); }, []);
  useEffect(() => { if (wait <= 0) return; const t = setTimeout(() => setWait((w) => w - 1), 1000); return () => clearTimeout(t); }, [wait]);

  async function submit(e?: FormEvent) {
    e?.preventDefault(); setErr(""); setNote("");
    const c = code.replace(/\D/g, "");
    if (c.length < 6) { setErr("Enter the 6-digit code from the email."); return; }
    setBusy(true);
    const m = await verify(c);
    setBusy(false);
    if (m) setErr(m);
  }
  async function again() {
    setErr(""); setNote(""); setBusy(true);
    const m = await resend();
    setBusy(false);
    if (m) setErr(m); else { setNote("A new code is on its way."); setWait(30); setCode(""); ref.current?.focus(); }
  }

  const working = busy || leaving;
  return (
    <form onSubmit={submit} noValidate aria-busy={working} className="space-y-4">
      <div className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
        <p className="font-semibold text-brand-900">Check your email</p>
        <p className="mt-1">We sent a 6-digit code to <b className="break-all">{email}</b>{purpose === "confirm" ? " to confirm your account." : " to reset your password."} It can take a minute. Check Spam and Promotions too.</p>
      </div>
      <div>
        <label htmlFor="a-code" className="mb-1.5 block text-sm font-semibold text-ink">Code from the email</label>
        <input
          ref={ref} id="a-code" value={code} disabled={working}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 10))}
          inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" placeholder="123456" maxLength={10}
          className={cn(inputCls, "border-brand-300 text-center font-mono text-2xl tracking-[0.5em] placeholder:tracking-[0.5em] placeholder:text-brand-200 disabled:bg-brand-50")}
        />
      </div>
      {err && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
      {note && <p role="status" className="text-sm font-medium text-brand-700">{note}</p>}
      <button disabled={working} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-700 py-4 text-base font-bold text-white transition-all hover:bg-brand-800 active:scale-[0.99] disabled:cursor-wait disabled:opacity-90">
        {working && <Spinner />}
        <span aria-live="polite">{leaving ? (purpose === "confirm" ? "Opening your dashboard…" : "Code accepted…") : busy ? "Checking…" : purpose === "confirm" ? "Confirm and start learning" : "Continue"}</span>
      </button>
      <div className="flex items-center justify-between gap-3 text-sm">
        <button type="button" onClick={back} disabled={working} className="font-semibold text-brand-700 underline-offset-4 hover:underline">Use a different email</button>
        <button type="button" onClick={again} disabled={working || wait > 0} className="font-semibold text-brand-700 underline-offset-4 hover:underline disabled:text-muted disabled:no-underline">{wait > 0 ? `Send again in ${wait}s` : "Send a new code"}</button>
      </div>
    </form>
  );
}
