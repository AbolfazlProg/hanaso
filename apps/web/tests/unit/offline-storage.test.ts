/**
 * OFFLINE-FIRST CP-2 — the storage manager: measurement + the SAFE cleanup.
 *
 * Laws under test:
 *  - the measurement sums the REAL local truth (lesson packs + their size
 *    estimates, the review deck's entries, the caches' measured bytes, the
 *    pending count);
 *  - cleanup removes ONLY stale lesson packs and media-cache entries no kept
 *    pack references;
 *  - the PENDING events are never touched (the mission law);
 *  - non-media caches (the app shell) are never touched;
 *  - a referenced asset survives; an orphan media entry is freed.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    lessons: new Map<string, unknown>(),
    packs: new Map<string, unknown>(),
    pending: new Map<string, unknown>(),
    localStorage: new Map<string, string>(),
    caches: new Map<string, { requests: Map<string, number>; deleted: Set<string> }>(),
  },
}));

vi.mock('@/modules/offline/idb', () => {
  const store = (name: string): Map<string, unknown> =>
    name === 'packs' ? memory.packs : name === 'pending' ? memory.pending : memory.lessons;
  return {
    PACK_STORE: 'packs',
    PENDING_STORE: 'pending',
    LESSON_STORE: 'lessons',
    LEGACY_SCOPE: 'legacy',
    scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
    idbPut: vi.fn(async (name: string, value: { key?: string; filter?: string; id?: string }) => {
      const key = String(value.key ?? (name === 'packs' ? value.filter : value.id));
      store(name).set(key, value);
    }),
    idbGet: vi.fn(async (name: string, key: string) => store(name).get(key) ?? null),
    idbGetAll: vi.fn(async (name: string) => [...store(name).values()]),
    idbGetAllByScope: vi.fn(async (name: string, learnerId: string) =>
      [...store(name).values()].filter((v) => (v as { learnerId?: string }).learnerId === learnerId),
    ),
    idbDelete: vi.fn(async (name: string, key: string) => {
      store(name).delete(key);
    }),
    idbClear: vi.fn(async (name: string) => {
      store(name).clear();
    }),
    idbCount: vi.fn(async (name: string) => store(name).size),
    idbClose: vi.fn(async () => undefined),
  };
});

import { saveLessonPack } from '@/modules/offline/lessons';
import { savePack } from '@/modules/offline/reviews';
import { measureOfflineStorage, cleanupRebuildableOfflineData } from '@/modules/offline/storage';
import type { OfflineReviewPack } from '@/modules/offline/types';

const LEARNER = 'learner-1';
const CHAPTER = 'kana-foundation-01';
const STATION_FRESH = 'stn-kana-01-orientation';
const STATION_STALE = 'stn-kana-01-a-row';

/** A cache whose entries carry a content-length; deletions are tracked. */
function fakeCacheStorage() {
  return {
    keys: vi.fn(async () => [...memory.caches.keys()]),
    open: vi.fn(async (name: string) => {
      const entry = memory.caches.get(name) ?? { requests: new Map<string, number>(), deleted: new Set<string>() };
      memory.caches.set(name, entry);
      const requestFor = (url: string) => ({ url: `https://hanaso.ir${url}`, method: 'GET' }) as Request;
      return {
        keys: vi.fn(async () => [...entry.requests.keys()].map(requestFor)),
        match: vi.fn(async (req: Request) => {
          const path = new URL(req.url).pathname;
          if (entry.deleted.has(path) || !entry.requests.has(path)) return null;
          const bytes = entry.requests.get(path) ?? 0;
          return { headers: { get: (n: string) => (n === 'content-length' ? String(bytes) : null) } } as Response;
        }),
        delete: vi.fn(async (req: Request) => {
          const path = new URL(req.url).pathname;
          if (!entry.requests.has(path)) return false;
          entry.deleted.add(path);
          return true;
        }),
      };
    }),
    match: vi.fn(async () => null),
  };
}

function reviewPack(entries: number): OfflineReviewPack {
  return {
    filter: 'all',
    preparedAt: new Date().toISOString(),
    entries: Array.from({ length: entries }, (_, i) => ({
      cardId: `card-${i}`,
      primary: 'kana',
    })) as unknown as OfflineReviewPack['entries'],
  } as OfflineReviewPack;
}

