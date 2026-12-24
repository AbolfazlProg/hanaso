// @vitest-environment jsdom
/**
 * CP7 (2026-12-24) — THE LEARN-AHEAD LAW (Anki) — the five-scenario matrix.
 *
 * The owner's bug («چند کارت را Again زدم… دیگر نشان داده نشدند و پیغام مرور
 * تمام شد»): `buildModeQueue`'s due-gate dropped every Learning/Relearning
 * card whose minute-step (1m/10m) was still in the FUTURE — the live session
 * ended while the learning loop was mid-flight. Anki's law instead: learning
 * cards stay IN the session and are served when their step elapses (or early,
 * inside the 20-minute learn-ahead limit, once the runnable deck drains).
 *
 * The five scenarios the order named, each pinned against the
 * Anki-equivalent behavior:
 *   1. sub-day learning steps — the Again'd card stays in the session;
 *   2. daily-due — a graduated card serves at its due instant, never early;
 *   3. relearning — Again on a graduated card re-enters the same law;
 *   4. graduating — the last learning step rated Good graduates to a
 *      day-scale FSRS interval (no more minute-steps);
 *   5. only-future-due-left — an empty deck is an honest done (nothing
 *      remains in the session window), while future learning cards inside
 *      the window ARE the waiting state.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyVocabSrsReview,
  buildVocabSrsQueueWithCount,
  createVocabSrsCard,
  type VocabSrsCard,
} from '@/modules/vocab-srs/scheduler';
import { getReviewAllSessionStore, getVocabSrsStore, resetStoresForTests } from '@/lib/poc/stores';
import { buildUnifiedReviewQueue, summarizeEarlyQueue } from '@/modules/review/unified-queue';
import { LEARN_AHEAD_LIMIT_MS } from '@/modules/review/mode-engine';

const NOW = new Date('2026-12-24T10:00:00.000Z');
const USER = 'u-learn-ahead';
const WORD = 'voc-watashi';
const MIN = 60_000;

/** Graduate a fresh word card through the FSRS learning ladder (Good on the
 * 10m step → state 2, a day-scale due) — the canonical graduated card. */
function graduatedCard(): VocabSrsCard {
  let card = createVocabSrsCard(WORD, null, NOW);
  card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
  card = applyVocabSrsReview(
    card,
    { wordId: WORD, facet: 'listening', rating: 'good' },
    new Date(card.card.due.getTime() + 1_000), // at the 10m step
  ).card;
  expect(Number(card.card.state)).toBe(2); // the helper's own guarantee
  return card;
}

describe('the learn-ahead window law (buildModeQueue)', () => {
  it('LEARN_AHEAD_LIMIT_MS is Anki\'s default — 20 minutes', () => {
    expect(LEARN_AHEAD_LIMIT_MS).toBe(20 * 60 * 1000);
  });

  it('a Learning card 5 minutes ahead ENTERS the session, marked early', () => {
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    expect(Number(card.card.state)).toBe(1);
    const at = new Date(card.card.due.getTime() - 5 * MIN); // step still 5m away
    const { entries } = buildVocabSrsQueueWithCount([card], at, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.early).toBe(true);
  });

  it('a Learning card 25 minutes ahead stays OUT — beyond the window', () => {
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    // force the step far ahead (a custom future due on a learning card)
    card = { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 25 * MIN) } };
    const { entries } = buildVocabSrsQueueWithCount([card], NOW, 50);
    expect(entries).toHaveLength(0);
  });

  it('a Relearning card 5 minutes ahead ENTERS the session, marked early', () => {
    const card = graduatedCard();
    const relearned = applyVocabSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() - 1_000) } },
      { wordId: WORD, facet: 'recognition', rating: 'again' },
      NOW,
    ).card;
    expect(Number(relearned.card.state)).toBe(3); // Relearning
    const at = new Date(relearned.card.due.getTime() - 5 * MIN); // the 10m step, 5m away
    const { entries } = buildVocabSrsQueueWithCount([relearned], at, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.early).toBe(true);
    expect(entries[0]!.band).toBe('steps'); // the learning-loop band, not adaptive
  });

  it('a REVIEW card is NEVER served early — the window is a learning-band law only', () => {
    const card = graduatedCard(); // state 2, day-scale due
    const at = new Date(card.card.due.getTime() - 5 * MIN); // 5 min before its day-scale due
    const { entries } = buildVocabSrsQueueWithCount([card], at, 50);
    expect(entries).toHaveLength(0);
  });

  it('a card past its step time serves WITHOUT the early mark — an honest due serve', () => {
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    const at = new Date(card.card.due.getTime() + 1_000); // step elapsed
    const { entries } = buildVocabSrsQueueWithCount([card], at, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.early).toBeUndefined();
  });
});

