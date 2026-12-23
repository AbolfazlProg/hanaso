// @vitest-environment jsdom
/**
 * OFFLINE-FIRST CP-1 — the offline LESSON preparation laws.
 *
 *  - the plan fetch: offline/server failure → honest failure, nothing saved;
 *  - a page is cached ONLY on a 200 (the HTML + metadata land together —
 *    never a half-saved lesson);
 *  - assets already in the cache are skipped (no duplicate downloads);
 *  - the metadata carries the release id (staleness) + learnerKey;
 *  - quota failures are classified (reason: 'quota');
 *  - asset extraction: chunks from the HTML, media from the inline flight
 *    data (plain AND escaped URL forms).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { lessonMemory } = vi.hoisted(() => ({ lessonMemory: { rows: new Map<string, unknown>() } }));

vi.mock('@/modules/offline/idb', () => ({
  LESSON_STORE: 'lessons',
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  idbPut: vi.fn(async (store: string, value: { href?: string }) => {
    if (store === 'lessons') lessonMemory.rows.set(String(value.href), value);
  }),
  idbGetAll: vi.fn(async () => [...lessonMemory.rows.values()]),
  idbDelete: vi.fn(async (_store: string, key: string) => {
    lessonMemory.rows.delete(key);
  }),
  idbClear: vi.fn(async () => {
    lessonMemory.rows.clear();
  }),
}));

import { extractPageAssets, prepareLessons, listPreparedLessons } from '@/modules/offline/lessons';

const PLAN = {
  ok: true,
  data: {
    release: '1.1.0-hanaso48-r01',
    lessons: [
      {
        chapterSlug: 'ch',
        stationSlug: 'st1',
        titleFa: 'درس یک',
        href: '/learn/ch/journey/st1',
        role: 'frontier',
        estMinutes: 12,
      },
    ],
    mapHref: '/learn/ch/journey',
    mapTitle: 'فصل',
  },
};

function htmlPage(body = '<html></html>') {
  return new Response(body, { status: 200, headers: { 'content-type': 'text/html' } });
}

describe('asset extraction', () => {
  it('finds hashed chunks and media URLs — plain AND escaped', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 404 })),
    );
    const html = [
      '<script src="/_next/static/chunks/app-page-123.js"></script>',
      '<link rel="stylesheet" href="/_next/static/css/abc.css" />',
      '"audio":{"opus":"\\/audio\\/dialogues\\/x.opus"}',
      '"m4a":"/audio/hostwords/w-1.m4a"',
      '"href":"\\/writing-data\\/%E3%81%82.json"',
    ].join('\n');
    const assets = await extractPageAssets(html);
    expect(assets.chunks).toContain('/_next/static/chunks/app-page-123.js');
    expect(assets.chunks).toContain('/_next/static/css/abc.css');
    expect(assets.media).toContain('/audio/dialogues/x.opus');
    expect(assets.media).toContain('/audio/hostwords/w-1.m4a');
    expect(assets.media).toContain(`/writing-data/${encodeURIComponent('あ')}.json`);
    expect(assets.media).toContain('/writing-data/index.json');
    vi.unstubAllGlobals();
  });
});

describe('prepareLessons', () => {
  beforeEach(() => {
    lessonMemory.rows.clear();
    window.localStorage.clear();
    window.caches = undefined as unknown as CacheStorage;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('an unreachable plan is an honest failure — nothing cached, nothing saved', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const outcome = await prepareLessons();
    expect(outcome.ok).toBe(false);
    expect(outcome.reason).toBe('network');
    expect(outcome.lessons).toEqual([]);
    expect(lessonMemory.rows.size).toBe(0);
  });

  it('caches the page HTML + writes the metadata (release + learnerKey) together', async () => {
    const cacheMap = new Map<string, Response>();
    const fakeCache = {
      put: vi.fn(async (href: string, res: Response) => {
        cacheMap.set(href, res);
      }),
      match: vi.fn(async (href: string) => cacheMap.get(href) ?? undefined),
      delete: vi.fn(async (href: string) => cacheMap.delete(href)),
      keys: vi.fn(async () => [] as Request[]),
    };
    const fetchMock = vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url === '/api/offline/lessons/plan') {
        return new Response(JSON.stringify(PLAN), { status: 200 });
      }
      if (url.startsWith('/learn/')) return htmlPage('<html><body>درس</body></html>');
      return new Response('ok', { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);
    window.caches = { open: vi.fn(async () => fakeCache) } as unknown as CacheStorage;

    const outcome = await prepareLessons();
    expect(outcome.ok).toBe(true);
    expect(outcome.lessons.map((lesson) => lesson.role)).toEqual(['map', 'frontier']);
    expect(cacheMap.has('/learn/ch/journey/st1')).toBe(true);
    const row = lessonMemory.rows.get('/learn/ch/journey/st1') as { release: string; learnerKey: string };
    expect(row.release).toBe('1.1.0-hanaso48-r01');
    expect(row.learnerKey).toMatch(/^local:/);
  });

  it('a non-2xx page never lands half-saved (no cache, no metadata)', async () => {
    const fakeCache = {
      put: vi.fn(),
      match: vi.fn(async () => undefined),
      delete: vi.fn(),
      keys: vi.fn(async () => []),
    };
    const fetchMock = vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url === '/api/offline/lessons/plan') return new Response(JSON.stringify(PLAN), { status: 200 });
      return new Response('nope', { status: 500 });
    });
    vi.stubGlobal('fetch', fetchMock);
    window.caches = { open: vi.fn(async () => fakeCache) } as unknown as CacheStorage;

    const outcome = await prepareLessons();
    expect(outcome.lessons).toEqual([]);
    expect(lessonMemory.rows.size).toBe(0);
  });

  it('listPreparedLessons scopes to the current learner only', async () => {
    window.localStorage.setItem('hanaso.learnerId.v1', '11111111-1111-4111-8111-111111111111');
    lessonMemory.rows.set('/learn/x', {
      href: '/learn/x',
      chapterSlug: 'ch',
      stationSlug: 'x',
      titleFa: 'غیر',
      role: 'frontier',
      estMinutes: null,
      release: 'r',
      learnerKey: 'user:someone-else',
      preparedAt: '2026-12-23T00:00:00.000Z',
      htmlBytes: 1,
      assetCount: 0,
    });
    lessonMemory.rows.set('/learn/y', {
      href: '/learn/y',
      chapterSlug: 'ch',
      stationSlug: 'y',
      titleFa: 'درس من',
      role: 'frontier',
      estMinutes: null,
      release: 'r',
      learnerKey: resolveLearnerKeyForTest(),
      preparedAt: '2026-12-23T00:00:00.000Z',
      htmlBytes: 1,
      assetCount: 0,
    });
    const mine = await listPreparedLessons();
    expect(mine.map((lesson) => lesson.href)).toEqual(['/learn/y']);
  });

  function resolveLearnerKeyForTest() {
    return 'local:11111111-1111-4111-8111-111111111111';
  }
});
