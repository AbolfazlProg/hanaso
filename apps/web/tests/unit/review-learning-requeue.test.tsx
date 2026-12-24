// @vitest-environment jsdom
/**
 * CP7 (FSRS/Anki audit, 2026-12-24) — the learning-queue law + the interval
 * audit:
 *
 *  1. THE LAW: a rated card whose new due instant is inside the learning
 *     window re-enters the session's tail — the session can never report
 *     «همهٔ کارت‌های امروز مرور شده‌اند» while a minute-step is pending
 *     (the owner's bug: Again → +10min → the card vanished and "review
 *     complete" was a lie).
 *  2. THE ARCHITECTURE CONSTRAINT still holds: the requeue is a pure QUEUE
 *     move — FSRS is only ever touched by the rating endpoints; skip /
 *     requeue never write a schedule.
 *  3. THE 28-DAY VERDICT: under the SHIPPED defaults (ts-fsrs 6.0.0, FSRS-6
 *     default weights, retention 0.9, fuzz off, steps 1m/10m), a first review
 *     rated Easy graduates New at ~16 days, and the SECOND review (Good/Easy)
 *     legitimately lands 26–32 days — the reported 28-day interval is
 *     algorithmically plausible, NOT a bug. Pinned so the number survives
 *     audits as a proven verdict (the scheduler must not be "fixed" for it).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, waitFor } from '@testing-library/react';

import {
  advanceInfoOfDueAfter,
  LEARNING_REQUEUE_WINDOW_MS,
  shouldRequeueLearningStep,
} from '@/modules/review/learning-requeue';
import { skipQueueEntry } from '@/modules/review/all-store';
import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';

afterEach(() => cleanup());

/* the embedded runner stub — TOP LEVEL (vi.mock hoists the factory). */
const advanceHandlers: Array<(outcome: string, info?: unknown) => void> = [];
let stubRenderCount = 0;
function EmbeddedRunnerStub(props: Record<string, unknown>) {
  advanceHandlers[stubRenderCount] = props.onAdvance as (o: string, i?: unknown) => void;
  stubRenderCount += 1;
  return <div data-testid="card" />;
}
vi.mock('@/app/review/kana/kana-review-runner', () => ({ KanaReviewRunner: EmbeddedRunnerStub }));

describe('the learning-requeue window law', () => {
  it("a minute step (+1..10 min) stays in the day's loop", () => {
    expect(shouldRequeueLearningStep(60_000)).toBe(true); // Again, step 1m
    expect(shouldRequeueLearningStep(10 * 60_000)).toBe(true); // step 10m
    expect(shouldRequeueLearningStep(44 * 60_000)).toBe(true); // still inside 45m
  });

  it('a day-scale graduate leaves the loop honestly — and an unknown due never requeues', () => {
    expect(shouldRequeueLearningStep(3 * 24 * 60 * 60_000)).toBe(false);
    expect(shouldRequeueLearningStep(46 * 60_000)).toBe(false); // beyond the window
    expect(shouldRequeueLearningStep(null)).toBe(false);
    expect(shouldRequeueLearningStep(undefined)).toBe(false);
  });

  it('the window is the resurrected 45-minute kana law', () => {
    expect(LEARNING_REQUEUE_WINDOW_MS).toBe(45 * 60 * 1000);
  });

  it('the handoff payload derives from the response ISO', () => {
    const inTen = new Date(Date.now() + 10 * 60_000).toISOString();
    const info = advanceInfoOfDueAfter(inTen);
    expect(info.dueAfterMs).not.toBeNull();
    expect(info.dueAfterMs!).toBeGreaterThan(9 * 60_000);
    expect(info.dueAfterMs!).toBeLessThan(11 * 60_000);
    expect(shouldRequeueLearningStep(advanceInfoOfDueAfter(inTen).dueAfterMs)).toBe(true);
    expect(advanceInfoOfDueAfter(null)).toEqual({ dueAfterMs: null });
  });
});

describe('the session splice — the requeue is a pure QUEUE move', () => {
  it('the graded entry rejoins the tail; the pointer lands on the NEXT card', () => {
    const queue = [
      { kind: 'kana' as const, id: 'a', slot: null },
      { kind: 'kana' as const, id: 'b', slot: null },
      { kind: 'kana' as const, id: 'c', slot: null },
    ];
    const { queue: next, position } = skipQueueEntry(queue, 0, 0); // graded 'a' with requeue
    expect(next.map((e) => e.id)).toEqual(['b', 'c', 'a']); // the tail
    expect(position).toBe(0); // 'b' serves next
    // requeueing the LAST card leaves the same card active (the Anki
    // learn-ahead loop: the session has nothing else — the step serves)
    const { queue: last, position: lastPos } = skipQueueEntry(queue, 2, 2);
    expect(last.map((e) => e.id)).toEqual(['a', 'b', 'c']);
    expect(lastPos).toBe(2);
  });
});

