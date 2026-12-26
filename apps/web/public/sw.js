/*
 * HANASO — the service worker (Phase-3 CP-1, 2026-12-21; push from
 * HOME-DASHBOARD CP-2, 2026-12-20; OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * Dependency-free, same-origin (/sw.js), three responsibilities:
 *  1. `push` → show the reminder notification (fa);
 *  2. `notificationclick` → focus an open HANASO tab or open the payload url;
 *  3. offline resilience (Phase-3 CP-1, hardened in FINAL-QUALITY CP-2):
 *     - precache the static offline shell + the offline lesson shell + the
 *       offline review shell + manifest + icons at install;
 *     - same-origin GET navigation: network first, offline shell on failure;
 *     - hashed static assets: cache-first; media (audio/writing data):
 *       stale-while-revalidate with a bounded cache;
 *     - `/api/*` is NEVER cached (user data + auth stay network-only —
 *       a cached review submission or session read would be a lie).
 *     - `message` SKIP_WAITING → the explicit update action only (the new
 *       worker waits; the app never reloads the learner behind their back).
 *
 * OFFLINE-FIRST CP-1 (v6): the MEDIA bound rises 80 → 200 — the lesson
 * pre-download shares this cache with the review deck (a station carries
 * ~30–60 audio pairs; the old bound would evict the review deck's audio the
 * moment two lessons landed). Still FIFO-bounded, still quota-respectful.
 *
 * OFFLINE-FIRST CP-2 (v7): the /offline hub gained the offline MODE door
 * (the only mode surface guaranteed reachable with no network — the settings
 * and review pages are dynamic RSC). The version bump re-scrapes the shell
 * so the precached hub carries the new island.
 *
 * OFFLINE-FIRST CP-3 (v8): the walk-event queue bumped IndexedDB v2 → v3
 * (the `walks` store). LAW: every DB_VERSION bump rides with a SW version
 * bump — a precached shell still carrying the OLD idb module would fail to
 * open the upgraded DB (VersionError) and honestly-degrade to «not
 * prepared». The bump re-scrapes all three shells so their client code
 * always matches the schema they open.
 *
 * OFFLINE-FIRST CP-4 (v9): the /offline hub gained the connection status
 * dot (the offline home is where the connection truth matters most).
 *
 * OFFLINE-FIRST CP-5 (v10): the root layout gained the BackNavigator (the
 * mobile back law) — every precached shell carries it too.
 *
 * OFFLINE-FIRST CP-6..CP-9 (v11): the shells picked up the CP-6 box
 * redesign, the CP-7 goal messages, and the CP-8 loading chrome (the
 * layout-level progress bar) — the final release bump re-scrapes them.
 *
 * UX/OFFLINE/PERF/REVIEW CP-2 (v12): THE TAB LAW — notificationclick now
 * only FOCUSES an existing window (never client.navigate, never a second
 * window while one is open; openWindow stays the cold-start fallback).
 */
const VERSION = 'hanaso-pwa-v15';
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const MEDIA_CACHE = `${VERSION}-media`;
const MEDIA_CACHE_MAX = 200;
const OFFLINE_URL = '/offline';
const PRECACHE = [
  OFFLINE_URL,
  /* PHASE-3 CP-2 — the offline review shell (static, no server data). */
  '/review/offline',
  /* OFFLINE-FIRST CP-1 — the offline LESSON shell (static, reads the pack
   * from IndexedDB; the precached page answers for itself while offline). */
  '/learn/offline',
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
      /* PROD-BUGS CP2 — the install is FAULT-TOLERANT: the old
       * `cache.addAll(PRECACHE)` was ALL-OR-NOTHING — one missing/quota-
       * failed URL rejected the whole install, `serviceWorker.ready` never
       * settled and the enable-push button hung into «موقتاً با مشکل مواجه
       * شد». Now every URL is cached in its own try/catch (exactly like
       * precacheShellAssets below); a missing asset retries on the next
       * install/activation and can never kill the worker. */
      await precacheEach(cache, PRECACHE);
      await precacheShellAssets(cache);
    })(),
  );
  /* NO skipWaiting here — an updated worker waits until the learner taps
   * «به‌روزرسانی» (the update bar posts SKIP_WAITING). */
});

/**
 * Tolerant precache: each URL rides its own try/catch, `cache: 'reload'`
 * bypasses any stale HTTP cache, and a failed URL NEVER fails the install.
 */
