/**
 * KANJI-ADAPTIVE-SRS (owner mission 2026-12-19) — the scheduler's mandatory
 * rotation + adaptive scenarios (§۶), one dedicated `it` each. Pure scheduler
 * only (no DB, no store) — the store/session/API contracts live in
 * kanji-adaptive-srs.test.ts.
 *
 *   ۱  one kanji = ONE review item = ONE FSRS card, three facets only
 *   ۲  the first effective round rotates ALL THREE facets in canonical order
 *   ۳  the rating does NOT change the rotation (Easy still earns the 2nd round)
 *   ۴  the second round completes coverage at exactly the 2nd effective review
 *   ۵  from the 3rd appearance the adaptive selector favors weak facets
 *   ۶  Again↑↑ vs Easy↓↓ weights (the kanji-local weakness formula)
 *   ۷  no facet is permanently excluded (the starvation guard)
 *   ۸  anti-consecutive + no-three-in-a-row
 *   ۹  the queue counts ONE due card per kanji (never per facet)
 *   ۱۰  FSRS spacing is respected outside coverage (adaptive gated on due)
 */
import { describe, expect, it } from 'vitest';

import {
  applyKanjiSrsReview,
  buildKanjiSrsQueueWithCount,
  createKanjiSrsCard,
  derivedKanjiPhase,
  kanjiFacetCoverageComplete,
  kanjiSelectionNeed,
  kanjiWeaknessOf,
  KANJI_SRS_FACETS,
  predictKanjiFacet,
  selectAdaptiveKanjiFacet,
  type KanjiSrsCard,
  type KanjiSrsFacet,
} from '@/modules/kanji-srs/scheduler';

const NOW = new Date('2026-12-19T08:00:00.000Z');
const HITO = 'kj-4eba'; // 人
const KUNI = 'kj-56fd'; // 国

function freshCard(kanjiId = HITO): KanjiSrsCard {
  return createKanjiSrsCard(kanjiId, 'stn-kanji-hito', NOW);
}

/** Force the card due now (the FSRS card's due in the past). */
function dueNow(card: KanjiSrsCard): KanjiSrsCard {
  return { ...card, card: { ...card.card, due: new Date(NOW.getTime() - 1_000) } };
}

