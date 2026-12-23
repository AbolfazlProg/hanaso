/**
 * HANASO — HOME-DASHBOARD CP-1 integration (real PostgreSQL 18).
 *
 * Pins the dashboard's real-activity law end-to-end against the ACTUAL
 * tables the engines write (owner order 2026-12-20; final-quality CP-5):
 *  - the Pg activity store's UNION read counts revlog rows from EVERY
 *    engine + real station completions, and ONLY those;
 *  - the DAILY-GOAL counting law (CP-5): today's counter is the UNIQUE
 *    primary items whose post-review due LEFT the local day's loop — raw
 *    in-loop presses never advance it;
 *  - skip/refresh/never-rated items produce NO event (they write no row);
 *  - the streak/calendar derive under the learner's timezone law;
 *  - the learner prefs store upserts timezone (survives re-read) and
 *    validates bad zones out.
 */
import { beforeAll, describe, expect, it } from 'vitest';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { stationProgress, grammarSrsRevlogs, kanaSrsRevlogs, fsrsRevlogs } from '../../db/schema';
import { PgDashboardActivityStore, resolveLearnerActivity } from '@/modules/dashboard/activity';
import { PgLearnerPrefsStore, validatePrefsPatch } from '@/modules/dashboard/prefs';
import { localDayKey, shiftDayKey } from '@/modules/dashboard/day-law';
import { lessons } from '../../db/schema';

beforeAll(async () => {
  await ensureTestDatabase();
});

const TZ = 'Asia/Tehran';

