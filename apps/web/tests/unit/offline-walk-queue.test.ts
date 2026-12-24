/**
 * OFFLINE-FIRST CP-3 — the offline LESSON walk-event queue + its sync.
 *
 * Laws under test:
 *  - enqueue: same id overwrites (never a duplicate row); events are
 *    learner-scoped and listed CHRONOLOGICALLY (per-station ordering: the
 *    complete rides after its progress anchors);
 *  - the sync: 2xx + ok deletes (applied OR idempotent duplicate — the
 *    server's upserts / `already: true`); a structured 4xx marks REFUSED
 *    (kept for the record, never re-fired, excluded from the count); a 5xx /
 *    network failure KEEPS the event (retry next sync);
 *  - a registered `complete` clears the station's walk snapshot (the
 *    reconciliation step);
 *  - offline: nothing is sent, everything stays queued;
 *  - the idb v3 contract: the walks store + the oldVersion-gated v1→v2 rekey
 *    (an already-scoped v2 store must survive a v3 upgrade untouched).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    walks: new Map<string, unknown>(),
    localStorage: new Map<string, string>(),
  },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  WALK_STORE: 'walks',
  LEGACY_SCOPE: 'legacy',
  scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
  idbPut: vi.fn(async (name: string, value: { key?: string }) => {
    if (name === 'walks') memory.walks.set(String(value.key), value);
  }),
  idbGet: vi.fn(async (name: string, key: string) => (name === 'walks' ? (memory.walks.get(key) ?? null) : null)),
  idbGetAll: vi.fn(async (name: string) => (name === 'walks' ? [...memory.walks.values()] : [])),
  idbGetAllByScope: vi.fn(async (name: string, learnerId: string) =>
    name === 'walks'
      ? [...memory.walks.values()].filter((v) => (v as { learnerId?: string }).learnerId === learnerId)
      : [],
  ),
  idbDelete: vi.fn(async (name: string, key: string) => {
    if (name === 'walks') memory.walks.delete(key);
  }),
  idbClear: vi.fn(async (name: string) => {
    if (name === 'walks') memory.walks.clear();
  }),
  idbCount: vi.fn(async (name: string) => (name === 'walks' ? memory.walks.size : 0)),
  idbClose: vi.fn(async () => undefined),
}));

import {
  enqueueWalkEvent,
  pendingWalkEvents,
  listWalkEvents,
  walkEventCount,
  removeWalkEvent,
  markWalkEventRefused,
  syncWalkEvents,
} from '@/modules/offline/walk-queue';

const LEARNER = 'learner-1';
const CHAPTER = 'kana-foundation-01';
const STATION = 'stn-kana-01-orientation';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

describe('the offline walk-event queue (CP-3)', () => {
  beforeEach(() => {
    memory.walks.clear();
    memory.localStorage.clear();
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
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('a re-enqueue with the SAME id overwrites — never a duplicate row', async () => {
    const first = await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'enter', chapterSlug: CHAPTER, stationSlug: STATION, stepIndex: 0 },
      id: 'evt-1',
    });
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'progress', chapterSlug: CHAPTER, stationSlug: STATION, stepIndex: 2 },
      id: 'evt-1', // the same idempotency key
    });
    expect(memory.walks.size).toBe(1);
    expect(first.id).toBe('evt-1');
    const events = await listWalkEvents();
    expect(events[0]?.body.stepIndex).toBe(2); // the LAST write won
  });

  it('the COMPLETE dedup law: re-firing the walk end NEVER queues a second complete (one per station)', async () => {
    /* Found live in the CP-3 forced test: the walk-end panel's «ادامه»
     * re-fires finishSession — each re-fire must reuse the SAME pending
     * complete event for that station, never add rows. */
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete', taskCompleted: true, score: null },
    });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete', taskCompleted: true, score: null },
    });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: 'stn-kana-01-a-row', // a DIFFERENT station → its own row
      body: { action: 'complete', taskCompleted: true, score: null },
    });
    const completes = (await listWalkEvents()).filter((e) => e.kind === 'complete');
    expect(completes.length).toBe(2); // one per station, never three
    const stationCompletes = completes.filter((e) => e.stationSlug === STATION);
    expect(stationCompletes.length).toBe(1);
  });

  it('the replay order is CHRONOLOGICAL (the complete rides after its anchors)', async () => {
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete' },
      id: 'evt-complete',
      at: 2000,
    });
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'progress', stepIndex: 3 },
      id: 'evt-progress',
      at: 1000,
    });
    const events = await pendingWalkEvents();
    expect(events.map((e) => e.id)).toEqual(['evt-progress', 'evt-complete']);
  });

  it('the G3 law: another learner never sees this queue', async () => {
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'enter' },
      id: 'evt-1',
    });
    memory.localStorage.set('hanaso.learnerId.v1', 'learner-2');
    expect((await listWalkEvents()).length).toBe(0);
    expect(await walkEventCount()).toBe(0);
  });

  it('sync: 2xx+ok deletes, the complete clears the walk snapshot (reconciliation)', async () => {
    memory.localStorage.set(`hanaso.walk.v1.${LEARNER}.${CHAPTER}.${STATION}`, JSON.stringify({ stepIndex: 3 }));
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'progress', stepIndex: 3 },
      id: 'evt-p',
      at: 1000,
    });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete', taskCompleted: true },
      id: 'evt-c',
      at: 2000,
    });
    const fetchMock = vi
      .fn()
      .mockImplementation(() => Promise.resolve(jsonResponse({ ok: true, data: { already: false } })));
    vi.stubGlobal('fetch', fetchMock);

    const result = await syncWalkEvents();

    expect(result).toMatchObject({ sent: 2, failed: 0, refused: 0, remaining: 0 });
    /* the idempotency key rides the body (forward-compatible contract) */
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)).clientWalkEventId).toBe('evt-p');
    expect(memory.walks.size).toBe(0);
    expect(memory.localStorage.has(`hanaso.walk.v1.${LEARNER}.${CHAPTER}.${STATION}`)).toBe(false);
  });

  it('a structured 409 marks REFUSED — kept for the record, never re-fired', async () => {
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete', taskCompleted: true },
      id: 'evt-c',
    });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ ok: false, error: { code: 'station/completion_not_met' } }, 409)),
    );

    const first = await syncWalkEvents();
    expect(first).toMatchObject({ sent: 0, refused: 1, remaining: 0 });

    /* the record is kept but excluded from the replayable count */
    const all = await listWalkEvents();
    expect(all.length).toBe(1);
    expect(all[0]?.status).toBe('refused');
    expect(all[0]?.refusedReason).toBe('station/completion_not_met');
    expect(await walkEventCount()).toBe(0);

    /* a later sync NEVER re-fires it (zero fetch calls) */
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const second = await syncWalkEvents();
    expect(second).toMatchObject({ sent: 0, failed: 0, refused: 0, remaining: 0 });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('a 5xx outage KEEPS the event (retry next sync — never data loss)', async () => {
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'progress', stepIndex: 1 },
      id: 'evt-p',
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ ok: false }, 503)));

    const result = await syncWalkEvents();
    expect(result).toMatchObject({ sent: 0, failed: 1, remaining: 1 });
    expect(memory.walks.size).toBe(1);
  });

  it('offline: nothing is sent, everything stays queued', async () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete' },
      id: 'evt-c',
    });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const result = await syncWalkEvents();
    expect(result).toMatchObject({ sent: 0, offline: true, remaining: 1 });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(memory.walks.size).toBe(1);
  });

  it('a network failure mid-sync keeps the remaining events', async () => {
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'progress', stepIndex: 1 },
      id: 'evt-1',
      at: 1000,
    });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete' },
      id: 'evt-2',
      at: 2000,
    });
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline mid-sync')));

    const result = await syncWalkEvents();
    expect(result).toMatchObject({ sent: 0, failed: 2, remaining: 2 });
    expect(memory.walks.size).toBe(2);
  });

  it('removeWalkEvent + markWalkEventRefused are the ONLY state transitions (no silent deletion)', async () => {
    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'enter' },
      id: 'evt-1',
    });
    await removeWalkEvent('evt-1');
    expect(memory.walks.size).toBe(0);

    await enqueueWalkEvent({
      kind: 'progress',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'enter' },
      id: 'evt-2',
    });
    await markWalkEventRefused('evt-2', 'test-refusal');
    const kept = await listWalkEvents();
    expect(kept.length).toBe(1); // refused events are never deleted
  });

  /* ------------------------------ CP-3 (UX/OFFLINE/PERF/REVIEW): grade events */

  it('CP-3: offline grade events queue with a FRESH id per answer attempt and replay BEFORE the station complete', async () => {
    // two graded answers (each its own event), then the completion
    await enqueueWalkEvent({
      kind: 'grade',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: {
        action: 'grade',
        chapterSlug: CHAPTER,
        stationSlug: STATION,
        exerciseId: 'ex-1',
        attemptNo: 1,
        answer: { kind: 'option', optionId: 'opt-a' },
      },
    });
    await enqueueWalkEvent({
      kind: 'grade-block',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: {
        action: 'grade-block',
        chapterSlug: CHAPTER,
        stationSlug: STATION,
        blockId: 'blk-9',
        stepIndex: 0,
        answer: { kind: 'option', optionId: 'r-2' },
      },
    });
    await enqueueWalkEvent({
      kind: 'complete',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: { action: 'complete', chapterSlug: CHAPTER, stationSlug: STATION, score: 0.75 },
    });

    const events = await pendingWalkEvents();
    expect(events.length).toBe(3);
    // fresh ids per attempt — never a shared id between two grade events
    expect(events[0]!.id).not.toBe(events[1]!.id);
    // chronological: both grades ride BEFORE the complete (the
    // no_graded_answers guard passes on replay)
    expect(events[0]!.kind).toBe('grade');
    expect(events[1]!.kind).toBe('grade-block');
    expect(events[2]!.kind).toBe('complete');
  });

  it('CP-3: the replayed grade body carries the server dedupe key (clientWalkEventId) and deletes only after 2xx+ok', async () => {
    await enqueueWalkEvent({
      kind: 'grade',
      chapterSlug: CHAPTER,
      stationSlug: STATION,
      body: {
        action: 'grade',
        chapterSlug: CHAPTER,
        stationSlug: STATION,
        exerciseId: 'ex-1',
        attemptNo: 1,
        answer: { kind: 'option', optionId: 'opt-a' },
      },
      id: 'grade-evt-1',
    });

    const calls: { body: Record<string, unknown> }[] = [];
    globalThis.fetch = vi.fn(async (_url: unknown, init?: { body?: string }) => {
      calls.push({ body: JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown> });
      return jsonResponse({ ok: true, data: { outcome: { correct: true } } });
    }) as unknown as typeof fetch;

    const result = await syncWalkEvents();
    expect(result.sent).toBe(1);
    expect(result.remaining).toBe(0);
    // the dedupe key rides the replayed body
    expect((calls[0]!.body as { clientWalkEventId?: string }).clientWalkEventId).toBe('grade-evt-1');
    expect((calls[0]!.body as { action?: string }).action).toBe('grade');
  });
});

describe('the idb v3/v4 contract (the upgrade-safety law)', () => {
  it('the walks store (v3) + the meta store (v4) ride additively and the v1→v2 rekey stays gated on oldVersion', async () => {
    const { readFileSync } = await import('node:fs');
    const path = await import('node:path');
    const src = readFileSync(path.join(process.cwd(), 'src/modules/offline/idb.ts'), 'utf-8');
    expect(src).toContain('DB_VERSION = 4');
    expect(src).toContain("WALK_STORE = 'walks'");
    expect(src).toContain("META_STORE = 'meta'");
    /* the upgrade-safety gate: an already-scoped v2 store must never be
     * re-keyed to legacy on the v3 (or any future) upgrade. */
    expect(src).toContain('const needsV2Rekey = oldVersion < 2;');
    expect(src).toContain('const oldVersion = event.oldVersion ?? 0;');
  });
});
