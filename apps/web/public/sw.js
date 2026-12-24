/*
 * HANASO — the service worker (OFFLINE-ROOT CP3/CP4, 2026-12-24; v5 line:
 * Phase-3 CP-1 2026-12-21; push from HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * Dependency-free, same-origin (/sw.js). Responsibilities:
 *  1. `push` → show the reminder notification (fa);
 *  2. `notificationclick` → reuse an open HANASO window (focus + path-aware
 *     navigate); openWindow only when none exists (CP2 law);
 *  3. offline-first (CP3):
 *     - precache the static offline shell + manifest + icons at install;
 *     - DURABLE caches for user-prepared content: hashed static chunks,
 *       media (audio/writing data) and the VISITED/PREPARED station pages
 *       survive a deploy (content-addressed URLs are immutable — a release
 *       can never make them wrong; v5 wiped them on every VERSION bump and
 *       a "prepared" deck silently lost its assets);
 *     - `/learn/**` navigations: network-first, cached on success, and the
 *       cached page answers offline — a station the learner visited (or
 *       prepared) re-opens with its full teaching content, writing
 *       practice and audio;
 *     - other navigations: network first, offline shell on failure;
 *     - `/api/*` is NEVER cached (user data + auth stay network-only —
 *       a cached review submission or session read would be a lie).
 *  4. `sync` (CP4) — Background Sync 'hanaso-sync': replay the IndexedDB
 *     pending queue FROM THE WORKER (same endpoint, same body, same
 *     idempotency keys — the server's duplicate law makes the page's and
 *     the worker's replays converge). This is the only path that flushes a
 *     queued review when the browser regains connectivity with every
 *     HANASO page closed.
 *  5. `message` SKIP_WAITING → the explicit update action only (the new
 *     worker waits; the app never reloads the learner behind their back).
 */
const VERSION = 'hanaso-pwa-v6';
/* versioned: wiped per release, rebuilt at install (the shell HTML itself) */
const SHELL_CACHE = `${VERSION}-shell`;
/* DURABLE (CP3): survive deploys — hashed URLs are immutable content */
const STATIC_CACHE = 'hanaso-static';
const MEDIA_CACHE = 'hanaso-media';
const STATION_CACHE = 'hanaso-stations';
const STATIC_CACHE_MAX = 400;
const MEDIA_CACHE_MAX = 240;
const OFFLINE_URL = '/offline';
const PENDING_DB = 'hanaso-offline';
const PENDING_DB_VERSION = 2;
const PENDING_STORE = 'pending';
const SYNC_TAG = 'hanaso-sync';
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
      collectDocumentAssets(html, urls);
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

/** The /_next/static URLs one HTML document links (script + css + preload). */
function collectDocumentAssets(html, urls) {
  for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
    urls.add(match[1]);
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const keep = new Set([SHELL_CACHE, STATIC_CACHE, MEDIA_CACHE, STATION_CACHE]);
      await Promise.all(keys.filter((key) => !keep.has(key)).map((key) => caches.delete(key)));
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
    /* CP3 — the curriculum surfaces (lesson journey + stations) are cached
     * on every successful visit and re-served offline; everything else keeps
     * the network-first + offline-shell law. */
    if (url.pathname === '/learn' || url.pathname.startsWith('/learn/')) {
      event.respondWith(stationNavigation(req, url));
      return;
    }
    event.respondWith(networkFirstNavigation(req));
    return;
  }
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(req, STATIC_CACHE, STATIC_CACHE_MAX));
    return;
  }
  if (url.pathname.startsWith('/audio/') || url.pathname.startsWith('/writing-data/')) {
    event.respondWith(staleWhileRevalidate(req, MEDIA_CACHE, MEDIA_CACHE_MAX));
  }
});

