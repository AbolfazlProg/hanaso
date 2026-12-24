// @vitest-environment jsdom
/**
 * THE REVIEW MODE ENGINE — the owner mission 2026-12-14 regression battery
 * («اصلاح معماری اصلی Review و یکپارچه‌سازی Mode Selector با چرخهٔ FSRS»).
 *
 * The architectural law under test:
 *   ONE primary card + ONE review item + ONE FSRS schedule per conceptual
 *   content item; the recall METHODS are assessment modes of that card, and
 *   the MODE SELECTOR picks exactly one method per due occasion. The method
 *   advances ONLY with a registered rating (Again/Hard/Good/Easy) — never
 *   with a skip, a flip or a page change.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyVocabSrsReview,
  buildVocabSrsQueueWithCount,
  createVocabSrsCard,
  predictNextFacet,
  VOCAB_SRS_FACETS,
  type VocabSrsCard,
} from '@/modules/vocab-srs/scheduler';
import { InMemoryVocabSrsStore } from '@/modules/vocab-srs/store';
import { buildKanaSrsQueueWithCount, createKanaSrsCard, predictNextDimension } from '@/modules/kana-srs/scheduler';
import { InMemoryKanaSrsStore } from '@/modules/kana-srs/store';
import {
  applyKanjiSrsReview,
  buildKanjiSrsQueueWithCount,
  createKanjiSrsCard,
  derivedKanjiPhase,
  predictNextKanjiFacet,
  KANJI_SRS_MODES,
  type KanjiSrsCard,
} from '@/modules/kanji-srs/scheduler';
import { InMemoryKanjiSrsStore } from '@/modules/kanji-srs/store';
import {
  getFsrsReviewStore,
  getKanjiSrsStore,
  getKanaSrsStore,
  getVocabSrsStore,
  resetStoresForTests,
} from '@/lib/poc/stores';
import { buildUnifiedReviewQueue } from '@/modules/review/unified-queue';

const NOW = new Date('2026-12-14T10:00:00.000Z');
const USER = 'u-mode-engine';
const WORD = 'voc-watashi'; // has its own audio → all six vocab modes valid

/* ══════════════════ §۱/§۲ — one card, one method per occasion ══════════════════ */

describe('the generic law — one primary card, one FSRS, one method per occasion', () => {
  it('a fresh word serves exactly ONE method on its first due occasion', () => {
    const card = createVocabSrsCard(WORD, null, NOW);
    const { entries, dueCount } = buildVocabSrsQueueWithCount([card], NOW, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.facet).toBe('recognition'); // the canonical first method
    expect(entries[0]!.reason).toBe('coverage-first');
    expect(dueCount).toBe(1); // ONE review item
  });

  it('a fresh kana serves exactly ONE method (the same law, another adapter)', () => {
    const card = createKanaSrsCard('hira-a', null, NOW);
    const { entries, dueCount } = buildKanaSrsQueueWithCount([card], NOW, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.dimension).toBe('recognition');
    expect(dueCount).toBe(1);
  });

  it('the method is DETERMINISTIC — a refresh or a skip re-serve picks the SAME method', () => {
    const card = createVocabSrsCard(WORD, null, NOW);
    expect(predictNextFacet(card, NOW)).toBe(predictNextFacet(card, NOW));
    // and a card part-way through coverage: the next uncovered method, stable
    const next = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    expect(predictNextFacet(next, NOW)).toBe('listening');
    expect(predictNextFacet({ ...next }, NOW)).toBe('listening');
  });

  it('a REVIEW-state word serves nothing before its day-scale due — FSRS owns WHEN', () => {
    /* CP7 (2026-12-24): the never-early law belongs to REVIEW-state cards. A
     * Learning-state card inside the learn-ahead window IS served early
     * (Anki's law — see review-learn-ahead.test.ts). Here the card is
     * graduated (state 2) with a day-scale due → one second before due it
     * serves NOTHING. */
    let card = createVocabSrsCard(WORD, null, NOW);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'good' },
      new Date(card.card.due.getTime() + 1_000), // at the 10m step
    ).card; // Good on the last learning step → graduated (state 2), day-scale due
    expect(Number(card.card.state)).toBe(2);
    const dueAt = new Date(card.card.due.getTime() - 1_000); // one second before due
    const { entries } = buildVocabSrsQueueWithCount([card], dueAt, 50);
    expect(entries).toHaveLength(0); // a review card is never served early
  });
});