describe('the five owner scenarios (Anki-equivalent)', () => {
  it('1. sub-day learning steps — the Again\'d card STAYS in the session', () => {
    /* The owner's exact reproduction: several cards rated Again vanished
     * behind the done screen. The Again'd card's next step (1m) is in the
     * future — inside the window it is served early, never hidden. */
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'again' }, NOW).card;
    expect(Number(card.card.state)).toBe(1);
    const at = new Date(card.card.due.getTime() - 30_000); // step in 30s
    const served = buildVocabSrsQueueWithCount([card], at, 50);
    expect(served.entries).toHaveLength(1); // the card that used to vanish
    expect(served.entries[0]!.early).toBe(true);
    // rating it Again again keeps the loop alive — still ONE card, still in
    const again2 = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'again' }, at).card;
    expect(Number(again2.card.state)).toBe(1);
    expect(again2.card.reps).toBe(2); // ONE card advanced twice — never a new card
  });

  it('2. daily-due — a graduated card serves at its due instant, never before', () => {
    const card = graduatedCard();
    const before = buildVocabSrsQueueWithCount([card], new Date(card.card.due.getTime() - 1_000), 50);
    expect(before.entries).toHaveLength(0);
    const at = buildVocabSrsQueueWithCount([card], card.card.due, 50);
    expect(at.entries).toHaveLength(1);
    expect(at.entries[0]!.early).toBeUndefined();
  });

  it('3. relearning — Again on a graduated card re-enters the same learning law', () => {
    const card = graduatedCard();
    const relearned = applyVocabSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() - 1_000) } },
      { wordId: WORD, facet: 'recognition', rating: 'again' },
      NOW,
    ).card;
    expect(Number(relearned.card.state)).toBe(3);
    expect(relearned.card.lapses).toBe(1); // ONE lapse on the SAME card
    // the 10m relearning step is inside the window → early serve, in-session
    const at = new Date(relearned.card.due.getTime() - 9 * MIN);
    const { entries } = buildVocabSrsQueueWithCount([relearned], at, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.early).toBe(true);
  });

  it('4. graduating — the last learning step rated Good graduates to a DAY-scale interval', () => {
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'good' },
      new Date(card.card.due.getTime() + 1_000),
    ).card;
    expect(Number(card.card.state)).toBe(2); // graduated
    const intervalDays = (card.card.due.getTime() - NOW.getTime()) / 86_400_000;
    expect(intervalDays).toBeGreaterThanOrEqual(1); // day-scale — no more minute-steps
    expect(intervalDays).toBeLessThan(36500); // the FSRS maximum-interval law
  });

  it('5. only-future-due-left — honest done vs the waiting state', async () => {
    await resetStoresForTests();
    const store = getVocabSrsStore();
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    // the word graduates → a day-scale future due (nothing early)
    const first = await store.submit(
      USER,
      { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'la-1' },
      NOW,
    );
    const second = await store.submit(
      USER,
      { wordId: WORD, facet: 'listening', rating: 'good', clientReviewId: 'la-2' },
      new Date(Date.parse(first.dueAfter!) + 1_000),
    );
    expect(second.stateAfter).toBe(2);
    // the deck: one future-due review card → the queue is EMPTY (honest)
    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    expect(queue).toHaveLength(0);
    // and the learning-loop summary reports NOTHING → the honest done screen
    expect(await summarizeEarlyQueue(USER, NOW)).toBeNull();

    // now a second word rated Again sits in the learning band (step +1m)
    await store.enroll(USER, ['voc-anokata'], 'stn-x', NOW);
    const again = await store.submit(
      USER,
      { wordId: 'voc-anokata', facet: 'recognition', rating: 'again', clientReviewId: 'la-3' },
      NOW,
    );
    expect(again.stateAfter).toBe(1);
    // the fresh build carries the early entry — the waiting state's data
    const fresh = await buildUnifiedReviewQueue(USER, NOW, 200);
    const early = fresh.filter((e) => e.early === true);
    expect(early).toHaveLength(1);
    expect(early[0]!.id).toBe('voc-anokata');
    // and the summary reports the count + the earliest step time
    const summary = await summarizeEarlyQueue(USER, NOW);
    expect(summary).not.toBeNull();
    expect(summary!.count).toBe(1);
    expect(Date.parse(summary!.nextDueAt)).toBe(Date.parse(again.dueAfter!));
  });
});

