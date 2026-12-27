/**
 * HANASO — pg-boss worker entry (TASK-M0-10 DB-layer / Issue #11; TR-011).
 *
 * Separate compose service from the same image (KB deployment-strategy: «worker از روز
 * اول سرویس compose جدا از همان image است»), connecting through PgBouncer like the app.
 *
 * pg-boss 12 behind PgBouncer transaction pooling: `useListenNotify: false` — the
 * LISTEN/NOTIFY listener needs a session-pinned connection (pg-boss constructor docs:
 * "not through PgBouncer in transaction or statement pooling mode"); polling-only is the
 * documented fallback and perfectly sufficient for two cron jobs. Transaction-scoped
 * advisory locks (pg-boss schema setup) are safe in transaction pooling.
 *
 * Jobs (crons live ONLY here — KB infrastructure-and-devops §۴):
 * - `ops.backup`    30 3 * * *  (Asia/Tehran) — nightly pg_dump -Fc + verify + retention
 * - `ops.db-verify`  0 4 * * *  (Asia/Tehran) — consistency counts after the backup
 */
import { PgBoss, type Job } from 'pg-boss';
import { runBackup } from './backup';
import { runDbVerify } from './verify';
import {
  JOB_BACKUP,
  JOB_BACKUP_CRON,
  JOB_DB_VERIFY,
  JOB_DB_VERIFY_CRON,
  JOB_EVENTS_RETENTION,
  JOB_EVENTS_RETENTION_CRON,
  JOB_AUTH_SWEEP,
  JOB_AUTH_SWEEP_CRON,
  JOB_DAILY_REMINDER,
  JOB_DAILY_REMINDER_CRON,
  JOB_ANNOUNCEMENT_DISPATCH,
  JOB_ANNOUNCEMENT_DISPATCH_CRON,
  JOB_TZ,
  ensureWorkerQueues,
  ensureWorkerSchedules,
} from './schedules';
import { runEventsRetention } from './events-retention';
import { runAuthSweep } from './auth-sweep';
import { runDailyReminderWorker } from './daily-reminder';
import { dispatchDueAnnouncements } from '@/modules/admin/services/announcements';

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`worker: ${name} is required`);
  return value;
}

function log(job: string, message: string, extra?: unknown): void {
  console.log(JSON.stringify({ at: new Date().toISOString(), job, message, extra }));
}

