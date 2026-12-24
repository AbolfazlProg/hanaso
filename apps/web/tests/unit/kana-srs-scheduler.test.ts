/**
 * KANA-SRS WORD-LEVEL scheduler unit tests (owner mission 2026-12-11).
 *
 * The kana engine now shares the vocab engine's law: ONE kana = ONE Review
 * Item = ONE FSRS Card = ONE primary due date. The four dimensions are
 * assessment modes of that card, never independent schedules. These tests pin
 * the same coverage/adaptive contract the vocab tests pin.
 */
import { describe, expect, it } from 'vitest';

import {
  applyKanaSrsReview,
  buildKanaSrsQueue,
  buildKanaSrsQueueWithCount,
  createKanaSrsCard,
  derivedPhase,
  dimensionCoverageComplete,
  ensureCoverageDimensions,
  KANA_SRS_DIMENSIONS,
  selectAdaptiveDimension,
  selectionNeed,
  weaknessOf,
  type KanaSrsCard,
} from '@/modules/kana-srs/scheduler';

const NOW = new Date('2026-12-05T10:00:00.000Z');
const LATER = (min: number) => new Date(NOW.getTime() + min * 60_000);

function completedCard(kanaId = 'hira-a'): KanaSrsCard {
  // 40 days before NOW: a completed card here is overdue at NOW, and the
  // weakness dates below stay AFTER the completion (FSRS requires delta_t ≥ 0).
  const past = new Date(NOW.getTime() - 40 * 86_400_000);
  let card = createKanaSrsCard(kanaId, 'stn-kana-h1', past);
  for (const dimension of KANA_SRS_DIMENSIONS) {
    card = applyKanaSrsReview(card, { kanaId, dimension, rating: 'easy' }, past).card;
  }
  return card;
}

function dueNow(card: KanaSrsCard): KanaSrsCard {
  return { ...card, card: { ...card.card, due: new Date(NOW.getTime() - 1_000) } };
}

