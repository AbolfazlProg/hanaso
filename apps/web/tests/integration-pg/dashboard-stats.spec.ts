/**
 * HANASO — HOME-DASHBOARD CP-4 integration (real PostgreSQL 18).
 *
 * The /stats page's numbers against the REAL tables:
 *  - the Pg stats store's UNION read attributes every engine's revlog row
 *    to its category and counts the honest Again/Hard share;
 *  - completed stations count only status='completed' rows;
 *  - the 30-day history + hour-of-day buckets derive under the learner's
 *    timezone law from the same activity read Home uses;
 *  - the whole resolve is READ-ONLY (no writes anywhere).
 */
import { beforeAll, describe, expect, it } from 'vitest';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { vocabSrsRevlogs, kanaSrsRevlogs, stationProgress, lessons } from '../../db/schema';
import { PgDashboardStatsStore, resolveDashboardStats } from '@/modules/dashboard/stats';
import { PgDashboardActivityStore } from '@/modules/dashboard/activity';

beforeAll(async () => {
  await ensureTestDatabase();
});

const TZ = 'Asia/Tehran';
/** 2026-12-20 12:00 Tehran = 08:30Z. */
const NOW = new Date('2026-12-20T08:30:00Z');

describe('dashboard stats (real PostgreSQL)', () => {
  it('the category read + completed-stations count + the 30-day/hour history (read-only)', async () => {
    const userId = `it-stats-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();

    /* real revlog rows in two engines with distinct ratings */
    const t = (offsetHours: number) => new Date(NOW.getTime() - offsetHours * 3600 * 1000);
    await db.insert(vocabSrsRevlogs).values([
      {
        userId,
        wordId: 'voc-x1',
        facet: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'good',
        grade: 3,
        cardBefore: {},
        cardAfter: {},
        dueAfter: NOW,
        reviewedAt: t(2),
      },
      {
        userId,
        wordId: 'voc-x2',
        facet: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'again',
        grade: 1,
        cardBefore: {},
        cardAfter: {},
        dueAfter: NOW,
        reviewedAt: t(3),
      },
      {
        userId,
        wordId: 'voc-x3',
        facet: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'hard',
        grade: 2,
        cardBefore: {},
        cardAfter: {},
        dueAfter: NOW,
        reviewedAt: t(4),
      },
    ]);
    await db.insert(kanaSrsRevlogs).values([
      {
        userId,
        kanaId: 'hira-a',
        dimension: 'recognition',
        clientReviewId: crypto.randomUUID(),
        rating: 'easy',
        grade: 4,
        cardBefore: {},
        cardAfter: {},
        dueAfter: NOW,
        reviewedAt: t(5),
      },
    ]);
    /* a real completion (yesterday) */
    const [lesson] = await db.select({ id: lessons.id }).from(lessons).limit(1);
    if (lesson) {
      await db
        .insert(stationProgress)
        .values({ userId, stationId: lesson.id, status: 'completed', completedAt: t(30) });
    }

    const statsStore = new PgDashboardStatsStore();
    const s = await resolveDashboardStats(userId, TZ, NOW, {
      activityStore: new PgDashboardActivityStore(),
      statsStore,
    });

    /* ——— the category read ——— */
    const vocab = s.categories.find((c) => c.key === 'vocab')!;
    expect(vocab.reviews).toBe(3);
    expect(vocab.againHard).toBe(2); // again + hard — the honest share
    const kana = s.categories.find((c) => c.key === 'kana')!;
    expect(kana.reviews).toBe(1);
    expect(kana.againHard).toBe(0);

    /* ——— completed stations ——— */
    if (lesson) {
      expect(s.stationsCompleted).toBe(1);
    }

    /* ——— the 30-day history: reviews land on the LEARNER-LOCAL days ——— */
    /* t(2..5) are all Tehran-today (07:00–10:00 local) */
    expect(s.days).toHaveLength(30);
    const today = s.days[s.days.length - 1]!;
    expect(today.reviews).toBe(4); // 3 vocab + 1 kana — every engine's row
    expect(today.stations).toBe(0); // the completion is t(30) → yesterday

    /* ——— the hour-of-day buckets (learner-local hours) ——— */
    /* NOW = 12:00 Tehran; t(2) = 10:00, t(3) = 09:00, t(4) = 08:00, t(5) = 07:00 */
    expect(s.hours[10]!.reviews).toBe(1);
    expect(s.hours[9]!.reviews).toBe(1);
    expect(s.hours[8]!.reviews).toBe(1);
    expect(s.hours[7]!.reviews).toBe(1);
    expect(s.hours.reduce((a, h) => a + h.reviews, 0)).toBe(4);

    /* ——— the streak derives from the same events (today active) ——— */
    expect(s.activity?.endsToday).toBe(true);
    expect(s.activity?.streakDays).toBeGreaterThanOrEqual(1);

    /* ——— READ-ONLY: nothing new was written ——— */
    const revlogs = await db.select().from(vocabSrsRevlogs);
    const vocabMine = revlogs.filter((r) => r.userId === userId);
    expect(vocabMine).toHaveLength(3);
  });

  it('a fresh learner sees honest zeros everywhere (no fake numbers)', async () => {
    const userId = `it-stats0-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const s = await resolveDashboardStats(userId, TZ, NOW, {
      activityStore: new PgDashboardActivityStore(),
      statsStore: new PgDashboardStatsStore(),
    });
    expect(s.stationsCompleted).toBe(0);
    expect(s.categories.every((c) => c.reviews === 0 && c.againHard === 0)).toBe(true);
    expect(s.days.every((d) => d.reviews === 0 && d.stations === 0)).toBe(true);
    expect(s.activity?.streakDays).toBe(0);
    expect(s.hours.every((h) => h.reviews === 0)).toBe(true);
  });
});
