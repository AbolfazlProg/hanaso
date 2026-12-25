'use client';

/**
 * HANASO — the HOME notification WIRING (POST-RELEASE CP13).
 *
 * The client twin of the home dashboard's REAL server facts: it receives
 * the SAME numbers the cards render (activity / goal / dueNow / the
 * reminder prefs) and turns them into in-app notifications through the
 * pure `homeNotificationDecisions` law + the `notify` door (category
 * opt-out + exactly-once dedupe are the door's job — this component never
 * re-implements them).
 *
 * The mount/re-mount/interval law: the tick runs on mount and every 60s;
 * every decision re-emits, but the DEDUPE key (the day key under the
 * learner's timezone) makes the FIRST display the only display — a
 * re-mount, a refresh, a second tick or a peer tab can never repeat it.
 *
 * An outage (activity null / dueNow null) fires NOTHING — a reminder or a
 * «goal reached» built on a guess would be the dishonest notification the
 * owner's law forbids.
 */
import { useEffect, useRef } from 'react';
import { notify } from '@/modules/notifications/emit';
import { clientLocalHour } from '@/modules/notifications/local-time';
import { homeNotificationDecisions } from '@/modules/notifications/home-law';
import type { LearnerActivity } from '@/modules/dashboard/activity';
import { fa } from '@/messages/fa';

/** The re-check cadence — the reminder hour arrives while the tab is open. */
const TICK_MS = 60_000;

export function HomeNotifications({
  activity,
  dailyGoal,
  dueNow,
  reminderEnabled,
  reminderHour,
  /** The learner's day-law timezone — the day key of the goal/streak facts. */
  timezone,
}: {
  activity: LearnerActivity | null;
  dailyGoal: number | null;
  /** Cards actually due right now — null = outage (reminders suppressed). */
  dueNow: number | null;
  reminderEnabled: boolean;
  reminderHour: number;
  timezone: string;
}) {
  /* one tick at a time — a slow render never stacks intervals */
  const ticking = useRef(false);

  useEffect(() => {
    /* an outage owns no notification — the honest silence (the cards hide
     * themselves the same way under an outage). */
    if (!activity) return;

    const todayKey = todayKeyIn(timezone);
    if (!todayKey) return;

    const run = () => {
      if (ticking.current) return;
      ticking.current = true;
      try {
        const decisions = homeNotificationDecisions({
          streakDays: activity.streakDays,
          todayQuiet: activity.todayReviews === 0 && activity.todayStations === 0 && activity.todayGoalItems === 0,
          dailyGoal,
          todayGoalItems: activity.todayGoalItems,
          dueNow,
          reminderEnabled,
          reminderHour,
          dayKey: todayKey,
          localHour: clientLocalHour(),
        });

        for (const decision of decisions) {
          if (decision.kind === 'goal-reached') {
            notify({
              category: 'goal-reached',
              title: fa.inAppNotifications.goalReachedTitle,
              body: fa.inAppNotifications.goalReachedBody(activity.todayGoalItems),
              dedupe: { key: decision.dedupeKey, scope: 'day', dayKey: todayKey },
            });
          } else if (decision.kind === 'streak-risk') {
            notify({
              category: 'streak-risk',
              title: fa.inAppNotifications.streakRiskTitle,
              body: fa.inAppNotifications.streakRiskBody(activity.streakDays),
              /* the honest CTA: the review door only when cards are really
               * waiting (dueNow > 0) — otherwise the copy names the real
               * option: a lesson keeps the chain too. */
              action:
                dueNow !== null && dueNow > 0
                  ? { label: fa.inAppNotifications.streakRiskAction, href: '/review' }
                  : undefined,
              dedupe: { key: decision.dedupeKey, scope: 'day', dayKey: todayKey },
            });
          } else if (decision.kind === 'review-reminder') {
            notify({
              category: 'review-reminder',
              title: fa.inAppNotifications.reminderTitle,
              body: fa.inAppNotifications.reminderBody(dueNow ?? 0),
              action: { label: fa.inAppNotifications.reminderAction, href: '/review' },
              dedupe: { key: decision.dedupeKey, scope: 'day', dayKey: todayKey },
            });
          }
        }
      } finally {
        ticking.current = false;
      }
    };

    run();
    const interval = setInterval(run, TICK_MS);
    return () => clearInterval(interval);
  }, [activity, dailyGoal, dueNow, reminderEnabled, reminderHour, timezone]);

  return null;
}

/**
 * The learner's local day key under their day-law timezone — the SAME day
 * the goal/streak facts were computed on (Intl with the prefs tz, exactly
 * like the server's localDayKey but client-side). A tz the runtime cannot
 * resolve returns null → NO notification (never a wrong-day guess).
 */
function todayKeyIn(timezone: string): string | null {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    return /^\d{4}-\d{2}-\d{2}$/.test(parts) ? parts : null;
  } catch {
    return null;
  }
}
