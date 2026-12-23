/**
 * OFFLINE-FIRST CP-2 — the manual lesson download door.
 *
 * Laws under test:
 *  - OFF mode refuses a download BEFORE ANY network call (off really stops
 *    new preparation — not just a hidden button);
 *  - a FRESH saved pack is a dedupe: no fetch, no re-save (no duplicate
 *    downloads);
 *  - a real download: the explicit-station pack API, the pack record saved
 *    under the learner scope, assets fetched and VERIFIED against the cache;
 *  - a quota-refused store write is classified 'quota' (the honest vocab);
 *  - the frontier list merges the local state (fresh/stale/none).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    lessons: new Map<string, unknown>(),
    localStorage: new Map<string, string>(),
    swCached: new Set<string>(),
  },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  LEGACY_SCOPE: 'legacy',
  scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
  idbPut: vi.fn(async (name: string, value: { key?: string }) => {
    if (name === 'lessons') memory.lessons.set(String(value.key), value);
  }),
  idbGet: vi.fn(async (name: string, key: string) => (name === 'lessons' ? (memory.lessons.get(key) ?? null) : null)),
  idbGetAll: vi.fn(async (name: string) => (name === 'lessons' ? [...memory.lessons.values()] : [])),
  idbGetAllByScope: vi.fn(async (name: string, learnerId: string) =>
    name === 'lessons'
      ? [...memory.lessons.values()].filter((v) => (v as { learnerId?: string }).learnerId === learnerId)
      : [],
  ),
  idbDelete: vi.fn(async (name: string, key: string) => {
    if (name === 'lessons') memory.lessons.delete(key);
  }),
  idbClear: vi.fn(async (name: string) => {
    if (name === 'lessons') memory.lessons.clear();
  }),
  idbCount: vi.fn(async (name: string) => (name === 'lessons' ? memory.lessons.size : 0)),
  idbClose: vi.fn(async () => undefined),
}));

import { downloadLessonPack, listDownloadableLessons } from '@/modules/offline/lesson-download';
import { saveLessonPack } from '@/modules/offline/lessons';

const CHAPTER = 'kana-foundation-01';
const STATION = 'stn-kana-01-orientation';

function packEnvelope(stations: unknown[] = [fullStation()]) {
  return { ok: true, data: { learnerId: 'learner-1', generatedAt: new Date().toISOString(), stations } };
}

function fullStation() {
  return {
    chapterSlug: CHAPTER,
    stationSlug: STATION,
    stationTitleFa: 'خوش‌آمدی',
    chapterTitleFa: 'فصل یک',
    data: {
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      stationTitleFa: 'خوش‌آمدی',
      chapterTitleFa: 'فصل یک',
    },
    assetUrls: ['/audio/a.m4a', '/audio/b.m4a'],
    sizeEstimateBytes: 5000,
  };
}

/** The SW would cache fetched assets — simulate that landing. */
function swCachingFetch() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes('/api/curriculum/lesson-pack')) {
      return new Response(JSON.stringify(packEnvelope()), { status: 200 });
    }
    memory.swCached.add(url); // the SW's SWR put
    return new Response('audio-bytes');
  });
}

function emptyCaches() {
  return {
    match: vi.fn(async (url: string) => (memory.swCached.has(url) ? ({ ok: true } as Response) : null)),
    keys: vi.fn(async () => [] as Request[]),
    open: vi.fn(async () => ({ keys: vi.fn(async () => []), match: vi.fn(async () => null), delete: vi.fn() })),
  };
}

describe('the manual lesson download door (CP-2)', () => {
  beforeEach(() => {
    memory.lessons.clear();
    memory.localStorage.clear();
    memory.swCached.clear();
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
    vi.stubGlobal('caches', emptyCaches());
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('OFF mode refuses the download BEFORE any network call', async () => {
    memory.localStorage.set('hanaso.offlineMode.v1', 'off');
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const result = await downloadLessonPack(CHAPTER, STATION);

    expect(result).toMatchObject({ ok: false, reason: 'off-mode' });
    expect(fetchMock).not.toHaveBeenCalled(); // the proof: off stops new downloads cold
    expect(memory.lessons.size).toBe(0);
  });

  it('a FRESH saved pack dedupes: no fetch, no re-save (no duplicate download)', async () => {
    memory.localStorage.set('hanaso.learnerId.v1', 'learner-1');
    await saveLessonPack('learner-1', {
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      data: fullStation().data as never,
      assetUrls: ['/audio/a.m4a', '/audio/b.m4a'],
      sizeEstimateBytes: 5000,
    });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const result = await downloadLessonPack(CHAPTER, STATION);

    expect(result).toMatchObject({ ok: true, deduped: true, assetsFetched: 0 });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(memory.lessons.size).toBe(1); // the ONE record, untouched
  });

  it('a real download: explicit-station API called, pack saved, assets verified', async () => {
    memory.localStorage.set('hanaso.learnerId.v1', 'learner-1');
    const fetchMock = swCachingFetch();
    vi.stubGlobal('fetch', fetchMock);

    const result = await downloadLessonPack(CHAPTER, STATION);

    expect(result).toMatchObject({ ok: true, assetsFetched: 2, assetsSkipped: 0, assetsMissing: 0 });
    expect(fetchMock).toHaveBeenCalledTimes(3); // 1 pack API + 2 assets
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      `/api/curriculum/lesson-pack?chapter=${CHAPTER}&station=${STATION}`,
    );
    /* the pack record landed under the OWNING learner's scope */
    const record = memory.lessons.get(`learner-1:${CHAPTER}/${STATION}`) as { learnerId?: string };
    expect(record?.learnerId).toBe('learner-1');
  });

  it('a quota-refused store write is classified honestly', async () => {
    memory.localStorage.set('hanaso.learnerId.v1', 'learner-1');
    const { idbPut } = await import('@/modules/offline/idb');
    const putMock = idbPut as unknown as ReturnType<typeof vi.fn>;
    putMock.mockRejectedValueOnce(Object.assign(new Error('quota exceeded'), { name: 'QuotaExceededError' }));
    vi.stubGlobal('fetch', swCachingFetch());

    const result = await downloadLessonPack(CHAPTER, STATION);

    expect(result).toMatchObject({ ok: false, reason: 'quota' });
  });

  it('the frontier list merges the local state (fresh / stale / none)', async () => {
    memory.localStorage.set('hanaso.learnerId.v1', 'learner-1');
    /* a STALE local pack for the first station (expired TTL) */
    const stale = await saveLessonPack('learner-1', {
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      data: fullStation().data as never,
      assetUrls: [],
      sizeEstimateBytes: 100,
    });
    memory.lessons.set(`learner-1:${CHAPTER}/${STATION}`, {
      ...stale,
      expiresAt: new Date(Date.now() - 1000).toISOString(),
    });

    const second = { ...fullStation(), stationSlug: 'stn-kana-01-a-row', assetUrls: [] };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify(packEnvelope([fullStation(), second])), { status: 200 })),
    );

    const outcome = await listDownloadableLessons(2);

    expect(outcome.ok).toBe(true);
    expect(outcome.lessons.map((l) => l.state)).toEqual(['stale', 'none']);
    expect(outcome.lessons[1]?.sizeEstimateBytes).toBe(5000);
  });

  it('a network failure classifies as network (offline honesty)', async () => {
    memory.localStorage.set('hanaso.offlineMode.v1', 'manual');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    const result = await downloadLessonPack(CHAPTER, STATION);

    expect(result).toMatchObject({ ok: false, reason: 'network' });
  });
});
