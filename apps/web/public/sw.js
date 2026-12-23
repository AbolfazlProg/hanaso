/*
 * HANASO — the service worker (Phase-3 CP-1, 2026-12-21; push from
 * HOME-DASHBOARD CP-2, 2026-12-20; OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * Dependency-free, same-origin (/sw.js), four responsibilities:
 *  1. `push` → show the reminder notification (fa);
 *  2. `notificationclick` → focus an open HANASO tab or open the payload url;
 *  3. offline resilience:
 *     - precache the static offline shell + manifest + icons at install;
 *     - same-origin GET navigation: network first, offline shell on failure;
 *     - hashed static assets: cache-first; media (audio/writing data):
 *       stale-while-revalidate with a bounded cache;
 *     - `/api/*` is NEVER cached (user data + auth stay network-only —
 *       a cached review submission or session read would be a lie);
 *     - the OFFLINE-FIRST lesson cache (`hanaso-lessons`) holds the prepared
 *       station/map HTML (written by the page via Cache API while online);
 *       a cached navigation answers for ITSELF offline (networkFirst), so
 *       prepared lessons open with the network down.
 *     - `message` SKIP_WAITING → the explicit update action only (the new
 *       worker waits; the app never reloads the learner behind their back).
 */
const VERSION = 'hanaso-pwa-v8';
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const MEDIA_CACHE = `${VERSION}-media`;
/* Fixed (unversioned) on purpose: the page writes prepared-lesson HTML here
 * across releases; staleness is tracked by the lesson record's release id
 * (re-prepared online) — NOT by nuking the cache on every worker update. */
const LESSONS_CACHE = 'hanaso-lessons';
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
          .filter((key) => key !== SHELL_CACHE && key !== STATIC_CACHE && key !== MEDIA_CACHE && key !== LESSONS_CACHE)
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
    const fresh = await fetch(req);
    /* OFFLINE-FIRST CP-3 — the SHELF-REFRESHING shell: a successful online
     * navigation to a precached shell page (/offline, /review/offline)
     * writes through to the shell cache. Without this, a release that does
     * not change sw.js's bytes would keep serving the OLD shell HTML (with
     * its OLD chunk names) offline — the write-through keeps the offline
     * shell current after every online visit, release discipline or not. */
    try {
      const url = new URL(req.url);
      if (fresh && fresh.ok && (url.pathname === OFFLINE_URL || url.pathname === '/review/offline')) {
        const cache = await caches.open(SHELL_CACHE);
        void cache.put(req, fresh.clone()).catch(() => undefined);
      }
      /* OFFLINE-FIRST CP-4 — a PREPARED lesson page refreshes the same
       * way: a successful online visit to a URL already in the lessons
       * cache writes through, so prepared pages never serve a stale
       * release's HTML offline (the release-id re-prepare covers the
       * metadata; this covers every online visit in between). */
      if (fresh && fresh.ok) {
        const lessons = await caches.open(LESSONS_CACHE);
        const existing = await lessons.match(url.origin + url.pathname, { ignoreSearch: false });
        if (existing) {
          void lessons.put(url.origin + url.pathname, fresh.clone()).catch(() => undefined);
        }
      }
    } catch {
      /* the refresh is best-effort — the response itself is already good */
    }
    return fresh;
  } catch {
    /* A precached page (the offline review shell, a prepared lesson) answers
     * for ITSELF; only an un-cached URL falls back to the generic offline
     * page. */
    const own = await caches.match(req, { ignoreSearch: false });
    if (own) return own;
    /* OFFLINE-FIRST CP-1 — a prepared page answers for its QUERY VARIANTS
     * (the map's ?s= section deep-links, the ?block= anchors): the cached
     * plain URL is the same page, a far better answer offline than the
     * generic shell (an honest, documented degradation — the cached walk
     * view serves; replay mode is an online nicety). */
    try {
      const url = new URL(req.url);
      if (url.search) {
        const byPath = await caches.match(url.origin + url.pathname, { ignoreSearch: false });
        if (byPath) return byPath;
      }
    } catch {
      /* not a parseable URL — fall through to the shell */
    }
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
