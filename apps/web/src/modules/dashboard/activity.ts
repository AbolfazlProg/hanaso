/**
 * HANASO — DASHBOARD ACTIVITY (HOME-DASHBOARD CP-1, 2026-12-20) — server.
 *
 * The ONE real-activity law behind the learning streak, the activity
 * calendar and the daily goal (owner order):
 *   - a REVLOG ROW (kana / vocab / kanji / grammar / idiom / legacy) is a
 *     real activity — revlogs are written ONLY on an actual Again/Hard/
 *     Good/Easy submission; Skip advances without writing one and a page
 *     refresh writes nothing, so neither can ever count;
 *   - a REAL station completion (status='completed' + completed_at) is a
 *     real activity — needs_retry/skipped rows are NOT completions;
 *   - logins, page views and refreshes are NEVER activity (they write no
 *     revlog and no completion).
 *
 * One source, no shadow state: the Pg store reads the SAME tables the
 * review engines write; the in-memory twin reads the SAME in-memory stores
 * dev/test use. Nothing is cached per-day — the streak is derived on read,
 * so a timezone change re-derives it correctly (day-law.ts).
 */
import { sql } from 'drizzle-orm';
import { getDbClient } from '@/db/client';
import { localDayKey, shiftDayKey, streakLaw } from './day-law';

/** One real-activity event (already user-scoped). */
export interface ActivityEvent {
  at: Date;
  kind: 'review' | 'station';
}

export interface DashboardActivityStore {
  /** Real-activity events since `since` (oldest first, window-bounded). */
  listActivity(userId: string, since: Date): Promise<ActivityEvent[]>;
}

/* ------------------------------------------------------------------ Pg twin */

/** Reads the SAME revlog/completion tables the engines write (one query). */
export class PgDashboardActivityStore implements DashboardActivityStore {
  async listActivity(userId: string, since: Date): Promise<ActivityEvent[]> {
    const { db } = getDbClient();
    const result = await db.execute<{ at: Date | string; kind: 'review' | 'station' }>(
      sql`
        select reviewed_at as at, 'review'::text as kind from app.kana_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select reviewed_at, 'review' from app.vocab_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select reviewed_at, 'review' from app.kanji_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select reviewed_at, 'review' from app.grammar_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select reviewed_at, 'review' from app.idiom_srs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select reviewed_at, 'review' from app.fsrs_revlogs
          where user_id = ${userId} and reviewed_at >= ${since}
        union all
        select completed_at, 'station' from app.station_progress
          where user_id = ${userId} and status = 'completed' and completed_at is not null
            and completed_at >= ${since}
        order by at asc
      `,
    );
    return result.rows.map((r) => ({
      at: r.at instanceof Date ? r.at : new Date(r.at),
      kind: r.kind,
    }));
  }
}

/* ------------------------------------------------- in-memory twin (dev/test) */

/**
 * Dev/test twin: reads the in-memory stores' OWN revlogs/completions —
 * no second bookkeeping to drift. Readers are injected (unit tests can pass
 * fakes; the dev getter in lib/poc/stores.ts wires the real in-memory
 * stores' readers).
 */
export class InMemoryDashboardActivityStore implements DashboardActivityStore {
  constructor(private readonly readers: Array<(userId: string, since: Date) => ActivityEvent[]>) {}

  async listActivity(userId: string, since: Date): Promise<ActivityEvent[]> {
    const all = this.readers.flatMap((read) => read(userId, since));
    return all.sort((a, b) => a.at.getTime() - b.at.getTime());
  }
}

/* ----------------------------------------------------------------- resolver */

/** One activity day in the calendar strip. */
export interface ActivityDay {
  dateKey: string;
  active: boolean;
  reviews: number;
  stations: number;
}

/** Everything the streak card (and CP-4 stats) needs — derived, never stored. */
export interface LearnerActivity {
  /** Current consecutive real-activity days (ends today, or yesterday). */
  streakDays: number;
  /** Whether today itself is already active. */
  endsToday: boolean;
  /** Longest chain inside the loaded window (stats page). */
  longestStreakInWindow: number;
  /** Recent-day calendar strip, oldest → today (length = calendarDays). */
  calendar: ActivityDay[];
  /** Valid review submissions TODAY (the daily-goal progress counter). */
  todayReviews: number;
  /** Real station completions TODAY. */
  todayStations: number;
}

/**
 * Derive the full activity picture under the learner's timezone law.
 * `windowDays` bounds both the query window and the calendar strip (the
 * extra 12h margin keeps a far-west zone's «today» inside the query).
 */
export async function resolveLearnerActivity(
  userId: string,
  tz: string,
  now: Date,
  store: DashboardActivityStore,
  windowDays = 14,
): Promise<LearnerActivity> {
  const todayKey = localDayKey(now, tz);
  const windowStart = new Date(now.getTime() - (windowDays + 1) * 24 * 3600 * 1000);
  const events = await store.listActivity(userId, windowStart);

  const byDay = new Map<string, ActivityDay>();
  const calendar: ActivityDay[] = [];
  for (let i = windowDays - 1; i >= 0; i -= 1) {
    const key = shiftDayKey(todayKey, -i);
    const day: ActivityDay = { dateKey: key, active: false, reviews: 0, stations: 0 };
    byDay.set(key, day);
    calendar.push(day);
  }

  for (const event of events) {
    const key = localDayKey(event.at, tz);
    const day = byDay.get(key);
    if (!day) continue; // outside the calendar strip (older) — streak unaffected
    day.active = true;
    if (event.kind === 'review') day.reviews += 1;
    else day.stations += 1;
  }

  const activeKeys = new Set(calendar.filter((d) => d.active).map((d) => d.dateKey));
  const { days, endsToday, longestInWindow } = streakLaw(activeKeys, todayKey);
  const today = byDay.get(todayKey);

  return {
    streakDays: days,
    endsToday,
    longestStreakInWindow: longestInWindow,
    calendar,
    todayReviews: today?.reviews ?? 0,
    todayStations: today?.stations ?? 0,
  };
}