async function precacheEach(cache, urls) {
  for (const url of urls) {
    try {
      const response = await fetch(url, { cache: 'reload' });
      if (response.ok) await cache.put(url, response);
    } catch {
      /* one failed URL must not fail the install (retried next install) */
    }
  }
}

/**
 * The offline pages are server-rendered shells whose client chunks are hashed
 * per build. The HTML links them, so the worker reads those links (and the
 * CSS font/media URLs) at install and caches exactly what the THREE shells
 * need — nothing speculative, and a missing chunk never fails the install.
 */
async function precacheShellAssets(cache) {
  const urls = new Set();
  for (const page of [OFFLINE_URL, '/review/offline', '/learn/offline']) {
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
          await precacheEach(shell, PRECACHE);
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
    /* A precached page (the offline lesson/review shells) answers for
     * ITSELF — with ignoreSearch, because the offline lesson shell carries
     * its station coordinates in ?c=&s= (the static page reads them from
     * IndexedDB, never from the network); only an un-cached URL falls back
     * to the generic offline page. */
    const own = await caches.match(req, { ignoreSearch: true });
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

/* PROD-REMAINING CP25 — the RICH notification law: every modern
 * showNotification capability is enabled through FEATURE DETECTION with an
 * honest fallback (browsers without an option simply ignore it — the card
 * still shows with title+body+icon everywhere):
 *   icon / image / actions / tag / renotify / requireInteraction /
 *   timestamp / data / vibrate / badge / dir / lang
 * The category picks the dedicated icon from the brand family + the
 * replacement tag (same-category cards replace, never stack). */
const NOTIFY_ICONS = {
  reminder: '/icons/notify-192.png',
  streak: '/icons/notify-streak-192.png',
  security: '/icons/notify-security-192.png',
  lesson: '/icons/notify-lesson-192.png',
};

self.addEventListener('push', (event) => {
  let payload = { title: 'هاناسو', body: '', url: '/review', category: 'reminder' };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch {
    /* a non-JSON push still shows the honest default body */
  }
  const category = NOTIFY_ICONS[payload.category] ? payload.category : 'reminder';

  /* the always-safe core (every browser that has push shows these) */
  const options = {
    body: payload.body,
    lang: 'fa',
    dir: 'rtl',
    icon: NOTIFY_ICONS[category],
    tag: `hanaso-${category}`, // same-category replacement, never a stack
    data: { url: payload.url, category, actions: payload.actions ?? [] },
    timestamp: payload.timestamp ?? Date.now(),
  };

  /* FEATURE DETECTION — each capability enabled only where it exists */
  try {
    if ('badge' in Notification.prototype) {
      /* the Android status-bar badge: the mono brand H */
      options.badge = '/icons/badge-72.png';
    }
    if ('image' in Notification.prototype && payload.image) {
      options.image = payload.image;
    }
    if ('renotify' in Notification.prototype) {
      /* a same-tag replacement re-alerts (the new reminder really is new) */
      options.renotify = true;
    }
    if ('requireInteraction' in Notification.prototype && payload.requireInteraction === true) {
      options.requireInteraction = true; // security cards stay until acted on
    }
    if ('vibrate' in Notification.prototype && Array.isArray(payload.vibrate)) {
      options.vibrate = payload.vibrate;
    }
    if ('actions' in Notification.prototype && Array.isArray(payload.actions) && payload.actions.length > 0) {
      /* the quick-action buttons (Chrome/Edge + Android; silently absent
       * elsewhere — the body tap remains the universal door) */
      options.actions = payload.actions.slice(0, 2).map((a) => ({
        action: a.action,
        title: a.title,
        ...(a.icon ? { icon: a.icon } : {}),
      }));
    }
  } catch {
    /* a detection glitch must never kill the notification — the core shows */
  }

  event.waitUntil(self.registration.showNotification(payload.title, options));
});

/* ------------------------------------------------- subscription renewal (CP1) */

/* account-security-push-email CP1 — `pushsubscriptionchange`: the push
 * service expired/rotated our subscription (the browser fires this on its
 * own). Without a handler the learner silently went UNNOTIFIED forever
 * (the server kept POSTing to a dead endpoint until it 404-pruned).
 * The renewal: read the server's VAPID public key → resubscribe → re-POST
 * the fresh subscription to /api/push/subscribe (with `replacesEndpoint`
 * so the server drops the dead row in the same write). Best-effort by
 * design: a renewal failure must never crash the worker — the next
 * settings-page activation rebuilds everything honestly. */
self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keyRes = await fetch('/api/push/vapid');
        const keyJson = await keyRes.json();
        const publicKey = keyJson?.data?.publicKey;
        if (!publicKey) return;
        const padding = '='.repeat((4 - (publicKey.length % 4)) % 4);
        const b64 = (publicKey + padding).replace(/-/g, '+').replace(/_/g, '/');
        const raw = atob(b64);
        const applicationServerKey = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i += 1) applicationServerKey[i] = raw.charCodeAt(i);
        const oldEndpoint = self.registration.pushManager.getSubscription
          ? (await self.registration.pushManager.getSubscription())?.endpoint
          : null;
        const sub = await self.registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey,
        });
        await fetch('/api/push/subscribe', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            endpoint: sub.endpoint,
            keys: sub.keys,
            ...(oldEndpoint && oldEndpoint !== sub.endpoint ? { replacesEndpoint: oldEndpoint } : {}),
          }),
        });
      } catch {
        /* the next settings-page activation rebuilds honestly */
      }
    })(),
  );
});

