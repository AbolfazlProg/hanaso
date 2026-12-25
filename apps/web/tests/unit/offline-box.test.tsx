// @vitest-environment jsdom
/**
 * PROD-REMAINING CP22 — the ONE compact offline box on /review.
 *
 * The owner's decisive correction, under test:
 *  - the review page mounts EXACTLY ONE shared container (data-offline-box)
 *    — the old TWO independent sections («مرور آفلاین» +
 *    «مدیریت آفلاین») are merged, their components deleted;
 *  - BOTH capabilities live inside the single container: the review deck
 *    actions (prepare/refresh + sync + the offline start link + the manual
 *    filter) AND the lesson downloads (the next-lessons door + the saved
 *    list with its two-step delete) AND the storage line + cleanup;
 *  - the mode choice (خودکار/دستی/غیرفعال) sits in the SAME container;
 *  - the explicit-action laws carry over: manual lists/downloads only on a
 *    press (the door button), off refuses before any network call;
 *  - compact by construction: the lesson surfaces are collapsed
 *    disclosures, the storage is one caption line.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';

const { memory } = vi.hoisted(() => ({
  memory: {
    mode: 'auto' as 'auto' | 'manual' | 'off',
    packs: [] as Array<{ entries: unknown[]; preparedAt: string }>,
    lessons: [] as Array<Record<string, unknown>>,
    status: { pending: 0, syncing: false, lastError: null as string | null, lastSyncAt: null as number | null },
    frontier: [] as Array<Record<string, unknown>>,
    doorCalls: [] as number[],
    downloadCalls: [] as string[][],
    deleteCalls: [] as string[][],
    cleanupCalls: 0,
    prepareCalls: 0,
    syncCalls: 0,
    listeners: new Set<() => void>(),
    storage: { usage: 12 * 1024 * 1024, quota: 500 * 1024 * 1024 },
    measurement: null as Record<string, unknown> | null,
  },
}));

vi.mock('@/modules/offline/idb', () => ({
  PACK_STORE: 'packs',
  PENDING_STORE: 'pending',
  LESSON_STORE: 'lessons',
  WALK_STORE: 'walks',
  LEGACY_SCOPE: 'legacy',
  scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
  idbGetAllByScope: vi.fn(async () => []),
  idbGetAll: vi.fn(async () => []),
}));

vi.mock('@/modules/offline/reviews', () => ({
  listPacks: vi.fn(async () => memory.packs),
  getSyncStatus: vi.fn(() => memory.status),
  subscribeSyncStatus: vi.fn((listener: (s: typeof memory.status) => void) => {
    memory.listeners.add(() => listener(memory.status));
    return () => undefined;
  }),
  refreshPendingCount: vi.fn(async () => 0),
  syncPendingReviews: vi.fn(async () => {
    memory.syncCalls += 1;
    return { sent: 0, failed: 0, remaining: 0, offline: false };
  }),
}));

vi.mock('@/modules/offline/prepare', () => ({
  prepareOfflinePack: vi.fn(async () => {
    memory.prepareCalls += 1;
    return { ok: true, pack: {}, count: 5 };
  }),
  storageEstimate: vi.fn(async () => memory.storage),
}));

vi.mock('@/modules/offline/walk-queue', () => ({
  listWalkEvents: vi.fn(async () => []),
}));

vi.mock('@/modules/offline/lessons', () => ({
  listLessonPacks: vi.fn(async () => memory.lessons),
  deleteLessonPack: vi.fn(async (c: string, s: string) => {
    memory.deleteCalls.push([c, s]);
  }),
  isLessonPackFresh: vi.fn(() => true),
}));

vi.mock('@/modules/offline/mode', () => ({
  OFFLINE_MODE_EVENT: 'hanaso:offline-mode',
  OFFLINE_MODE_CHOICES: ['auto', 'manual', 'off'],
  normalizeOfflineMode: (m: string) => m as 'auto' | 'manual' | 'off',
  readOfflineMode: () => memory.mode,
  applyOfflineMode: vi.fn(async (m: string) => {
    memory.mode = m as 'auto' | 'manual' | 'off';
  }),
}));

vi.mock('@/modules/offline/lesson-download', () => ({
  FRONTIER_COUNT: 2,
  listDownloadableLessons: vi.fn(async (count: number) => {
    memory.doorCalls.push(count);
    return { ok: true, lessons: memory.frontier };
  }),
  downloadLessonPack: vi.fn(async (c: string, s: string) => {
    memory.downloadCalls.push([c, s]);
    return { ok: true, deduped: false, assetsFetched: 3, assetsSkipped: 1, assetsMissing: 0 };
  }),
}));

vi.mock('@/modules/offline/storage', () => ({
  measureOfflineStorage: vi.fn(
    async () =>
      memory.measurement ?? {
        lessonPacks: { count: 0, bytes: 0 },
        reviewDeck: { entries: 0, bytes: 0 },
        caches: [],
        cacheBytes: 0,
        pendingEvents: 0,
        walkEvents: 0,
        device: null,
      },
  ),
  cleanupRebuildableOfflineData: vi.fn(async () => {
    memory.cleanupCalls += 1;
    return { stalePacksRemoved: 0, cacheEntriesRemoved: 0, bytesFreed: 0 };
  }),
}));

import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { OfflineBox } from '@/components/offline/offline-box';
import { fa } from '@/messages/fa';

describe('CP22 — the review page mounts ONE shared offline container', () => {
  it('page.tsx renders OfflineBox once and NEVER the old two sections', () => {
    const src = readFileSync('src/app/review/page.tsx', 'utf8');
    expect(src).toContain('<OfflineBox />');
    expect(src.match(/<OfflineBox \/>/g)?.length).toBe(1);
    expect(src).not.toContain('OfflineReviewSetup');
    expect(src).not.toContain('OfflineManager');
    /* the old section components are DELETED — one container remains */
    expect(() => readFileSync('src/app/review/offline-setup.tsx', 'utf8')).toThrow();
    expect(() => readFileSync('src/components/offline/offline-manager.tsx', 'utf8')).toThrow();
  });
});

