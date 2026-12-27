/**
 * HANASO — worker job schedule definitions (TASK-M0-10 DB-layer / Issue #11).
 *
 * Single source of truth for queue names, crons and the timezone, shared by the
 * worker entry (registration) AND the integration test (assertion) — PR #74 review
 * r3/S2: a test that re-declares the constants it claims to verify drifts silently.
 *
 * KB infrastructure-and-devops §۴: crons live ONLY here.
 */

export const JOB_BACKUP = 'ops.backup';
export const JOB_BACKUP_CRON = '30 3 * * *'; // 03:30 — nightly pg_dump + verify + retention

export const JOB_DB_VERIFY = 'ops.db-verify';
export const JOB_DB_VERIFY_CRON = '0 4 * * *'; // 04:00 — consistency counts after the backup

export const JOB_EVENTS_RETENTION = 'ops.events-retention';
export const JOB_EVENTS_RETENTION_CRON = '10 4 * * *'; // 04:10 — durable learning_events retention sweep

export const JOB_AUTH_SWEEP = 'ops.auth-sweep';
export const JOB_AUTH_SWEEP_CRON = '20 4 * * *'; // 04:20 — auth artifacts: sealed phrases, OTPs, oauth states, rate events

/** HOME-DASHBOARD CP-2 — the daily study reminder scan. Every 15 minutes;
 *  each learner's own LOCAL hour (their tz) decides whether THIS scan is
 *  their reminder moment. One send per learner per local day (dedupe in
 *  reminder_log) and only while the daily target isn't met. */
export const JOB_DAILY_REMINDER = 'ops.daily-reminder';
export const JOB_DAILY_REMINDER_CRON = '*/15 * * * *';

/** OWNER ADMIN PANEL (2026-12-27) — the announcement dispatcher. Every 5
 *  minutes: scheduled announcements whose time has arrived are sent over
 *  Web-Push (the same deliverAnnouncement core the owner's «ارسال فوری»
 *  uses — one truth, no drift). */
export const JOB_ANNOUNCEMENT_DISPATCH = 'ops.announcement-dispatch';
export const JOB_ANNOUNCEMENT_DISPATCH_CRON = '*/5 * * * *';

/** Crons fire in the users' timezone (owner + learners are in Iran). */
export const JOB_TZ = 'Asia/Tehran';

/** (queue, cron) pairs — the exact rows `pgboss.schedule` must hold after boot. */
export const WORKER_SCHEDULES: ReadonlyArray<{ name: string; cron: string }> = [
  { name: JOB_BACKUP, cron: JOB_BACKUP_CRON },
  { name: JOB_DB_VERIFY, cron: JOB_DB_VERIFY_CRON },
  { name: JOB_EVENTS_RETENTION, cron: JOB_EVENTS_RETENTION_CRON },
  { name: JOB_AUTH_SWEEP, cron: JOB_AUTH_SWEEP_CRON },
  { name: JOB_DAILY_REMINDER, cron: JOB_DAILY_REMINDER_CRON },
  { name: JOB_ANNOUNCEMENT_DISPATCH, cron: JOB_ANNOUNCEMENT_DISPATCH_CRON },
];

/**
 * HOME-DASHBOARD CP-6 root-fix (CI compose smoke, run 50634797452): the real
 * worker forgot `createQueue(JOB_DAILY_REMINDER)` while the integration test
 * built its own queue set — CP-2's new job crashed the worker AFTER the four
 * legacy schedules were registered (pg-boss 12: queues must exist before
 * work/schedule), so the container crash-looped and the smoke failed.
 *
 * Law: the queue set is DERIVED from WORKER_SCHEDULES — a job added here can
 * never again be missing from the worker's registration. Both the worker boot
 * AND the integration test call THIS function (no parallel truth to drift).
 */
export async function ensureWorkerQueues(boss: { createQueue: (name: string) => Promise<unknown> }): Promise<void> {
  for (const { name } of WORKER_SCHEDULES) {
    await boss.createQueue(name); // idempotent (pg-boss 12 docs)
  }
}

/** Same law for the crons: the schedule() upserts derive from the table. */
export async function ensureWorkerSchedules(boss: {
  schedule: (name: string, cron: string, data: null, opts: { tz: string }) => Promise<unknown>;
}): Promise<void> {
  for (const { name, cron } of WORKER_SCHEDULES) {
    await boss.schedule(name, cron, null, { tz: JOB_TZ }); // idempotent upsert (pg-boss docs)
  }
}
