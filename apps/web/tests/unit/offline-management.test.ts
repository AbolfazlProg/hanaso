// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-2 — the storage management + the per-lesson download laws.
 *
 *  - storageBreakdown: the honest per-cache rows (lesson pages + media) with
 *    the pending-op count scoped to the current identity;
 *  - deletePreparedContent: the EXPLICIT removal removes lessons/packs/media
 *    but NEVER the pending queue (unsynced events are never collateral);
 *  - prepareSingleLesson: a station outside the plan (locked/completed) is
 *    refused honestly — the server-computed plan is the only gate.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    lessons: new Map<string, unknown>(),
    packs: new Map<string, unknown>(),
    pending: new Map<string, unknown>(),
  },
}));

vi.mock('@/modules/offline/idb', () => {
  const stores = memory as unknown as Record<string, Map<string, unknown>>;
  return {
    LESSON_STORE: 'lessons',
    PACK_STORE: 'packs',
    PENDING_STORE: 'pending',
    LEGACY_LEARNER_KEY: '__legacy__',
    idbGetAll: vi.fn(async (store: string) => [...stores[store]!.values()]),
    idbPut: vi.fn(async (store: string, value: { href?: string; key?: string; id?: string }) => {
      stores[store]!.set(String(value.href ?? value.key ?? value.id), value);
    }),
    idbDelete: vi.fn(async (store: string, key: string) => {
      stores[store]!.delete(key);
    }),
    idbClear: vi.fn(async (store: string) => {
      stores[store]!.clear();
    }),
  };
});

import { deletePreparedContent, storageBreakdown } from '@/modules/offline/management';
import { prepareSingleLesson } from '@/modules/offline/lessons';

const LESSON_HREF = '/learn/ch/journey/st1';
const USER_KEY = 'local:11111111-1111-4111-8111-111111111111';

function lessonRow(href: string, learnerKey = USER_KEY) {
  return {
    href,
    chapterSlug: 'ch',
    stationSlug: href.split('/').pop()!,
    titleFa: 'درس',
    role: 'frontier',
    estMinutes: 10,
    release: 'r1',
    learnerKey,
    preparedAt: '2026-12-23T00:00:00.000Z',
    htmlBytes: 1000,
    assetCount: 2,
  };
}

describe('storage management (CP-2)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem('hanaso.learnerId.v1', '11111111-1111-4111-8111-111111111111');
    memory.lessons.clear();
    memory.packs.clear();
    memory.pending.clear();
    window.caches = undefined as unknown as CacheStorage;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('the breakdown reports the honest scoped rows', async () => {
    memory.lessons.set(LESSON_HREF, lessonRow(LESSON_HREF));
    memory.lessons.set('/learn/other', lessonRow('/learn/other', 'user:someone-else'));
    memory.pending.set('op1', {
      id: 'op1',
      endpoint: '/api/review/vocab',
      body: {},
      rating: 'good',
      at: 1,
      learnerKey: USER_KEY,
    });
    memory.pending.set('op2', {
      id: 'op2',
      endpoint: '/api/review/vocab',
      body: {},
      rating: 'good',
      at: 2,
      learnerKey: 'user:someone-else',
    });
    const breakdown = await storageBreakdown();
    expect(breakdown.pendingOps).toBe(1); // scoped — the stranger's op is NOT ours
    expect(breakdown.caches.find((cache) => cache.label === 'lessons')).toBeUndefined(); // no Cache API in jsdom — no fabricated rows
    expect(breakdown.browser).toBeNull(); // no navigator.storage in jsdom — honest null
  });

  it('the EXPLICIT removal deletes lessons/packs/media but NEVER the pending queue', async () => {
    memory.lessons.set(LESSON_HREF, lessonRow(LESSON_HREF));
    memory.packs.set(`${USER_KEY}:all`, { key: `${USER_KEY}:all`, learnerKey: USER_KEY, filter: 'all', entries: [{}] });
    memory.pending.set('op1', {
      id: 'op1',
      endpoint: '/api/review/vocab',
      body: {},
      rating: 'good',
      at: 1,
      learnerKey: USER_KEY,
    });
    const fakeCaches = new Map<string, { keys: string[] }>([['hanaso-pwa-v7-media', { keys: ['a'] }]]);
    window.caches = {
      keys: vi.fn(async () => [...fakeCaches.keys()]),
      open: vi.fn(async (name: string) => ({
        keys: vi.fn(async () => (fakeCaches.get(name)?.keys ?? []).map((u) => new Request(`http://x${u}`))),
        match: vi.fn(async () => null),
        delete: vi.fn(async () => true),
      })),
      delete: vi.fn(async (name: string) => fakeCaches.delete(name)),
      match: vi.fn(async () => undefined),
    } as unknown as CacheStorage;

    const outcome = await deletePreparedContent({ lessons: true, packs: true, media: true });
    expect(outcome.ok).toBe(true);
    expect(outcome.lessonsRemoved).toBe(1);
    expect(outcome.packsRemoved).toBe(1);
    expect(outcome.mediaCleared).toBe(1);
    expect(memory.lessons.size).toBe(0);
    expect(memory.packs.size).toBe(0);
    /* THE LAW: the pending queue survives every removal */
    expect(memory.pending.size).toBe(1);
  });
});

describe('prepareSingleLesson (CP-2 — the manual per-lesson door)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem('hanaso.learnerId.v1', '11111111-1111-4111-8111-111111111111');
    memory.lessons.clear();
    memory.packs.clear();
    memory.pending.clear();
  });

  it('refuses a station that is NOT in the plan (locked/completed never download)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        if (url.includes('/api/offline/lessons/plan')) {
          return new Response(
            JSON.stringify({ ok: true, data: { release: 'r1', lessons: [], mapHref: null, mapTitle: null } }),
            { status: 200 },
          );
        }
        return new Response('nope', { status: 500 });
      }),
    );
    const outcome = await prepareSingleLesson('ch', 'locked-station');
    expect(outcome.ok).toBe(false);
    expect(outcome.reason).toBe('not-in-plan');
    expect(memory.lessons.size).toBe(0);
  });
});
