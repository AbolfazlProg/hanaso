/**
 * HANASO — the DAILY REMINDER engine (HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * Laws (owner order):
 *  - the reminder fires ONLY at the learner's chosen LOCAL hour (their tz,
 *    the same day law as the streak) — the pg-boss cron scans every 15
 *    minutes and matches `reminder_hour`;
 *  - at most ONE send per learner per LOCAL day (reminder_log PK — the
 *    duplicate-notification guard survives restarts and overlapping runs);
 *  - the reminder is sent ONLY while the learner has NOT done their daily
 *    target: goal set → today's unique cleared items (the SAME counting
 *    law as the goal card, final-quality CP-5 — items whose post-review due
 *    left the local day's review loop) < goal; no goal → no real activity
 *    today (the same activity law as the streak — logins/views never
 *    satisfy it);
 *  - a learner with NO active push subscriptions is skipped (nothing to
 *    reach — the settings UI only offers the reminder with notifications
 *    enabled);
 *  - reaching or missing the goal NEVER touches FSRS (a read-only scan).
 */
import { and, eq } from 'drizzle-orm';
import { getDbClient } from '@/db/client';
import { learnerPrefs, reminderLog } from '../../../db/schema';
import { usingPostgresStores } from '@/lib/poc/stores';
import { localDayKey } from './day-law';
import { resolveLearnerActivity, type DashboardActivityStore } from './activity';
import { sendPushToUser, type DashboardPushStore, type PushSendReport } from './push';

/** A learner whose reminder is due this scan (the pure selection law). */
export interface ReminderCandidate {
  userId: string;
  timezone: string;
  reminderHour: number;
  dailyGoal: number | null;
  /** The learner's local day key at `now`. */
  localDate: string;
  /** Today's UNIQUE cleared goal items — the goal counter (null = outage). */
  todayGoalItems: number | null;
  /** Raw rating submissions today — the quiet-day evidence (outage → null). */
  todayReviews: number | null;
  /** Real station completions today. */
  todayStations: number;
}

export interface ReminderRunReport {
  scannedAt: string;
  localDate: string;
  candidates: number;
  sent: number;
  alreadySent: number;
  targetMet: number;
  noSubscriptions: number;
  errors: string[];
}

/** Pure: does this candidate still need today's nudge? */
export function needsReminder(candidate: ReminderCandidate): boolean {
  if (candidate.todayGoalItems === null) return true; // outage → the honest default is to nudge
  if (candidate.dailyGoal !== null) return candidate.todayGoalItems < candidate.dailyGoal;
  // no goal set: the nudge is only for a fully quiet day (no rating, no
  // station) — the raw activity law, NOT the goal counter (a day of pure
  // Again loops is real work, never «quiet»)
  return candidate.todayReviews === 0 && candidate.todayStations === 0;
}

/** Pure: is `localHour` inside this scan's window for the candidate? */
export function isReminderHour(localHour: number, reminderHour: number): boolean {
  return localHour === reminderHour;
}

/**
 * The scan (called by the pg-boss cron `ops.daily-reminder` every 15 min).
 * In Pg mode it runs entirely in SQL-side reads + one send per candidate;
 * in dev/test the in-memory stores accept injected fakes. NEVER throws —
 * per-learner errors are reported, the run stays green.
 */
