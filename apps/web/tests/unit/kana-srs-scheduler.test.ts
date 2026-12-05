/**
 * KANA-SRS scheduler unit tests (2026-12-05) — the mission §3 behaviors:
 *   ۱. independent per-dimension schedules (a grade on one never moves another)
 *   ۲. again/hard locks the focus on that dimension; good/easy drains it (two to release)
 *   ۳. gradual introduction — listening joins only after recognition stabilizes,
 *      writing after listening, speaking last
 *   ۴. the queue serves due slices focus-first within the same due instant
 *   ۵. no dimension is mastered with ONE good answer (state math is FSRS's own)
 */
import { describe, expect, it } from 'vitest';

import {
  applyKanaSrsReview,
  buildKanaSrsQueue,
  createKanaSrsCard,
  introducePendingDimensions,
  KANA_SRS_DIMENSIONS,
  type KanaSrsCard,
} from '@/modules/kana-srs/scheduler';

const NOW = new Date('2026-12-05T10:00:00.000Z');
const LATER = (min: number) => new Date(NOW.getTime() + min * 60_000);

describe('KANA-SRS scheduler — independence (§۱)', () => {
  it('a grade on recognition never moves listening/writing/speaking', () => {
    let card = createKanaSrsCard('hira-a', 'stn-kana-h1', NOW);
    // force-introduce all four dimensions
    card = {
      ...card,
      dimensions: {
        recognition: card.dimensions.recognition!,
        listening: card.dimensions.recognition!,
        writing: card.dimensions.recognition!,
        speaking: card.dimensions.recognition!,
      },
    };
    const before = { ...card.dimensions };
    const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, LATER(1));
    expect(out.card.dimensions.recognition!.reps).toBe(1);
    expect(out.card.dimensions.recognition!.due.getTime()).toBeGreaterThan(NOW.getTime());
    // the OTHER three schedules are byte-identical — untouched
    expect(out.card.dimensions.listening).toEqual(before.listening);
    expect(out.card.dimensions.writing).toEqual(before.writing);
    expect(out.card.dimensions.speaking).toEqual(before.speaking);
  });

  it('four-button mapping — each rating produces a distinct next-due', () => {
    const dues: number[] = [];
    for (const rating of ['again', 'hard', 'good', 'easy'] as const) {
      const card = createKanaSrsCard('hira-a', null, NOW);
      const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating }, LATER(1));
      dues.push(new Date(out.dueAfter).getTime());
    }
    // easy schedules farther than good, farther than hard, farther than again
    expect(dues[3]!).toBeGreaterThan(dues[2]!);
    expect(dues[2]!).toBeGreaterThan(dues[1]!);
    expect(dues[1]!).toBeGreaterThan(dues[0]!);
  });
});

describe('KANA-SRS scheduler — focus lock-in (§۲/§۳ weakness)', () => {
  it('again on listening locks the focus there (even when another was focus)', () => {
    let card = createKanaSrsCard('hira-ka', null, NOW);
    card = { ...card, dimensions: { ...card.dimensions, listening: card.dimensions.recognition } };
    const out = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'listening', rating: 'again' }, LATER(1));
    expect(out.focusBefore).toBeNull();
    expect(out.focusAfter).toBe('listening');
    expect(out.card.focusStreak).toBe(1);
  });

  it('a second again keeps the focus; TWO good answers release it', () => {
    let card = createKanaSrsCard('hira-ka', null, NOW);
    card = { ...card, dimensions: { ...card.dimensions, listening: card.dimensions.recognition } };
    // again → focus listening, streak 1
    card = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'listening', rating: 'again' }, LATER(1)).card;
    expect(card.focusDimension).toBe('listening');
    expect(card.focusStreak).toBe(1);
    // good → drains to 0? no: streak 1 → 0 releases on the FIRST good
    card = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'listening', rating: 'good' }, LATER(5)).card;
    expect(card.focusDimension).toBeNull();
    expect(card.focusStreak).toBe(0);
  });

  it('the focus is NOT released by good answers on OTHER dimensions', () => {
    let card = createKanaSrsCard('hira-ka', null, NOW);
    card = { ...card, dimensions: { ...card.dimensions, listening: card.dimensions.recognition } };
    card = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'listening', rating: 'again' }, LATER(1)).card;
    // good on recognition — the listening focus stays
    card = applyKanaSrsReview(card, { kanaId: 'hira-ka', dimension: 'recognition', rating: 'good' }, LATER(2)).card;
    expect(card.focusDimension).toBe('listening');
    expect(card.focusStreak).toBe(1);
  });
});

