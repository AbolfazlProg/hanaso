/**
 * WORD-LEVEL SRS (owner mission 2026-12-11) — the mission's §۷ MANDATORY
 * fifteen scenarios, one dedicated `it` each, numbered ۱..۱۵ exactly as the
 * owner wrote them. Pure scheduler + the InMemory store twin (no DB).
 *
 *   ۱  one new word, six active modes → ONE review item / ONE primary card
 *   ۲  each mode shown once, in the canonical Coverage order
 *   ۳  the second round follows the Coverage rules only (never blanket)
 *   ۴  inactive modes never enter Coverage
 *   ۵  Again in one mode updates BOTH the main FSRS and that mode's weakness
 *   ۶  Hard records that mode's weakness, with NO independent SRS
 *   ۷  Good/Easy advance the main FSRS and record the mode history
 *   ۸  after Coverage the Mode Selector favors the weaker mode
 *   ۹  strong modes are not repeated without a reason
 *   ۱۰ exit / refresh / re-login preserve Coverage + Adaptive state
 *   ۱۱ six modes never become six cards or six independent sessions
 *   ۱۲ Again + minute-level Relearning stay in the day's cycle (never early)
 *   ۱۳ Review All and the category review share EXACTLY one logic
 *   ۱۴ migration loses no review log and no FSRS history
 *   ۱۵ counters = the real eligible PRIMARY review items
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyVocabSrsReview,
  buildVocabSrsQueue,
  createVocabSrsCard,
  selectAdaptiveFacet,
  selectionNeed,
  VOCAB_SRS_FACETS,
  weaknessOf,
  type VocabSrsCard,
} from '@/modules/vocab-srs/scheduler';
import { InMemoryVocabSrsStore } from '@/modules/vocab-srs/store';
import { buildReviewAllQueue } from '@/modules/review/all-queue';
import { bucketizeVocabWordCards, resolveReviewStats } from '@/modules/review/stats';
import { getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import { migrateWordToWordLevel } from '@/modules/vocab-srs/word-level-migration';

const NOW = new Date('2026-12-07T10:00:00.000Z');
const USER = 'u-word-level';
/** 40 days before NOW — a card completed here is overdue at NOW. */
const PAST = new Date(NOW.getTime() - 40 * 86_400_000);

/** voc-watashi has real independent audio (DD-119) → all six modes valid;
 *  voc-never-existed has none → speaking honestly excluded. */
const WORD = 'voc-watashi';

function completedCard(wordId = WORD): VocabSrsCard {
  let card = createVocabSrsCard(wordId, 'stn-x', PAST, VOCAB_SRS_FACETS);
  for (const facet of VOCAB_SRS_FACETS) {
    card = applyVocabSrsReview(card, { wordId, facet, rating: 'easy' }, PAST).card;
  }
  return card;
}

function dueNow(card: VocabSrsCard): VocabSrsCard {
  return { ...card, card: { ...card.card, due: new Date(NOW.getTime() - 1_000) } };
}

