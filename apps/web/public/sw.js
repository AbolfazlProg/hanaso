/*
 * HANASO — the service worker (Phase-3 CP-1, 2026-12-21; push from
 * HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * Dependency-free, same-origin (/sw.js), three responsibilities:
 *  1. `push` → show the reminder notification (fa);
 *  2. `notificationclick` → focus an open HANASO tab or open the payload url;
 *  3. offline resilience (NEW — Phase-3 CP-1):
 *     - precache the static offline shell + manifest + icons at install;
 *     - same-origin GET navigation: network first, offline shell on failure;
 *     - hashed static assets: cache-first; media (audio/writing data):
 *       stale-while-revalidate with a bounded cache;
 *     - `/api/*` is NEVER cached (user data + auth stay network-only —
 *       a cached review submission or session read would be a lie).
 *     - `message` SKIP_WAITING → the explicit update action only (the new
 *       worker waits; the app never reloads the learner behind their back).
 */
const VERSION = 'hanaso-pwa-v1';
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const MEDIA_CACHE = `${VERSION}-media`;
const MEDIA_CACHE_MAX = 80;
const OFFLINE_URL = '/offline';
const PRECACHE = [
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/maskable-512.png',
  '/icons/apple-180.png',
  '/icons/favicon-32.png',
  '/icons/favicon-16.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await cache.addAll(PRECACHE);
    })(),
  );
  /* NO skipWaiting here — an updated worker waits until the learner taps
   * «به‌روزرسانی» (the update bar posts SKIP_WAITING). */
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== SHELL_CACHE && key !== STATIC_CACHE && key !== MEDIA_CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

/* ------------------------------------------------------------ fetch policy */

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return; // POST/PUT never touch the cache
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never cache foreign/opaque
  if (url.pathname === '/sw.js') return; // always the fresh worker
  if (url.pathname.startsWith('/api/')) return; // user data + auth: network only

  if (req.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(req));
    return;
  }
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(req, STATIC_CACHE));
    return;
  }
  if (url.pathname.startsWith('/audio/') || url.pathname.startsWith('/writing-data/')) {
    event.respondWith(staleWhileRevalidate(req, MEDIA_CACHE, MEDIA_CACHE_MAX));
  }
});

async function networkFirstNavigation(req) {
  try {
    const fresh = await fetch(req);
    return fresh;
  } catch {
    const shell = await caches.match(OFFLINE_URL, { ignoreSearch: true });
    if (shell) return shell;
    return Response.error();
  }
}

async function cacheFirst(req, cacheName) {
  const cached = await caches.match(req, { ignoreSearch: false });
  if (cached) return cached;
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.ok) {
      const cache = await caches.open(cacheName);
      await cache.put(req, fresh.clone());
    }
    return fresh;
  } catch {
    return Response.error();
  }
}

async function staleWhileRevalidate(req, cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req, { ignoreSearch: false });
  const network = fetch(req)
    .then(async (fresh) => {
      if (fresh && fresh.ok) {
        await cache.put(req, fresh.clone());
        await trimCache(cache, maxEntries);
      }
      return fresh;
    })
    .catch(() => null);
  return cached || (await network) || Response.error();
}

async function trimCache(cache, maxEntries) {
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  // FIFO: the oldest inserted entry is deleted first.
  for (let i = 0; i < keys.length - maxEntries; i += 1) {
    await cache.delete(keys[i]);
  }
}

/* --------------------------------------------------------------- messages */

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') self.skipWaiting();
  if (data.type === 'PWA_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: VERSION });
  }
});

/* ------------------------------------------------------------------- push */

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
