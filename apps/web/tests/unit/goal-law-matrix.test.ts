/**
 * POST-RELEASE CP15 — the owner's DAILY-GOAL scenario matrix, end to end.
 *
 * The owner's exact order (the three scenarios + the counting rules),
 * chained through the REAL laws: the counting law (activity.todayGoalItems
 * — unique MAIN items whose post-rating due LEFT the local day's loop) →
 * the message law (goalMessageLaw — the honest states). No fixture is
 * hand-waved: every scenario builds its events exactly as the revlogs
 * would carry them.
 *
 * The matrix (owner order):
 *  1. ZERO available cards  → the completion framing, never a failure;
 *  2. FEWER than goal (7 of 20, all done) → «مرورهای در دسترس امروز
 *     تکمیل شد» — no blame for the 13 absent cards, no fake 100% bar;
 *  3. EQUAL / MORE than goal → the natural «کامل شد»;
 *  4. Again then Good (same day) → ONE item, counted once;
 *  5. Hard alone (in-loop) → NOT a final completion;
 *  6. Skip → never any positive effect (no event at all);
 *  7. Same-day new dues → the goal REACTIVATES (go) and the count carries;
 *  8. The local-day rollover → yesterday's exit never counts today;
 *  9. The FSRS architecture is untouched — the law only READS revlogs.
 */
import { describe, expect, it } from 'vitest';

import { goalMessageLaw } from '@/modules/dashboard/goal-message';
import {
  InMemoryDashboardActivityStore,
  resolveLearnerActivity,
  type ActivityEvent,
} from '@/modules/dashboard/activity';
import { fa } from '@/messages/fa';

const TZ = 'Asia/Tehran';
/** NOW = 2026-12-20T08:30Z = 11:00 Tehran (UTC+3:30 — fixed, no DST). */
const NOW = new Date('2026-12-20T08:30:00Z');

/** A rating event — the revlog shape the counting law reads. */
function review(at: Date, itemKey: string, dueAfter: Date): ActivityEvent {
  return { at, kind: 'review', itemKey, dueAfter };
}

/** Chain the REAL laws: events → the counting law → the message law. */
async function goalState(
  events: ActivityEvent[],
  input: { dailyGoal: number; dueNow: number | null },
  now: Date = NOW,
) {
  const activity = await resolveLearnerActivity('u1', TZ, now, new InMemoryDashboardActivityStore([() => events]), 7);
  const message = goalMessageLaw({
    done: activity.todayGoalItems,
    dailyGoal: input.dailyGoal,
    dueNow: input.dueNow,
    todayReviews: activity.todayReviews,
  });
  return { activity, message };
}

