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
const VERSION = 'hanaso-pwa-v5';
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const MEDIA_CACHE = `${VERSION}-media`;
const MEDIA_CACHE_MAX = 80;
const OFFLINE_URL = '/offline';
const PRECACHE = [
  OFFLINE_URL,
  /* PHASE-3 CP-2 — the offline review shell (static, no server data). */
  '/review/offline',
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
      await precacheShellAssets(cache);
    })(),
  );
  /* NO skipWaiting here — an updated worker waits until the learner taps
   * «به‌روزرسانی» (the update bar posts SKIP_WAITING). */
});

/**
 * The offline pages are server-rendered shells whose client chunks are hashed
 * per build. The HTML links them, so the worker reads those links (and the
 * CSS font/media URLs) at install and caches exactly what the two shells need
 * — nothing speculative, and a missing chunk never fails the install.
 */
async function precacheShellAssets(cache) {
  const urls = new Set();
  for (const page of [OFFLINE_URL, '/review/offline']) {
    try {
      const response = await fetch(page);
      if (!response.ok) continue;
      const html = await response.text();
      for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
        urls.add(match[1]);
      }
    } catch {
      /* the page itself is already precached; its chunks retry on next install */
    }
  }
  const cssUrls = [...urls].filter((url) => url.endsWith('.css'));
  for (const cssUrl of cssUrls) {
    try {
      const css = await (await fetch(cssUrl)).text();
      for (const match of css.matchAll(/url\((['"]?)(\/_next\/static\/media\/[^)'"]+)\1\)/g)) {
        urls.add(match[2]);
      }
    } catch {
      /* fonts are a visual nicety; the shell still works */
    }
  }
  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (response.ok) await cache.put(url, response);
    } catch {
      /* one failed asset must not fail the install */
    }
  }
}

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
      /* RESILIENT SHELL (FINAL-UX CP-6): the browser may evict cache entries
       * under storage pressure (a wiped profile loses them too). If the
       * offline shell is missing, rebuild the whole precache right now — the
       * offline door must never silently close. */
      const shell = await caches.open(SHELL_CACHE);
      const stillThere = await shell.match(OFFLINE_URL, { ignoreSearch: true });
      if (!stillThere) {
        try {
          await shell.addAll(PRECACHE);
          await precacheShellAssets(shell);
        } catch {
          /* offline at activation — the next install/activation retries */
        }
      }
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
    return await fetch(req);
  } catch {
    /* A precached page (the offline review shell) answers for ITSELF; only
     * an un-cached URL falls back to the generic offline page. */
    const own = await caches.match(req, { ignoreSearch: false });
    if (own) return own;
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
    if (fresh && fresh.status === 200) {
      /* A cache failure must NEVER lose a good response (see the media law
       * below — the FINAL-QUALITY CP-2 root cause). */
      const copy = fresh.clone();
      const cache = await caches.open(cacheName);
      void cache.put(req, copy).catch(() => undefined);
    }
    return fresh;
  } catch {
    return Response.error();
  }
}

async function staleWhileRevalidate(req, cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  /* A warm FULL entry answers the media element even for its ranged reads
   * (browsers accept a 200 body for a range request — this is exactly what
   * keeps the prepared offline review audio playable). */
  const cached = await cache.match(req, { ignoreSearch: false });
  if (cached) {
    void fetch(req)
      .then(async (fresh) => {
        if (fresh && fresh.status === 200 && !req.headers.has('range')) {
          await cache.put(req, fresh.clone());
          await trimCache(cache, maxEntries);
        }
      })
      .catch(() => undefined);
    return cached;
  }
  /* Cold cache: pass the request through UNTOUCHED. Media elements issue
   * ranged reads (Range: bytes=0-…); the server answers 206, and Cache.put
   * REJECTS partial responses — the old handler caught that put() throw and
   * collapsed the whole network branch into Response.error(), which is why
   * every first-listen play() promise never settled (the production audio
   * outage). Only a plain full 200 is cached — asynchronously, so a cache
   * failure can never break the response. */
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.status === 200 && !req.headers.has('range')) {
      const copy = fresh.clone();
      void cache.put(req, copy).catch(() => undefined);
      void trimCache(cache, maxEntries).catch(() => undefined);
    }
    return fresh;
  } catch {
    return Response.error();
  }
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
      /* CP2 (2026-12-24) — the navigation law: an existing HANASO window is
       * ALWAYS reused (focus), never duplicated. openWindow fires ONLY when
       * no same-origin window exists at all (the notification opened the
       * first one). The old exact-string compare (`client.url !== origin +
       * url`) was almost always true (query strings), so every click also
       * hijacked the learner's current page even when it was ALREADY the
       * target — now the target PATH decides, and a window already on the
       * target path is only focused. */
      const target = new URL(url, self.location.origin);
      for (const client of clientList) {
        if (!client.url.startsWith(self.location.origin)) continue;
        let path = null;
        try {
          path = new URL(client.url).pathname;
        } catch {
          path = null;
        }
        if ('focus' in client) await client.focus();
        if (path !== null && 'navigate' in client && path !== target.pathname) {
          try {
            await client.navigate(url);
          } catch {
            /* already navigating — fine */
          }
        }
        return;
      }
      await self.clients.openWindow(url);
    })(),
  );
});