describe('the early flag threads the whole chain', () => {
  beforeEach(() => {
    resetStoresForTests();
  });

  it('scheduler entry → unified queue entry carry the SAME early mark', async () => {
    const store = getVocabSrsStore();
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    await store.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'again', clientReviewId: 'la-4' }, NOW);
    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    expect(queue).toHaveLength(1);
    expect(queue[0]!.early).toBe(true);
    expect(queue[0]!.state).toBe(1);
  });
});

describe('the architecture laws CP7 preserves (skip/refresh never write)', () => {
  beforeEach(() => {
    resetStoresForTests();
  });

  it('SKIP moves the queue ONLY — no rating, no FSRS event, the card returns', async () => {
    const vocab = getVocabSrsStore();
    const sessions = getReviewAllSessionStore();
    await vocab.enroll(USER, [WORD], 'stn-x', NOW);
    await vocab.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'la-5' }, NOW);
    const before = await vocab.listCards(USER);
    const beforeCard = before[0]!;
    // the session exists with the one graded-but-now-early card? — build it fresh
    const session = await sessions.ensureSession(USER, NOW);
    expect(session.queue.length).toBeGreaterThanOrEqual(1);
    const skipped = await sessions.skipSession(USER, session.position, NOW);
    // the queue law: the entry moved to the END, the pointer on the next slot
    expect(skipped.queue).toHaveLength(session.queue.length);
    expect(skipped.queue[skipped.queue.length - 1]).toEqual(session.queue[session.position]);
    // the FSRS write law: the card is UNTOUCHED by the skip
    const after = await vocab.listCards(USER);
    expect(after[0]!.card.reps).toBe(beforeCard.card.reps); // no rating applied
    expect(after[0]!.card.due.getTime()).toBe(beforeCard.card.due.getTime()); // no schedule move
  });

  it('a page REFRESH reconciles idempotently and never writes an FSRS event', async () => {
    const vocab = getVocabSrsStore();
    const sessions = getReviewAllSessionStore();
    await vocab.enroll(USER, [WORD], 'stn-x', NOW);
    await vocab.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'la-6' }, NOW);
    const one = await sessions.ensureSession(USER, NOW);
    const two = await sessions.ensureSession(USER, NOW); // the double-render/retry law
    expect(two.queue).toEqual(one.queue); // idempotent — the same merge twice
    const cards = await vocab.listCards(USER);
    expect(cards[0]!.card.reps).toBe(1); // exactly the ONE applied rating — never a refresh write
  });
});