describe('the storage manager (CP-2)', () => {
  beforeEach(() => {
    memory.lessons.clear();
    memory.packs.clear();
    memory.pending.clear();
    memory.localStorage.clear();
    memory.caches.clear();
    memory.localStorage.set('hanaso.learnerId.v1', LEARNER);
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => memory.localStorage.get(key) ?? null,
        setItem: (key: string, value: string) => void memory.localStorage.set(key, value),
        removeItem: (key: string) => void memory.localStorage.delete(key),
      },
      dispatchEvent: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal('caches', fakeCacheStorage());
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function seed() {
    /* a FRESH lesson pack (kept) referencing two audio assets */
    await saveLessonPack(LEARNER, {
      chapterSlug: CHAPTER,
      stationSlug: STATION_FRESH,
      data: { stationTitleFa: 'الف' } as never,
      assetUrls: ['/audio/kept-a.m4a', '/audio/kept-b.m4a'],
      sizeEstimateBytes: 4000,
    });
    /* a STALE lesson pack (expired — rebuildable, removed by cleanup) */
    const stale = await saveLessonPack(LEARNER, {
      chapterSlug: CHAPTER,
      stationSlug: STATION_STALE,
      data: { stationTitleFa: 'ب' } as never,
      assetUrls: ['/audio/stale-a.m4a'],
      sizeEstimateBytes: 2000,
    });
    memory.lessons.set(`${LEARNER}:${CHAPTER}/${STATION_STALE}`, {
      ...stale,
      expiresAt: new Date(Date.now() - 1000).toISOString(),
    });
    /* the review deck (protected — essential cards) */
    await savePack(LEARNER, reviewPack(3));
    /* a PENDING event (protected — never touched) */
    await memory.pending.set(`${LEARNER}:evt-1`, {
      key: `${LEARNER}:evt-1`,
      learnerId: LEARNER,
      id: 'evt-1',
      endpoint: '/api/review/kana',
      body: {},
      rating: 'good',
      at: Date.now(),
    });
    /* caches: media holds 4 entries (2 kept + 1 stale-only + 1 orphan); the
     * shell cache is PROTECTED regardless of references. */
    const media = { requests: new Map<string, number>(), deleted: new Set<string>() };
    media.requests.set('/audio/kept-a.m4a', 1000);
    media.requests.set('/audio/kept-b.m4a', 2000);
    media.requests.set('/audio/stale-a.m4a', 3000);
    media.requests.set('/audio/orphan.m4a', 4000);
    memory.caches.set('v6-media', media);
    const shell = { requests: new Map<string, number>(), deleted: new Set<string>() };
    shell.requests.set('/offline', 5000);
    memory.caches.set('v6-shell', shell);
  }

  it('measures the real local truth (packs, deck, pending, caches)', async () => {
    await seed();

    const m = await measureOfflineStorage();

    expect(m.lessonPacks).toEqual({ count: 2, bytes: 6000, staleCount: 1 });
    expect(m.reviewDeck.count).toBe(1);
    expect(m.reviewDeck.entries).toBe(3);
    expect(m.pendingEvents).toBe(1);
    expect(m.cacheBytes).toBe(1000 + 2000 + 3000 + 4000 + 5000);
    expect(m.caches.map((c) => c.name).sort()).toEqual(['v6-media', 'v6-shell']);
  });

  it('cleanup: stale pack + orphan media freed; pending, kept pack, referenced assets and the shell NEVER touched', async () => {
    await seed();

    const result = await cleanupRebuildableOfflineData();

    expect(result.stalePacksRemoved).toBe(1);
    expect(result.cacheEntriesRemoved).toBe(2); // stale-a.m4a (its pack expired) + orphan.m4a
    expect(result.bytesFreed).toBe(2000 + 3000 + 4000); // stale pack estimate + measured entry bytes

    /* the protected set */
    expect(memory.pending.size).toBe(1); // the mission law: unsynced events survive
    expect(memory.lessons.has(`${LEARNER}:${CHAPTER}/${STATION_FRESH}`)).toBe(true);
    expect(memory.lessons.has(`${LEARNER}:${CHAPTER}/${STATION_STALE}`)).toBe(false);

    const media = memory.caches.get('v6-media')!;
    expect(media.deleted.has('/audio/kept-a.m4a')).toBe(false);
    expect(media.deleted.has('/audio/kept-b.m4a')).toBe(false);
    expect(media.deleted.has('/audio/stale-a.m4a')).toBe(true);
    expect(media.deleted.has('/audio/orphan.m4a')).toBe(true);

    const shell = memory.caches.get('v6-shell')!;
    expect(shell.deleted.size).toBe(0); // the app shell is never cleanup material
  });

  it('the pending store is NEVER opened for deletion by cleanup', async () => {
    await seed();
    const { idbDelete } = await import('@/modules/offline/idb');

    await cleanupRebuildableOfflineData();

    const deletedStores = (idbDelete as unknown as ReturnType<typeof vi.fn>).mock.calls.map((c) => c[0]);
    expect(deletedStores).not.toContain('pending');
    expect(memory.pending.size).toBe(1);
  });

  it('a fresh-only world has nothing to clean (honest zero result)', async () => {
    await saveLessonPack(LEARNER, {
      chapterSlug: CHAPTER,
      stationSlug: STATION_FRESH,
      data: { stationTitleFa: 'الف' } as never,
      assetUrls: [],
      sizeEstimateBytes: 100,
    });

    const result = await cleanupRebuildableOfflineData();

    expect(result).toEqual({ stalePacksRemoved: 0, cacheEntriesRemoved: 0, bytesFreed: 0 });
  });
});
