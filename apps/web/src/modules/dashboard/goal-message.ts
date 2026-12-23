/**
 * HANASO — the daily-goal MESSAGE law (OFFLINE-FIRST CP-7, 2026-12-23).
 *
 * The counting LAW is live since v47 (FINAL-QUALITY CP-5:
 * `activity.todayGoalItems` — today's unique primary items whose
 * post-review due left the local day). CP-7 closes the MESSAGE gaps
 * (G8) — one pure function, four honest states:
 *
 *  - `reached`   — done ≥ goal: the soft «کامل شد» (unchanged);
 *  - `go`        — the queue still has reviewable cards (dueNow > 0):
 *                  the actionable go message; this is ALSO the
 *                  reactivation state — when new cards land the same day
 *                  after an exhausted queue, the message returns here by
 *                  itself (the goal is live again);
 *  - `exhausted` — done < goal, the queue is EMPTY (dueNow = 0), and the
 *                  learner DID review today (todayReviews > 0): the
 *                  POSITIVE message «مرورهای آماده امروز را انجام دادی»
 *                  — the actual count stays honest, the bar never jumps
 *                  to 100%, no failure framing;
 *  - `quiet`     — done < goal, the queue is empty, and nothing happened
 *                  today (a new user with no due cards, or a day with
 *                  nothing scheduled): the NEUTRAL message — never a
 *                  failure state.
 *
 * The bar law (already live, pinned here): progress = done/goal — a
 * queue-exhausted day NEVER renders 100% unless the goal is truly met.
 */
import { fa } from '@/messages/fa';

export type GoalMessageKind = 'reached' | 'go' | 'exhausted' | 'quiet';

export interface GoalMessageInput {
  done: number;
  dailyGoal: number;
  /** Reviewable cards RIGHT NOW (the forecast's dueNow) — null = unknown. */
  dueNow: number | null;
  /** Raw rating presses today (the "did anything happen" evidence). */
  todayReviews: number;
}

export interface GoalMessage {
  kind: GoalMessageKind;
  text: string;
  /** The honest bar percent (capped at 100; never 100 unless reached). */
  pct: number;
}

export function goalMessageLaw(input: GoalMessageInput): GoalMessage {
  const { done, dailyGoal, dueNow, todayReviews } = input;
  const goal = Math.max(dailyGoal, 1);
  const pct = Math.min(Math.round((done / goal) * 100), 100);
  const reached = done >= dailyGoal;

  if (reached) {
    return { kind: 'reached', text: fa.home.goalCardReach, pct };
  }
  if (dueNow === null || dueNow > 0) {
    /* the actionable state — and the same-day REACTIVATION: new cards
     * landing after an exhausted queue bring the message back here. */
    return { kind: 'go', text: fa.home.goalCardGo, pct };
  }
  if (todayReviews > 0) {
    /* the queue is exhausted but the day's work was REAL — positive. */
    return { kind: 'exhausted', text: fa.home.goalCardExhausted, pct };
  }
  /* nothing due, nothing done — a quiet day or a fresh account: neutral. */
  return { kind: 'quiet', text: fa.home.goalCardQuiet, pct };
}
