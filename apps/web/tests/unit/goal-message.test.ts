/**
 * OFFLINE-FIRST CP-7 — the daily-goal MESSAGE law (the counting law is
 * live since v47; CP-7 closes the G8 message gaps).
 *
 * Laws under test:
 *  - reached: done ≥ goal → the soft «کامل شد»;
 *  - go: dueNow > 0 → the actionable message (ALSO the same-day
 *    REACTIVATION state — an exhausted queue that receives new cards
 *    returns here by itself);
 *  - exhausted: done < goal + the queue EMPTY + the learner reviewed
 *    today → the CP15 COMPLETION framing «مرورهای در دسترس امروز تکمیل
 *    شد» — the count stays honest and the bar NEVER reaches 100%;
 *  - quiet: done < goal + the queue empty + nothing happened today (the
 *    new user / the quiet day) → ALSO completion-framed (CP15) — never
 *    a failure;
 *  - the bar law: the percent is done/goal, capped at 100 — a
 *    queue-exhausted day renders < 100% unless truly reached.
 */
import { describe, expect, it } from 'vitest';

import { goalMessageLaw } from '@/modules/dashboard/goal-message';
import { fa } from '@/messages/fa';

describe('the goal message law (CP-7)', () => {
  it('reached: the soft completion copy', () => {
    const m = goalMessageLaw({ done: 10, dailyGoal: 10, dueNow: 0, todayReviews: 12 });
    expect(m.kind).toBe('reached');
    expect(m.text).toBe(fa.home.goalCardReach);
    expect(m.pct).toBe(100);
  });

  it('go: the queue has cards → the actionable message (the reactivation state)', () => {
    const m = goalMessageLaw({ done: 3, dailyGoal: 10, dueNow: 4, todayReviews: 3 });
    expect(m.kind).toBe('go');
    expect(m.text).toBe(fa.home.goalCardGo);
    expect(m.pct).toBe(30);
  });

  it('exhausted: the POSITIVE message — honest count, the bar NEVER 100%', () => {
    const m = goalMessageLaw({ done: 4, dailyGoal: 10, dueNow: 0, todayReviews: 9 });
    expect(m.kind).toBe('exhausted');
    /* POST-RELEASE CP15 — the owner's exact framing: completing the day's
     * AVAILABLE cards IS completing today's reviews. */
    expect(m.text).toContain('مرورهای در دسترس امروز تکمیل شد');
    expect(m.text).not.toContain('هدف امروز کامل شد');
    expect(m.pct).toBe(40); /* < 100 — the honest bar */
    expect(m.pct).toBeLessThan(100);
  });

  it('quiet: the zero-card day is COMPLETION-framed (never a failure)', () => {
    const m = goalMessageLaw({ done: 0, dailyGoal: 10, dueNow: 0, todayReviews: 0 });
    expect(m.kind).toBe('quiet');
    /* POST-RELEASE CP15 — the owner's exact order: a zero-card day shows
     * «مرورهای در دسترس امروز تکمیل شده‌اند», never a failure state. */
    expect(m.text).toContain('مرورهای در دسترس امروز تکمیل شده‌اند');
    expect(m.text).not.toContain('ناتمام'); /* no failure framing */
    expect(m.text).not.toContain('هدف امروز کامل شد'); /* no fake goal-met either */
    expect(m.pct).toBe(0);
  });

  it('the same-day REACTIVATION: exhausted → new cards land → go again', () => {
    const exhausted = goalMessageLaw({ done: 4, dailyGoal: 10, dueNow: 0, todayReviews: 9 });
    expect(exhausted.kind).toBe('exhausted');
    /* new cards become due the SAME day → the message reactivates itself */
    const reactivated = goalMessageLaw({ done: 4, dailyGoal: 10, dueNow: 2, todayReviews: 9 });
    expect(reactivated.kind).toBe('go');
    expect(reactivated.pct).toBe(40); /* the count carried over, still honest */
  });

  it('dueNow unknown (forecast outage) degrades to the go message (never a false exhausted)', () => {
    const m = goalMessageLaw({ done: 4, dailyGoal: 10, dueNow: null, todayReviews: 9 });
    expect(m.kind).toBe('go');
  });

  it('the bar law: an exhausted day at 7/8 renders 88%, not 100%', () => {
    const m = goalMessageLaw({ done: 7, dailyGoal: 8, dueNow: 0, todayReviews: 10 });
    expect(m.pct).toBe(88);
  });
});