describe('dashboard activity (real PostgreSQL)', () => {
  it('revlog rows from any engine + real station completions are the ONLY activity', async () => {
    const userId = `it-dash-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();

    // one kana revlog (today) + one grammar revlog (yesterday) — raw inserts
    // into the SAME tables the engines write (the union's real sources)
    const now = new Date();
    /* The PREVIOUS LOCAL DAY at a safe hour — a fixed 26h offset lands on the
     * day before yesterday near midnight (the streak law is calendar-based). */
    const yesterday = new Date(`${shiftDayKey(localDayKey(now, TZ), -1)}T12:00:00.000Z`);
    await db.insert(kanaSrsRevlogs).values({
      userId,
      kanaId: 'ka-a',
      dimension: 'recognition',
      clientReviewId: crypto.randomUUID(),
      rating: 'good',
      grade: 2,
      cardBefore: { due: now.toISOString() },
      cardAfter: { due: now.toISOString() },
      dueAfter: now,
      reviewedAt: now,
    });
    await db.insert(grammarSrsRevlogs).values({
      userId,
      grammarId: 'gr-desu-qa',
      mode: 'recall',
      clientReviewId: crypto.randomUUID(),
      rating: 'again',
      grade: 1,
      cardBefore: { due: yesterday.toISOString() },
      cardAfter: { due: yesterday.toISOString() },
      dueAfter: yesterday,
      reviewedAt: yesterday,
    });
    // a REAL station completion (yesterday)
    const [station] = await db.select().from(lessons).limit(1);
    if (station) {
      await db.insert(stationProgress).values({
        userId,
        stationId: station.id,
        status: 'completed',
        completedAt: yesterday,
      });
    }

    const store = new PgDashboardActivityStore();
    const out = await resolveLearnerActivity(userId, TZ, now, store, 14);

    expect(out.endsToday).toBe(true); // the kana revlog landed today
    expect(out.streakDays).toBe(2); // yesterday (grammar + completion) + today
    expect(out.todayReviews).toBe(1); // the RAW press (quiet-day evidence)
    expect(out.todayGoalItems).toBe(0); // CP-5: its due (now) is STILL today — never left the loop
    const yKey = localDayKey(yesterday, TZ);
    const yDay = out.calendar.find((d) => d.dateKey === yKey);
    expect(yDay?.active).toBe(true);
    expect(yDay?.reviews).toBe(1);
    expect(yDay?.stations).toBe(1);
  });

  it('the daily-goal counting law (CP-5) over the REAL union read', async () => {
    const userId = `it-dash-goal-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    const stillToday = now; // a due that stays inside the local day
    const leftTheLoop = new Date(now.getTime() + 48 * 3600 * 1000); // two days out — ANY zone
    const tKey = localDayKey(now, TZ);
    expect(localDayKey(leftTheLoop, TZ) > tKey).toBe(true);

    // item A: rated Good, due out of today → COUNTS
    await db.insert(kanaSrsRevlogs).values({
      userId,
      kanaId: 'ka-goal-a',
      dimension: 'recognition',
      clientReviewId: crypto.randomUUID(),
      rating: 'good',
      grade: 2,
      cardBefore: {},
      cardAfter: {},
      dueAfter: leftTheLoop,
      reviewedAt: now,
    });
    // item A again (the OTHER dimension, same kana) — same identity, still ONE
    await db.insert(kanaSrsRevlogs).values({
      userId,
      kanaId: 'ka-goal-a',
      dimension: 'production',
      clientReviewId: crypto.randomUUID(),
      rating: 'good',
      grade: 2,
      cardBefore: {},
      cardAfter: {},
      dueAfter: leftTheLoop,
      reviewedAt: now,
    });
    // item B: rated Again, due still today → NEVER counts
    await db.insert(kanaSrsRevlogs).values({
      userId,
      kanaId: 'ka-goal-b',
      dimension: 'recognition',
      clientReviewId: crypto.randomUUID(),
      rating: 'again',
      grade: 1,
      cardBefore: {},
      cardAfter: {},
      dueAfter: stillToday,
      reviewedAt: now,
    });
    // a legacy fsrs row: a DIFFERENT domain, due out of today → counts
    await db.insert(fsrsRevlogs).values({
      userId,
      itemId: 'legacy-x',
      clientReviewId: crypto.randomUUID(),
      rating: 'good',
      grade: 2,
      cardBefore: {},
      cardAfter: {},
      dueAfter: leftTheLoop,
      reviewedAt: now,
    });

    const out = await resolveLearnerActivity(userId, TZ, now, new PgDashboardActivityStore(), 14);
    expect(out.todayReviews).toBe(4); // all four raw presses
    expect(out.todayGoalItems).toBe(2); // the kana (ONE item) + the legacy row
    expect(out.endsToday).toBe(true);
  });

  it('an in-progress station (NOT completed) and a plain learner row are never activity', async () => {
    const userId = `it-dash-quiet-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const [station] = await db.select().from(lessons).limit(1);
    if (station) {
      // walked into, even re-entered — but never completed
      await db.insert(stationProgress).values({
        userId,
        stationId: station.id,
        status: 'in_progress',
      });
    }
    const out = await resolveLearnerActivity(userId, TZ, new Date(), new PgDashboardActivityStore(), 14);
    expect(out.streakDays).toBe(0);
    expect(out.calendar.every((d) => !d.active)).toBe(true);
  });

  it("user isolation — another learner's rows never leak into the read", async () => {
    const userIdA = `it-dash-iso-a-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const userIdB = `it-dash-iso-b-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    await db.insert(kanaSrsRevlogs).values({
      userId: userIdA,
      kanaId: 'ka-i',
      dimension: 'recognition',
      clientReviewId: crypto.randomUUID(),
      rating: 'good',
      grade: 2,
      cardBefore: {},
      cardAfter: {},
      dueAfter: now,
      reviewedAt: now,
    });
    const outB = await resolveLearnerActivity(userIdB, TZ, now, new PgDashboardActivityStore(), 14);
    expect(outB.streakDays).toBe(0);
    expect(outB.todayReviews).toBe(0);
    expect(outB.todayGoalItems).toBe(0);
  });
});

describe('learner prefs (real PostgreSQL)', () => {
  it('upserts the timezone and re-reads it (survives refresh/re-login)', async () => {
    const userId = `it-prefs-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgLearnerPrefsStore();
    const first = await store.get(userId);
    expect(first.timezone).toBe('Asia/Tehran'); // the product default

    await store.save(userId, { timezone: 'Asia/Tokyo' }, new Date());
    const reread = await store.get(userId);
    expect(reread.timezone).toBe('Asia/Tokyo');

    // a second save is an UPDATE, never a duplicate row
    await store.save(userId, { timezone: 'Europe/Berlin' }, new Date());
    const { db } = getDbClient();
    const rows = await db.execute(
      (await import('drizzle-orm')).sql`select count(*)::int as n from app.learner_prefs where user_id = ${userId}`,
    );
    expect((rows.rows[0] as { n: number }).n).toBe(1);
    expect((await store.get(userId)).timezone).toBe('Europe/Berlin');

    // PHASE-3 CP-3 + FINAL-UX CP-6 — the appearance/offline-mode columns persist
    await store.save(
      userId,
      { theme: 'dark', fontScale: 'lg', reducedMotion: 'reduce', offlineMode: 'manual' },
      new Date(),
    );
    const appearance = await store.get(userId);
    expect(appearance.theme).toBe('dark');
    expect(appearance.fontScale).toBe('lg');
    expect(appearance.reducedMotion).toBe('reduce');
    expect(appearance.offlineMode).toBe('manual');
    // an illegal value never reaches the store (validation is the choke point)
    expect(validatePrefsPatch({ theme: 'neon' as unknown as 'dark' })).not.toBeNull();
    expect(validatePrefsPatch({ offlineMode: 'sometimes' as unknown as 'auto' })).not.toBeNull();
  });

  it('the validation law rejects fake zones before any write', () => {
    expect(validatePrefsPatch({ timezone: 'Mars/Olympus' })).toBe('invalid timezone');
    expect(validatePrefsPatch({ timezone: 'Asia/Tehran' })).toBeNull();
    expect(validatePrefsPatch({ dailyGoal: 0 })).toContain('dailyGoal');
    expect(validatePrefsPatch({ dailyGoal: 20 })).toBeNull();
    expect(validatePrefsPatch({ reminderHour: 24 })).toContain('reminderHour');
  });

  it('a learner with a completed station keeps other prefs intact on save', async () => {
    const userId = `it-prefs-merge-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgLearnerPrefsStore();
    await store.save(userId, { timezone: 'Asia/Dubai', dailyGoal: 15 }, new Date());
    await store.save(userId, { reminderEnabled: true }, new Date()); // patch, not replace
    const merged = await store.get(userId);
    expect(merged).toEqual({
      timezone: 'Asia/Dubai',
      dailyGoal: 15,
      reminderEnabled: true,
      reminderHour: 20,
      theme: 'system',
      fontScale: 'md',
      reducedMotion: 'system',
      offlineMode: 'auto',
      offlineManualSync: false,
    });
  });
});