describe('KANJI-ADAPTIVE-SRS — scheduler rotation + adaptive law (§۶)', () => {
  it('۱ — one kanji is ONE review item with ONE FSRS card and exactly three facets', () => {
    const card = freshCard();
    expect(card.kanjiId).toBe(HITO);
    expect(KANJI_SRS_FACETS).toEqual(['meaning-recognition', 'vocabulary-reading', 'active-writing']);
    // the fresh card is in coverage with no facet complete
    expect(card.phase).toBe('coverage');
    for (const facet of KANJI_SRS_FACETS) {
      expect(kanjiFacetCoverageComplete(card.facetStats[facet])).toBe(false);
    }
  });

  it('۲ — the first effective round rotates ALL THREE facets in the canonical order', () => {
    let card = freshCard();
    const served: KanjiSrsFacet[] = [];
    for (let i = 0; i < 3; i += 1) {
      const queue = buildKanjiSrsQueueWithCount([card], NOW, 10);
      expect(queue.entries.length).toBe(3 - i); // first-round turns served NOW
      const next = predictKanjiFacet(card, NOW)!;
      served.push(next);
      card = applyKanjiSrsReview(card, { kanjiId: HITO, facet: next, rating: 'good' }, NOW).card;
    }
    expect(served).toEqual([...KANJI_SRS_FACETS]);
    // after one round: covered once each, coverage NOT complete (needs 2)
    for (const facet of KANJI_SRS_FACETS) {
      expect(card.facetStats[facet]!.coverageShown).toBe(1);
      expect(kanjiFacetCoverageComplete(card.facetStats[facet])).toBe(false);
    }
    expect(derivedKanjiPhase(card)).toBe('coverage');
  });

  it('۳ — the rating does NOT change the rotation: an Easy first round still earns the second round', () => {
    let card = freshCard();
    // rate everything easy — the owner's law says the rating never skips a
    // facet's second rotational review
    for (const facet of KANJI_SRS_FACETS) {
      card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'easy' }, NOW).card;
    }
    for (const facet of KANJI_SRS_FACETS) {
      expect(kanjiFacetCoverageComplete(card.facetStats[facet])).toBe(false); // still 1 of 2
    }
    // the second round serves (due forced): complete all three again
    let card2 = dueNow(card);
    for (let i = 0; i < 3; i += 1) {
      const next = predictKanjiFacet(card2, NOW)!;
      card2 = applyKanjiSrsReview(card2, { kanjiId: HITO, facet: next, rating: 'easy' }, NOW).card;
    }
    for (const facet of KANJI_SRS_FACETS) {
      expect(card2.facetStats[facet]!.coverageShown).toBe(2);
      expect(kanjiFacetCoverageComplete(card2.facetStats[facet])).toBe(true);
    }
    expect(derivedKanjiPhase(card2)).toBe('adaptive');
  });

  it('۴ — the second round completes coverage at exactly the 2nd effective review per facet', () => {
    let card = freshCard();
    // full rotation with good, then second rotation with hard
    for (const facet of KANJI_SRS_FACETS) {
      card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'good' }, NOW).card;
    }
    let card2 = dueNow(card);
    const order: KanjiSrsFacet[] = [];
    for (let i = 0; i < 3; i += 1) {
      const next = predictKanjiFacet(card2, NOW)!;
      order.push(next);
      card2 = applyKanjiSrsReview(card2, { kanjiId: HITO, facet: next, rating: 'hard' }, NOW).card;
    }
    // every facet seen exactly twice, none thrice
    expect(order.length).toBe(3);
    expect(new Set(order).size).toBe(3);
    expect(derivedKanjiPhase(card2)).toBe('adaptive');
    // a third review of any facet is now ADAPTIVE, not coverage
    const queue = buildKanjiSrsQueueWithCount([dueNow(card2)], NOW, 10);
    expect(queue.entries.length).toBe(1);
    expect(queue.entries[0]!.reason).toBe('adaptive');
  });

  it('۵ — from the 3rd appearance the adaptive selector favors the weak facet', () => {
    // complete coverage with all good
    let card = freshCard();
    for (let round = 0; round < 2; round += 1) {
      for (const facet of KANJI_SRS_FACETS) {
        card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'good' }, NOW).card;
      }
    }
    expect(derivedKanjiPhase(card)).toBe('adaptive');
    // now fail the reading facet repeatedly — it must be selected over the others
    let card2 = dueNow(card);
    card2 = applyKanjiSrsReview(card2, { kanjiId: HITO, facet: 'vocabulary-reading', rating: 'again' }, NOW).card;
    const pick = selectAdaptiveKanjiFacet(dueNow(card2), KANJI_SRS_FACETS, NOW);
    expect(pick).toBe('vocabulary-reading');
    expect(kanjiWeaknessOf(card2, 'vocabulary-reading')).toBeGreaterThan(kanjiWeaknessOf(card2, 'meaning-recognition'));
  });

  it('۶ — the kanji weights: Again↑↑ / Hard↑ / Good↓ / Easy↓↓', () => {
    const base = freshCard();
    const againCard = applyKanjiSrsReview(base, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'again' }, NOW).card;
    const hardCard = applyKanjiSrsReview(base, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'hard' }, NOW).card;
    const goodCard = applyKanjiSrsReview(base, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'good' }, NOW).card;
    const easyCard = applyKanjiSrsReview(base, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'easy' }, NOW).card;
    const wAgain = kanjiWeaknessOf(againCard, 'meaning-recognition');
    const wHard = kanjiWeaknessOf(hardCard, 'meaning-recognition');
    const wGood = kanjiWeaknessOf(goodCard, 'meaning-recognition');
    const wEasy = kanjiWeaknessOf(easyCard, 'meaning-recognition');
    expect(wAgain).toBeGreaterThan(wHard); // Again ↑↑ (2× + bonus 2) > Hard ↑ (1.5× + bonus 1)
    expect(wHard).toBeGreaterThan(wGood); // Hard ↑ > Good (nothing added)
    expect(wEasy).toBeLessThan(wGood); // Easy ↓↓ — below the Good baseline (negative)
    expect(wGood).toBe(0);
    expect(wEasy).toBeLessThan(0);
    // the needs follow the same ordering
    const nAgain = kanjiSelectionNeed(againCard, 'meaning-recognition', NOW);
    const nEasy = kanjiSelectionNeed(easyCard, 'meaning-recognition', NOW);
    expect(nAgain).toBeGreaterThan(nEasy);
  });

  it('۷ — no facet is permanently excluded: the starvation guard re-serves even a perfect facet', () => {
    // all facets fully covered with easy — everything has negative weakness
    let card = freshCard();
    for (let round = 0; round < 2; round += 1) {
      for (const facet of KANJI_SRS_FACETS) {
        card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'easy' }, NOW).card;
      }
    }
    // last reviewed NOW; far future → the guard lifts every facet above zero need
    const farFuture = new Date(NOW.getTime() + 90 * 86_400_000);
    const pick = selectAdaptiveKanjiFacet(dueNow(card), KANJI_SRS_FACETS, farFuture);
    expect(pick).not.toBeNull();
    expect(KANJI_SRS_FACETS).toContain(pick!);
  });

  it('۸ — anti-consecutive and no-three-in-a-row (while other facets carry real weakness)', () => {
    // coverage with good → the card reaches Review state (no relearning
    // repeat exception), all facets weakness 0. Distinct instants per review
    // (the real-world shape — a shared timestamp makes "most recent facet"
    // ambiguous).
    let t = NOW.getTime();
    const at = (): Date => new Date((t += 60_000)); // every review one minute later
    let card = freshCard();
    for (let round = 0; round < 2; round += 1) {
      for (const facet of KANJI_SRS_FACETS) {
        card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'good' }, at()).card;
      }
    }
    expect(derivedKanjiPhase(card)).toBe('adaptive');
    // two facets become weak (a real graded history — the honest scenario)
    card = applyKanjiSrsReview(card, { kanjiId: HITO, facet: 'meaning-recognition', rating: 'hard' }, at()).card;
    card = applyKanjiSrsReview(card, { kanjiId: HITO, facet: 'vocabulary-reading', rating: 'hard' }, at()).card;
    // the adaptive picks must ALTERNATE between the two weak facets — the
    // just-served one never repeats while the other still needs attention —
    // and the strong facet is never chosen over a real weakness
    let card2 = dueNow(card);
    const picks: KanjiSrsFacet[] = [];
    for (let i = 0; i < 6; i += 1) {
      const pick = selectAdaptiveKanjiFacet(card2, KANJI_SRS_FACETS, at())!;
      picks.push(pick);
      expect(pick).not.toBe('active-writing'); // strength never re-tested without a reason
      card2 = applyKanjiSrsReview(card2, { kanjiId: HITO, facet: pick, rating: 'hard' }, at()).card;
    }
    for (let i = 1; i < picks.length; i += 1) {
      expect(picks[i]).not.toBe(picks[i - 1]); // never consecutive while a weak alternative exists
    }
  });

  it('۹ — the queue counts ONE due card per kanji, never per facet', () => {
    const a = freshCard(HITO);
    const b = freshCard(KUNI);
    // two fresh kanji → 6 coverage turns, dueCount = 2
    const { entries, dueCount } = buildKanjiSrsQueueWithCount([a, b], NOW, 50);
    expect(entries.length).toBe(6);
    expect(dueCount).toBe(2);
    // the 3 turns of one kanji never stack (spread within the equal-due group)
    for (let i = 1; i < entries.length; i += 1) {
      if (entries[i]!.kanjiId === entries[i - 1]!.kanjiId) {
        // allowed ONLY when the group is single-kanji (nothing to interleave)
        const sameGroup = entries.filter((e) => e.dueAt === entries[i]!.dueAt);
        expect(sameGroup.every((e) => e.kanjiId === entries[i]!.kanjiId)).toBe(true);
      }
    }
  });

  it('۱۰ — FSRS spacing is respected outside coverage (adaptive gated on the real due)', () => {
    let card = freshCard();
    for (let round = 0; round < 2; round += 1) {
      for (const facet of KANJI_SRS_FACETS) {
        card = applyKanjiSrsReview(card, { kanjiId: HITO, facet, rating: 'good' }, NOW).card;
      }
    }
    expect(derivedKanjiPhase(card)).toBe('adaptive');
    // the card's real FSRS due is in the future → nothing serves
    const future = buildKanjiSrsQueueWithCount([card], NOW, 50);
    expect(future.entries.length).toBe(0);
    expect(future.dueCount).toBe(0);
    // due → exactly ONE adaptive turn
    const due = buildKanjiSrsQueueWithCount([dueNow(card)], NOW, 50);
    expect(due.entries.length).toBe(1);
    expect(due.entries[0]!.reason).toBe('adaptive');
  });
});
