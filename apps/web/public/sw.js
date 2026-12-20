/*
 * HANASO — the Web-Push service worker (HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * Minimal, dependency-free, same-origin (/sw.js):
 *  - `push` → show the reminder notification (fa);
 *  - `notificationclick` → focus an open HANASO tab or open the payload's
 *    url (default /review — the reminder's destination);
 *  - nothing else: no caching, no offline tricks (the app is RSC-online).
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let payload = { title: 'هاناسو', body: '', url: '/review' };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch {
    /* a non-JSON push still shows the honest default body */
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      lang: 'fa',
      dir: 'rtl',
      tag: 'hanaso-daily-reminder', // replaces a stale same-day reminder
      data: { url: payload.url },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/review';
  event.waitUntil(
    (async () => {
      const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          await client.focus();
          if ('navigate' in client && client.url !== self.location.origin + url) {
            try {
              await client.navigate(url);
            } catch {
              /* already navigating — fine */
            }
          }
          return;
        }
      }
      await self.clients.openWindow(url);
    })(),
  );
});
