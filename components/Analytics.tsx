"use client";
/**
 * Google Analytics 4, only after the visitor accepts analytics cookies (India's DPDP Act expects consent).
 * Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) on the host; without it nothing loads and no banner shows.
 * Page views on client-side navigation are sent by GA4's "enhanced measurement" (browser history events).
 * The footer's "Cookie settings" link fires the `cookie-settings` event to show the banner again.
 */
import Script from "next/script";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "se-analytics-consent"; // "granted" | "denied"

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (v: string) => { try { localStorage.setItem(KEY, v); } catch {} };

/* The visitor's choice as a tiny store: localStorage, plus "reopen the banner" from the footer link. */
let reopened = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  const open = () => { reopened = true; emit(); };
  listeners.add(cb); window.addEventListener("cookie-settings", open);
  return () => { listeners.delete(cb); window.removeEventListener("cookie-settings", open); };
};
const snapshot = () => (reopened ? null : read());

export function Analytics() {
  const choice = useSyncExternalStore(subscribe, snapshot, () => undefined); // undefined on the server: render nothing
  const setChoice = (v: string) => { save(v); reopened = false; emit(); };
  if (!GA_ID || choice === undefined) return null;

  const decide = (v: "granted" | "denied") => {
    save(v);
    // Declining after accepting: stop sending and forget GA's cookies.
    if (v === "denied") {
      (window as unknown as { [k: string]: boolean })[`ga-disable-${GA_ID}`] = true;
      document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_ga")).forEach((n) => { document.cookie = `${n}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`; document.cookie = `${n}=; Max-Age=0; path=/`; });
    }
    setChoice(v);
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
          `}</Script>
        </>
      )}
      {choice === null && (
        <div role="dialog" aria-label="Cookie choice" className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-[60] mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 shadow-2xl sm:p-5 print:hidden">
          <p className="text-[15px] leading-relaxed text-ink">
            We use analytics cookies to see which pages help learners most, so we can make SpeakEasy better. No ads, and we never sell your data. <Link href="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">Privacy Policy</Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => decide("granted")} className="flex-1 rounded-md bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800">Accept</button>
            <button onClick={() => decide("denied")} className="flex-1 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand-50">Decline</button>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer link that lets a visitor change their cookie choice. */
export function CookieSettingsLink({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return <button type="button" onClick={() => window.dispatchEvent(new Event("cookie-settings"))} className={className}>Cookie settings</button>;
}
