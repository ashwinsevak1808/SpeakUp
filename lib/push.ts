"use client";
/**
 * Daily lesson reminders on this device (web push) and "install the app".
 * Android / desktop: works in the browser. iPhone: only after "Add to Home Screen" (iOS 16.4+), then from the app.
 */

const VAPID = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

export type PushState = "unsupported" | "needs-install" | "blocked" | "off" | "on";

export const isIOS = () => typeof navigator !== "undefined" && (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
export const isStandalone = () => typeof window !== "undefined" && (window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true);
const canPush = () => typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

/* ---------- install prompt (Android / desktop Chrome) ---------- */
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let installEvent: InstallEvent | null = null;
const installListeners = new Set<() => void>();
export const canInstall = () => !!installEvent && !isStandalone();
export const onInstallChange = (cb: () => void) => { installListeners.add(cb); return () => { installListeners.delete(cb); }; };
export async function install() {
  if (!installEvent) return false;
  await installEvent.prompt();
  const { outcome } = await installEvent.userChoice;
  installEvent = null; installListeners.forEach((l) => l());
  return outcome === "accepted";
}

/** Call once when the student area opens: registers the service worker and listens for the install prompt. */
let started = false;
export function startApp() {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e as InstallEvent; installListeners.forEach((l) => l()); });
  window.addEventListener("appinstalled", () => { installEvent = null; installListeners.forEach((l) => l()); });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
}

/* ---------- reminders ---------- */
async function registration() {
  return (await navigator.serviceWorker.getRegistration("/")) ?? navigator.serviceWorker.register("/sw.js");
}

export async function pushState(): Promise<PushState> {
  if (!VAPID) return "unsupported";
  if (!canPush()) return isIOS() && !isStandalone() ? "needs-install" : "unsupported";
  if (Notification.permission === "denied") return "blocked";
  const sub = await (await registration()).pushManager.getSubscription();
  return sub && Notification.permission === "granted" ? "on" : "off";
}

function key(b64: string) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

/** Asks for permission (must run from a tap), subscribes this device and saves it. Returns an error message or null. */
export async function enableReminders(): Promise<string | null> {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") return perm === "denied" ? "Notifications are blocked. Allow them for this site in your phone or browser settings." : "Please tap Allow to get reminders.";
    const reg = await registration();
    await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key(VAPID) }));
    const res = await fetch("/api/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(sub.toJSON()) });
    if (!res.ok) return ((await res.json().catch(() => ({}))) as { error?: string }).error ?? "Could not turn on reminders. Please try again.";
    return null;
  } catch {
    return "Could not turn on reminders on this device. Please try again.";
  }
}

export async function disableReminders() {
  const sub = await (await registration()).pushManager.getSubscription();
  if (!sub) return;
  await fetch("/api/push", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
  await sub.unsubscribe().catch(() => {});
}