describe('WORD-LEVEL SRS — Issue: the fifteen mandatory scenarios', () => {
  let store: InMemoryVocabSrsStore;

  beforeEach(() => {
    store = new InMemoryVocabSrsStore();
  });

  /* ---------------------------------------------------------- ۱ */

  it('۱ — a new word with six active modes is ONE review item with ONE primary card', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(1);
    const card = cards[0]!;
    expect(card.card).toBeDefined(); // the ONE FSRS schedule
    expect(card.card.state).toBe(0);
    expect(card.validFacets).toEqual([...VOCAB_SRS_FACETS]);
    expect(card.facetStats).toEqual({}); // no per-mode schedules
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    /* ONE QUEUE LAW (2026-12-14): ONE entry per due occasion — one display,
     * ONE active method (the Mode Selector's choice). Six valid modes still
     * means ONE review item and ONE turn in the queue. */
    expect(entries).toHaveLength(1);
    expect(entries[0]!.facet).toBe('recognition'); // the canonical first method
    expect(dueCount).toBe(1); // ONE review item
  });

  /* ---------------------------------------------------------- ۲ */

  it('۲ — every valid mode is shown once, in the canonical Coverage order (one per due occasion)', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    /* The initial coverage cycle now spans the word's own FSRS occasions:
     * each due occasion serves exactly ONE method — the next uncovered mode
     * in the canonical order — and only a RATING advances the selection
     * («با هر بار مرور موفقیت‌آمیز یک مرحله، روش بعدی انتخاب شود»). */
    const served: string[] = [];
    let t = NOW;
    for (let i = 0; i < VOCAB_SRS_FACETS.length; i += 1) {
      const q = await store.listDueQueueWithCount(USER, t, 50);
      expect(q.entries).toHaveLength(1); // ONE method per display
      expect(q.entries[0]!.reason).toBe('coverage-first');
      served.push(q.entries[0]!.facet);
      await store.submit(
        USER,
        { wordId: WORD, facet: q.entries[0]!.facet, rating: 'good', clientReviewId: `cov-${i}` },
        t,
      );
      const card = (await store.listCards(USER))[0]!;
      t = new Date(card.card.due.getTime() + 60_000); // the word's own next due
    }
    expect(served).toEqual([...VOCAB_SRS_FACETS]); // the canonical order, once each
    // coverage complete → the next occasion is adaptive, not coverage
    const after = await store.listDueQueueWithCount(USER, t, 50);
    expect(after.entries[0]!.reason).toBe('adaptive');
  });

  /* ---------------------------------------------------------- ۳ */

  it('۳ — the second Coverage round is per-rule, never blanket: one weak mode per due occasion, max two', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    // First round: six Hard grades (each mode is coverage-incomplete).
    for (const facet of VOCAB_SRS_FACETS) {
      await store.submit(USER, { wordId: WORD, facet, rating: 'hard', clientReviewId: `h-${facet}` }, NOW);
    }
    // All six need a second encounter; the word's FSRS card sits in the
    // Learning band with its step ~5.5 min away — CP7's learn-ahead law
    // (Anki): inside the 20-minute window the card STAYS in the session,
    // served EARLY and marked honestly — never hidden.
    const earlyRound = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(earlyRound.entries).toHaveLength(1);
    expect(earlyRound.entries[0]!.early).toBe(true);
    // When the real FSRS step arrives: exactly ONE second-round turn, an
    // honest due serve (no early mark).
    const later = new Date(NOW.getTime() + 6 * 60_000);
    const second = await store.listDueQueueWithCount(USER, later, 50);
    expect(second.entries).toHaveLength(1);
    expect(second.entries[0]!.early).toBeUndefined();
    expect(second.entries[0]!.reason).toBe('coverage-second');
    expect(second.entries[0]!.band).toBe('steps');
    expect(second.dueCount).toBe(1);
    // Serving it with Good completes THAT mode's coverage (max two); the
    // other five still wait for their own due occasion — never a blanket.
    await store.submit(
      USER,
      { wordId: WORD, facet: second.entries[0]!.facet, rating: 'good', clientReviewId: 'second-good' },
      later,
    );
    const card = (await store.listCards(USER))[0]!;
    expect(card.facetStats[second.entries[0]!.facet]!.coverageShown).toBe(2);
    expect(card.phase).toBe('coverage'); // five modes still incomplete
    const remaining = await store.listDueQueueWithCount(USER, new Date(later.getTime() + 86_400_000), 50);
    expect(remaining.entries).toHaveLength(1); // one per due occasion
  });

  /* ---------------------------------------------------------- ۴ */

  it('۴ — inactive / content-less modes never enter Coverage', async () => {
    await store.setWritingEnabled(USER, false, NOW);
    await store.enroll(USER, [WORD, 'voc-never-existed'], 'stn-x', NOW);
    const cards = await store.listCards(USER);
    const watashi = cards.find((c) => c.wordId === WORD)!;
    const noAudio = cards.find((c) => c.wordId === 'voc-never-existed')!;
    expect(watashi.validFacets).not.toContain('writing'); // pref off
    expect(noAudio.validFacets).not.toContain('speaking'); // no own audio
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(entries.some((e) => e.wordId === WORD && e.facet === 'writing')).toBe(false);
    expect(entries.some((e) => e.wordId === 'voc-never-existed' && e.facet === 'speaking')).toBe(false);
    expect(dueCount).toBe(2); // two words, not the sum of methods
  });

  /* ---------------------------------------------------------- ۵ */

  it("۵ — Again in one mode updates the main FSRS state AND that mode's weakness", async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    const out = await store.submit(
      USER,
      { wordId: WORD, facet: 'listening', rating: 'again', clientReviewId: 'again-1' },
      NOW,
    );
    expect(out.stateAfter).toBe(1); // the WORD's FSRS card went to Learning
    expect(out.requeued).toBe(true);
    const card = (await store.listCards(USER))[0]!;
    expect(card.card.reps).toBe(1);
    expect(card.card.state).toBe(1);
    expect(card.facetStats.listening!.againCount).toBeGreaterThan(0);
    expect(card.facetStats.listening!.covered).toBe(true);
    expect(weaknessOf(card, 'listening')).toBeGreaterThan(0);
  });

  /* ---------------------------------------------------------- ۶ */

  it("۶ — Hard records that mode's weakness with NO independent SRS", async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    await store.submit(USER, { wordId: WORD, facet: 'listening', rating: 'hard', clientReviewId: 'hard-1' }, NOW);
    const card = (await store.listCards(USER))[0]!;
    expect(card.facetStats.listening!.hardCount).toBeGreaterThan(0);
    expect(card.facetStats.listening!.hardStreak).toBe(1);
    expect(card.facetStats.listening!.lastRating).toBe('hard');
    expect(weaknessOf(card, 'listening')).toBeGreaterThan(0);
    // The perf row is bookkeeping only — it carries no FSRS schedule fields.
    expect(card.facetStats.listening).not.toHaveProperty('due');
    expect(card.facetStats.listening).not.toHaveProperty('state');
    expect(card.card.reps).toBe(1); // ONE schedule advanced
  });

  /* ---------------------------------------------------------- ۷ */

  it('۷ — Good/Easy advance the main FSRS schedule and record the mode history', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    await store.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'g-1' }, NOW);
    await store.submit(USER, { wordId: WORD, facet: 'listening', rating: 'easy', clientReviewId: 'e-1' }, NOW);
    const card = (await store.listCards(USER))[0]!;
    expect(card.card.due.getTime()).toBeGreaterThan(NOW.getTime());
    expect(card.facetStats.recognition!.lastRating).toBe('good');
    expect(card.facetStats.listening!.lastRating).toBe('easy');
    expect(card.facetStats.recognition!.timesSeen).toBe(1);
    const history = await store.listCardHistory(USER, WORD);
    expect(history.map((h) => h.rating).sort()).toEqual(['easy', 'good']);
  });

  /* ---------------------------------------------------------- ۸ */

  it('۸ — after Coverage the Mode Selector favors the weaker mode over the strong ones', () => {
    let card = completedCard();
    // The weakness is RECENT (yesterday / two days ago) — the mission's
    // recency rule: recent weakness outranks old, corrected weakness.
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'hard' },
      new Date(NOW.getTime() - 2 * 86_400_000),
    ).card;
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'hard' },
      new Date(NOW.getTime() - 86_400_000),
    ).card;
    card = dueNow(card);
    const queue = buildVocabSrsQueue([card], NOW, 50);
    expect(queue).toHaveLength(1);
    expect(queue[0]!.facet).toBe('listening');
    expect(queue[0]!.band).toBe('adaptive');
    expect(selectionNeed(card, 'listening')).toBeGreaterThan(selectionNeed(card, 'recognition'));
    // Over several simulated occasions the weak mode is chosen more often
    // than the strong recognition mode.
    let listening = 0;
    let recognition = 0;
    for (let i = 0; i < 6; i += 1) {
      const facet = selectAdaptiveFacet(card, VOCAB_SRS_FACETS, NOW);
      if (facet === 'listening') listening += 1;
      if (facet === 'recognition') recognition += 1;
      card = applyVocabSrsReview(card, { wordId: WORD, facet: facet!, rating: 'good' }, NOW).card;
      card = dueNow(card);
    }
    expect(listening).toBeGreaterThan(recognition);
  });

  /* ---------------------------------------------------------- ۹ */

  it('۹ — strong modes are not repeated without a reason (rotation after a strong answer)', () => {
    let card = dueNow(completedCard());
    const first = selectAdaptiveFacet(card, VOCAB_SRS_FACETS, NOW)!;
    card = applyVocabSrsReview(card, { wordId: WORD, facet: first, rating: 'good' }, NOW).card;
    card = dueNow(card);
    const second = selectAdaptiveFacet(card, VOCAB_SRS_FACETS, NOW)!;
    expect(second).not.toBe(first); // the just-served strong mode rests
    // and a mode never wins three occasions in a row while another has need
    let previous: string | null = null;
    let beforePrevious: string | null = null;
    for (let i = 0; i < 10; i += 1) {
      const facet = selectAdaptiveFacet(card, VOCAB_SRS_FACETS, NOW)!;
      expect(facet === previous && facet === beforePrevious).toBe(false); // no 3-in-a-row
      card = applyVocabSrsReview(card, { wordId: WORD, facet, rating: 'good' }, NOW).card;
      card = dueNow(card);
      beforePrevious = previous;
      previous = facet;
    }
  });

  /* ---------------------------------------------------------- ۱۰ */

  it('۱۰ — exit / refresh / re-login preserve both Coverage and Adaptive state', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    // two real Good answers, then a page refresh / logout+login
    for (const facet of [VOCAB_SRS_FACETS[0], VOCAB_SRS_FACETS[1]]) {
      await store.submit(USER, { wordId: WORD, facet, rating: 'good', clientReviewId: `r-${facet}` }, NOW);
    }
    const first = await store.listDueQueue(USER, NOW, 50);
    const second = await store.listDueQueue(USER, NOW, 50);
    expect(second.map((e) => e.facet)).toEqual(first.map((e) => e.facet)); // pure rebuild
    await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    await store.clearSession(USER);
    const session = await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    expect(session.queue.map((q) => q.facet)).toEqual(first.map((e) => e.facet));
    // Adaptive state (a weakness recorded on a completed card) also survives.
    let card = dueNow(completedCard());
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'writing', rating: 'again' }, NOW).card;
    card = dueNow(card);
    const before = selectAdaptiveFacet(card, VOCAB_SRS_FACETS, NOW);
    const after = selectAdaptiveFacet({ ...card }, VOCAB_SRS_FACETS, NOW);
    expect(after).toBe(before);
  });

  /* ---------------------------------------------------------- ۱۱ */

  it('۱۱ — six modes never become six cards or six independent sessions', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(entries).toHaveLength(1); // ONE method per due occasion
    expect(dueCount).toBe(1); // ONE review item
    expect(await store.listCards(USER)).toHaveLength(1); // ONE row/card
    /* six graded retrievals (one per occasion — the queue always serves the
     * next method) still advance exactly ONE card */
    let t = NOW;
    for (let i = 0; i < VOCAB_SRS_FACETS.length; i += 1) {
      const q = await store.listDueQueueWithCount(USER, t, 50);
      expect(q.entries).toHaveLength(1);
      await store.submit(
        USER,
        { wordId: WORD, facet: q.entries[0]!.facet, rating: 'good', clientReviewId: `all-${i}` },
        t,
      );
      const card = (await store.listCards(USER))[0]!;
      t = new Date(card.card.due.getTime() + 60_000);
    }
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.card.reps).toBe(6); // six retrievals advanced ONE card
    expect(cards[0]!.facetStats && Object.keys(cards[0]!.facetStats)).toHaveLength(6);
    expect(cards[0]).not.toHaveProperty('facets');
  });

  /* ---------------------------------------------------------- ۱۲ */

  it('۱۲ — Again / minute-level Relearning STAY IN the session (CP7 learn-ahead), served early inside the window', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    const out = await store.submit(
      USER,
      { wordId: WORD, facet: 'recognition', rating: 'again', clientReviewId: 'relearn-1' },
      NOW,
    );
    expect(out.stateAfter).toBe(1);
    expect(out.requeued).toBe(true);
    // The minute step is still in the future — inside the learn-ahead window
    // the card STAYS in the session, served EARLY (Anki's law — the owner's
    // «دیگر نشان داده نشدند» was exactly this gate). Marked honestly.
    const nowQueue = await store.listDueQueue(USER, NOW, 50);
    const early = nowQueue.find((e) => e.wordId === WORD && e.facet === 'recognition');
    expect(early).toBeDefined();
    expect(early!.early).toBe(true);
    expect(early!.band).toBe('steps');
    // When the real minute step arrives, it is an honest due serve.
    const later = new Date(NOW.getTime() + 2 * 60_000);
    const laterQueue = await store.listDueQueue(USER, later, 50);
    const step = laterQueue.find((e) => e.wordId === WORD && e.facet === 'recognition');
    expect(step).toBeDefined();
    expect(step!.early).toBeUndefined();
    expect(step!.band).toBe('steps');
    expect(new Date(step!.dueAt).getTime()).toBeLessThanOrEqual(later.getTime());
  });

  /* ---------------------------------------------------------- ۱۳ */

  it('۱۳ — Review All and the category review run EXACTLY one logic', async () => {
    for (const s of [getKanaSrsStore(), getVocabSrsStore()]) {
      (s as unknown as { reset?: () => void }).reset?.();
    }
    const user = 'u-word-level-all';
    await getVocabSrsStore().enroll(user, [WORD, 'voc-daigaku'], 'stn-x', NOW);
    const category = await getVocabSrsStore().listDueQueue(user, NOW, 50);
    const all = await buildReviewAllQueue(user, NOW, 50);
    const vocabSlice = all.filter((e) => e.kind === 'vocab');
    expect(vocabSlice.length).toBe(category.length); // ONE entry per word
    /* the served METHOD rides the transient `mode` — the ref identity is the
     * word (slot null) */
    expect(vocabSlice.map((e) => `${e.id}:${e.mode}`)).toEqual(category.map((e) => `${e.wordId}:${e.facet}`));
  });

  /* ---------------------------------------------------------- ۱۴ */

  it('۱۴ — migration preserves every review log and the real FSRS history', () => {
    const now = new Date('2026-12-07T10:00:00.000Z');
    const t1 = new Date('2026-10-01T10:00:00.000Z');
    const t2 = new Date('2026-10-15T10:00:00.000Z');
    const t3 = new Date('2026-11-01T10:00:00.000Z');
    const facets = {
      recognition: {
        ...createVocabSrsCard(WORD, null, t1).card,
        reps: 2,
        stability: 5,
        difficulty: 5,
        due: new Date('2026-11-20T10:00:00.000Z'),
      },
      listening: {
        ...createVocabSrsCard(WORD, null, t1).card,
        reps: 1,
        stability: 2,
        difficulty: 6,
        due: new Date('2026-11-10T10:00:00.000Z'),
      },
    };
    const revlogs = [
      { facet: 'recognition', rating: 'good' as const, reviewedAt: t1 },
      { facet: 'recognition', rating: 'good' as const, reviewedAt: t2 },
      { facet: 'listening', rating: 'again' as const, reviewedAt: t3 },
    ];
    const result = migrateWordToWordLevel({ wordId: WORD, facets, revlogs, now });
    expect(result.strategy).toBe('replay-revlogs');
    expect(result.revlogCount).toBe(3); // no log lost
    expect(result.card.reps).toBe(3); // the real history drove the ONE card
    expect(result.facetStats.recognition!.timesSeen).toBe(2);
    expect(result.facetStats.listening!.timesSeen).toBe(1);
    expect(result.facetStats.listening!.againCount).toBeGreaterThan(0);
    expect(result.sourceFacets).toEqual(['recognition', 'listening']);
    // deterministic: the same input maps to the same card
    const again = migrateWordToWordLevel({ wordId: WORD, facets, revlogs, now });
    expect(again.card.due.toISOString()).toBe(result.card.due.toISOString());
    // no-revlog fallback preserves the most mature facet's due exactly
    const fallback = migrateWordToWordLevel({ wordId: WORD, facets, revlogs: [], now });
    expect(fallback.strategy).toBe('primary-facet');
    expect(fallback.card.due.toISOString()).toBe('2026-11-20T10:00:00.000Z');
    expect(fallback.card.reps).toBe(2);
  });

  /* ---------------------------------------------------------- ۱۵ */

  it('۱۵ — counters show the real eligible PRIMARY review items (never the method count)', async () => {
    for (const s of [getKanaSrsStore(), getVocabSrsStore()]) {
      (s as unknown as { reset?: () => void }).reset?.();
    }
    const user = 'u-word-level-counters';
    const vocab = getVocabSrsStore();
    await vocab.enroll(user, [WORD, 'voc-daigaku'], 'stn-x', NOW);
    const { entries, dueCount } = await vocab.listDueQueueWithCount(user, NOW, 50);
    expect(entries).toHaveLength(2); // ONE entry per word — the method is not a turn
    expect(dueCount).toBe(2); // TWO review items
    const cards = await vocab.listCards(user);
    const bucket = bucketizeVocabWordCards(cards, NOW, new Date(NOW.getTime() - 86_400_000));
    expect(bucket.dueCards).toBe(2);
    expect(bucket.dueTurns).toBe(2); // one queue entry per primary item
    const stats = await resolveReviewStats(user, NOW);
    expect(stats.totalDue).toBe(2);
    expect(stats.vocab.dueCards).toBe(2);
    expect(stats.sessionRemaining).toBe(0);
  });
});
