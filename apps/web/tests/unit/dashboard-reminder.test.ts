/**
 * HANASO — the DAILY REMINDER tests (HOME-DASHBOARD CP-2).
 *
 * The owner's laws under test:
 *  - the reminder fires only at the learner's chosen LOCAL hour;
 *  - at most ONE send per learner per local day (the reminder_log law);
 *  - sent ONLY while the daily target isn't met (goal set → today's unique
 *    cleared items — the SAME counting law as the goal card, final-quality
 *    CP-5 — < goal; no goal → a fully quiet day);
 *  - a learner with no active subscription is skipped;
 *  - the service worker really handles push + notificationclick.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  isReminderHour,
  needsReminder,
  runDailyReminderScan,
  setMemoryReminderLearners,
  type ReminderCandidate,
} from '@/modules/dashboard/reminder';
import { InMemoryDashboardActivityStore, type ActivityEvent } from '@/modules/dashboard/activity';
import { InMemoryDashboardPushStore, type PushSendReport } from '@/modules/dashboard/push';
import { usingPostgresStores } from '@/lib/poc/stores';

const TZ = 'Asia/Tehran';
/** 2026-12-20 15:30 Tehran = 12:00 UTC. */
const NOW = new Date('2026-12-20T12:00:00Z');
const FA = { title: 'وقت مرور', body: 'منتظرت هستیم' };

function candidate(overrides: Partial<ReminderCandidate> = {}): ReminderCandidate {
  return {
    userId: 'u1',
    timezone: TZ,
    reminderHour: 15,
    dailyGoal: null,
    localDate: '2026-12-20',
    todayGoalItems: 0,
    todayReviews: 0,
    todayStations: 0,
    ...overrides,
  };
}

describe('reminder — the daily-target law (pure)', () => {
  it('a goal set and NOT reached (cleared items below it) → the nudge is needed', () => {
    expect(needsReminder(candidate({ dailyGoal: 10, todayGoalItems: 3 }))).toBe(true);
    // raw presses NEVER satisfy the goal — the counter is cleared items only
    expect(needsReminder(candidate({ dailyGoal: 10, todayGoalItems: 3, todayReviews: 40 }))).toBe(true);
  });

  it('a goal set and reached (cleared items) → NO nudge', () => {
    expect(needsReminder(candidate({ dailyGoal: 5, todayGoalItems: 5 }))).toBe(false);
    expect(needsReminder(candidate({ dailyGoal: 5, todayGoalItems: 9 }))).toBe(false);
  });

  it('no goal + a fully quiet day → the nudge', () => {
    expect(needsReminder(candidate())).toBe(true);
  });

  it('no goal + ANY real activity today → NO nudge (a rating OR a station)', () => {
    // raw ratings — even with NOTHING cleared (pure Again loops), the day
    // is real work and never «quiet»
    expect(needsReminder(candidate({ todayReviews: 1 }))).toBe(false);
    expect(needsReminder(candidate({ todayGoalItems: 0, todayReviews: 7 }))).toBe(false);
    expect(needsReminder(candidate({ todayStations: 2 }))).toBe(false);
  });

  it('an activity-store outage → the honest default is to nudge', () => {
    expect(needsReminder(candidate({ todayGoalItems: null, todayReviews: null, dailyGoal: 10 }))).toBe(true);
  });

  it('the hour law: only the chosen local hour matches', () => {
    expect(isReminderHour(15, 15)).toBe(true);
    expect(isReminderHour(14, 15)).toBe(false);
    expect(isReminderHour(16, 15)).toBe(false);
  });
});

/* --------------------------------------------------- the scan with fakes */

interface Deps {
  pushStore: InMemoryDashboardPushStore;
  activityStore: InMemoryDashboardActivityStore;
  send: (userId: string, payload: { title: string }) => Promise<PushSendReport>;
  sends: Array<{ userId: string; title: string }>;
}

function mkDeps(events: ActivityEvent[]): Deps {
  const pushStore = new InMemoryDashboardPushStore();
  const sends: Deps['sends'] = [];
  const deps: Deps = {
    pushStore,
    activityStore: new InMemoryDashboardActivityStore([() => events]),
    sends,
    send: async (userId, payload) => {
      sends.push({ userId, title: payload.title });
      return { attempted: 1, delivered: 1, pruned: [], errors: [] };
    },
  };
  return deps;
}

async function seedLearner(
  deps: Deps,
  row: { userId: string; reminderHour: number; dailyGoal?: number | null; subscribe?: boolean },
): Promise<void> {
  if (usingPostgresStores()) return; // the Pg path is the integration spec's job
  setMemoryReminderLearners([
    { userId: row.userId, timezone: TZ, reminderHour: row.reminderHour, dailyGoal: row.dailyGoal ?? null },
  ]);
  if (row.subscribe !== false) {
    await deps.pushStore.saveSubscription(row.userId, { endpoint: 'https://push.example/x', p256dh: 'k', auth: 'a' });
  }
}

