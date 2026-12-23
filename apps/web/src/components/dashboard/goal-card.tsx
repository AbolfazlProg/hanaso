/**
 * HANASO — the daily-goal card (HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * SERVER component. The honest goal law (final-quality CP-5):
 *  - progress = TODAY's UNIQUE primary items whose post-review due LEFT the
 *    local day's review loop — an Again/Hard that keeps the item inside
 *    today's loop never inflates the goal, and one item counts once however
 *    often it was rated today (skip/refresh still can never count);
 *  - the goal NEVER touches FSRS (display-only) and is NEVER framed as the
 *    streak (separate card, separate copy — «هدف» vs «استمرار»);
 *  - no goal set → the quiet hint with a one-tap door to Settings;
 *  - tone: a quiet ring/bar, a soft «کامل شد» state — no punishment, no
 *    red, no guilt when the day isn't done.
 */
import { Target } from 'lucide-react';
import { fa } from '@/messages/fa';
import type { LearnerActivity } from '@/modules/dashboard/activity';
import { goalMessageLaw } from '@/modules/dashboard/goal-message';
import { GoalEditDialog } from './goal-edit';

export function GoalCard({
  activity,
  dailyGoal,
  dueNow = null,
}: {
  activity: LearnerActivity | null;
  dailyGoal: number | null;
  /** Reviewable cards right now (the forecast's dueNow) — the queue signal
   * for the CP-7 message law (exhausted / quiet / reactivation). */
  dueNow?: number | null;
}) {
  if (!activity) return null; // outage → hidden, never faked
  if (dailyGoal === null) {
    return (
      <section
        aria-label={fa.home.goalCardTitle}
        data-home-goal
        className="flex items-center justify-between gap-3 rounded-md border-2 border-dashed border-ink-faint bg-card p-4 sm:p-6"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-warm text-ink-soft"
          >
            <Target aria-hidden className="size-5" />
          </span>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.home.goalCardSetHint}</p>
        </div>
        {/* FINAL-UX CP-4 — the goal is set RIGHT HERE (no Settings trip). */}
        <GoalEditDialog dailyGoal={null} variant="set" />
      </section>
    );
  }

  const done = activity.todayGoalItems; // the CP-5 counting law (unique items out of today's loop)
  /* CP-7 — the message law: reached / go / exhausted / quiet (one pure
   * function, unit-tested). The bar stays honest: an exhausted queue NEVER
   * renders 100% unless the goal is truly met. */
  const message = goalMessageLaw({
    done,
    dailyGoal,
    dueNow,
    todayReviews: activity.todayReviews,
  });
  const reached = message.kind === 'reached';
  const pct = message.pct;

  return (
    <section
      aria-label={fa.home.goalCardTitle}
      data-home-goal
      className="rounded-md border-2 border-ink-faint bg-card p-4 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className={`grid size-11 shrink-0 place-items-center rounded-full ${
            reached ? 'bg-success/15 text-success' : 'bg-surface-warm text-ink-soft'
          }`}
        >
          <Target aria-hidden className="size-5" />
        </span>
        <div>
          <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-faint">{fa.home.goalCardTitle}</p>
          <p className="text-h3 font-black text-ink">{fa.home.goalCardDoneOf(done, dailyGoal)}</p>
        </div>
        {/* FINAL-UX CP-4 — change the goal without leaving Home. */}
        <span className="ms-auto">
          <GoalEditDialog dailyGoal={dailyGoal} variant="change" />
        </span>
      </div>
      <div
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-surface-warm"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={fa.home.goalCardDoneOf(done, dailyGoal)}
      >
        <div className={`h-full rounded-full ${reached ? 'bg-success' : 'bg-indigo'}`} style={{ width: `${pct}%` }} />
      </div>
      <p
        className="mt-3 text-small leading-[var(--leading-fa)] text-ink-soft"
        data-goal-message={message.kind}
      >
        {message.text}
      </p>
    </section>
  );
}