describe('CP22 — both capabilities inside the ONE container', () => {
  beforeEach(() => {
    memory.mode = 'auto';
    memory.packs = [{ entries: new Array(12).fill({}), preparedAt: new Date().toISOString() }];
    memory.lessons = [];
    memory.frontier = [];
    memory.doorCalls = [];
    memory.downloadCalls = [];
    memory.deleteCalls = [];
    memory.cleanupCalls = 0;
    memory.prepareCalls = 0;
    memory.syncCalls = 0;
    memory.listeners = new Set();
    memory.status = { pending: 0, syncing: false, lastError: null, lastSyncAt: null };
  });
  afterEach(() => {
    cleanup();
  });

  it('ONE container carries the mode choice, the status line and BOTH capability rows', () => {
    render(<OfflineBox />);
    const box = document.querySelector('[data-offline-box]');
    expect(box).not.toBeNull();
    /* the mode choice lives INSIDE the same container (radiogroup) */
    expect(box?.querySelector('[data-offline-mode="auto"]')).not.toBeNull();
    expect(box?.querySelector('[data-offline-mode="manual"]')).not.toBeNull();
    expect(box?.querySelector('[data-offline-mode="off"]')).not.toBeNull();
    /* the review capability row — inside the same container */
    expect(box?.querySelector('[data-offline-box-review]')).not.toBeNull();
    expect(box?.querySelector('[data-offline-prepare]')).not.toBeNull();
    /* the lesson capabilities — collapsed disclosures inside the same container */
    expect(box?.querySelector('[data-offline-box-lessons]')).not.toBeNull();
    expect(box?.querySelector('[data-offline-box-saved]')).not.toBeNull();
    /* exactly ONE container on the page — never two sections */
    expect(document.querySelectorAll('[data-offline-box]').length).toBe(1);
  });

  it('the status line names the deck, the saved lessons and the pending events', async () => {
    memory.packs = [{ entries: new Array(12).fill({}), preparedAt: new Date().toISOString() }];
    memory.lessons = [
      {
        key: 'c/s',
        data: { stationTitleFa: 'درس', chapterTitleFa: 'فصل' },
        savedAt: new Date().toISOString(),
        sizeEstimateBytes: 1000,
      },
    ] as never;
    memory.status = { ...memory.status, pending: 3 };
    render(<OfflineBox />);
    await vi.waitFor(() => {
      const line = document.querySelector('[data-offline-status]');
      expect(line?.textContent).toContain('۱۲ کارت آماده');
      expect(line?.textContent).toContain('۱ درس ذخیره');
      expect(line?.textContent).toContain('۳ رویداد در انتظار همگام‌سازی');
    });
  });

  it('manual mode shows the filter select inline in the SAME row (compact)', () => {
    memory.mode = 'manual';
    render(<OfflineBox />);
    const box = document.querySelector('[data-offline-box]');
    expect(box?.querySelector('[data-offline-filter]')).not.toBeNull();
    expect(
      box?.querySelector('[data-offline-box-review]')?.contains(box?.querySelector('[data-offline-filter]') as Node),
    ).toBe(true);
  });

  it('the download door loads the frontier ONLY on an explicit press (manual law)', async () => {
    memory.mode = 'manual';
    memory.frontier = [
      {
        chapterSlug: 'ch1',
        stationSlug: 'st1',
        stationTitleFa: 'درس آزمایشی',
        chapterTitleFa: 'فصل یک',
        sizeEstimateBytes: 48000,
        assetCount: 2,
        state: 'none',
      },
    ];
    render(<OfflineBox />);
    /* the frontier list is NOT loaded before the press */
    expect(memory.doorCalls).toHaveLength(0);
    const door = document.querySelector('[data-offline-door-open]');
    expect(door).not.toBeNull();
    fireEvent.click(door as HTMLElement);
    await vi.waitFor(() => expect(memory.doorCalls).toHaveLength(1));
    /* CP23 — the door asks for the FIVE-lesson budget */
    expect(memory.doorCalls[0]).toBe(5);
    await vi.waitFor(() => expect(document.querySelector('[data-offline-downloadable]')).not.toBeNull());
    /* and the download button fires the pack download through the ONE rail */
    fireEvent.click(document.querySelector('[data-offline-lesson-download]') as HTMLElement);
    await vi.waitFor(() => expect(memory.downloadCalls).toEqual([['ch1', 'st1']]));
  });

  it('off mode refuses the door client-side — no network call at all', async () => {
    memory.mode = 'off';
    render(<OfflineBox />);
    /* opening the disclosure shows the off note; NO door button exists */
    const lessonsDoor = document.querySelector('[data-offline-box-lessons]') as HTMLDetailsElement;
    lessonsDoor.open = true;
    expect(document.querySelector('[data-offline-door-open]')).toBeNull();
    expect(document.querySelector('[data-offline-door-off]')).not.toBeNull();
    expect(memory.doorCalls).toHaveLength(0);
  });

  it('a saved lesson deletes ONLY after the two-step confirm', async () => {
    memory.lessons = [
      {
        key: 'ch1/st1',
        chapterSlug: 'ch1',
        stationSlug: 'st1',
        savedAt: new Date().toISOString(),
        sizeEstimateBytes: 2000,
        data: { stationTitleFa: 'درس ذخیره‌شده', chapterTitleFa: 'فصل یک' },
      },
    ] as never;
    render(<OfflineBox />);
    await vi.waitFor(() => expect(document.querySelector('[data-offline-lesson-delete]')).not.toBeNull());
    expect(memory.deleteCalls).toHaveLength(0);
    fireEvent.click(document.querySelector('[data-offline-lesson-delete]') as HTMLElement);
    expect(document.querySelector('[data-offline-lesson-delete-confirm]')).not.toBeNull();
    fireEvent.click(document.querySelector('[data-offline-lesson-delete-confirm]') as HTMLElement);
    await vi.waitFor(() => expect(memory.deleteCalls).toEqual([['ch1', 'st1']]));
  });

  it('the cleanup door asks for its explicit confirmation before running', async () => {
    render(<OfflineBox />);
    fireEvent.click(document.querySelector('[data-offline-cleanup]') as HTMLElement);
    expect(memory.cleanupCalls).toBe(0);
    fireEvent.click(document.querySelector('[data-offline-cleanup-confirm]') as HTMLElement);
    await vi.waitFor(() => expect(memory.cleanupCalls).toBe(1));
  });

  it('prepare + sync run through the same engines as the old sections', async () => {
    memory.status = { ...memory.status, pending: 2 };
    render(<OfflineBox />);
    fireEvent.click(document.querySelector('[data-offline-prepare]') as HTMLElement);
    await vi.waitFor(() => expect(memory.prepareCalls).toBe(1));
    fireEvent.click(document.querySelector('[data-offline-sync]') as HTMLElement);
    await vi.waitFor(() => expect(memory.syncCalls).toBe(1));
  });
});
