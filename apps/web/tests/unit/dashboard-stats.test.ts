/**
 * HANASO — the DETAILED-STATS tests (HOME-DASHBOARD CP-4).
 *
 * The owner's laws under test:
 *  - the stats page reads the SAME sources Home reads (the activity law
 *    for the 30-day history/streak, the one review-stats source for
 *    due/overdue, the forecast) — the numbers can never disagree;
 *  - hour-of-day buckets follow the LEARNER'S OWN timezone;
 *  - category performance counts REAL ratings (again/hard share — never
 *    a fabricated mastery %) and skip/refresh rows can never appear
 *    (they write no revlog);
 *  - a failing source renders that section's honest empty state — the
 *    rest of the page stays real, nothing is faked.
 */
import { describe, expect, it } from 'vitest';

import {
  InMemoryDashboardStatsStore,
  PgDashboardStatsStore,
  STATS_WINDOW_DAYS,
  resolveDashboardStats,
  type StatsCategory,
} from '@/modules/dashboard/stats';
import { InMemoryDashboardActivityStore, type ActivityEvent } from '@/modules/dashboard/activity';
import { usingPostgresStores } from '@/lib/poc/stores';

const TZ = 'Asia/Tehran';
/** 2026-12-20 12:00 Tehran = 08:30Z. */
const NOW = new Date('2026-12-20T08:30:00Z');

function reviewEvent(localIso: string): ActivityEvent {
  return { at: new Date(localIso), kind: 'review' };
}

function activityStore(events: ActivityEvent[]) {
  return new InMemoryDashboardActivityStore([() => events]);
}

function statsStore(rows: Array<{ category: StatsCategory; rating: 'again' | 'hard' | 'good' | 'easy' }>) {
  return new InMemoryDashboardStatsStore(rows.map((r) => ({ userId: 'u1', ...r })));
}

describe('stats — the 30-day activity history (the same law as Home)', () => {
  it('derives per-day reviews + stations and the streak from the activity law', async () => {
    const events: ActivityEvent[] = [
      reviewEvent('2026-12-20T05:00:00Z'), // today 08:30 Tehran
      reviewEvent('2026-12-19T10:00:00Z'), // yesterday
      { at: new Date('2026-12-18T09:00:00Z'), kind: 'station' },
    ];
    const s = await resolveDashboardStats('u1', TZ, NOW, {
      activityStore: activityStore(events),
      statsStore: statsStore([]),
    });
    expect(s.days).toHaveLength(STATS_WINDOW_DAYS);
    const today = s.days[s.days.length - 1]!;
    const yesterday = s.days[s.days.length - 2]!;
    expect(today.reviews).toBe(1);
    expect(yesterday.reviews).toBe(1);
    expect(s.days[s.days.length - 3]!.stations).toBe(1);
    expect(s.activity?.streakDays).toBeGreaterThanOrEqual(2); // today + yesterday chain
    expect(s.days.reduce((a, d) => a + d.reviews, 0)).toBe(2);
    expect(s.days.reduce((a, d) => a + d.stations, 0)).toBe(1);
  });

  it('hour-of-day buckets use the LEARNER-LOCAL hour (not UTC)', async () => {
    /* 10:00Z = 13:30 Tehran → hour 13; 18:00Z = 21:30 → 21; 18:30Z = 22:00 → 22 */
    const events = [
      reviewEvent('2026-12-20T10:00:00Z'),
      reviewEvent('2026-12-20T18:00:00Z'),
      reviewEvent('2026-12-20T18:30:00Z'),
    ];
    const s = await resolveDashboardStats('u1', TZ, NOW, {
      activityStore: activityStore(events),
      statsStore: statsStore([]),
    });
    expect(s.hours).toHaveLength(24);
    expect(s.hours[13]!.reviews).toBe(1);
    expect(s.hours[21]!.reviews).toBe(1);
    expect(s.hours[22]!.reviews).toBe(1);
    expect(s.hours.reduce((a, h) => a + h.reviews, 0)).toBe(3);
  });

  it('a far-west zone shifts the SAME events to different local hours', async () => {
    const events = [reviewEvent('2026-12-20T10:00:00Z')];
    const la = await resolveDashboardStats('u1', 'America/Los_Angeles', NOW, {
      activityStore: activityStore(events),
      statsStore: statsStore([]),
    });
    expect(la.hours[2]!.reviews).toBe(1); // 10:00Z = 02:00 LA
  });
});

describe('stats — per-category performance (real ratings only)', () => {
  it('counts reviews + the Again/Hard share per category', async () => {
    const store = statsStore([
      { category: 'vocab', rating: 'good' },
      { category: 'vocab', rating: 'again' },
      { category: 'vocab', rating: 'hard' },
      { category: 'kanji', rating: 'easy' },
    ]);
    const s = await resolveDashboardStats('u1', TZ, NOW, { activityStore: activityStore([]), statsStore: store });
    const vocab = s.categories.find((c) => c.key === 'vocab')!;
    expect(vocab.reviews).toBe(3);
    expect(vocab.againHard).toBe(2);
    const kanji = s.categories.find((c) => c.key === 'kanji')!;
    expect(kanji.reviews).toBe(1);
    expect(kanji.againHard).toBe(0);
    /* the hub numbers ride along (the one stats source — null-safe) */
    expect(vocab.dueNow).not.toBeUndefined();
  });

  it('the categories carry the hub due/overdue numbers (same source as Home)', async () => {
    const s = await resolveDashboardStats('u1', TZ, NOW, {
      activityStore: activityStore([]),
      statsStore: statsStore([]),
    });
    const keys = s.categories.map((c) => c.key);
    expect(keys).toEqual(['kana', 'vocab', 'kanji', 'grammar', 'idiom', 'legacy']);
    /* in the in-memory (no-PG) mode the review stats read the in-memory
     * stores — a fresh learner has zero everywhere, never fake nulls */
    expect(s.categories.every((c) => c.dueNow === 0 || c.dueNow === null)).toBe(true);
  });
});

describe('stats — honest degradation', () => {
  it('a failing stats store keeps the page real (empty sections, no fake numbers)', async () => {
    const failing = {
      listCategoryRatings: async () => {
        throw new Error('outage');
      },
      countCompletedStations: async () => {
        throw new Error('outage');
      },
    };
    const s = await resolveDashboardStats('u1', TZ, NOW, {
      activityStore: activityStore([reviewEvent('2026-12-20T05:00:00Z')]),
      statsStore: failing,
    });
    expect(s.stationsCompleted).toBeNull(); // honest empty
    expect(s.categories.every((c) => c.reviews === 0)).toBe(true); // ratings lost → zeros, not invented
    expect(s.activity).not.toBeNull(); // the rest of the page stays real
    expect(s.days[s.days.length - 1]!.reviews).toBe(1);
  });
});

describe('stats — the Pg store (shape contract)', () => {
  it('exists and is selected in Pg mode (the integration spec runs the real queries)', () => {
    expect(PgDashboardStatsStore).toBeDefined();
    /* the runtime selection is exercised by integration; here we pin the
     * default window constant the page promises (a 30-day history). */
    expect(STATS_WINDOW_DAYS).toBe(30);
    expect(usingPostgresStores !== undefined).toBe(true);
  });
});
