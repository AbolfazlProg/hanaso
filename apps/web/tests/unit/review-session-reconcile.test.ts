/**
 * ROOT-FIX (owner mission 2026-12-08 §۴) — the session reconcile core.
 *
 * The pinned-session snapshot bug (new cards trapped behind an old array,
 * «کارت X از Y» drifting from the real queue) is fixed by a PURE merge; these
 * tests pin its contract:
 *  1. the current card survives when still due (refresh/next-day resume);
 *  2. no-longer-due entries drop (the scheduler owns validity);
 *  3. newly-due entries join (nothing stays trapped behind a snapshot);
 *  4. the tail runs in REAL scheduler order (due → focus → learning-state),
 *     never the old array order;
 *  5. already-graded entries stay out unless the scheduler re-due'd them;
 *  6. idempotency: reconciling twice yields the same merged queue;
 *  7. no duplicate keys ever survive (the same facet never served twice).
 */
import { describe, expect, it } from 'vitest';

import { reconcileQueue, schedulerPriority, assertReconcileInvariants } from '@/modules/review/session-reconcile';

const T0 = '2026-12-08T09:00:00.000Z';
const entry = (key: string, minutesAgo: number, opts: { focus?: boolean; state?: number } = {}) => ({
  key,
  dueAt: new Date(Date.parse(T0) - minutesAgo * 60_000).toISOString(),
  isFocus: opts.focus ?? false,
  state: opts.state ?? 2,
});

describe('reconcileQueue — the pinned session meets the live scheduler', () => {
  it('keeps the current card when it is still due (resume/refresh safety)', () => {
    const pinned = { queue: ['a', 'b', 'c'], position: 1 };
    const fresh = [entry('a', 5), entry('b', 3), entry('c', 1)];
    const r = reconcileQueue(pinned, fresh);
    expect(r.currentPreserved).toBe(true);
    expect(r.queue[0]).toBe('b');
    expect(r.position).toBe(0);
    assertReconcileInvariants(r);
  });

  it('drops no-longer-due entries and does not crash when the current card expired', () => {
    const pinned = { queue: ['a', 'b', 'c'], position: 1 }; // current = b
    const fresh = [entry('a', 5)]; // b and c no longer due (graded elsewhere / rescheduled)
    const r = reconcileQueue(pinned, fresh);
    expect(r.currentPreserved).toBe(false);
    expect(r.queue).toEqual(['a']);
    expect(r.dropped).toEqual(expect.arrayContaining(['b', 'c']));
    assertReconcileInvariants(r);
  });

  it('adds newly-due cards — nothing stays trapped behind an old snapshot', () => {
    const pinned = { queue: ['a'], position: 0 };
    const fresh = [entry('a', 5), entry('new1', 9), entry('new2', 2)];
    const r = reconcileQueue(pinned, fresh);
    expect(r.queue).toEqual(['a', 'new1', 'new2']); // tail: due instant first (new1 earliest)
    expect(r.added).toEqual(expect.arrayContaining(['new1', 'new2']));
    assertReconcileInvariants(r);
  });

  it('reorders the tail by REAL scheduler priority (due → focus → learning)', () => {
    const pinned = { queue: ['a', 'z-first-in-array'], position: 0 };
    const fresh = [
      entry('a', 5),
      entry('z-first-in-array', 1, { focus: true }), // due LATER but focus
      entry('m-learning', 2, { state: 1 }), // learning beats review at the same slot
    ];
    const r = reconcileQueue(pinned, fresh);
    // due instant is the primary key: a(5min ago) first, then m(2min), z(1min)
    expect(r.queue).toEqual(['a', 'm-learning', 'z-first-in-array']);
  });

  it('never re-serves graded entries unless the scheduler re-due-d them', () => {
    const pinned = { queue: ['graded', 'a'], position: 1 }; // 'graded' is behind the pointer
    const fresh = [entry('a', 5)]; // 'graded' NOT due again
    const r = reconcileQueue(pinned, fresh);
    expect(r.queue).toEqual(['a']);
    expect(r.queue).not.toContain('graded');
  });

  it('a graded entry that the scheduler re-due-d (minute-step) re-enters the TAIL', () => {
    const pinned = { queue: ['g', 'a'], position: 1 };
    const fresh = [entry('a', 5), entry('g', 3, { state: 1 })]; // g due again (learning step)
    const r = reconcileQueue(pinned, fresh);
    expect(r.currentPreserved).toBe(true);
    expect(r.queue[0]).toBe('a');
    expect(r.queue).toContain('g');
    expect(r.queue.indexOf('g')).toBeGreaterThan(r.queue.indexOf('a'));
  });

  it('is idempotent — reconciling the merged queue again changes nothing', () => {
    const pinned = { queue: ['a', 'b', 'c'], position: 1 };
    const fresh = [entry('a', 5), entry('b', 3), entry('c', 1), entry('n', 2)];
    const first = reconcileQueue(pinned, fresh);
    const second = reconcileQueue(
      { queue: first.queue, position: first.position },
      fresh,
    );
    expect(second.queue).toEqual(first.queue);
    expect(second.added).toEqual([]);
    expect(second.currentPreserved).toBe(first.currentPreserved);
  });

  it('never leaves duplicate keys in the merged queue (deduped pinned + fresh)', () => {
    const pinned = { queue: ['a', 'a', 'b'], position: 0 }; // corrupted duplicate
    const fresh = [entry('a', 5), entry('b', 3), entry('a', 5)]; // fresh duplicate too
    const r = reconcileQueue(pinned, fresh);
    expect(new Set(r.queue).size).toBe(r.queue.length);
    assertReconcileInvariants(r);
  });

  it('an exhausted session (position = length) rebuilds from the fresh queue', () => {
    const pinned = { queue: ['old'], position: 1 };
    const fresh = [entry('n1', 5), entry('n2', 2)];
    const r = reconcileQueue(pinned, fresh);
    expect(r.currentPreserved).toBe(false);
    expect(r.queue).toEqual(['n1', 'n2']);
    expect(r.position).toBe(0);
  });
});

describe('schedulerPriority — the REAL FSRS order rule', () => {
  it('orders by due instant first, focus second, learning-state third', () => {
    const sooner = schedulerPriority(entry('a', 10));
    const later = schedulerPriority(entry('b', 1));
    expect(sooner[0]).toBeLessThan(later[0]);
    const focus = schedulerPriority(entry('a', 5, { focus: true }));
    const plain = schedulerPriority(entry('b', 5));
    expect(focus[1]).toBeLessThan(plain[1]);
    const learning = schedulerPriority(entry('a', 5, { state: 1 }));
    expect(learning[2]).toBeLessThan(plain[2]);
  });
});
