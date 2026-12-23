/**
 * OFFLINE-FIRST CP-1 — the lesson pack store laws.
 *
 *  - records are LEARNER-SCOPED (another account never sees or overwrites
 *    them — the G3 law);
 *  - the 7-day TTL is honest (fresh → reviewable; expired → flagged);
 *  - save/list/read/delete round-trip the composed payload untouched.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { memory } = vi.hoisted(() => ({
  memory: {
    lessons: new Map<string, unknown>(),
  },
}));

vi.mock('@/modules/offline/idb', () => {
  const store = (): Map<string, unknown> => memory.lessons;
  return {
    PACK_STORE: 'packs',
    PENDING_STORE: 'pending',
    LESSON_STORE: 'lessons',
    LEGACY_SCOPE: 'legacy',
    scopedKey: (learnerId: string, id: string) => `${learnerId}:${id}`,
    idbPut: vi.fn(async (name: string, value: { key?: string }) => {
      if (name !== 'lessons') return;
      store().set(String(value.key), value);
    }),
    idbGet: vi.fn(async (name: string, key: string) => (name === 'lessons' ? (store().get(key) ?? null) : null)),
    idbGetAll: vi.fn(async (name: string) => (name === 'lessons' ? [...store().values()] : [])),
    idbGetAllByScope: vi.fn(async (name: string, learnerId: string) =>
      name === 'lessons'
        ? [...store().values()].filter((v) => (v as { learnerId?: string }).learnerId === learnerId)
        : [],
    ),
    idbDelete: vi.fn(async (name: string, key: string) => {
      if (name === 'lessons') store().delete(key);
    }),
    idbClear: vi.fn(async (name: string) => {
      if (name === 'lessons') store().clear();
    }),
    idbCount: vi.fn(async (name: string) => (name === 'lessons' ? store().size : 0)),
    idbClose: vi.fn(async () => undefined),
  };
});

import {
  saveLessonPack,
  listLessonPacks,
  readLessonPack,
  deleteLessonPack,
  deleteAllLessonPacks,
  isLessonPackFresh,
  lessonKey,
} from '@/modules/offline/lessons';

const DATA = {
  chapterSlug: 'kana-foundation-01',
  stationSlug: 'stn-kana-01-orientation',
  data: { chapterSlug: 'kana-foundation-01', stationSlug: 'stn-kana-01-orientation', stationTitleFa: 'خوش‌آمدی' },
  assetUrls: ['/writing-data/index.json'],
  sizeEstimateBytes: 1234,
} as Parameters<typeof saveLessonPack>[1];

describe('the offline lesson store', () => {
  beforeEach(() => {
    memory.lessons.clear();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined });
  });

  it('saves and reads a pack under its learner scope', async () => {
    const record = await saveLessonPack('learner-1', DATA);
    expect(record.key).toBe(lessonKey('learner-1', 'kana-foundation-01', 'stn-kana-01-orientation'));
    expect(record.learnerId).toBe('learner-1');

    const found = await readLessonPack('kana-foundation-01', 'stn-kana-01-orientation', 'learner-1');
    expect(found?.stationSlug).toBe('stn-kana-01-orientation');
    expect((found?.data as { stationTitleFa: string }).stationTitleFa).toBe('خوش‌آمدی');
  });

  it('the G3 law: another learner never sees another account\'s packs', async () => {
    await saveLessonPack('learner-1', DATA);
    expect((await listLessonPacks('learner-2')).length).toBe(0);
    expect(await readLessonPack('kana-foundation-01', 'stn-kana-01-orientation', 'learner-2')).toBeNull();
    /* The same station for another learner is a SEPARATE record (no overwrite). */
    await saveLessonPack('learner-2', DATA);
    expect((await listLessonPacks('learner-1')).length).toBe(1);
    expect((await listLessonPacks('learner-2')).length).toBe(1);
  });

  it('the 7-day TTL is honest (fresh → fresh; old → flagged, still listed)', async () => {
    const record = await saveLessonPack('learner-1', DATA);
    expect(isLessonPackFresh(record)).toBe(true);

    const stale = { ...record, expiresAt: new Date(Date.now() - 1000).toISOString() };
    expect(isLessonPackFresh(stale)).toBe(false);
    /* A stale pack is still LISTED (reviewable with the honest note). */
    expect((await listLessonPacks('learner-1')).length).toBe(1);
  });

  it('deletes one pack; deleteAll sweeps ONLY the learner\'s own packs', async () => {
    await saveLessonPack('learner-1', DATA);
    await saveLessonPack('learner-2', DATA);
    await deleteLessonPack('kana-foundation-01', 'stn-kana-01-orientation', 'learner-1');
    expect((await listLessonPacks('learner-1')).length).toBe(0);
    expect((await listLessonPacks('learner-2')).length).toBe(1);

    await saveLessonPack('learner-1', DATA);
    await deleteAllLessonPacks('learner-1');
    expect((await listLessonPacks('learner-1')).length).toBe(0);
    expect((await listLessonPacks('learner-2')).length).toBe(1);
  });
});