self.addEventListener('notificationclick', (event) => {
  /* an ACTION button routes by its key (the quick door: «شروع مرور» lands
   * straight on the cards); the body tap keeps the TAB LAW below. */
  const action = event.action || null;
  event.notification.close();
  const data = event.notification.data || {};
  const url = data.url || '/review';
  event.waitUntil(
    (async () => {
      /* CP-2 (UX/OFFLINE/PERF/REVIEW 2026-12-24) — THE TAB LAW:
       * a notification tap must NEVER yank the learner's current page away
       * (client.navigate() used to force-navigate whatever lesson/writing
       * page was open to /review behind their back — the owner's «تب‌ها یا
       * پنجره‌های اضافه باز می‌شوند» report) and must never open a SECOND
       * window while one is open. The law:
       *   1. ANY open HANASO window is focused — nothing else;
       *   2. only when NO window exists at all does openWindow() start one
       *      (the honest cold-start case).
       * The payload url stays on the notification's data — the focused app
       * decides where to land; the deep link itself is a future, explicit
       * opt-in, never a silent navigation. */
      const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          /* the ACTION door may post the deep link to the focused app (an
           * explicit user press on the action button, not a silent nav) */
          if (action && 'postMessage' in client) {
            client.postMessage({ type: 'HANASO_NOTIFICATION_ACTION', action, url });
          }
          await client.focus();
          return; // one window exists → focus it; NO navigate, NO new tab
        }
      }
      await self.clients.openWindow(action ? url : url);
    })(),
  );
});

/* -------------------------------------- background sync (UX/OFFLINE/PERF/REVIEW CP-4, v13) */

const SYNC_TAG = 'hanaso-sync';
const META_CURRENT_LEARNER = 'current-learner';

self.addEventListener('sync', (event) => {
  if (event.tag !== SYNC_TAG) return;
  /* The waitUntil keeps the browser retrying the tag while the replay fails
   * (still offline) — the browser's own backoff rides with the tag. */
  event.waitUntil(replayPendingFromWorker());
});

/**
 * The CLOSED-PAGE replay — the page twin lives in
 * modules/offline/reviews.ts + walk-queue.ts (the same endpoints, the same
 * idempotent keys: clientReviewId / clientWalkEventId — the server's
 * dedupe laws make a concurrent double replay harmless).
 *
 * The learner law (G3): ONLY the current learner's events (the meta-store
 * mirror of the scope) + the legacy scope replay under the current session —
 * an event owned by a DIFFERENT learner is never replayed under this
 * session's cookie. No current-learner fact → nothing to replay (the page
 * path owns it when it opens).
 */