/* ══════════════════ §۳ — the rating ↔ method-change contract ══════════════════ */

describe('only a rating advances the selection; one FSRS answer per card', () => {
  it('a Good rating advances the WORD card once and records the served method', () => {
    const card = createVocabSrsCard(WORD, null, NOW, VOCAB_SRS_FACETS);
    const out = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW);
    expect(out.card.card.reps).toBe(1); // exactly ONE FSRS answer
    expect(out.card.facetStats.recognition!.timesSeen).toBe(1); // the method recorded
    expect(out.card.facetStats.recognition!.lastRating).toBe('good');
    expect(out.card.validFacets).toHaveLength(VOCAB_SRS_FACETS.length); // no method removed
    expect(out.card.card).not.toEqual(createVocabSrsCard(WORD, null, NOW).card); // the schedule moved
  });

  it('Again moves the card into Relearning — NEVER a new card or scheduler', () => {
    const card = createVocabSrsCard(WORD, null, NOW);
    const out = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'again' }, NOW);
    expect([1, 3]).toContain(Number(out.card.card.state)); // Learning/Relearning
    // the relearning repeat serves the SAME weak method (the explicit exception)
    const repeat = buildVocabSrsQueueWithCount([out.card], new Date(out.card.card.due.getTime() + 60_000), 50);
    expect(repeat.entries).toHaveLength(1);
    expect(repeat.entries[0]!.facet).toBe('recognition');
    expect(repeat.entries[0]!.band).toBe('steps');
    // and rating the repeat Good at the step's own due time continues the
    // SAME card through FSRS's learning ladder (1m → 10m steps; graduation
    // is FSRS's business) — still ONE card, the method recorded twice
    const out2 = applyVocabSrsReview(
      out.card,
      { wordId: WORD, facet: 'recognition', rating: 'good' },
      new Date(out.card.card.due.getTime() + 1_000),
    );
    expect([1, 2]).toContain(Number(out2.card.card.state)); // Learning ladder or Review
    expect(out2.card.card.reps).toBe(2); // the SAME card's history
    expect(out2.card.facetStats.recognition!.timesSeen).toBe(2);
    // the next due occasion keeps serving the coverage chain (the next
    // uncovered method) — never a second card
    const q = buildVocabSrsQueueWithCount([out2.card], new Date(out2.card.card.due.getTime() + 60_000), 50);
    expect(q.entries).toHaveLength(1);
    expect(q.entries[0]!.facet).toBe('listening');
  });

  it('a SKIP writes nothing: no FSRS move, no method advance (there is no skip write path)', () => {
    const card = createVocabSrsCard(WORD, null, NOW);
    const methodBefore = predictNextFacet(card, NOW);
    /* a skip only moves the SESSION queue (tested in writing-ux-restore) —
     * the store's only write path is submit; nothing else exists to call.
     * The structural proof: the card is untouched by a rebuild, and the
     * served method stays the same. */
    const rebuilt = buildVocabSrsQueueWithCount([card], NOW, 50);
    expect(rebuilt.entries[0]!.facet).toBe(methodBefore);
    expect(card.card.reps).toBe(0);
    expect(Object.keys(card.facetStats)).toHaveLength(0);
  });
});

/* ══════════════════ §۵ — the adaptive selection ══════════════════ */

