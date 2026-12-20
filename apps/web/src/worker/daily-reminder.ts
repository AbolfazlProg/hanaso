/**
 * HANASO — worker entry: the daily study reminder (HOME-DASHBOARD CP-2).
 *
 * Thin wrapper over modules/dashboard/reminder.ts (the engine holds the
 * laws); the worker supplies the REAL stores and the fa copy. A send
 * outage never fails the job (per-learner errors are reported in the run
 * report — a reminder is best-effort by nature).
 */
import { runDailyReminderScan } from '@/modules/dashboard/reminder';
import { getDashboardActivityStore } from '@/lib/poc/stores';
import { PgDashboardPushStore } from '@/modules/dashboard/push';
import { fa } from '@/messages/fa';

export async function runDailyReminderWorker() {
  return runDailyReminderScan(
    new Date(),
    {
      pushStore: new PgDashboardPushStore(),
      activityStore: getDashboardActivityStore(),
    },
    { title: fa.push.reminderTitle, body: fa.push.reminderBody },
  );
}
