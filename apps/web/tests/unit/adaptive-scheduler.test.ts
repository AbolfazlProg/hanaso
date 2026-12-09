/**
 * ADAPTIVE REVIEW SCHEDULER (Issue #251) — the mission's §۶ MANDATORY
 * twelve scenarios, one dedicated `it` each, numbered س۱..س۱۲ exactly as
 * the owner wrote them. Pure scheduler + the InMemory store twin (no DB).
 *
 *   ۱  six valid facets → the initial 1..6 order (tier-major coverage)
 *   ۲  inactive/audio-less facets never enter Coverage (no fake card)
 *   ۳  refresh & logout/login mid-Coverage keeps the order (state ≠ session)
 *   ۴  Again → Relearning, handled sooner per real FSRS steps
 *   ۵  Hard registers (facetStats) and earns adaptive priority
 *   ۶  Good/Easy never unjustly drop history/schedules
 *   ۷  after Coverage ends the selection is truly adaptive (weakness band)
 *   ۸  a listening weakness gets more review in THAT skill
 *   ۹  multiple words → no consecutive same-word repeats (except Relearning)
 *   ۱۰ Review All and the category review share EXACTLY one logic
 *   ۱۱ counters = the real count of eligible+due facets (uncapped)
 *   ۱۲ no card/facet is lost forever on session exit
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyVocabSrsReview,
  buildVocabSrsQueue,
  createVocabSrsCard,
  VOCAB_SRS_FACETS,
  weaknessOf,
} from '@/modules/vocab-srs/scheduler';
import { InMemoryVocabSrsStore } from '@/modules/vocab-srs/store';
import { buildReviewAllQueue } from '@/modules/review/all-queue';
import { getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';

const NOW = new Date('2026-12-07T10:00:00.000Z');
const USER = 'u-adapt';
/** 40 days before NOW — grading here leaves every FSRS due in the past. */
const PAST = new Date(NOW.getTime() - 40 * 86_400_000);
const FAR = new Date(NOW.getTime() + 40 * 86_400_000);

/** voc-watashi has real independent audio (DD-119) → all six facets valid;
 *  voc-never-existed has none → speaking honestly excluded. */
const WORD = 'voc-watashi';