export async function runDailyReminderScan(
  now: Date,
  deps: {
    pushStore: DashboardPushStore;
    activityStore: DashboardActivityStore;
    send?: (userId: string, payload: { title: string; body: string; url: string }) => Promise<PushSendReport>;
  },
  fa: { title: string; body: string },
): Promise<ReminderRunReport> {
  const report: ReminderRunReport = {
    scannedAt: now.toISOString(),
    localDate: '',
    candidates: 0,
    sent: 0,
    alreadySent: 0,
    targetMet: 0,
    noSubscriptions: 0,
    errors: [],
  };

  /* every learner with the reminder ON */
  const rows = await listReminderLearners();
  const send = deps.send ?? ((userId, payload) => sendPushToUser(userId, payload, deps.pushStore));

  for (const row of rows) {
    try {
      const localDate = localDayKey(now, row.timezone);
      report.localDate = localDate;
      const localHour = localHourOf(now, row.timezone);
      if (!isReminderHour(localHour, row.reminderHour)) continue;

      /* the duplicate guard: one send per learner per LOCAL day */
      if (await alreadySentToday(row.userId, localDate)) {
        report.alreadySent += 1;
        continue;
      }

      const subs = await deps.pushStore.listSubscriptions(row.userId);
      if (subs.length === 0) {
        report.noSubscriptions += 1;
        continue;
      }

      /* the daily-target law — read the same activity the streak reads */
      let candidate: ReminderCandidate;
      try {
        const activity = await resolveLearnerActivity(row.userId, row.timezone, now, deps.activityStore, 14);
        candidate = {
          userId: row.userId,
          timezone: row.timezone,
          reminderHour: row.reminderHour,
          dailyGoal: row.dailyGoal,
          localDate,
          todayGoalItems: activity.todayGoalItems,
          todayReviews: activity.todayReviews,
          todayStations: activity.todayStations,
        };
      } catch {
        candidate = {
          userId: row.userId,
          timezone: row.timezone,
          reminderHour: row.reminderHour,
          dailyGoal: row.dailyGoal,
          localDate,
          todayGoalItems: null,
          todayReviews: null,
          todayStations: 0,
        };
      }
      report.candidates += 1;

      if (!needsReminder(candidate)) {
        report.targetMet += 1;
        continue;
      }

      const sent = await send(row.userId, { ...fa, url: '/review' });
      const recorded = sent.delivered > 0 || (sent.attempted > 0 && sent.pruned.length === sent.attempted);
      if (recorded) {
        /* the log row only matters when we actually reached a browser (or
         * every endpoint is gone — no point re-trying today) */
        await recordSend(row.userId, localDate);
        report.sent += 1;
      }
    } catch (err) {
      report.errors.push(`${row.userId}: ${(err as Error).message}`);
    }
  }
  return report;
}

/* -------------------------------------------------------------- data reads */

interface ReminderLearnerRow {
  userId: string;
  timezone: string;
  reminderHour: number;
  dailyGoal: number | null;
}

async function listReminderLearners(): Promise<ReminderLearnerRow[]> {
  if (usingPostgresStores()) {
    const { db } = getDbClient();
    const rows = await db
      .select({
        userId: learnerPrefs.userId,
        timezone: learnerPrefs.timezone,
        reminderHour: learnerPrefs.reminderHour,
        dailyGoal: learnerPrefs.dailyGoal,
      })
      .from(learnerPrefs)
      .where(eq(learnerPrefs.reminderEnabled, true));
    return rows;
  }
  return reminderLearnersMemory;
}

/** The in-memory twin's registry (dev/test). */
const reminderLearnersMemory: ReminderLearnerRow[] = [];
export function setMemoryReminderLearners(rows: ReminderLearnerRow[]): void {
  reminderLearnersMemory.length = 0;
  reminderLearnersMemory.push(...rows);
}

async function alreadySentToday(userId: string, localDate: string): Promise<boolean> {
  if (usingPostgresStores()) {
    const { db } = getDbClient();
    const rows = await db
      .select({ userId: reminderLog.userId })
      .from(reminderLog)
      .where(and(eq(reminderLog.userId, userId), eq(reminderLog.localDate, localDate)))
      .limit(1);
    return rows.length > 0;
  }
  return memoryReminderLog.has(`${userId}::${localDate}`);
}

async function recordSend(userId: string, localDate: string): Promise<void> {
  if (usingPostgresStores()) {
    const { db } = getDbClient();
    await db.insert(reminderLog).values({ userId, localDate }).onConflictDoNothing();
    return;
  }
  memoryReminderLog.add(`${userId}::${localDate}`);
}

const memoryReminderLog = new Set<string>();

/** The learner's local hour right now (their tz law). */
function localHourOf(now: Date, tz: string): number {
  const h = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).format(now);
  return Number(h) % 24;
}
