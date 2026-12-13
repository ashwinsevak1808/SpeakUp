"use client";
import { useEffect, useState } from "react";
import { Bell, BellOff, Download, Share, SquarePlus, X } from "lucide-react";
import { canInstall, disableReminders, enableReminders, install, isStandalone, onInstallChange, pushState, startApp, type PushState } from "@/lib/push";
import { btn } from "@/components/learn/ui";
import { cn } from "@/lib/utils";

export const REMINDER_TIME = "7:00 PM"; // EDIT together with the schedule in supabase/migrations/008_reminder_schedule.sql (13:30 UTC = 7:00 PM IST)
const HIDE_KEY = "se-reminder-card-hidden";

/** Registers the service worker once the student area opens. Render it once in the learn shell. */
export function AppStarter() {
  useEffect(() => { startApp(); }, []);
  return null;
}

function usePush() {
  const [state, setState] = useState<PushState | null>(null);
  const [installable, setInstallable] = useState(false);
  useEffect(() => {
    let alive = true;
    pushState().then((s) => alive && setState(s));
    const sync = () => setInstallable(canInstall());
    sync();
    const off = onInstallChange(sync);
    return () => { alive = false; off(); };
  }, []);
  return { state, setState, installable };
}

/** Dashboard card: turn on daily reminders (and install the app). Hides itself once reminders are on, or when closed. */
export function ReminderCard() {
  const { state, setState, installable } = usePush();
  // Read on first render is safe: the card stays empty until pushState() resolves in the browser anyway.
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem(HIDE_KEY) === "1"; } catch { return false; } });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  if (hidden || !state || state === "on" || state === "unsupported") return null;
  const close = () => { try { localStorage.setItem(HIDE_KEY, "1"); } catch {} setHidden(true); };
  const turnOn = async () => { setBusy(true); setErr(""); const e = await enableReminders(); setBusy(false); if (e) setErr(e); else setState("on"); };

  return (
    <section className="nx-card relative overflow-hidden p-5" aria-label="Daily reminders">
      <button onClick={close} aria-label="Hide" className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-[var(--text-subtle)] hover:bg-[var(--surface-hover)]"><X className="h-4 w-4" /></button>
      <div className="flex items-start gap-3.5 pr-8">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white"><Bell className="h-5 w-5" /></span>
        <div className="min-w-0">
          <h2 className="ty-head ty-ink">Never miss a day</h2>
          {state === "needs-install" ? (
            <>
              <p className="ty-note ty-muted mt-0.5">On iPhone, add SpeakEasy to your Home Screen first. Then open it from there and turn on reminders.</p>
              <ol className="ty-note mt-3 space-y-1.5 text-[var(--text-secondary)]">
                <li className="flex items-center gap-2"><span className="ty-mono ty-muted">1</span>Tap <Share className="inline h-4 w-4 text-[var(--accent)]" aria-label="Share" /> at the bottom of Safari</li>
                <li className="flex items-center gap-2"><span className="ty-mono ty-muted">2</span>Choose <SquarePlus className="inline h-4 w-4 text-[var(--accent)]" aria-hidden /> <b>Add to Home Screen</b></li>
                <li className="flex items-center gap-2"><span className="ty-mono ty-muted">3</span>Open SpeakEasy from your Home Screen</li>
              </ol>
            </>
          ) : state === "blocked" ? (
            <p className="ty-note ty-muted mt-0.5">Notifications are blocked for this site. Allow them in your phone or browser settings, then come back here.</p>
          ) : (
            <p className="ty-note ty-muted mt-0.5">Get one reminder at {REMINDER_TIME} on days you have not done your lesson yet.</p>
          )}
          {err && <p role="alert" className="ty-note mt-2 text-[var(--danger)]">{err}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {state === "off" && <button onClick={turnOn} disabled={busy} className={btn("primary", "md")}><Bell className="h-4 w-4" />{busy ? "Turning on…" : "Turn on reminders"}</button>}
            {installable && !isStandalone() && <button onClick={() => install()} className={btn("secondary", "md")}><Download className="h-4 w-4" />Install the app</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Settings row: reminders on/off for this device. */
export function ReminderSetting() {
  const { state, setState, installable } = usePush();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (!state) return null;
  const on = state === "on";
  const toggle = async () => {
    setBusy(true); setErr("");
    if (on) { await disableReminders(); setState("off"); }
    else { const e = await enableReminders(); if (e) setErr(e); else setState("on"); }
    setBusy(false);
  };
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="ty-subject ty-ink flex items-center gap-2">{on ? <Bell className="h-4 w-4 text-[var(--accent)]" /> : <BellOff className="h-4 w-4 text-[var(--text-subtle)]" />}Daily lesson reminder</p>
          <p className="ty-note ty-muted mt-0.5">
            {state === "unsupported" ? "This browser cannot show reminders. Try Chrome on Android, or install the app on iPhone."
              : state === "needs-install" ? "On iPhone: tap Share, then Add to Home Screen. Open SpeakEasy from there to turn this on."
                : state === "blocked" ? "Blocked. Allow notifications for this site in your settings."
                  : `${REMINDER_TIME} on days you have not studied yet. On this device only.`}
          </p>
        </div>
        {(state === "on" || state === "off") && (
          <button role="switch" aria-checked={on} aria-label="Daily lesson reminder" onClick={toggle} disabled={busy}
            className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60", on ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]")}>
            <span className={cn("absolute top-0.5 size-6 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
          </button>
        )}
      </div>
      {err && <p role="alert" className="ty-note mt-2 text-[var(--danger)]">{err}</p>}
      {installable && <button onClick={() => install()} className={cn(btn("secondary", "sm"), "mt-3")}><Download className="h-4 w-4" />Install the app</button>}
    </div>
  );
}