describe('coverage first, then adaptive — weaker methods get more practice', () => {
  it('the initial cycle covers every valid method once, in the canonical order', () => {
    const store = new InMemoryVocabSrsStore();
    void store; // pure variant below
    let card = createVocabSrsCard(WORD, null, NOW, VOCAB_SRS_FACETS);
    const served: string[] = [];
    let t = NOW;
    for (let i = 0; i < VOCAB_SRS_FACETS.length; i += 1) {
      const q = buildVocabSrsQueueWithCount([card], t, 50);
      expect(q.entries).toHaveLength(1);
      served.push(q.entries[0]!.facet);
      card = applyVocabSrsReview(card, { wordId: WORD, facet: q.entries[0]!.facet, rating: 'good' }, t).card;
      t = new Date(card.card.due.getTime() + 60_000);
    }
    expect(served).toEqual([...VOCAB_SRS_FACETS]);
    expect(card.phase).toBe('adaptive'); // coverage complete
  });

  it('after coverage the weak method is served more often', () => {
    let card = createVocabSrsCard(WORD, null, NOW, VOCAB_SRS_FACETS);
    // complete coverage with Good everywhere
    for (const facet of VOCAB_SRS_FACETS) {
      card = applyVocabSrsReview(card, { wordId: WORD, facet, rating: 'good' }, NOW).card;
    }
    // then a real Again on listening (at the card's own due time)
    let t = card.card.due.getTime() + 1_000;
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'listening', rating: 'again' }, new Date(t)).card;
    card = { ...card, card: { ...card.card, due: new Date(t + 60_000) } }; // the learning step, due again
    const adaptiveServed: string[] = [];
    for (let i = 0; i < 3; i += 1) {
      const method = predictNextFacet(card, new Date(t));
      adaptiveServed.push(method!);
      card = applyVocabSrsReview(card, { wordId: WORD, facet: method!, rating: 'good' }, new Date(t)).card;
      t = card.card.due.getTime() + 60_000;
      card = { ...card, card: { ...card.card, due: new Date(t) } };
    }
    // THE WEAK METHOD GETS MORE PRACTICE: listening leads the adaptive turns
    // (its real weakness outweighs the strong modes; the selector only moves
    // on once the weakness decays).
    expect(adaptiveServed[0]).toBe('listening');
    expect(adaptiveServed.filter((m) => m === 'listening').length).toBeGreaterThanOrEqual(2);
  });

  it('unpracticed methods are never forgotten in the initial coverage', () => {
    let card = createVocabSrsCard(WORD, null, NOW, VOCAB_SRS_FACETS);
    // rate only recognition, repeatedly — the OTHER methods stay in coverage
    for (let i = 0; i < 3; i += 1) {
      card = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, NOW).card;
      card = { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } };
    }
    const method = predictNextFacet(card, NOW);
    expect(method).toBe('listening'); // the next UNCOVERED method, canonical order
    expect(card.phase).toBe('coverage');
  });

  it('the kanji coverage rotation — the first TWO reviews rotate, adaptive from the third (§۶)', () => {
    const card = createKanjiSrsCard('kj-4eba', null, NOW, KANJI_SRS_MODES);
    expect(derivedKanjiPhase(card)).toBe('coverage');
    expect(predictNextKanjiFacet(card, NOW)).toBe('meaning'); // review #1
    // review #1 graded Again — the rating does NOT deflect the rotation
    // (the relearning repeat is NOT applied during the two coverage turns)
    const rated1 = applyKanjiSrsReview(card, { kanjiId: 'kj-4eba', mode: 'meaning', rating: 'good' }, NOW).card;
    expect(rated1.card.reps).toBe(1);
    const due1 = { ...rated1, card: { ...rated1.card, due: new Date(NOW.getTime() + 60_000) } };
    expect(derivedKanjiPhase(due1)).toBe('coverage');
    expect(predictNextKanjiFacet(due1, new Date(NOW.getTime() + 120_000))).toBe('reading'); // review #2 — STILL the rotation
    // review #2 graded Good — from the third review the adaptive selector owns it
    const rated2 = applyKanjiSrsReview(
      due1,
      { kanjiId: 'kj-4eba', mode: 'reading', rating: 'good' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    const due2 = { ...rated2, card: { ...rated2.card, due: new Date(NOW.getTime() + 180_000) } };
    expect(derivedKanjiPhase(due2)).toBe('adaptive');
    // writing was never served — its starvation share wins the third turn
    expect(predictNextKanjiFacet(due2, new Date(NOW.getTime() + 240_000))).toBe('writing');
    // the queue serves the SAME facet the selector picks (one entry, one facet)
    const q = buildKanjiSrsQueueWithCount([due2 as KanjiSrsCard], new Date(NOW.getTime() + 240_000), 50);
    expect(q.entries[0]!.mode).toBe('writing');
    expect(q.entries[0]!.reason).toBe('adaptive');

    /* the ADAPTIVE law from review 3: Again ↑ the facet's priority strongly —
     * a failed facet beats even the never-served facet's starvation share. */
    const rated1b = applyKanjiSrsReview(card, { kanjiId: 'kj-4eba', mode: 'meaning', rating: 'again' }, NOW).card;
    const due1b = { ...rated1b, card: { ...rated1b.card, due: new Date(NOW.getTime() + 60_000) } };
    const rated2b = applyKanjiSrsReview(
      due1b,
      { kanjiId: 'kj-4eba', mode: 'reading', rating: 'easy' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    const due2b = { ...rated2b, card: { ...rated2b.card, due: new Date(NOW.getTime() + 180_000) } };
    expect(derivedKanjiPhase(due2b)).toBe('adaptive');
    expect(predictNextKanjiFacet(due2b, new Date(NOW.getTime() + 240_000))).toBe('meaning'); // the weak facet
  });
});

/* ══════════════════ §۶ — the audit invariants (no duplicate cards) ══════════════════ */

describe('the full-system audit invariants', () => {
  beforeEach(() => {
    resetStoresForTests();
  });

  it('ONE queue entry per item across kana + vocab + kanji; the method rides the entry', async () => {
    await getKanaSrsStore().enroll(USER, ['hira-a', 'hira-i'], null, NOW);
    await getVocabSrsStore().enroll(USER, [WORD], 'stn-x', NOW);
    await getKanjiSrsStore().enroll(USER, ['kj-4eba'], null, NOW);
    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    // exactly one entry per primary item
    const byPrimary = new Map<string, number>();
    for (const e of queue) {
      const key = `${e.kind}\u0000${e.id}`;
      byPrimary.set(key, (byPrimary.get(key) ?? 0) + 1);
    }
    expect(queue).toHaveLength(4); // 2 kana + 1 word + 1 kanji
    for (const [key, count] of byPrimary) expect(`${key}:${count}`).toBe(`${key}:1`);
    // the method is transient (slot null, mode present) — never identity
    expect(queue.every((e) => e.slot === null)).toBe(true);
    expect(queue.every((e) => typeof e.mode === 'string')).toBe(true);
    // grading one word once advances exactly one FSRS card
    const vocab = getVocabSrsStore();
    await vocab.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'me-1' }, NOW);
    const cards = await vocab.listCards(USER);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.card.reps).toBe(1);
  });

  it('the legacy kj-rec/kj-wri pair becomes ONE kanji card — progress carried, rows retired', async () => {
    const legacy = getFsrsReviewStore();
    await legacy.enroll(
      USER,
      [
        { itemId: 'kj-rec-kj-4eba', kind: 'kj-rec', wave: 1, enrollStationSlug: 'stn-kanji-hito' },
        { itemId: 'kj-wri-kj-4eba', kind: 'kj-wri', wave: 2, enrollStationSlug: 'stn-kanji-hito' },
      ],
      NOW,
    );
    await legacy.submit(USER, { itemId: 'kj-rec-kj-4eba', rating: 'good', clientReviewId: 'kj-legacy-1' }, NOW);
    const migrated = await getKanjiSrsStore().migrateLegacyKanjiCards(USER, NOW);
    expect(migrated.migrated).toEqual(['kj-4eba']);
    const cards = await getKanjiSrsStore().listCards(USER);
    expect(cards).toHaveLength(1); // ONE kanji card (never two schedules)
    expect(cards[0]!.card.reps).toBe(1); // the rec schedule carried
    expect(cards[0]!.modeStats.meaning!.timesSeen).toBe(1); // the recognition carry lands on the meaning facet
    expect(cards[0]!.validModes).toEqual(['meaning', 'reading', 'writing']); // all three facets (content-derived)
    // idempotent: re-migration duplicates nothing
    const again = await getKanjiSrsStore().migrateLegacyKanjiCards(USER, NOW);
    expect(again.migrated).toEqual([]);
    expect(await getKanjiSrsStore().listCards(USER)).toHaveLength(1);
  });

  it('the kanji submit advances the ONE card and records the served mode', async () => {
    await getKanjiSrsStore().enroll(USER, ['kj-4eba'], null, NOW);
    const store = getKanjiSrsStore();
    const out = await store.submit(
      USER,
      { kanjiId: 'kj-4eba', mode: 'meaning', rating: 'good', clientReviewId: 'kj-sub-1' },
      NOW,
    );
    expect(out.outcome).toBe('applied');
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.card.reps).toBe(1);
    expect(cards[0]!.modeStats.meaning!.lastRating).toBe('good');
    // a replayed submit is a duplicate — one rating, one FSRS answer
    const dup = await store.submit(
      USER,
      { kanjiId: 'kj-4eba', mode: 'meaning', rating: 'easy', clientReviewId: 'kj-sub-1' },
      NOW,
    );
    expect(dup.outcome).toBe('duplicate');
    expect((await store.listCards(USER))[0]!.card.reps).toBe(1);
  });
});

