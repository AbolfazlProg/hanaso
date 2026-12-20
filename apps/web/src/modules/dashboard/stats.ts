/**
 * HANASO — DETAILED STATISTICS (HOME-DASHBOARD CP-4, 2026-12-20) — server.
 *
 * The /stats page's ONE source. Laws (owner order):
 *  - the SAME data sources Home and the review engine read — the activity
 *    law (revlog rows + real completions, the tz day law), the ONE review
 *    stats source (resolveReviewStats) and the forecast — a stat never
 *    disagrees with the numbers the learner already sees;
 *  - REAL numbers only: review counts come from the revlog tables the
 *    engines write (skip/refresh write nothing), completions only from
 *    status='completed'; the day/hour buckets follow the learner's OWN
 *    timezone;
 *  - Home keeps a summary + a door; the DETAILED charts live here only.
 *  - READ-ONLY analytics — FSRS is never touched.
 */
import { sql } from 'drizzle-orm';
import { getDbClient } from '@/db/client';
import { localDayKey } from './day-law';
import {
  resolveLearnerActivity,
  type ActivityDay,
  type DashboardActivityStore,
  type LearnerActivity,
} from './activity';
import { resolveReviewForecast, type ReviewForecast } from './forecast';
import { resolveReviewStats, type ReviewStats } from '@/modules/review/stats';

/** The canonical categories (same keys as the review hub doors). */
export type StatsCategory = 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'legacy';

export interface CategoryStat {
  key: StatsCategory;
  /** Real reviews in the window (revlog rows — skip/refresh never count). */
  reviews: number;
  /** Of those, Again + Hard (the honest difficulty signal, never a
   * fake «accuracy %» without its denominator). */
  againHard: number;
  /** Cards currently due ≤ now (the one stats source). */
  dueNow: number | null;
  /** Turns due before today's review boundary («عقب‌افتاده»). */
  overdueTurns: number | null;
  /** Logical cards enrolled. */
  cardsTotal: number | null;
}

export interface HourStat {
  /** Learner-local hour 0..23. */
  hour: number;
  reviews: number;
}

export interface DashboardStats {
  timezone: string;
  asOfISO: string;
  /** The real-activity law: streak + longest + the 30-day calendar. */
  activity: LearnerActivity | null;
  /** 30 learner-local days of reviews + completions (oldest → today). */
  days: ActivityDay[];
  /** Review volume by learner-local hour (30-day window). */
  hours: HourStat[];
  /** Per-category performance (same sources as the hub counters). */
  categories: CategoryStat[];
  /** All-time real station completions. */
  stationsCompleted: number | null;
  /** The one review stats source (totalDue etc.). */
  review: ReviewStats;
  /** The forecast (due-now / overdue / future days). */
  forecast: ReviewForecast;
}

/** The extra read the stats page needs beyond CP-1/CP-3 sources. */
export interface DashboardStatsStore {
  /** Per-category rating rows since `since` (the 6 revlog tables). */
  listCategoryRatings(
    userId: string,
    since: Date,
  ): Promise<Array<{ category: StatsCategory; rating: 'again' | 'hard' | 'good' | 'easy' }>>;
  /** All-time completed stations count. */
  countCompletedStations(userId: string): Promise<number>;
}

/* -------------------------------------------------------------- Pg twin */

export class PgDashboardStatsStore implements DashboardStatsStore {
  async listCategoryRatings(
    userId: string,
    since: Date,
  ): Promise<Array<{ category: StatsCategory; rating: 'again' | 'hard' | 'good' | 'easy' }>> {
    const { db } = getDbClient();
    const result = await db.execute<{ category: StatsCategory; rating: 'again' | 'hard' | 'good' | 'easy' }>(
      sql`
        select 'kana'::text as category, rating from app.kana_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select 'vocab', rating from app.vocab_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select 'kanji', rating from app.kanji_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select 'grammar', rating from app.grammar_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select 'idiom', rating from app.idiom_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select 'legacy', rating from app.fsrs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
      `,
    );
    return result.rows;
  }

  async countCompletedStations(userId: string): Promise<number> {
    const { db } = getDbClient();
    const result = await db.execute<{ n: number }>(
      sql`select count(*)::int as n from app.station_progress where user_id = ${userId} and status = 'completed'`,
    );
    return (result.rows[0] as { n: number } | undefined)?.n ?? 0;
  }
}

/* ------------------------------------------------- in-memory twin (dev/test) */

export class InMemoryDashboardStatsStore implements DashboardStatsStore {
  constructor(
    private readonly ratings: Array<{
      userId: string;
      category: StatsCategory;
      rating: 'again' | 'hard' | 'good' | 'easy';
    }>,
  ) {}
  async listCategoryRatings(
    userId: string,
    _since?: Date,
  ): Promise<Array<{ category: StatsCategory; rating: 'again' | 'hard' | 'good' | 'easy' }>> {
    void _since; // window filtering stays the Pg twin's job (dev twin is small)
    return this.ratings.filter((r) => r.userId === userId);
  }
  private readonly completions = new Map<string, number>();
  async countCompletedStations(userId: string): Promise<number> {
    return this.completions.get(userId) ?? 0;
  }
}