describe('ADAPTIVE-SCHEDULER — Issue #251 §۶: the twelve mandatory scenarios', () => {
  let store: InMemoryVocabSrsStore;

  beforeEach(() => {
    store = new InMemoryVocabSrsStore();
  });

  /* ---------------------------------------------------------- س۱ */

  it('س۱ — six valid facets → the initial order is exactly ۱..۶ (recognition → speaking, all coverage band)', async () => {
    await store.enroll(USER, [WORD], 'stn-fm01-02-vocab', NOW);
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(entries.map((e) => e.facet)).toEqual([...VOCAB_SRS_FACETS]); // the §۴ order
    expect(entries.every((e) => e.band === 'coverage')).toBe(true);
    expect(dueCount).toBe(6);
  });

  /* ---------------------------------------------------------- س۲ */

  it('س۲ — inactive (writing pref off) and audio-less (speaking) facets NEVER enter Coverage — no fake card, no fake count', async () => {
    await store.setWritingEnabled(USER, false, NOW);
    await store.enroll(USER, [WORD, 'voc-never-existed'], 'stn-x', NOW);
    const cards = await store.listCards(USER);
    const watashi = cards.find((c) => c.wordId === WORD)!;
    const noAudio = cards.find((c) => c.wordId === 'voc-never-existed')!;
    expect(watashi.facets.writing).toBeUndefined(); // pref off → not materialized
    expect(watashi.facets.speaking).toBeDefined(); // audio word → valid
    expect(noAudio.facets.speaking).toBeUndefined(); // no audio → honest exclusion
    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    const facets = entries.map((e) => `${e.wordId}:${e.facet}`);
    expect(facets).not.toContain(`${WORD}:writing`);
    expect(facets).not.toContain('voc-never-existed:speaking');
    expect(dueCount).toBe(5 + 4); // watashi minus writing; the audio-less word minus speaking AND writing
  });

  /* ---------------------------------------------------------- س۳ */

  it('س۳ — refresh and logout/login mid-Coverage: the remaining order is rebuilt deterministically from the persistent card state', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    // serve the first two coverage facets (a real Good submit)
    for (const facet of [VOCAB_SRS_FACETS[0], VOCAB_SRS_FACETS[1]]) {
      await store.submit(USER, { wordId: WORD, facet, rating: 'good', clientReviewId: `cr-${facet}` }, NOW);
    }
    // a page refresh / logout+login = a FRESH queue build over the same rows
    const first = await store.listDueQueue(USER, NOW, 50);
    const second = await store.listDueQueue(USER, NOW, 50);
    expect(second.map((e) => e.facet)).toEqual(first.map((e) => e.facet)); // pure rebuild
    expect(first.map((e) => e.facet)).toEqual(VOCAB_SRS_FACETS.slice(2)); // the two served left coverage
    // the pinned session: clear (logout) then re-ensure (login) → same order
    await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    await store.clearSession(USER);
    const session = await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    expect(session.queue.map((q) => q.facet)).toEqual(VOCAB_SRS_FACETS.slice(2));
  });

  /* ---------------------------------------------------------- س۴ */

  it('س۴ — Again → Relearning served EARLIER (steps band, minute-level due) while the untouched coverage cycle waits behind', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    const out = await store.submit(
      USER,
      { wordId: WORD, facet: 'recognition', rating: 'again', clientReviewId: 'cr-again' },
      NOW,
    );
    expect(out.stateAfter).toBe(1); // learning/relearning state — real FSRS steps
    expect(out.requeued).toBe(true); // due ≤ 45min → rides the SAME session
    const later = new Date(NOW.getTime() + 2 * 60_000);
    const queue = await store.listDueQueue(USER, later, 50);
    expect(queue[0]!.band).toBe('steps');
    expect(queue[0]!.wordId).toBe(WORD);
    expect(queue[0]!.facet).toBe('recognition');
    // the ungraded coverage facets still follow, in the canonical order
    expect(queue.slice(1).map((e) => e.facet)).toEqual(VOCAB_SRS_FACETS.slice(1));
    // and the FSRS due really is minute-level (Learning Steps), not days
    expect(new Date(queue[0]!.dueAt).getTime()).toBeLessThanOrEqual(later.getTime() + 60 * 60_000);
  });

  /* ---------------------------------------------------------- س۵ */

  it('س۵ — Hard registers on the facet (hardCount/hardStreak/lastRating) and earns MORE attention in the adaptive cycle', () => {
    let card = createVocabSrsCard(WORD, null, PAST, VOCAB_SRS_FACETS);
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'listening', rating: 'hard' }, PAST).card;
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'hard' },
      new Date(PAST.getTime() + 86_400_000),
    ).card;
    const perf = card.facetStats.listening!;
    expect(perf.hardCount).toBeGreaterThan(0);
    expect(perf.hardStreak).toBeGreaterThanOrEqual(1);
    expect(perf.lastRating).toBe('hard');
    expect(weaknessOf(card, 'listening')).toBeGreaterThan(0);
    // vs a strong facet graded Good — zero weakness, no synthetic score
    const strong = applyVocabSrsReview(card, { wordId: WORD, facet: 'recognition', rating: 'good' }, PAST).card;
    expect(weaknessOf(strong, 'recognition')).toBe(0);
  });

  /* ---------------------------------------------------------- س۶ */

  it('س۶ — Good/Easy advance the schedule but NEVER drop history or facets: revlog rows persist, all six facets stay, weakness stays honest', async () => {
    await store.enroll(USER, [WORD], 'stn-x', NOW);
    await store.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'cr-g' }, NOW);
    await store.submit(USER, { wordId: WORD, facet: 'listening', rating: 'easy', clientReviewId: 'cr-e' }, NOW);
    const history = await store.listCardHistory(USER, WORD);
    expect(history.map((r) => r.rating)).toEqual(['good', 'easy']); // nothing removed from history
    const card = (await store.listCards(USER)).find((c) => c.wordId === WORD)!;
    for (const facet of VOCAB_SRS_FACETS) {
      expect(card.facets[facet]).toBeDefined(); // the schedule survives — nothing dropped
    }
    const graded = card.facets['recognition']!;
    expect(graded.due.getTime()).toBeGreaterThan(NOW.getTime()); // FSRS moved it forward
    expect(card.facetStats.recognition!.covered).toBe(true);
    expect(weaknessOf(card, 'recognition')).toBe(0); // strength ≠ priority
    // not due now (honest absence), but the facet is NOT deleted — it returns
    const { entries } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(entries.some((e) => e.facet === 'recognition')).toBe(false);
    const far = FAR;
    const returned = await store.listDueQueueWithCount(USER, far, 50);
    expect(returned.entries.some((e) => e.facet === 'recognition')).toBe(true); // back at its FSRS due
  });

  /* ---------------------------------------------------------- س۷ */

  it('س۷ — after the last facet is covered the phase flips to adaptive: every due facet lands in the weakness-ordered adaptive band', () => {
    let card = createVocabSrsCard(WORD, null, PAST, VOCAB_SRS_FACETS);
    for (const facet of VOCAB_SRS_FACETS) {
      card = applyVocabSrsReview(card, { wordId: WORD, facet, rating: 'easy' }, PAST).card;
    }
    expect(card.phase).toBe('adaptive'); // phase derived from covered×valid
    const queue = buildVocabSrsQueue([card], NOW, 50);
    expect(queue.length).toBe(6);
    expect(queue.every((e) => e.band === 'adaptive')).toBe(true);
  });

  /* ---------------------------------------------------------- س۸ */

  it('س۸ — a LISTENING weakness gets more review in that skill: the weak listening facet ranks FIRST, the strong ones wait behind (never the reverse)', () => {
    let card = createVocabSrsCard(WORD, null, PAST, VOCAB_SRS_FACETS);
    for (const facet of VOCAB_SRS_FACETS) {
      card = applyVocabSrsReview(card, { wordId: WORD, facet, rating: 'easy' }, PAST).card; // covered, calm
    }
    // the listening weakness (two hard grades — review state stays, the
    // weakness counters accumulate: the ADAPTIVE band ordering signal)
    card = applyVocabSrsReview(card, { wordId: WORD, facet: 'listening', rating: 'hard' }, PAST).card;
    card = applyVocabSrsReview(
      card,
      { wordId: WORD, facet: 'listening', rating: 'hard' },
      new Date(PAST.getTime() + 86_400_000),
    ).card;
    const queue = buildVocabSrsQueue([card], NOW, 50);
    expect(queue[0]!.facet).toBe('listening'); // the weak skill first
    expect(queue[0]!.band).toBe('adaptive');
    // the strong skills still get their FSRS turn — just after, never before
    expect(queue[queue.length - 1]!.weakness).toBe(0);
    // and an OLD corrected weakness decays away (recent > old)
    let old = createVocabSrsCard(WORD, null, PAST, VOCAB_SRS_FACETS);
    old = applyVocabSrsReview(old, { wordId: WORD, facet: 'listening', rating: 'hard' }, PAST).card;
    old = applyVocabSrsReview(
      old,
      { wordId: WORD, facet: 'listening', rating: 'good' },
      new Date(PAST.getTime() + 2 * 86_400_000),
    ).card; // corrected 38 days ago — decayed away
    expect(weaknessOf(old, 'listening')).toBeLessThan(weaknessOf(card, 'listening'));
  });

  /* ---------------------------------------------------------- س۹ */

  it('س۹ — several words in the queue: no two consecutive same-word cards (tier-major interleave) — EXCEPT a due Relearning repeat', () => {
    const a = createVocabSrsCard('voc-a', null, PAST, VOCAB_SRS_FACETS);
    const b = createVocabSrsCard('voc-b', null, PAST, VOCAB_SRS_FACETS);
    const queue = buildVocabSrsQueue([a, b], NOW, 50);
    // tier-major: ALL of tier k (across words) before tier k+1 → interleave
    expect(queue.map((e) => e.facet)).toEqual(
      VOCAB_SRS_FACETS.flatMap((f) => [f, f]), // each tier serves BOTH words
    );
    expect(queue.slice(0, 2).map((e) => e.wordId)).toEqual(['voc-a', 'voc-b']); // recognition tier = both words
    for (let i = 1; i < queue.length; i += 1) {
      expect(queue[i]!.wordId).not.toBe(queue[i - 1]!.wordId); // never back-to-back
    }
    // the documented exception: a minute-level Relearning repeat rides the
    // steps band with a REAL reason (its due is now) — same word adjacent
    // there is the FSRS learning step, not an arbitrary streak.
    let relearn = a;
    relearn = applyVocabSrsReview(relearn, { wordId: 'voc-a', facet: 'recognition', rating: 'again' }, PAST).card;
    relearn = applyVocabSrsReview(relearn, { wordId: 'voc-a', facet: 'listening', rating: 'again' }, PAST).card;
    const stepped = buildVocabSrsQueue([relearn, b], NOW, 50);
    expect(stepped[0]!.band).toBe('steps');
    expect(stepped[0]!.wordId).toBe('voc-a');
    expect(stepped[1]!.band).toBe('steps'); // its own step pair, adjacent — with cause
    expect(stepped[1]!.wordId).toBe('voc-a');
    // while the coverage band behind them stays interleaved: a same-word
    // adjacency is legal ONLY in the exhausted tail (no other word left)
    const coveragePart = stepped.filter((e) => e.band === 'coverage');
    for (let i = 1; i < coveragePart.length; i += 1) {
      if (coveragePart[i]!.wordId === coveragePart[i - 1]!.wordId) {
        // the band had another word it could have interleave — must not happen
        expect(coveragePart.slice(i).every((e) => e.wordId === coveragePart[i]!.wordId)).toBe(true);
      }
    }
  });

  /* ---------------------------------------------------------- س۱۰ */

  it('س۱۰ — Review All and the category review run EXACTLY one logic: the vocab slice rides the same listDueQueue order, band for band', async () => {
    for (const s of [getKanaSrsStore(), getVocabSrsStore()]) {
      (s as unknown as { reset?: () => void }).reset?.();
    }
    const user = 'u-all-one-logic';
    await getKanaSrsStore().enroll(user, ['hira-a'], null, new Date(NOW.getTime() - 60_000));
    await getVocabSrsStore().enroll(user, [WORD, 'voc-daigaku'], 'stn-x', new Date(NOW.getTime() - 120_000));
    // the category session (its own review page) reads THIS order:
    const category = await getVocabSrsStore().listDueQueue(user, NOW, 50);
    // Review All reads the SAME store call and weaves the vocab slice in order
    const all = await buildReviewAllQueue(user, NOW, 50);
    const vocabSlice = all.filter((e) => e.kind === 'vocab');
    expect(vocabSlice.length).toBe(category.length);
    expect(vocabSlice.map((e) => `${e.id}:${e.slot}`)).toEqual(category.map((e) => `${e.wordId}:${e.facet}`)); // one scheduler, one order — coverage tier-major included
    expect(all.some((e) => e.kind === 'kana')).toBe(true); // woven with the other categories
  });

  /* ---------------------------------------------------------- س۱۱ */

  it('س۱۱ — the counter equals the REAL eligible+due facet count: uncapped, pref-audio-honest, queue-capped never counter-capped', async () => {
    await store.enroll(USER, [WORD, 'voc-never-existed'], 'stn-x', NOW);
    const full = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(full.dueCount).toBe(11); // 6 (audio word) + 5 (audio-less word)
    expect(full.entries.length).toBe(11);
    const capped = await store.listDueQueueWithCount(USER, NOW, 3);
    expect(capped.entries.length).toBe(3); // the deck is capped…
    expect(capped.dueCount).toBe(11); // …the counter never is
    // turning writing off shrinks BOTH the queue and the counter honestly
    await store.setWritingEnabled(USER, false, NOW);
    const off = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(off.dueCount).toBe(9);
    expect(off.entries.length).toBe(9);
  });

  /* ---------------------------------------------------------- س۱۲ */

  it('س۱۲ — exiting the session loses NOTHING: every unserved due facet returns in the fresh session, and graded facets come back at their FSRS due', async () => {
    await store.enroll(USER, [WORD, 'voc-daigaku'], 'stn-x', NOW);
    const session = await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    expect(session.queue.length).toBe(12);
    // serve two, then leave mid-session (logout / tab closed)
    await store.submit(USER, { wordId: WORD, facet: 'recognition', rating: 'good', clientReviewId: 'c1' }, NOW);
    await store.advanceSession(USER, NOW);
    await store.submit(
      USER,
      { wordId: 'voc-daigaku', facet: 'recognition', rating: 'good', clientReviewId: 'c2' },
      NOW,
    );
    await store.advanceSession(USER, NOW);
    await store.clearSession(USER);
    // a FRESH session rebuilds: the 10 unserved facets are all still there
    const rebuilt = await store.ensureSession(USER, () => store.listDueQueue(USER, NOW, 50), NOW);
    expect(rebuilt.queue.length).toBe(10);
    const served = new Set(['voc-watashi:recognition', 'voc-daigaku:recognition']);
    expect(rebuilt.queue.some((q) => served.has(`${q.wordId}:${q.facet}`))).toBe(false);
    expect(rebuilt.queue.every((q) => !served.has(`${q.wordId}:${q.facet}`))).toBe(true);
    // the two graded facets are NOT lost either — their FSRS due returns them
    const far = FAR;
    const future = await store.listDueQueueWithCount(USER, far, 50);
    for (const ref of served) {
      expect(future.entries.some((e) => `${e.wordId}:${e.facet}` === ref)).toBe(true);
    }
  });
});