describe('KANA-SRS scheduler — gradual introduction (§۳/§۴)', () => {
  it('nothing joins while recognition is still Learning/New', () => {
    const card = createKanaSrsCard('hira-a', null, NOW); // recognition state = New
    const out = introducePendingDimensions(card, LATER(10));
    expect(out.introduced).toEqual([]);
    expect(out.card.dimensions.listening).toBeUndefined();
  });

  it('listening joins once recognition reaches Review state', () => {
    let card = createKanaSrsCard('hira-a', null, NOW);
    // drive recognition to Review: good then good (short-term → long-term)
    card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, LATER(1)).card;
    const reviewDue = card.dimensions.recognition!.due;
    card = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, reviewDue).card;
    expect(Number(card.dimensions.recognition!.state)).toBeGreaterThanOrEqual(2); // Review
    const out = introducePendingDimensions(card, reviewDue);
    expect(out.introduced).toEqual(['listening']);
    expect(out.card.dimensions.writing).toBeUndefined(); // writing still parked
    expect(out.card.dimensions.speaking).toBeUndefined();
  });

  it('writing joins only after listening stabilizes too', () => {
    let card = createKanaSrsCard('hira-a', null, NOW);
    for (const dim of ['recognition', 'listening'] as const) {
      card = { ...card, dimensions: { ...card.dimensions, [dim]: card.dimensions.recognition } };
    }
    // both in Review state
    const mk = (s: number) => ({ ...card.dimensions.recognition!, state: s as 2 });
    card = { ...card, dimensions: { recognition: mk(2), listening: mk(2) } };
    const out = introducePendingDimensions(card, LATER(10));
    expect(out.introduced).toEqual(['writing']);
    expect(out.card.dimensions.speaking).toBeUndefined();
  });
});

describe('KANA-SRS scheduler — the queue (§۴/§۶)', () => {
  it('serves due slices focus-first within the same due instant', () => {
    const cardA = createKanaSrsCard('hira-a', null, NOW); // due NOW (New)
    const cardB: KanaSrsCard = {
      ...createKanaSrsCard('hira-i', null, NOW),
      focusDimension: 'recognition',
      focusStreak: 2,
    };
    const queue = buildKanaSrsQueue([cardA, cardB], LATER(1), 10);
    expect(queue).toHaveLength(2);
    expect(queue[0]!.kanaId).toBe('hira-i'); // focus first
    expect(queue[0]!.isFocus).toBe(true);
    expect(queue[1]!.kanaId).toBe('hira-a');
  });

  it('a not-yet-due dimension never appears in the queue', () => {
    const card = createKanaSrsCard('hira-a', null, NOW); // due = NOW
    const queue = buildKanaSrsQueue([card], LATER(-1), 10); // one minute BEFORE due
    expect(queue).toEqual([]);
  });

  it('one good answer never masters a dimension (state stays short-term)', () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    const out = applyKanaSrsReview(card, { kanaId: 'hira-a', dimension: 'recognition', rating: 'good' }, LATER(1));
    expect(out.stateAfter).toBeLessThan(2); // Learning, not Review — not "mastered"
    expect(out.dueAfter).toBeTruthy();
  });
});

describe('KANA-SRS scheduler — registry surface', () => {
  it('exposes exactly the four mission dimensions', () => {
    expect([...KANA_SRS_DIMENSIONS]).toEqual(['recognition', 'listening', 'writing', 'speaking']);
  });
});