/* -------------------------------------------------------------- resolver */

export const STATS_WINDOW_DAYS = 30;

/** Derive the FULL stats picture (never throws — a source failure renders
 *  that section's honest empty state, the rest of the page stays real). */
export async function resolveDashboardStats(
  userId: string,
  tz: string,
  now: Date = new Date(),
  deps: {
    activityStore: DashboardActivityStore;
    statsStore: DashboardStatsStore;
  },
): Promise<DashboardStats> {
  const windowStart = new Date(now.getTime() - (STATS_WINDOW_DAYS + 1) * 24 * 3600 * 1000);

  const [activity, ratingRows, stationsCompleted, review, forecast, hourEvents] = await Promise.all([
    resolveLearnerActivity(userId, tz, now, deps.activityStore, STATS_WINDOW_DAYS).catch(() => null),
    deps.statsStore.listCategoryRatings(userId, windowStart).catch(() => null),
    deps.statsStore.countCompletedStations(userId).catch(() => null),
    resolveReviewStats(userId, now),
    resolveReviewForecast(userId, tz, now).catch(
      () =>
        ({
          asOfISO: now.toISOString(),
          timezone: tz,
          dueNow: null,
          overdue: null,
          dueLaterToday: null,
          days: [],
          tomorrowTotal: null,
          next3Total: null,
          next7Total: null,
          totalCards: null,
          degraded: true,
        }) satisfies ReviewForecast,
    ),
    /* hour-of-day needs the event INSTANTS — the same activity store read
     * (one extra query in Pg, zero extra in the in-memory twin). */
    deps.activityStore.listActivity(userId, windowStart).catch(() => [] as { at: Date; kind: 'review' | 'station' }[]),
  ]);

  /* ——— hour-of-day buckets (learner-local hour; reviews only) ——— */
  const hours: HourStat[] = Array.from({ length: 24 }, (_, hour) => ({ hour, reviews: 0 }));
  for (const event of hourEvents) {
    if (event.kind !== 'review') continue;
    const h =
      Number(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).format(event.at)) % 24;
    hours[h]!.reviews += 1;
  }

  /* ——— per-category performance (reviews + Again/Hard + the hub numbers) ——— */
  const CATEGORY_KEYS = ['kana', 'vocab', 'kanji', 'grammar', 'idiom', 'legacy'] as const;
  const byCategory = new Map<StatsCategory, { reviews: number; againHard: number }>(
    CATEGORY_KEYS.map((key) => [key, { reviews: 0, againHard: 0 }]),
  );
  for (const row of ratingRows ?? []) {
    const bucket = byCategory.get(row.category);
    if (!bucket) continue;
    bucket.reviews += 1;
    if (row.rating === 'again' || row.rating === 'hard') bucket.againHard += 1;
  }
  const categories: CategoryStat[] = (
    [
      {
        key: 'kana',
        dueNow: review.kana.dueCards,
        overdueTurns: review.kana.overdueTurns,
        cardsTotal: review.kana.cardsTotal,
      },
      {
        key: 'vocab',
        dueNow: review.vocab.dueCards,
        overdueTurns: review.vocab.overdueTurns,
        cardsTotal: review.vocab.cardsTotal,
      },
      {
        key: 'kanji',
        dueNow: review.kanji.dueCards,
        overdueTurns: review.kanji.overdueTurns,
        cardsTotal: review.kanji.cardsTotal,
      },
      {
        key: 'grammar',
        dueNow: review.grammar.dueCards,
        overdueTurns: review.grammar.overdueTurns,
        cardsTotal: review.grammar.cardsTotal,
      },
      {
        key: 'idiom',
        dueNow: review.idiom.dueCards,
        overdueTurns: review.idiom.overdueTurns,
        cardsTotal: review.idiom.cardsTotal,
      },
      {
        key: 'legacy',
        dueNow: review.legacy.dueCards,
        overdueTurns: review.legacy.overdueTurns,
        cardsTotal: review.legacy.cardsTotal,
      },
    ] as Array<{ key: StatsCategory; dueNow: number | null; overdueTurns: number | null; cardsTotal: number | null }>
  ).map((c) => {
    const bucket = byCategory.get(c.key)!;
    return { ...c, reviews: bucket.reviews, againHard: bucket.againHard };
  });

  return {
    timezone: tz,
    asOfISO: now.toISOString(),
    activity,
    days: activity?.calendar ?? [],
    hours,
    categories,
    stationsCompleted,
    review,
    forecast,
  };
}

/** The learner's day-key of an event (shared with the tests). */
export function activityDayKeyOf(at: Date, tz: string): string {
  return localDayKey(at, tz);
}