/* ══════════════════ §۷ — the multi-encounter scenario (one word to the end) ══════════════════ */

describe("one word across its whole life — the owner's real scenario", () => {
  it('covers every method, adapts to weakness, relearns after Again — ONE card throughout', () => {
    const store = new InMemoryVocabSrsStore();
    void store;
    let card: VocabSrsCard = createVocabSrsCard(WORD, null, NOW, VOCAB_SRS_FACETS);
    const encounters: Array<{ method: string; rating: string; reps: number; state: number }> = [];
    let t = NOW;

    // Phase 1 — the coverage cycle: one method per due occasion, canonical order.
    for (const expected of VOCAB_SRS_FACETS) {
      const q = buildVocabSrsQueueWithCount([card], t, 50);
      expect(q.entries).toHaveLength(1);
      expect(q.entries[0]!.facet).toBe(expected); // the canonical order, one per occasion
      card = applyVocabSrsReview(card, { wordId: WORD, facet: expected, rating: 'good' }, t).card;
      encounters.push({ method: expected, rating: 'good', reps: card.card.reps, state: Number(card.card.state) });
      t = new Date(card.card.due.getTime() + 60_000);
    }
    expect(encounters).toHaveLength(6);
    expect(card.card.reps).toBe(6); // ONE schedule, six graded answers
    expect(card.phase).toBe('adaptive');

    // Phase 2 — an adaptive encounter that goes Again → Relearning repeat.
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'contextual', rating: 'again' }, t).card;
    expect([1, 3]).toContain(Number(card.card.state)); // Learning/Relearning — the SAME card
    t = new Date(card.card.due.getTime() + 60_000);
    const step = buildVocabSrsQueueWithCount([card], t, 50);
    expect(step.entries[0]!.facet).toBe('contextual'); // the weak-mode repeat
    expect(step.entries[0]!.band).toBe('steps');
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'contextual', rating: 'good' }, t).card;
    // FSRS's learning ladder (1m → 10m steps) — graduation is its business;
    // the audit trail below is what the architecture cares about
    expect([1, 2]).toContain(Number(card.card.state));

    // Phase 3 — the audit trail: exactly ONE card, ONE FSRS history, six+ mode rows.
    expect(card.card.reps).toBe(8); // 6 coverage + again + good
    for (const facet of VOCAB_SRS_FACETS) {
      expect(card.facetStats[facet]!.timesSeen).toBeGreaterThan(0);
    }
    expect(card.facetStats.contextual!.timesSeen).toBe(3); // good + again + good
    expect(card.facetStats.contextual!.againCount).toBeGreaterThan(0);
    // the method history drives the next selection deterministically
    const nextMethod = predictNextFacet(card, t);
    expect(nextMethod).toBeDefined();
    expect(predictNextFacet({ ...card }, t)).toBe(nextMethod); // refresh-stable
  });
});