describe('KANA-SRS word-level scheduler', () => {
  it('one kana = one card = one schedule; the four dimensions are modes, not schedules', () => {
    const card = createKanaSrsCard('hira-a', 'stn-kana-h1', NOW);
    expect(card.card.state).toBe(0);
    expect(card.card.reps).toBe(0);
    expect(card.validDimensions).toEqual([...KANA_SRS_DIMENSIONS]);
    expect(card.phase).toBe('coverage');
    expect(card.dimensionStats).toEqual({});
    expect(card).not.toHaveProperty('dimensions');
  });

  it('a grade moves the KANA card and records the graded mode — never a second schedule', () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, LATER(1));
    expect(out.card.card.reps).toBe(1);
    expect(out.card.dimensionStats.recognition!.covered).toBe(true);
    expect(out.card.dimensionStats.recognition!.lastRating).toBe('good');
    expect(out.card.dimensionStats.listening).toBeUndefined();
    expect(out.card.dimensionStats.recognition).not.toHaveProperty('due');
    expect(out.card.dimensionStats.recognition).not.toHaveProperty('state');
    expect(out.card.phase).toBe('coverage');
  });

  it('the four buttons produce distinct next-dates on the SAME card', () => {
    const dues: number[] = [];
    for (const rating of ['again', 'hard', 'good', 'easy'] as const) {
      const card = createKanaSrsCard('hira-a', null, NOW);
      const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating }, LATER(1));
      dues.push(new Date(out.dueAfter).getTime());
    }
    expect(dues[3]!).toBeGreaterThan(dues[2]!);
    expect(dues[2]!).toBeGreaterThan(dues[1]!);
    expect(dues[1]!).toBeGreaterThan(dues[0]!);
  });

  it("ONE method per due occasion — the canonical coverage order unfolds across the kana's own FSRS occasions", () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    /* THE QUEUE LAW (2026-12-14): ONE entry per kana — the Mode Selector's
     * next method; the canonical order unfolds one method per rated
     * occasion, never four turns at once. */
    const { entries, dueCount } = buildKanaSrsQueueWithCount([card], NOW, 10);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.dimension).toBe('recognition');
    expect(entries[0]!.reason).toBe('coverage-first');
    expect(dueCount).toBe(1); // one kana, not four
    // after a Good rating the next due occasion serves listening, still one
    const next = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, NOW).card;
    const dueAt = new Date(next.card.due.getTime() + 60_000);
    const q2 = buildKanaSrsQueueWithCount([next], dueAt, 10);
    expect(q2.entries).toHaveLength(1);
    expect(q2.entries[0]!.dimension).toBe('listening');
    expect(q2.entries[0]!.reason).toBe('coverage-first');
  });

  it('the second round is one weak mode per due occasion, max two', () => {
    let card = createKanaSrsCard('hira-a', null, NOW);
    for (const dimension of KANA_SRS_DIMENSIONS) {
      card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension, rating: 'hard' }, NOW).card;
    }
    /* CP7 (2026-12-24) — the learn-ahead law (Anki): the card sits in the
     * Learning band with its next step a few minutes away; inside the
     * 20-minute window it is served EARLY and marked `early: true`, never
     * hidden («چند کارت را دوباره زدم… دیگر نشان داده نشدند» was exactly
     * this drop). Beyond the window it would stay out — the window is a
     * learning-band law only. */
    const nowQueue = buildKanaSrsQueue([card], NOW, 10);
    expect(nowQueue).toHaveLength(1);
    expect(nowQueue[0]!.early).toBe(true);
    const later = LATER(6);
    const second = buildKanaSrsQueue([card], later, 10);
    expect(second).toHaveLength(1);
    expect(second[0]!.early).toBeUndefined(); // past its step time → an honest due serve
    expect(second[0]!.reason).toBe('coverage-second');
    expect(second[0]!.band).toBe('steps');
    // serving it with Good completes THAT mode's coverage (max two)
    const next = applyKanaSrsReview(
      card,
      { kanaId: 'hira-a', dimension: second[0]!.dimension, rating: 'good' },
      later,
    ).card;
    expect(next.dimensionStats[second[0]!.dimension]!.coverageShown).toBe(2);
    expect(next.phase).toBe('coverage'); // three modes still incomplete
  });

  it('after coverage the Mode Selector favors the weaker mode', () => {
    let card = completedCard();
    card = applyKanaSrsReview(
      card,
      { kanaId: 'hira-a', dimension: 'listening', rating: 'hard' },
      new Date(NOW.getTime() - 2 * 86_400_000),
    ).card;
    card = applyKanaSrsReview(
      card,
      { kanaId: 'hira-a', dimension: 'listening', rating: 'hard' },
      new Date(NOW.getTime() - 86_400_000),
    ).card;
    card = dueNow(card);
    const queue = buildKanaSrsQueue([card], NOW, 10);
    expect(queue).toHaveLength(1);
    expect(queue[0]!.dimension).toBe('listening');
    expect(queue[0]!.band).toBe('adaptive');
    expect(selectionNeed(card, 'listening')).toBeGreaterThan(selectionNeed(card, 'recognition'));
  });

  it('strong modes are not repeated without a reason', () => {
    let card = dueNow(completedCard());
    const first = selectAdaptiveDimension(card, KANA_SRS_DIMENSIONS, NOW)!;
    card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: first, rating: 'good' }, NOW).card;
    card = dueNow(card);
    const second = selectAdaptiveDimension(card, KANA_SRS_DIMENSIONS, NOW)!;
    expect(second).not.toBe(first);
  });

  it('ensureCoverageDimensions adds only performance rows — idempotent, no schedule reset', () => {
    const card = applyKanaSrsReview(
      createKanaSrsCard('hira-a', null, NOW),
      { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' },
      LATER(1),
    ).card;
    const dueBefore = card.card.due.getTime();
    const first = ensureCoverageDimensions(card, LATER(2), KANA_SRS_DIMENSIONS);
    expect(first.added).toEqual(['listening', 'writing', 'speaking']);
    expect(first.card.card.due.getTime()).toBe(dueBefore);
    const again = ensureCoverageDimensions(first.card, LATER(2), KANA_SRS_DIMENSIONS);
    expect(again.added).toEqual([]);
  });

  it('dimensionCoverageComplete / derivedPhase agree on the coverage contract', () => {
    let card = createKanaSrsCard('hira-a', null, NOW);
    expect(derivedPhase(card)).toBe('coverage');
    card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, NOW).card;
    expect(dimensionCoverageComplete(card.dimensionStats.recognition)).toBe(true);
    for (const dimension of ['listening', 'writing', 'speaking'] as const) {
      card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension, rating: 'easy' }, NOW).card;
    }
    expect(derivedPhase(card)).toBe('adaptive');
    expect(weaknessOf(card, 'recognition')).toBe(0);
  });
});