describe('CP15 — the owner scenario ۱: ZERO available cards', () => {
  it('no cards, nothing done → the COMPLETION framing, never a failure', async () => {
    const { activity, message } = await goalState([], { dailyGoal: 20, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(0);
    expect(message.kind).toBe('quiet');
    /* the owner's exact framing: «مرورهای در دسترس امروز تکمیل شده‌اند» */
    expect(message.text).toContain('مرورهای در دسترس امروز تکمیل شده‌اند');
    expect(message.text).not.toContain('ناتمام');
    expect(message.pct).toBe(0); /* honest — never a fake 100% */
  });

  it('the bar NEVER fakes 100% on a zero-card day', async () => {
    const { message } = await goalState([], { dailyGoal: 20, dueNow: 0 });
    expect(message.pct).toBeLessThan(100);
  });
});

describe('CP15 — the owner scenario ۲: FEWER cards than the goal (7 of 20)', () => {
  /** 7 items, each rated Good once — every due leaves today's loop. */
  const sevenDone: ActivityEvent[] = Array.from({ length: 7 }, (_, i) =>
    review(new Date('2026-12-20T05:00:00Z'), `vocab\u0000word-${i}`, new Date('2026-12-22T00:00:00Z')),
  );

  it('all 7 available cards done → «تکمیل شد», no blame for the missing 13', async () => {
    const { activity, message } = await goalState(sevenDone, { dailyGoal: 20, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(7); /* the honest count */
    expect(activity.todayReviews).toBe(7);
    expect(message.kind).toBe('exhausted');
    expect(message.text).toContain('مرورهای در دسترس امروز تکمیل شد');
    expect(message.text).not.toContain('کامل شد.'); /* the goal is NOT claimed met */
    expect(message.pct).toBe(35); /* 7/20 — honest, NEVER a fake 100% */
  });

  it('the same 7 with cards still due → the actionable go (never «failed»)', async () => {
    const { message } = await goalState(sevenDone, { dailyGoal: 20, dueNow: 5 });
    expect(message.kind).toBe('go');
    expect(message.pct).toBe(35);
  });
});

describe('CP15 — the owner scenario ۳: EQUAL / MORE than the goal', () => {
  const twentyDone: ActivityEvent[] = Array.from({ length: 20 }, (_, i) =>
    review(new Date('2026-12-20T04:00:00Z'), `kana\u0000${i}`, new Date('2026-12-25T00:00:00Z')),
  );

  it('= goal → the natural «کامل شد»', async () => {
    const { activity, message } = await goalState(twentyDone, { dailyGoal: 20, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(20);
    expect(message.kind).toBe('reached');
    expect(message.text).toBe(fa.home.goalCardReach);
    expect(message.pct).toBe(100);
  });

  it('> goal → still 100 (the bar caps, the count stays honest)', async () => {
    const { activity, message } = await goalState(twentyDone, { dailyGoal: 10, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(20);
    expect(message.kind).toBe('reached');
    expect(message.pct).toBe(100);
  });
});

describe('CP15 — the counting rules (the owner matrix items 4–6)', () => {
  const inLoopDue = new Date('2026-12-20T18:00:00Z'); // 21:30 Tehran — STILL today
  const outOfLoopDue = new Date('2026-12-21T05:00:00Z'); // 08:30 Tehran TOMORROW — left

  it('Again (in-loop) then Good (exit) the same day → ONE item counted once', async () => {
    const events = [
      review(new Date('2026-12-20T05:00:00Z'), 'vocab\u0000w1', inLoopDue), // Again — stays in
      review(new Date('2026-12-20T06:00:00Z'), 'vocab\u0000w1', outOfLoopDue), // Good — exits
    ];
    const { activity, message } = await goalState(events, { dailyGoal: 5, dueNow: 0 });
    expect(activity.todayReviews).toBe(2); /* both presses happened */
    expect(activity.todayGoalItems).toBe(1); /* the item counts ONCE */
    expect(message.kind).toBe('exhausted');
  });

  it('Hard alone (due stays inside today) → NOT a final completion', async () => {
    const events = [review(new Date('2026-12-20T05:00:00Z'), 'kana\u0000あ', inLoopDue)];
    const { activity, message } = await goalState(events, { dailyGoal: 5, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(0);
    /* the day's work was real (a rating happened) → positive, not failed */
    expect(message.kind).toBe('exhausted');
    expect(message.text).toContain('تکمیل');
  });

  it('a Hard whose due REALLY leaves the day DOES count (the honest exit)', async () => {
    const events = [review(new Date('2026-12-20T05:00:00Z'), 'kana\u0000あ', outOfLoopDue)];
    const { activity } = await goalState(events, { dailyGoal: 5, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(1);
  });

  it('Skip → NOTHING: no event, no count, no message effect (skip writes no revlog)', async () => {
    /* a skip never reaches the API — the revlog stays empty. The deck
     * re-queues the card locally; the server never heard anything. */
    const { activity, message } = await goalState([], { dailyGoal: 5, dueNow: 3 });
    expect(activity.todayGoalItems).toBe(0);
    expect(activity.todayReviews).toBe(0);
    expect(message.kind).toBe('go'); /* the skipped cards are still due — honest */
  });
});

describe('CP15 — the same-day new dues (reactivation)', () => {
  const sevenDone: ActivityEvent[] = Array.from({ length: 7 }, (_, i) =>
    review(new Date('2026-12-20T05:00:00Z'), `vocab\u0000word-${i}`, new Date('2026-12-22T00:00:00Z')),
  );

  it('done 7/20, queue empty → تکمیل؛ new cards land the SAME day → go again (count carried)', async () => {
    const before = await goalState(sevenDone, { dailyGoal: 20, dueNow: 0 });
    expect(before.message.kind).toBe('exhausted');
    /* a same-day new-due card arrives → dueNow > 0 → the goal is live again */
    const after = await goalState(sevenDone, { dailyGoal: 20, dueNow: 1 });
    expect(after.message.kind).toBe('go');
    expect(after.activity.todayGoalItems).toBe(7); /* the count carried over */
  });

  it('the reactivated day counts the new-due review too (8 unique items)', async () => {
    const eight = [
      ...sevenDone,
      review(new Date('2026-12-20T09:00:00Z'), 'kanji\u0000新', new Date('2026-12-23T00:00:00Z')),
    ];
    const { activity, message } = await goalState(eight, { dailyGoal: 20, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(8);
    expect(message.pct).toBe(40);
    expect(message.kind).toBe('exhausted');
  });
});

describe('CP15 — the local-day rollover (the tz law)', () => {
  const outOfLoopDue = new Date('2026-12-21T05:00:00Z');

  it("yesterday's exit counts for YESTERDAY — today starts at zero", async () => {
    const yesterday = [review(new Date('2026-12-19T10:00:00Z'), 'vocab\u0000w', outOfLoopDue)];
    const { activity, message } = await goalState(yesterday, { dailyGoal: 5, dueNow: 0 });
    expect(activity.todayGoalItems).toBe(0); /* not today's */
    expect(activity.todayReviews).toBe(0);
    expect(message.kind).toBe('quiet'); /* today: zero available → the completion framing */
  });

  it('the 23:50 Tehran rating with a tomorrow due counts TODAY (the near-midnight law)', async () => {
    const lateNight = new Date('2026-12-20T20:20:00Z'); // 23:50 Tehran
    const events = [review(new Date('2026-12-20T19:50:00Z'), 'vocab\u0000w', new Date('2026-12-20T20:35:00Z'))]; // due 00:05 Tehran (the 21st)
    const { activity } = await goalState(events, { dailyGoal: 5, dueNow: 0 }, lateNight);
    expect(activity.todayGoalItems).toBe(1);
  });

  it('the same history re-derived under UTC attributes honestly (one history, two readings)', async () => {
    const ev = review(new Date('2026-12-20T19:50:00Z'), 'vocab\u0000w', new Date('2026-12-20T20:35:00Z'));
    const lateNight = new Date('2026-12-20T20:20:00Z');
    const tehran = await resolveLearnerActivity(
      'u1',
      'Asia/Tehran',
      lateNight,
      new InMemoryDashboardActivityStore([() => [ev]]),
      7,
    );
    const utc = await resolveLearnerActivity(
      'u1',
      'UTC',
      lateNight,
      new InMemoryDashboardActivityStore([() => [ev]]),
      7,
    );
    expect(tehran.todayGoalItems).toBe(1); /* the due landed after Tehran midnight */
    expect(utc.todayGoalItems).toBe(0); /* the same due is still the 20th in UTC */
  });
});

describe('CP15 — the FSRS architecture is untouched (read-only law)', () => {
  it('the counting law only READS the event stream — no write path, no scheduler input', () => {
    /* the counting law derives from the events it is GIVEN (a pure read);
     * the store's public surface is exactly the reader — no write, no
     * schedule, no card mutation anywhere on the prototype. */
    const proto = Object.getOwnPropertyNames(InMemoryDashboardActivityStore.prototype).filter(
      (n) => n !== 'constructor',
    );
    expect(proto.sort()).toEqual(['listActivity']);
  });

  it('no fake cards ever: the count can never exceed the real event items', async () => {
    const threeReal: ActivityEvent[] = Array.from({ length: 3 }, (_, i) =>
      review(new Date('2026-12-20T05:00:00Z'), `idiom\u0000id-${i}`, new Date('2026-12-22T00:00:00Z')),
    );
    const { activity } = await goalState(threeReal, { dailyGoal: 100, dueNow: 0 });
    expect(activity.todayGoalItems).toBeLessThanOrEqual(3);
    expect(activity.todayGoalItems).toBe(3);
  });
});