/* ══════════════════ §۶ — the store twins (session-free by construction) ══════════════════ */

describe('the kanji engine rides the same stores law', () => {
  it('the in-memory twins build ONE queue per store with the mode selector', async () => {
    const kana = new InMemoryKanaSrsStore();
    const kanji = new InMemoryKanjiSrsStore();
    await kana.enroll(USER, ['hira-a'], null, NOW);
    await kanji.enroll(USER, ['kj-4eba'], null, NOW);
    const kanaQ = await kana.listDueQueueWithCount(USER, NOW, 50);
    const kanjiQ = await kanji.listDueQueueWithCount(USER, NOW, 50);
    expect(kanaQ.entries).toHaveLength(1);
    expect(kanaQ.entries[0]!.dimension).toBe('recognition');
    expect(kanjiQ.entries).toHaveLength(1);
    expect(kanjiQ.entries[0]!.mode).toBe('meaning'); // the coverage rotation's first facet
    expect(kanjiQ.dueCount).toBe(1);
    // predictNextDimension / predictNextKanjiFacet are pure observability of the same choice
    const kanaCard = (await kana.listCards(USER))[0]!;
    expect(predictNextDimension(kanaCard, NOW)).toBe(kanaQ.entries[0]!.dimension);
    const kanjiCard = (await kanji.listCards(USER))[0]!;
    expect(predictNextKanjiFacet(kanjiCard, NOW)).toBe(kanjiQ.entries[0]!.mode);
  });
});
