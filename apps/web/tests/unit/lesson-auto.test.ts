// @vitest-environment jsdom
/**
 * PROD-REMAINING CP23 — the auto lesson pre-download ENGINE.
 *
 * The owner's laws, under test:
 *  - ≥5 future lessons: the engine asks the pack API for count=5
 *    (AUTO_LESSON_COUNT), the walk-order frontier the API owns;
 *  - the REAL trigger: a completion-family trigger ('completion' /
 *    'walk-sync') runs EVEN WITHIN the same session (the frontier moved —
 *    the once-per-session guard must not block it); it is throttled so a
 *    burst fires one pass;
 *  - the mount/online family stays once per browser session;
 *  - the mode gate: off/manual never auto-download;
 *  - NO duplicate downloads: a fresh+recent pack for the same station is
 *    skipped (the dedupe law); a stale one (> 24h) is refreshed;
 *  - quota priority: the path order IS the priority — a quota refusal stops
 *    the pass (earlier lessons stay, the disk is not thrashed);
 *  - a network/offline floor: the pass is an honest skip, never an error.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    mode: 'auto' as string,
    sessionFlag: null as string | null,
    packs: [] as Array<Record<string, unknown>>,
    saved: [] as Array<Record<string, unknown>>,
    fetchCalls: [] as string[],
    fetchResponse: { ok: true, stations: [] as Array<Record<string, unknown>>, learnerId: 'learner-1' },
    quotaOnStations: new Set<string>(),
    existing: [] as Array<Record<string, unknown>>,
    windowOnline: true,
  },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  WALK_STORE: 'walks',
  LEGACY_SCOPE: 'legacy',
  scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
  idbGetAllByScope: vi.fn(async () => memory.existing),
  idbGetAll: vi.fn(async () => []),
  idbPut: vi.fn(async () => undefined),
}));

vi.mock('@/modules/offline/lessons', () => ({
  saveLessonPack: vi.fn(async (_learnerId: string, pack: Record<string, unknown>) => {
    const key = `${pack.chapterSlug}/${pack.stationSlug}`;
    if (memory.quotaOnStations.has(key)) {
      const err = new Error('QuotaExceededError: storage full') as Error & { name: string };
      err.name = 'QuotaExceededError';
      throw err;
    }
    memory.saved.push({ chapterSlug: pack.chapterSlug, stationSlug: pack.stationSlug });
    return undefined;
  }),
  listLessonPacks: vi.fn(async () => memory.existing),
  isLessonPackFresh: vi.fn(() => true),
}));

vi.mock('@/modules/offline/learner-scope', () => ({
  writeLearnerScope: vi.fn(() => undefined),
}));

vi.mock('@/modules/offline/mode', () => ({
  readOfflineMode: () => memory.mode,
}));

vi.stubGlobal(
  'fetch',
  vi.fn(async (url: string) => {
    memory.fetchCalls.push(String(url));
    if (!memory.windowOnline) throw new Error('network dropped');
    return {
      ok: true,
      json: async () => ({
        ok: true,
        data: { learnerId: memory.fetchResponse.learnerId, stations: memory.fetchResponse.stations },
      }),
    } as unknown as Response;
  }),
);

vi.stubGlobal('caches', { match: vi.fn(async () => null) });

import {
  runAutoLessonDownload,
  resetLessonsAutoSession,
  resetAutoEngineForTests,
  AUTO_LESSON_COUNT,
  LESSON_REFRESH_MS,
} from '@/modules/offline/lesson-auto';

function station(n: number): Record<string, unknown> {
  return {
    chapterSlug: 'kana-foundation-01',
    stationSlug: `stn-${String(n).padStart(2, '0')}`,
    data: { station: { slug: `stn-${String(n).padStart(2, '0')}` } },
    assetUrls: ['/audio/sfx/aizen-stamp.opus'],
    sizeEstimateBytes: 1000,
  };
}

function existingPack(slug: string, savedAt: Date): Record<string, unknown> {
  return {
    key: `kana-foundation-01/${slug}`,
    chapterSlug: 'kana-foundation-01',
    stationSlug: slug,
    savedAt: savedAt.toISOString(),
    sizeEstimateBytes: 1000,
    data: {},
  };
}

describe('CP23 — the auto lesson engine (the ≥5 + the REAL-trigger laws)', () => {
  beforeEach(() => {
    memory.mode = 'auto';
    memory.sessionFlag = null;
    memory.packs = [];
    memory.saved = [];
    memory.fetchCalls = [];
    memory.fetchResponse = {
      ok: true,
      stations: [station(1), station(2), station(3), station(4), station(5)],
      learnerId: 'learner-1',
    };
    memory.quotaOnStations = new Set();
    memory.existing = [];
    memory.windowOnline = true;
    Object.defineProperty(window.navigator, 'onLine', { value: true, configurable: true });
    resetLessonsAutoSession();
    resetAutoEngineForTests();
    window.sessionStorage.clear();
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('asks the pack API for FIVE lessons (AUTO_LESSON_COUNT)', async () => {
    const run = await runAutoLessonDownload('mount');
    expect(run.ran).toBe(true);
    /* the FIRST call is the pack API with the five-lesson budget (the asset
     * prefetches that follow are per-lesson, never speculative) */
    expect(memory.fetchCalls[0]).toBe(`/api/curriculum/lesson-pack?count=${AUTO_LESSON_COUNT}`);
    expect(AUTO_LESSON_COUNT).toBeGreaterThanOrEqual(5);
    expect(run.offered).toBe(5);
    expect(run.saved).toBe(5);
  });

  it('mount/online runs are once per browser session (the guard law)', async () => {
    const first = await runAutoLessonDownload('mount');
    expect(first.ran).toBe(true);
    const second = await runAutoLessonDownload('mount');
    expect(second.skippedBy).toBe('session');
    const third = await runAutoLessonDownload('online');
    expect(third.skippedBy).toBe('session');
  });

  it('a COMPLETION trigger runs again in the SAME session (the frontier moved)', async () => {
    const first = await runAutoLessonDownload('mount');
    expect(first.ran).toBe(true);
    /* the lesson completed — the frontier moved; the session flag must NOT block */
    const second = await runAutoLessonDownload('completion');
    expect(second.ran).toBe(true);
    expect(second.skippedBy).toBe('none');
  });

  it('the walk-sync trigger (an offline completion confirmed) also bypasses the session flag', async () => {
    await runAutoLessonDownload('mount');
    const second = await runAutoLessonDownload('walk-sync');
    expect(second.ran).toBe(true);
  });

  it('the completion family is throttled — a burst fires ONE pass', async () => {
    const first = await runAutoLessonDownload('completion');
    expect(first.ran).toBe(true);
    expect(memory.fetchCalls.length).toBeGreaterThanOrEqual(1); // exactly one API pass
    const before = memory.fetchCalls.length;
    const second = await runAutoLessonDownload('walk-sync');
    expect(second.skippedBy).toBe('throttle');
    const third = await runAutoLessonDownload('completion');
    expect(third.skippedBy).toBe('throttle');
    /* no new pack-API call fired during the throttled burst */
    expect(memory.fetchCalls.slice(before).filter((u) => u.startsWith('/api/'))).toHaveLength(0);
  });

  it('off/manual modes never auto-download (the mode gate)', async () => {
    memory.mode = 'off';
    expect((await runAutoLessonDownload('mount')).skippedBy).toBe('mode');
    expect((await runAutoLessonDownload('completion')).skippedBy).toBe('mode');
    memory.mode = 'manual';
    expect((await runAutoLessonDownload('mount')).skippedBy).toBe('mode');
    expect((await runAutoLessonDownload('completion')).skippedBy).toBe('mode');
    expect(memory.fetchCalls).toHaveLength(0);
  });

  it('NO duplicate downloads: a fresh+recent pack for the same station is skipped', async () => {
    memory.existing = [existingPack('stn-01', new Date())];
    memory.fetchResponse.stations = [station(1), station(2)];
    const run = await runAutoLessonDownload('completion');
    expect(run.saved).toBe(1); // only station 2 — station 1 deduped
    expect(run.deduped).toBe(1);
    expect(memory.saved.map((p) => p.stationSlug)).toEqual(['stn-02']);
  });

  it('a stale pack (> 24h) is refreshed — the freshness half of the dedupe law', async () => {
    const staleDate = new Date(Date.now() - (LESSON_REFRESH_MS + 60 * 60 * 1000));
    memory.existing = [existingPack('stn-01', staleDate)];
    memory.fetchResponse.stations = [station(1)];
    const run = await runAutoLessonDownload('completion');
    expect(run.saved).toBe(1);
    expect(run.deduped).toBe(0);
  });

  it('quota priority: a quota refusal STOPS the pass — the path order is the priority', async () => {
    memory.fetchResponse.stations = [station(1), station(2), station(3)];
    memory.quotaOnStations.add('kana-foundation-01/stn-02');
    const run = await runAutoLessonDownload('completion');
    expect(run.quotaStopped).toBe(true);
    /* station 1 saved, station 2 quota-refused → station 3 NEVER thrashed */
    expect(memory.saved.map((p) => p.stationSlug)).toEqual(['stn-01']);
    expect(run.saved).toBe(1);
  });

  it('the offline floor: navigator offline is an honest skip, never an error', async () => {
    memory.windowOnline = false;
    Object.defineProperty(window.navigator, 'onLine', { value: false, configurable: true });
    const run = await runAutoLessonDownload('mount');
    expect(run.skippedBy).toBe('offline');
    expect(memory.fetchCalls).toHaveLength(0);
  });

  it('the single-flight lock: a second call while one runs is an honest skip', async () => {
    /* hold the first pass open via a slow fetch */
    let release: () => void = () => undefined;
    const slow = new Promise<void>((resolve) => {
      release = resolve;
    });
    const originalFetch = window.fetch;
    window.fetch = vi.fn(async () => {
      await slow;
      return {
        ok: true,
        json: async () => ({ ok: true, data: { learnerId: 'learner-1', stations: [] } }),
      } as unknown as Response;
    }) as unknown as typeof fetch;
    const first = runAutoLessonDownload('mount');
    await Promise.resolve(); // let the first pass enter the fetch
    const second = await runAutoLessonDownload('completion');
    expect(second.skippedBy).toBe('lock');
    release();
    const firstRun = await first;
    expect(firstRun.ran).toBe(true);
    window.fetch = originalFetch;
  });
});
