/* SpeakEasy service worker: shows the daily lesson reminder and opens the app when it is tapped.
   It does not cache pages, so students always get the latest lessons. */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data && event.data.text() }; }
  const title = data.title || "Time for today’s lesson";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || "One short lesson keeps your English moving. Tap to start.",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: "daily-lesson", // a new reminder replaces yesterday's instead of piling up
      renotify: true,
      data: { url: data.url || "/learn" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "/learn", self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if (w.url.startsWith(self.location.origin) && "focus" in w) { w.navigate(url); return w.focus(); }
      }
      return self.clients.openWindow(url);
    }),
  );
});
