/**
 * KANA-REVIEW-V9 unit tests (2026-12-06):
 *   §A the intraday learning cycle — minute-step outcomes re-enter the
 *      pinned session's tail (no instant repeat, no "come back tomorrow");
 *   §B the per-user FSRS profile engine — desired retention changes the
 *      interval math, defaults are byte-identical without a profile;
 *   §C the 20-day optimization gate — insufficient history KEEPS the
 *      previous parameters, never a whimsical re-fit;
 *   §5 the Review Library — read-only feeds (history + list) that never
 *      touch the session pointer or the FSRS state.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { getKanaSrsStore, getFsrsProfileStore } from '@/lib/poc/stores';
import {
  createKanaSrsCard,
  applyKanaSrsReview,
  buildKanaSrsQueue,
  KANA_SRS_DIMENSIONS,
} from '@/modules/kana-srs/scheduler';
import { engineFor } from '@/modules/kana-srs/engine';
import { InMemoryFsrsProfileStore, sufficientHistory } from '@/modules/kana-srs/profile-store';
import { createEmptyCard } from '@/modules/fsrs';

const UUID_A = '11111111-1111-4111-8111-111111111111';

function enrollAll(store: ReturnType<typeof getKanaSrsStore>, ids: string[], now = new Date()) {
  return store.enroll(UUID_A, ids, 'station-test', now);
}

describe('KANA-REVIEW-V9', () => {
  beforeEach(() => {
    (getKanaSrsStore() as unknown as { reset?: () => void }).reset?.();
    (getFsrsProfileStore() as unknown as { reset?: () => void }).reset?.();
  });

  it('§A — a minute-step outcome re-enters the pinned session tail (Again: no instant repeat)', async () => {
    const store = getKanaSrsStore();
    const now = new Date();
    await enrollAll(store, ['hira-a', 'hira-i', 'hira-u']);

    // build the pinned session over the due queue
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, now, 50), now);
    expect(session.position).toBe(0);
    expect(session.queue.length).toBeGreaterThanOrEqual(3);

    // grade AGAIN on the first card (a Learning minute-step outcome)
    const res = await store.submit(
      UUID_A,
      { kanaId: 'hira-a', dimension: 'recognition', rating: 'again', clientReviewId: 'v9-again-1' },
      now,
    );
    expect(res.outcome).toBe('applied');
    expect(res.requeued).toBe(true); // minutes away → stays in TODAY's cycle

    // the requeue landed the slice at the session TAIL — never at the front
    const after = await store.getSession(UUID_A);
    const tail = after!.queue[after!.queue.length - 1]!;
    expect(tail.kanaId).toBe('hira-a');
    expect(tail.dimension).toBe('recognition');
    // the learner meets the OTHER cards first (no instant repeat): the slice
    // ahead of the pointer contains them between here and the tail copy.
    const ahead = after!.queue.slice(after!.position + 1);
    expect(ahead.length).toBeGreaterThanOrEqual(2); // hira-i, hira-u before the failed card returns
    const requeuedIdx = ahead.findIndex((e) => e.kanaId === 'hira-a');
    const othersFirst = ahead.slice(0, requeuedIdx < 0 ? ahead.length : requeuedIdx);
    expect(othersFirst.length).toBeGreaterThanOrEqual(2);
  });

  it('§A — a day-scale outcome graduates out of the live session (requeued=false)', async () => {
    const store = getKanaSrsStore();
    const now = new Date();
    await enrollAll(store, ['hira-e']);
    // climb the card to Review state with easy (a multi-day interval)
    const r1 = await store.submit(
      UUID_A,
      { kanaId: 'hira-e', dimension: 'recognition', rating: 'easy', clientReviewId: 'v9-easy-1' },
      now,
    );
    expect(r1.outcome).toBe('applied');
    expect(r1.requeued).toBe(false); // days away → out of the minute cycle
    expect(r1.stateAfter).toBe(2); // Review state — graduated
  });

  it('§A — extendSession: one tail copy per slice, second call adds nothing', async () => {
    const store = getKanaSrsStore();
    const now = new Date();
    await enrollAll(store, ['hira-o']);
    await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, now, 50), now);
    const slice = [{ kanaId: 'hira-o', dimension: 'recognition' }];
    // the coverage queue carries all four modes of the kana; the tail copy
    // adds exactly ONE entry (4 + 1), and a second call adds nothing.
    const a = await store.extendSession(UUID_A, slice);
    expect(a!.queue.length).toBe(5);
    const b = await store.extendSession(UUID_A, slice);
    expect(b!.queue.length).toBe(5); // idempotent — no duplicate tail copy
    // a slice already present in the coverage queue never duplicates either
    const c = await store.extendSession(UUID_A, [{ kanaId: 'hira-o', dimension: 'listening' }]);
    expect(c!.queue.length).toBe(5);
    const d = await store.extendSession(UUID_A, [{ kanaId: 'hira-o', dimension: 'listening' }]);
    expect(d!.queue.length).toBe(5);
  });

  it('§B — the learner profile drives the engine (desired retention loosens intervals)', () => {
    const card = createKanaSrsCard('hira-ka', null, new Date());
    const now = new Date();
    // default profile (0.9)
    const base = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'recognition', rating: 'easy' }, now, null);
    // personal profile 0.80 → longer stability-driven interval
    const loose = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'recognition', rating: 'easy' }, now, {
      userId: 'u',
      desiredRetention: 0.8,
      w: null,
      reviewCount: 0,
      dayCount: 0,
      optimizedAt: null,
    });
    expect(new Date(loose.dueAfter).getTime()).toBeGreaterThan(new Date(base.dueAfter).getTime());
  });

  it('§B — engineFor defaults equal the global engine (no profile row = no math change)', () => {
    const e1 = engineFor(null);
    const e2 = engineFor({
      userId: 'u',
      desiredRetention: 0.9,
      w: null,
      reviewCount: 0,
      dayCount: 0,
      optimizedAt: null,
    });
    const c = createEmptyCard(new Date());
    /* ONE clock for both engines: two separate `new Date()` calls straddle a
     * millisecond boundary and made this byte-identical-defaults assertion
     * flaky in CI (1ms drift). The promise is about the DEFAULTS, not about
     * the wall clock — share the instant. */
    const now = new Date();
    const r1 = e1.next(c, now, 3).card.due.getTime();
    const r2 = e2.next(c, now, 3).card.due.getTime();
    expect(r1).toBe(r2); // byte-identical defaults — fail-open promise
  });

  it('§C — the 20-day gate: insufficient history keeps the previous parameters', async () => {
    const profileStore = new InMemoryFsrsProfileStore();
    profileStore.history = { reviewCount: 120, dayCount: 3 }; // way below the gate
    const decision = await profileStore.applyOptimization(
      UUID_A,
      Array(21).fill(0.5),
      profileStore.history,
      new Date(),
    );
    expect(decision.applied).toBe(false);
    expect((decision as { reason: string }).reason).toBe('insufficient_history');
    // and the profile row was never written
    expect(await profileStore.get(UUID_A)).toBeNull();
  });

  it('§C — sufficient history applies the fit; the gate math is honest', () => {
    expect(sufficientHistory({ reviewCount: 400, dayCount: 10 })).toBe(true);
    expect(sufficientHistory({ reviewCount: 399, dayCount: 10 })).toBe(false);
    expect(sufficientHistory({ reviewCount: 400, dayCount: 9 })).toBe(false);
  });

  it('§5 — listCardHistory reads the revlog surface (newest first), read-only', async () => {
    const store = getKanaSrsStore();
    const now = new Date();
    await enrollAll(store, ['hira-ta']);
    await store.submit(
      UUID_A,
      { kanaId: 'hira-ta', dimension: 'recognition', rating: 'good', clientReviewId: 'v9-h1' },
      now,
    );
    await store.submit(
      UUID_A,
      { kanaId: 'hira-ta', dimension: 'recognition', rating: 'easy', clientReviewId: 'v9-h2' },
      new Date(now.getTime() + 60_000),
    );
    const history = await store.listCardHistory(UUID_A, 'hira-ta');
    expect(history.length).toBe(2);
    expect(new Date(history[0]!.reviewedAt).getTime()).toBeGreaterThan(new Date(history[1]!.reviewedAt).getTime());
    expect(history[0]!.rating).toBe('easy');
  });

  it('§5 — in the adaptive band the queue sort is due-time first', () => {
    const now = new Date();
    const completed = (kanaId: string) => {
      let card = createKanaSrsCard(kanaId, null, now);
      for (const dimension of KANA_SRS_DIMENSIONS) {
        card = applyKanaSrsReview(card, { kanaId, dimension, rating: 'easy' }, now).card;
      }
      return card;
    };
    const a = completed('hira-na');
    const b = completed('hira-ni');
    a.card.due = new Date(now.getTime() - 10_000);
    b.card.due = new Date(now.getTime() - 5_000);
    const queue = buildKanaSrsQueue([a, b], now, 50);
    expect(queue[0]!.kanaId).toBe('hira-na'); // earliest due leads
    expect(queue[0]!.band).toBe('adaptive');
  });

  it('§A — one kana has ONE schedule; the dimension is recorded, not a second schedule', () => {
    const card = createKanaSrsCard('hira-ha', null, new Date());
    const now = new Date();
    const out = applyKanaSrsReview(card, { kanaId: 'hira-ha', dimension: 'listening', rating: 'again' }, now);
    expect(out.card.card.reps).toBe(1);
    expect(out.card.card.state).toBe(1); // the graded retrieval moved the ONE card
    expect(out.card.dimensionStats.listening!.lastRating).toBe('again');
    expect(out.card.dimensionStats.recognition).toBeUndefined();
    expect(out.card.dimensionStats.listening).not.toHaveProperty('state');
    expect(out.card).not.toHaveProperty('dimensions');
  });
});