async function replayPendingFromWorker() {
  var scope = await metaReadCurrentLearner();
  if (!scope) {
    await notifyPagesPendingSynced();
    return;
  }
  /* 1) the pending REVIEW ops (the current learner's + the legacy ones). */
  try {
    var reviewOps = await idbReadScoped('pending', scope);
    var legacyOps = scope === 'legacy' ? [] : await idbReadScoped('pending', 'legacy');
    var ops = reviewOps.concat(legacyOps).sort(function (a, b) {
      return (a.at || 0) - (b.at || 0);
    });
    for (var i = 0; i < ops.length; i += 1) {
      var op = ops[i];
      try {
        var res = await fetch(op.endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(op.body),
        });
        var json = null;
        try {
          json = await res.json();
        } catch {
          json = null;
        }
        if (res.ok && json && json.ok) {
          /* deleted ONLY after 2xx + ok (the page twin's law) */
          await idbDeleteKey('pending', op.key);
        }
      } catch {
        /* still offline — the sync event (or the page) retries */
      }
    }
  } catch {
    /* IDB unavailable in this context — the page path owns the replay */
  }
  /* 2) the WALK events (the same learner law; the body replays verbatim —
   * the route adds clientWalkEventId to nothing: the queue's replay body
   * carries it; the worker mirrors the page twin's shape). */
  try {
    var walkOps = await idbReadScoped('walks', scope);
    var legacyWalks = scope === 'legacy' ? [] : await idbReadScoped('walks', 'legacy');
    var events = walkOps.concat(legacyWalks).sort(function (a, b) {
      return (a.at || 0) - (b.at || 0);
    });
    for (var j = 0; j < events.length; j += 1) {
      var ev = events[j];
      if (!ev || ev.status === 'refused') continue;
      try {
        var wres = await fetch('/api/curriculum/station', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(Object.assign({}, ev.body, { clientWalkEventId: ev.id })),
        });
        var wjson = null;
        try {
          wjson = await wres.json();
        } catch {
          wjson = null;
        }
        if (wres.ok && wjson && wjson.ok) {
          await idbDeleteKey('walks', ev.key);
        }
      } catch {
        /* still offline — the sync event (or the page) retries */
      }
    }
  } catch {
    /* IDB unavailable — the page path owns it */
  }
  await notifyPagesPendingSynced();
}

/** Tell any open page the worker replayed (its pending badge re-reads). */
async function notifyPagesPendingSynced() {
  try {
    var clientsList = await self.clients.matchAll({ includeUncontrolled: true });
    for (var i = 0; i < clientsList.length; i += 1) {
      clientsList[i].postMessage({ type: 'hanaso:pending-synced' });
    }
  } catch {
    /* no clients — the next page load re-reads the honest counts */
  }
}

/* ---- the worker's raw IDB helpers (the meta + scoped reads) ---- */

function idbOpenHanaso() {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open('hanaso-offline', 4);
    req.onupgradeneeded = function () {
      /* the versionchange may create the meta store (the page's v4 upgrade
       * owns the full law; the worker only ever READS). */
      var handle = req.result;
      if (!handle.objectStoreNames.contains('meta')) {
        handle.createObjectStore('meta', { keyPath: 'key' });
      }
    };
    req.onsuccess = function () {
      resolve(req.result);
    };
    req.onerror = function () {
      reject(req.error);
    };
  });
}

function idbMetaGet(key) {
  return idbOpenHanaso().then(function (db) {
    return new Promise(function (resolve, reject) {
      try {
        var tx = db.transaction('meta', 'readonly');
        var req = tx.objectStore('meta').get(key);
        req.onsuccess = function () {
          resolve(req.result ? req.result.value : null);
        };
        req.onerror = function () {
          reject(req.error);
        };
        tx.oncomplete = function () {
          db.close();
        };
      } catch (err) {
        /* PROD-BUGS CP2 — the pre-fix bare `catch {}` left `e` UNBOUND, so
         * this very handler threw ReferenceError and mis-settled the
         * Promise (the background-sync replay path could hang). The error
         * is now actually delivered to the reject. */
        reject(err);
      }
    });
  });
}

function metaReadCurrentLearner() {
  return idbMetaGet(META_CURRENT_LEARNER).catch(function () {
    return null;
  });
}

function idbReadScoped(storeName, learnerId) {
  return idbOpenHanaso().then(function (db) {
    return new Promise(function (resolve, reject) {
      try {
        var tx = db.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).getAll();
        req.onsuccess = function () {
          var rows = req.result || [];
          /* EXACT scope only — the caller concats the legacy rows itself
           * (never a double-read of the legacy ops). */
          resolve(
            rows.filter(function (r) {
              return r.learnerId === learnerId;
            }),
          );
        };
        req.onerror = function () {
          reject(req.error);
        };
        tx.oncomplete = function () {
          db.close();
        };
      } catch (err) {
        reject(err);
      }
    });
  });
}

function idbDeleteKey(storeName, key) {
  return idbOpenHanaso().then(function (db) {
    return new Promise(function (resolve, reject) {
      try {
        var tx = db.transaction(storeName, 'readwrite');
        var req = tx.objectStore(storeName).delete(key);
        req.onsuccess = function () {
          resolve(true);
        };
        req.onerror = function () {
          reject(req.error);
        };
        tx.oncomplete = function () {
          db.close();
        };
      } catch (err) {
        reject(err);
      }
    });
  });
}