describe('reminder — the scan (injected stores)', () => {
  it('sends at the right local hour when the target is not met', async () => {
    const d = mkDeps([]); // quiet day, no goal
    await seedLearner(d, { userId: 'u-send', reminderHour: 15 });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.sent).toBe(1);
    expect(d.sends).toHaveLength(1);
    expect(d.sends[0]!.title).toBe(FA.title);
  });

  it('skips learners whose local hour is NOT the reminder hour', async () => {
    const d = mkDeps([]);
    await seedLearner(d, { userId: 'u-hour', reminderHour: 16 });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.sent).toBe(0);
    expect(report.candidates).toBe(0);
  });

  it('does NOT send when the goal is already reached (cleared items, the CP-5 law)', async () => {
    const events: ActivityEvent[] = [
      { at: NOW, kind: 'review', itemKey: 'kana\u0000a', dueAfter: new Date('2026-12-21T12:00:00Z') },
      { at: NOW, kind: 'review', itemKey: 'vocab\u0000b', dueAfter: new Date('2026-12-21T12:00:00Z') },
    ];
    const d = mkDeps(events);
    await seedLearner(d, { userId: 'u-met', reminderHour: 15, dailyGoal: 2 });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.targetMet).toBe(1);
    expect(report.sent).toBe(0);
  });

  it('sends when the goal is set but NOT reached', async () => {
    const events: ActivityEvent[] = [{ at: NOW, kind: 'review' }];
    const d = mkDeps(events);
    await seedLearner(d, { userId: 'u-notmet', reminderHour: 15, dailyGoal: 3 });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.sent).toBe(1);
  });

  it('sends when the day is FULL of ratings but nothing left the loop (the honest counter)', async () => {
    // five presses, all Again — the item stays inside today's loop, so the
    // CP-5 counter reads 0 and a set goal is still unmet
    const events: ActivityEvent[] = [
      { at: NOW, kind: 'review', itemKey: 'kana\u0000x', dueAfter: new Date('2026-12-20T18:00:00Z') },
      { at: NOW, kind: 'review', itemKey: 'kana\u0000x', dueAfter: new Date('2026-12-20T18:30:00Z') },
      { at: NOW, kind: 'review', itemKey: 'kana\u0000x', dueAfter: new Date('2026-12-20T19:00:00Z') },
    ];
    const d = mkDeps(events);
    await seedLearner(d, { userId: 'u-loop', reminderHour: 15, dailyGoal: 3 });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.targetMet).toBe(0);
    expect(report.sent).toBe(1);
  });

  it('NEVER sends twice on the same local day (the dedupe law)', async () => {
    const d = mkDeps([]);
    await seedLearner(d, { userId: 'u-dedupe', reminderHour: 15 });
    const first = await runDailyReminderScan(NOW, d, FA);
    expect(first.sent).toBe(1);
    // a second scan minutes later (same local date) — nothing new
    const second = await runDailyReminderScan(new Date(NOW.getTime() + 10 * 60 * 1000), d, FA);
    expect(second.sent).toBe(0);
    expect(second.alreadySent).toBe(1);
    expect(d.sends).toHaveLength(1);
  });

  it('skips a learner with no active subscription', async () => {
    const d = mkDeps([]);
    await seedLearner(d, { userId: 'u-nosub', reminderHour: 15, subscribe: false });
    const report = await runDailyReminderScan(NOW, d, FA);
    expect(report.sent).toBe(0);
    expect(report.noSubscriptions).toBe(1);
  });

  it('a network-error send is NOT recorded — the next scan retries', async () => {
    const d = mkDeps([]);
    await seedLearner(d, { userId: 'u-retry', reminderHour: 15 });
    const goodSend = d.send;
    d.send = async () => ({ attempted: 1, delivered: 0, pruned: [], errors: ['x → network-error'] });
    const r1 = await runDailyReminderScan(NOW, d, FA);
    expect(r1.sent).toBe(0);
    // the retry 15 minutes later (same hour) still can send
    d.send = goodSend;
    const r2 = await runDailyReminderScan(new Date(NOW.getTime() + 15 * 60 * 1000), d, FA);
    expect(r2.sent).toBe(1);
  });
});

describe('reminder — the service worker contract (structural)', () => {
  const sw = readFileSync('public/sw.js', 'utf8');

  it('handles push → showNotification with the fa body', () => {
    expect(sw).toContain("addEventListener('push'");
    expect(sw).toContain('showNotification');
    expect(sw).toContain("tag: 'hanaso-daily-reminder'");
  });

  it('handles notificationclick → focus an existing window first, openWindow only when none exists (CP2 law)', () => {
    expect(sw).toContain("addEventListener('notificationclick'");
    expect(sw).toContain('clients.openWindow');
    // reuse, never duplicate: an existing same-origin window is always focused
    expect(sw).toContain('startsWith(self.location.origin)');
  });

  it('keeps caching out of the push handlers (offline caching is the CP-1 contract)', () => {
    /* PHASE-3 CP-1 superseded the old «no caching» law: the worker now
     * precaches the offline shell + media, but never caches /api/*. */
    const pushBlock = sw.slice(
      sw.indexOf("addEventListener('push'"),
      sw.indexOf("addEventListener('notificationclick'"),
    );
    expect(pushBlock).not.toContain('caches.open');
  });
});
