/**
 * HANASO — the HOME notification LAW (POST-RELEASE CP13).
 *
 * ONE pure decision function for the home page's in-app notifications.
 * Pure on purpose (the codebase's law-function style): every rule below
 * is unit-tested with the full matrix, the React component only renders
 * what the law returns.
 *
 * The owner's laws:
 *  - GOAL REACHED is a celebration, exactly once per local day, only when
 *    a goal EXISTS and the honest counter (unique main items that left
 *    today's loop) reached it;
 *  - STREAK RISK warns once per local day, only in the EVENING, only when
 *    a real chain exists AND today is still quiet — and the CTA is honest:
 *    «برو مرور» only when cards are actually due (dueNow > 0), otherwise
 *    the copy names the real options (a lesson also keeps the chain);
 *  - the in-app REVIEW REMINDER fires only at the learner's chosen local
 *    hour, only while cards are REALLY due (dueNow > 0 — the no-misleading-
 *    reminder law: an outage (dueNow null) or an exhausted queue (0) never
 *    sends «وقت مرور»), and only while the goal is not yet met.
 */

/** The evening hour from which a still-quiet day counts as «at risk». */
export const STREAK_RISK_START_HOUR = 18;

export type HomeNotificationKind = 'goal-reached' | 'streak-risk' | 'review-reminder';

export interface HomeNotificationDecision {
  kind: HomeNotificationKind;
  /** The dedupe key (stable per day) — the emit door enforces exactly-once. */
  dedupeKey: string;
}

export interface HomeNotificationFacts {
  /** The streak length TODAY MORNING (already-achieved chain). */
  streakDays: number;
  /** No real activity today yet (0 reviews, 0 stations, 0 goal items). */
  todayQuiet: boolean;
  /** The learner's daily goal (null = never set). */
  dailyGoal: number | null;
  /** Today's honest goal counter (unique main items out of today's loop). */
  todayGoalItems: number;
  /**
   * Cards actually due RIGHT NOW (the forecast's dueNow).
   * null = OUTAGE (unknown) — reminders are suppressed, never guessed.
   */
  dueNow: number | null;
  /** The learner's reminder prefs (the in-app reminder honors both). */
  reminderEnabled: boolean;
  reminderHour: number;
  /** The fact's day key (the SERVER day-law key under the learner's tz). */
  dayKey: string;
  /** The learner's LOCAL hour right now (0..23). */
  localHour: number;
}

export function homeNotificationDecisions(facts: HomeNotificationFacts): HomeNotificationDecision[] {
  const decisions: HomeNotificationDecision[] = [];

  /* ۱ — goal reached: celebrate exactly once, only with a REAL goal met. */
  if (facts.dailyGoal !== null && facts.dailyGoal > 0 && facts.todayGoalItems >= facts.dailyGoal) {
    decisions.push({ kind: 'goal-reached', dedupeKey: `goal:${facts.dayKey}` });
  }

  /* ۲ — streak risk: a real chain, a still-quiet day, evening. The CTA
   * honesty (dueNow) is resolved by the component — the LAW only fires
   * when the chain is real and the day still saveable. */
  if (facts.streakDays >= 1 && facts.todayQuiet && facts.localHour >= STREAK_RISK_START_HOUR) {
    decisions.push({ kind: 'streak-risk', dedupeKey: `streak:${facts.dayKey}` });
  }

  /* ۳ — the in-app review reminder: ONLY at the chosen hour, ONLY with
   * known-available cards (the no-misleading law), ONLY goal-pending. */
  const goalPending = facts.dailyGoal === null || facts.todayGoalItems < facts.dailyGoal;
  if (
    facts.reminderEnabled &&
    facts.localHour === facts.reminderHour &&
    facts.dueNow !== null &&
    facts.dueNow > 0 &&
    goalPending
  ) {
    decisions.push({ kind: 'review-reminder', dedupeKey: `reminder:${facts.dayKey}` });
  }

  return decisions;
}
