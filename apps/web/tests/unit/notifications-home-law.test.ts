/**
 * POST-RELEASE CP13 — the HOME notification LAW (the pure decision matrix).
 *
 * The owner's full matrix:
 *  - goal reached fires only with a real goal met (never with goal null,
 *    never below the goal);
 *  - streak risk fires only in the evening of a still-quiet day with a
 *    real chain (never in the morning, never once today is active, never
 *    at streak 0);
 *  - the review reminder fires ONLY at the chosen hour with cards really
 *    due and the goal still pending — the no-misleading-reminder law:
 *    dueNow null (outage) NEVER reminds, dueNow 0 (exhausted queue) NEVER
 *    reminds;
 *  - every decision carries its day-scoped dedupe key (exactly-once per
 *    local day is the emit door's contract).
 */
import { describe, expect, it } from 'vitest';
import {
  homeNotificationDecisions,
  STREAK_RISK_START_HOUR,
  type HomeNotificationFacts,
} from '@/modules/notifications/home-law';

function facts(overrides: Partial<HomeNotificationFacts> = {}): HomeNotificationFacts {
  return {
    streakDays: 0,
    todayQuiet: false,
    dailyGoal: null,
    todayGoalItems: 0,
    dueNow: null,
    reminderEnabled: false,
    reminderHour: 20,
    dayKey: '2026-12-25',
    localHour: 10,
    ...overrides,
  };
}

describe('goal-reached', () => {
  it('a met goal celebrates', () => {
    expect(homeNotificationDecisions(facts({ dailyGoal: 20, todayGoalItems: 20, dueNow: 0 }))).toContainEqual({
      kind: 'goal-reached',
      dedupeKey: 'goal:2026-12-25',
    });
  });

  it('passing the goal celebrates (goal 7, done 12)', () => {
    const decisions = homeNotificationDecisions(facts({ dailyGoal: 7, todayGoalItems: 12 }));
    expect(decisions.map((d) => d.kind)).toEqual(['goal-reached']);
  });

  it('below the goal stays silent', () => {
    expect(homeNotificationDecisions(facts({ dailyGoal: 20, todayGoalItems: 7, dueNow: 5 }))).toEqual([]);
  });

  it('no goal set — never a goal notification', () => {
    expect(homeNotificationDecisions(facts({ dailyGoal: null, todayGoalItems: 30 }))).toEqual([]);
  });
});

describe('streak-risk', () => {
  it('the evening of a quiet day with a real chain warns', () => {
    const decisions = homeNotificationDecisions(facts({ streakDays: 5, todayQuiet: true, localHour: 19 }));
    expect(decisions.map((d) => d.kind)).toEqual(['streak-risk']);
  });

  it(`before ${STREAK_RISK_START_HOUR}:00 the day is NOT yet at risk`, () => {
    expect(homeNotificationDecisions(facts({ streakDays: 5, todayQuiet: true, localHour: 17 }))).toEqual([]);
  });

  it('an already-active day never warns', () => {
    expect(homeNotificationDecisions(facts({ streakDays: 5, todayQuiet: false, localHour: 19 }))).toEqual([]);
  });

  it('no chain (streak 0) never warns', () => {
    expect(homeNotificationDecisions(facts({ streakDays: 0, todayQuiet: true, localHour: 19 }))).toEqual([]);
  });
});

describe('review-reminder (the no-misleading-reminder law)', () => {
  const ready = { reminderEnabled: true, reminderHour: 20, localHour: 20, dailyGoal: 20, todayGoalItems: 5 };

  it('the chosen hour + real due cards + goal pending → reminds', () => {
    const decisions = homeNotificationDecisions(facts({ ...ready, dueNow: 12 }));
    expect(decisions.map((d) => d.kind)).toEqual(['review-reminder']);
  });

  it('dueNow 0 (the queue is exhausted) NEVER reminds', () => {
    expect(homeNotificationDecisions(facts({ ...ready, dueNow: 0 }))).toEqual([]);
  });

  it('dueNow null (an outage) NEVER reminds — never a guess', () => {
    expect(homeNotificationDecisions(facts({ ...ready, dueNow: null }))).toEqual([]);
  });

  it('another hour NEVER reminds', () => {
    expect(homeNotificationDecisions(facts({ ...ready, localHour: 21, dueNow: 12 }))).toEqual([]);
  });

  it('the goal already met NEVER reminds (the celebration is the only voice)', () => {
    const decisions = homeNotificationDecisions(facts({ ...ready, todayGoalItems: 20, dueNow: 12 }));
    expect(decisions.map((d) => d.kind)).toEqual(['goal-reached']);
  });

  it('the reminder disabled NEVER reminds', () => {
    expect(homeNotificationDecisions(facts({ ...ready, reminderEnabled: false, dueNow: 12 }))).toEqual([]);
  });
});

describe('the full-morning picture (no goal, no reminder: total silence)', () => {
  it('a quiet learner with nothing configured hears nothing', () => {
    expect(homeNotificationDecisions(facts())).toEqual([]);
  });
});

describe('the celebration evening (goal met + streak risk never coexist)', () => {
  it('an active goal-met day with a chain stays celebration-only', () => {
    const decisions = homeNotificationDecisions(
      facts({ dailyGoal: 10, todayGoalItems: 10, streakDays: 5, todayQuiet: false, localHour: 19, dueNow: 0 }),
    );
    expect(decisions.map((d) => d.kind)).toEqual(['goal-reached']);
  });
});