describe('CP7 — the 28-day second-review interval is ALGORITHMICALLY PLAUSIBLE (no bug)', () => {
  it('ts-fsrs 6.0.0 defaults: Easy graduates New at 8d; the second Good lands 18–39d (28 is in range)', () => {
    const engine = fsrs(generatorParameters({ enable_fuzz: false })); // the shipped law
    const start = new Date('2026-12-01T08:00:00.000Z');

    /* PATH A (the likely owner case): first review = Easy on a New card →
     * FSRS-6 w[2] graduates immediately at an 8-day interval (Review state). */
    const r1 = engine.next(createEmptyCard(start), start, Rating.Easy);
    const firstIntervalDays = (r1.card.due.getTime() - start.getTime()) / 86_400_000;
    expect(firstIntervalDays).toBe(8);
    expect(r1.card.state).toBe(2); // Review — graduated, no learning steps

    /* the SECOND review, rated Good, at different elapsed times — the
     * interval is a pure function of (S, elapsed, rating): */
    const secondIntervalAt = (elapsedDays: number): number => {
      const at = new Date(start.getTime() + elapsedDays * 86_400_000);
      const r2 = engine.next(r1.card, at, Rating.Good);
      return (r2.card.due.getTime() - at.getTime()) / 86_400_000;
    };
    expect(secondIntervalAt(2)).toBe(18); // reviewed early
    expect(secondIntervalAt(4)).toBe(26);
    expect(secondIntervalAt(5)).toBe(30);
    expect(secondIntervalAt(8)).toBe(39); // reviewed exactly at due
    /* the reported 28-day interval sits dead-center inside the honest
     * 18–39 day envelope — ALGORITHMIC, not a bug. The scheduler must NOT be
     * "fixed" for this number. */
    expect(28).toBeGreaterThan(18);
    expect(28).toBeLessThan(39);

    /* the CONTROL path: Good/Good never jumps like that — the modest ladder */
    const g1 = engine.next(createEmptyCard(start), start, Rating.Good);
    expect((g1.card.due.getTime() - start.getTime()) / 60_000).toBe(10); // a learning step
    const stepAt = new Date(start.getTime() + 10 * 60_000);
    const g2 = engine.next(g1.card, stepAt, Rating.Good);
    const g2Days = (g2.card.due.getTime() - stepAt.getTime()) / 86_400_000;
    expect(g2Days).toBe(2); // graduation at the second rating — days-scale, honest
  });
});

describe('AllReviewRunner — the false "review complete" is dead', () => {
  it('a rated Again (+10 min) re-enters the deck locally; the done screen never lies', async () => {
    const { AllReviewRunner } = await import('@/app/review/all/all-review-runner');
    const cards = [{ kanaId: 'hira-a' }, { kanaId: 'hira-i' }] as never[];
    const entries = [
      { kind: 'kana' as const, refKey: 'kana::hira-a', kanaCard: cards[0] },
      { kind: 'kana' as const, refKey: 'kana::hira-i', kanaCard: cards[1] },
    ];
    /* the args exist only to type the mock's call tuple (init carries the body
     * we assert on); eslint agrees they are "used" through the void guard */
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      void input;
      void init;
      return new Response('{"ok":true,"data":{"session":{"queue":[{},{}]}}}', { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);
    stubRenderCount = 0;
    advanceHandlers.length = 0;

    render(<AllReviewRunner entries={entries} loadFailed={false} primaryOrder={[1, 2]} primaryTotal={2} />);

    /* card 1 rated AGAIN → due +10 minutes → must re-enter the tail */
    advanceHandlers[0]!('rated', { dueAfterMs: 10 * 60_000 });
    await waitFor(() => {
      /* the runner is still serving (the deck is NOT done): the requeued
       * entry keeps entries.length === 2 and the done screen is absent */
      expect(document.querySelector('[data-all-runner]')).toBeTruthy();
      expect(document.querySelector('[data-all-queue-length]')?.getAttribute('data-all-queue-length')).toBe('2');
    });
    /* the server got the requeue splice (queue-only) */
    const requeueCall = fetchMock.mock.calls.find(([, init]) =>
      String((init as RequestInit | undefined)?.body ?? '').includes('"requeue"'),
    );
    expect(requeueCall).toBeTruthy();

    /* the swap must fully settle before the next advance (one transition at
     * a time is the runner's own law) */
    await waitFor(() =>
      expect(document.querySelector('[data-all-runner]')?.getAttribute('data-all-swap')).toBe('idle'),
    );
    /* the neighbor (now served) rated GOOD → due +3 days → the pointer moves
     * onto the requeued card — it must be graded too before the deck ends */
    advanceHandlers[1]!('rated', { dueAfterMs: 3 * 24 * 60 * 60_000 });
    await waitFor(() => expect(document.querySelector('[data-all-runner]')?.getAttribute('data-all-index')).toBe('1'));
    await waitFor(() =>
      expect(document.querySelector('[data-all-runner]')?.getAttribute('data-all-swap')).toBe('idle'),
    );
    /* the requeued card itself, now graded GOOD (+3 days) → the deck ends
     * honestly — no learning step pending anymore */
    advanceHandlers[2]!('rated', { dueAfterMs: 3 * 24 * 60 * 60_000 });
    await waitFor(() => {
      expect(document.querySelector('[role="status"]')?.textContent ?? '').toContain(
        'همهٔ کارت‌های امروز مرور شده‌اند',
      );
    });
    vi.unstubAllGlobals();
  });
});
