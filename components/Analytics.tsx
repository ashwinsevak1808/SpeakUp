"use client";
/**
 * Google Tag Manager (and the analytics tags inside it). Analytics is ON by default (opt-out):
 * a notice explains it, and "Turn off" (or "Cookie settings" in the footer) stops it. Ads storage stays denied.
 * Container: NEXT_PUBLIC_GTM_ID (defaults to ours). Optional direct GA4: NEXT_PUBLIC_GA_ID.
 * Page views on client-side navigation come from GA4 "enhanced measurement" (browser history events).
 * The footer's "Cookie settings" link fires the `cookie-settings` event to show the banner again.
 */
import Script from "next/script";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5KNL6DPD";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ON = !!(GTM_ID || GA_ID);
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
  // The off switch only appears when the visitor opens "Cookie settings" from the footer.
  const fromSettings = useSyncExternalStore(subscribe, () => reopened, () => false);
  const setChoice = (v: string) => { save(v); reopened = false; emit(); };
  if (!ON || choice === undefined) return null;

  const decide = (v: "granted" | "denied") => {
    save(v);
    // Turning analytics off: tell the tags, forget GA's cookies, and reload without any tags.
    if (v === "denied") {
      const w = window as unknown as { dataLayer?: unknown[]; [k: string]: unknown };
      w.dataLayer?.push(["consent", "update", { analytics_storage: "denied" }]);
      if (GA_ID) w[`ga-disable-${GA_ID}`] = true;
      document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_ga")).forEach((n) => { document.cookie = `${n}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`; document.cookie = `${n}=; Max-Age=0; path=/`; });
    }
    setChoice(v);
    if (v === "denied") location.reload();
  };

  return (
    <>
      {choice !== "denied" && (
        <>
          <Script id="tags-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
            gtag('js', new Date());
            ${GA_ID ? `gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });` : ""}
            ${GTM_ID ? `dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });` : ""}
          `}</Script>
          {GTM_ID && <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />}
          {GA_ID && <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />}
        </>
      )}
      {choice === null && (
        <div role="dialog" aria-label="Cookie choice" className="cookie-note fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-[60] mx-auto max-w-xl rounded-2xl border border-line bg-white p-4 shadow-2xl sm:p-5 print:hidden">
          <p className="text-[15px] leading-relaxed text-ink">
            We use analytics cookies to see which pages help learners most. No ads, and we never sell your data. <Link href="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">Privacy Policy</Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => decide("granted")} className="flex-1 rounded-md bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800">OK</button>
            {fromSettings && <button onClick={() => decide("denied")} className="flex-1 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand-50">Turn off</button>}
          </div>
        </div>
      )}
    </>
  );
}

/** Footer link that lets a visitor change their cookie choice. */
export function CookieSettingsLink({ className }: { className?: string }) {
  if (!ON) return null;
  return <button type="button" onClick={() => window.dispatchEvent(new Event("cookie-settings"))} className={className}>Cookie settings</button>;
}