/** Network-first for a /learn page; the visit is CACHED (page + its chunks). */
async function stationNavigation(req, url) {
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.status === 200 && !url.searchParams.has('_rsc')) {
      /* cache the page + its document assets, asynchronously — a cache
       * failure must never break the visit itself */
      void cacheStationVisit(req, fresh.clone()).catch(() => undefined);
    }
    return fresh;
  } catch {
    const own = await caches.match(req, { ignoreSearch: false });
    if (own) return own;
    const loose = await caches.match(req, { ignoreSearch: true });
    if (loose) return loose;
    const shell = await caches.match(OFFLINE_URL, { ignoreSearch: true });
    if (shell) return shell;
    return Response.error();
  }
}

/** Cache one visited station page (HTML) + the chunks its HTML links. */
async function cacheStationVisit(req, response) {
  const cache = await caches.open(STATION_CACHE);
  const html = await response.text();
  await cache.put(req, new Response(html, response));
  const urls = new Set();
  collectDocumentAssets(html, urls);
  for (const url of urls) {
    try {
      const asset = await fetch(url);
      if (asset && asset.status === 200) await cache.put(url, asset);
    } catch {
      /* a missing chunk degrades to the network when online */
    }
  }
  await trimCache(cache, STATION_CACHE_MAX);
}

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

async function cacheFirst(req, cacheName, maxEntries) {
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
      void trimCache(cache, maxEntries).catch(() => undefined);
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

/* ------------------------------------------- background sync (CP4) */

self.addEventListener('sync', (event) => {
  if (event.tag !== SYNC_TAG) return;
  /* The waitUntil keeps the browser retrying the tag while the replay fails
   * (still offline) — the browser's own backoff. */
  event.waitUntil(replayPendingFromWorker());
});

/**
 * Replay the IndexedDB pending queue from the worker — the closed-page path.
 * The page runs the SAME replay through modules/offline/reviews.ts when it is
 * open; both sides send the identical operation (same clientReviewId /
 * clientEventId) and the server answers `duplicate` to the second arrival, so
 * a concurrent double replay can never double-record anything.
 */
async function replayPendingFromWorker() {
  let ops = [];
  try {
    ops = await idbReadAllPending();
  } catch {
    return; /* IDB unavailable in this context — the page path owns it */
  }
  if (!ops || ops.length === 0) return;
  for (const op of ops) {
    try {
      const res = await fetch(op.endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(op.body),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json && json.ok) {
        await idbDeletePending(op.id);
      }
    } catch {
      /* still offline — the sync event (or the page) retries */
    }
  }
  /* tell any open page so its pending badge updates (best-effort) */
  const clientsList = await self.clients.matchAll({ includeUncontrolled: true });
  for (const client of clientsList) client.postMessage({ type: 'hanaso:pending-synced' });
}

function idbOpenPending() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(PENDING_DB, PENDING_DB_VERSION);
    req.onupgradeneeded = () => {
      const handle = req.result;
      if (!handle.objectStoreNames.contains('packs')) handle.createObjectStore('packs', { keyPath: 'filter' });
      if (!handle.objectStoreNames.contains('pending')) handle.createObjectStore('pending', { keyPath: 'id' });
      if (!handle.objectStoreNames.contains('stationPacks'))
        handle.createObjectStore('stationPacks', { keyPath: 'chapter' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('indexeddb-open-failed'));
  });
}

function idbReadAllPending() {
  return new Promise((resolve, reject) => {
    idbOpenPending()
      .then((handle) => {
        const tx = handle.transaction(PENDING_STORE, 'readonly');
        const req = tx.objectStore(PENDING_STORE).getAll();
        req.onsuccess = () => resolve(req.result ?? []);
        req.onerror = () => reject(req.error ?? new Error('indexeddb-request-failed'));
      })
      .catch(reject);
  });
}

function idbDeletePending(id) {
  return new Promise((resolve, reject) => {
    idbOpenPending()
      .then((handle) => {
        const tx = handle.transaction(PENDING_STORE, 'readwrite');
        const req = tx.objectStore(PENDING_STORE).delete(id);
        req.onsuccess = () => resolve(undefined);
        req.onerror = () => reject(req.error ?? new Error('indexeddb-request-failed'));
      })
      .catch(reject);
  });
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