export async function main(): Promise<void> {
  const databaseUrl = requiredEnv('DATABASE_URL'); // PgBouncer (transaction mode)
  const directUrl = requiredEnv('DIRECT_DATABASE_URL'); // postgres: pg_dump/pg_restore
  const backupDir = process.env.BACKUP_DIR ?? '/backups';

  const boss = new PgBoss({
    connectionString: databaseUrl,
    max: 2,
    useListenNotify: false,
    application_name: 'hanaso-worker',
  });

  boss.on('error', (err: Error) =>
    console.error(JSON.stringify({ at: new Date().toISOString(), kind: 'boss-error', message: err.message })),
  );
  boss.on('warning', (warning: { message: string }) =>
    console.warn(JSON.stringify({ at: new Date().toISOString(), kind: 'boss-warning', message: warning.message })),
  );

  await boss.start();

  // pg-boss 12: queues must exist before send/work/schedule (createQueue is
  // idempotent). CP-6 root-fix: the queue set is DERIVED from WORKER_SCHEDULES
  // via the shared ensureWorkerQueues — a job added to the table can never be
  // missing here again (the bug class the compose smoke caught on
  // ops.daily-reminder).
  await ensureWorkerQueues(boss);

  await boss.work(JOB_BACKUP, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let outcome: Awaited<ReturnType<typeof runBackup>> | null = null;
    for (const job of jobs) {
      outcome = await runBackup({ directUrl, backupDir });
      log(JOB_BACKUP, `backup ok (job ${job.id})`, outcome);
    }
    return outcome ? { file: outcome.file, bytes: outcome.bytes, archiveEntries: outcome.archiveEntries } : null;
  });

  await boss.work(JOB_DB_VERIFY, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let report: Awaited<ReturnType<typeof runDbVerify>> | null = null;
    for (const job of jobs) {
      report = await runDbVerify({ url: directUrl });
      log(JOB_DB_VERIFY, `verify ok (job ${job.id})`, report);
    }
    return report;
  });

  await boss.work(JOB_EVENTS_RETENTION, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let report: Awaited<ReturnType<typeof runEventsRetention>> | null = null;
    for (const job of jobs) {
      report = await runEventsRetention();
      log(JOB_EVENTS_RETENTION, `events retention ok (job ${job.id})`, report);
    }
    return report;
  });

  await boss.work(JOB_AUTH_SWEEP, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let report: Awaited<ReturnType<typeof runAuthSweep>> | null = null;
    for (const job of jobs) {
      report = await runAuthSweep();
      log(JOB_AUTH_SWEEP, `auth sweep ok (job ${job.id})`, report);
    }
    return report;
  });

  /* HOME-DASHBOARD CP-2: the daily reminder scan — every 15 min, each
   * learner's LOCAL hour law decides (see daily-reminder.ts). */
  await boss.work(JOB_DAILY_REMINDER, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let report: Awaited<ReturnType<typeof runDailyReminderWorker>> | null = null;
    for (const job of jobs) {
      report = await runDailyReminderWorker();
      log(JOB_DAILY_REMINDER, `daily reminder scan ok (job ${job.id})`, report);
    }
    return report;
  });

  /* OWNER ADMIN PANEL (2026-12-27): the announcement dispatcher — every
   * 5 min, scheduled announcements whose time arrived are sent over
   * Web-Push by the SAME deliverAnnouncement core the owner API uses. */
  await boss.work(JOB_ANNOUNCEMENT_DISPATCH, { pollingIntervalSeconds: 15 }, async (jobs: Job<null>[]) => {
    let outcomes: Array<{ id: string; outcome: string }> | null = null;
    for (const job of jobs) {
      outcomes = await dispatchDueAnnouncements();
      log(JOB_ANNOUNCEMENT_DISPATCH, `announcement dispatch ok (job ${job.id})`, outcomes);
    }
    return outcomes;
  });

  // Idempotent upserts on every boot (pg-boss scheduling docs) — tz pinned to
  // the users' zone; the SAME derived table as the queues (CP-6 root-fix).
  await ensureWorkerSchedules(boss);

  log(
    'worker',
    `started — jobs: ${JOB_BACKUP} (${JOB_BACKUP_CRON}), ${JOB_DB_VERIFY} (${JOB_DB_VERIFY_CRON}), ${JOB_EVENTS_RETENTION} (${JOB_EVENTS_RETENTION_CRON}), ${JOB_AUTH_SWEEP} (${JOB_AUTH_SWEEP_CRON}), ${JOB_DAILY_REMINDER} (${JOB_DAILY_REMINDER_CRON}), ${JOB_ANNOUNCEMENT_DISPATCH} (${JOB_ANNOUNCEMENT_DISPATCH_CRON}) @ ${JOB_TZ}`,
  );

  const shutdown = async (signal: string) => {
    log('worker', `shutting down (${signal})`);
    try {
      await boss.stop({ graceful: true, timeout: 10_000 });
    } finally {
      process.exit(0);
    }
  };
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

process.on('unhandledRejection', (err) => {
  console.error(JSON.stringify({ at: new Date().toISOString(), kind: 'unhandledRejection', message: String(err) }));
  process.exit(1);
});

main().catch((err) => {
  console.error(
    JSON.stringify({
      at: new Date().toISOString(),
      kind: 'fatal',
      message: err instanceof Error ? err.message : String(err),
    }),
  );
  process.exit(1);
});
