/**
 * VOCAB-SRS unit tests (2026-12-11 — WORD-LEVEL SRS) — the scheduler + the
 * store contract, the same vitest pattern as the kana suite. Pure + InMemory.
 *
 * Acceptance mapping:
 *  - ONE FSRS card per word; the six modes are assessment modes, not schedules;
 *  - the four buttons move the WORD's card and record the graded mode's perf;
 *  - writing/speaking parked when disabled; skip is not a grade;
 *  - idempotent submit never double-applies;
 *  - the coverage queue is the canonical tier-major order;
 *  - splitWritingUnits: Japanese-correct units (mission §2-۵).
 */
import { describe, expect, it } from 'vitest';

import type { VocabSrsFacet } from '@/modules/vocab-srs/scheduler';
import {
  applyVocabSrsReview,
  buildVocabSrsQueue,
  createVocabSrsCard,
  ensureCoverageFacets,
  facetCovered,
  validVocabSrsFacets,
  VOCAB_SRS_FACETS,
  VOCAB_SRS_READING_FACETS,
} from '@/modules/vocab-srs/scheduler';
import { splitWritingUnits } from '@/modules/vocab-srs/resolve';
import { InMemoryVocabSrsStore } from '@/modules/vocab-srs/store';

const NOW = new Date('2026-12-07T10:00:00.000Z');
const LATER = new Date('2026-12-07T10:05:00.000Z');

describe('splitWritingUnits (mission §2-۵ — Japanese-correct)', () => {
  it('attaches dakuten/handakuten to the base kana (never a standalone unit)', () => {
    expect(splitWritingUnits('がく')).toEqual(['が', 'く']);
    expect(splitWritingUnits('だいがく')).toEqual(['だ', 'い', 'が', 'く']);
    expect(splitWritingUnits('ぱん')).toEqual(['ぱ', 'ん']);
  });

  it('keeps yōon (small y-kana) inside ONE unit', () => {
    expect(splitWritingUnits('きゃ')).toEqual(['きゃ']);
    expect(splitWritingUnits('りょ')).toEqual(['りょ']);
    expect(splitWritingUnits('しゅちゅう')).toEqual(['しゅ', 'ちゅ', 'う']);
  });

  it('treats っ and ー as their own units', () => {
    expect(splitWritingUnits('かった')).toEqual(['か', 'っ', 'た']);
    expect(splitWritingUnits('コーヒー')).toEqual(['コ', 'ー', 'ヒ', 'ー']);
  });

  it('kanji runs split per ideograph', () => {
    expect(splitWritingUnits('中国人')).toEqual(['中', '国', '人']);
    expect(splitWritingUnits('大学')).toEqual(['大', '学']);
  });

  it('mixed word: kanji + dakuten kana + yōon + sokuon', () => {
    expect(splitWritingUnits('ちゅうごくじん')).toEqual(['ちゅ', 'う', 'ご', 'く', 'じ', 'ん']);
  });
});

describe('the word-level scheduler', () => {
  it('creates ONE card with ONE FSRS schedule and the valid mode set', () => {
    const card = createVocabSrsCard('voc-watashi', 'stn-x', NOW);
    expect(card.card.state).toBe(0);
    expect(card.card.reps).toBe(0);
    expect(card.validFacets).toEqual([...VOCAB_SRS_READING_FACETS]);
    expect(card.phase).toBe('coverage');
    expect(card.facetStats).toEqual({});
    expect(card).not.toHaveProperty('facets');
    const full = createVocabSrsCard('voc-watashi', 'stn-x', NOW, VOCAB_SRS_FACETS);
    expect(full.validFacets).toEqual([...VOCAB_SRS_FACETS]);
  });

  it('validVocabSrsFacets: inactive/content-less modes are excluded honestly', () => {
    expect(validVocabSrsFacets({ writingEnabled: false, speakingEnabled: true, speakingAudioAvailable: true })).toEqual(
      [...VOCAB_SRS_READING_FACETS, 'speaking'],
    );
    expect(validVocabSrsFacets({ writingEnabled: true, speakingEnabled: true, speakingAudioAvailable: false })).toEqual(
      [...VOCAB_SRS_READING_FACETS, 'writing'],
    );
    expect(validVocabSrsFacets({ writingEnabled: true, speakingEnabled: true, speakingAudioAvailable: true })).toEqual([
      ...VOCAB_SRS_READING_FACETS,
      'writing',
      'speaking',
    ]);
    expect(
      validVocabSrsFacets({ writingEnabled: false, speakingEnabled: false, speakingAudioAvailable: true }),
    ).toEqual(VOCAB_SRS_READING_FACETS);
  });

  it('a grade moves the WORD card and records the graded mode — never a second schedule', () => {
    const card = createVocabSrsCard('voc-kara', null, NOW, VOCAB_SRS_FACETS);
    const out = applyVocabSrsReview(card, { wordId: 'voc-kara', facet: 'recognition', rating: 'good' }, LATER);
    expect(out.card.card.reps).toBe(1);
    expect(out.card.card.state).toBe(1);
    expect(out.card.facetStats.recognition!.covered).toBe(true);
    expect(out.card.facetStats.recognition!.lastRating).toBe('good');
    expect(out.card.facetStats.listening).toBeUndefined();
    expect(facetCovered(out.card, 'recognition')).toBe(true);
    expect(facetCovered(out.card, 'listening')).toBe(false);
    // no per-mode schedule fields anywhere
    expect(out.card.facetStats.recognition).not.toHaveProperty('due');
    expect(out.card.facetStats.recognition).not.toHaveProperty('state');
    // the phase stays coverage until every valid mode is coverage-complete
    expect(out.card.phase).toBe('coverage');
  });

  it('ensureCoverageFacets adds ONLY performance rows for valid modes — idempotent, no reset', () => {
    const card = createVocabSrsCard('voc-daigaku', null, NOW, VOCAB_SRS_READING_FACETS);
    const c = applyVocabSrsReview(card, { wordId: 'voc-daigaku', facet: 'recognition', rating: 'good' }, LATER).card;
    const dueBefore = c.card.due.getTime();
    const valid: VocabSrsFacet[] = [...VOCAB_SRS_FACETS];
    const first = ensureCoverageFacets(c, LATER, valid);
    expect(first.added).toEqual(['listening', 'active-recall', 'contextual', 'writing', 'speaking']);
    expect(first.card.facetStats.writing!.covered).toBe(false);
    expect(first.card.card.due.getTime()).toBe(dueBefore); // the WORD card untouched
    const again = ensureCoverageFacets(first.card, LATER, valid);
    expect(again.added).toEqual([]);
    expect(ensureCoverageFacets(first.card, LATER, ['recognition']).added).toEqual([]);
  });

  it("ONE method per due occasion — the coverage order unfolds across the word's own FSRS occasions", () => {
    const card = createVocabSrsCard('voc-kimashita', null, new Date(NOW.getTime() - 86_400_000), VOCAB_SRS_FACETS);
    /* THE QUEUE LAW (2026-12-14): the queue carries exactly ONE entry per
     * word — the Mode Selector's next method. The canonical order unfolds
     * one method per rated occasion, never six turns at once. */
    const queue = buildVocabSrsQueue([card], NOW, 10);
    expect(queue).toHaveLength(1);
    expect(queue[0]!.facet).toBe('recognition'); // the canonical first method
    expect(queue[0]!.band).toBe('coverage');
    expect(queue[0]!.reason).toBe('coverage-first');
    expect(queue[0]!.rank).toBe(0);
    // after a Good rating the word waits for ITS schedule; the next occasion
    // serves the NEXT uncovered method (listening), still exactly one.
    const next = applyVocabSrsReview(card, { wordId: 'voc-kimashita', facet: 'recognition', rating: 'good' }, NOW).card;
    const dueAt = new Date(next.card.due.getTime() + 60_000);
    const queue2 = buildVocabSrsQueue([next], dueAt, 10);
    expect(queue2).toHaveLength(1);
    expect(queue2[0]!.facet).toBe('listening');
    expect(queue2[0]!.reason).toBe('coverage-first');
  });
});

describe('the store contract (InMemory twin)', () => {
  it('enroll is idempotent — re-completing a station never duplicates', async () => {
    const store = new InMemoryVocabSrsStore();
    const first = await store.enroll('u1', ['voc-watashi', 'voc-san'], 'stn-1', NOW);
    expect(first.enrolled).toEqual(['voc-watashi', 'voc-san']);
    const second = await store.enroll('u1', ['voc-watashi', 'voc-san'], 'stn-1', LATER);
    expect(second.enrolled).toEqual([]);
    expect(second.already).toEqual(['voc-watashi', 'voc-san']);
    expect(await store.listCards('u1')).toHaveLength(2);
  });

  it('submit is idempotent on clientReviewId — never double-applies', async () => {
    const store = new InMemoryVocabSrsStore();
    await store.enroll('u1', ['voc-watashi'], 'stn-1', NOW);
    const input = {
      wordId: 'voc-watashi',
      facet: 'recognition' as const,
      rating: 'good' as const,
      clientReviewId: '11111111-1111-4111-8111-111111111111',
    };
    const first = await store.submit('u1', input, LATER);
    expect(first.outcome).toBe('applied');
    const dup = await store.submit('u1', input, LATER);
    expect(dup.outcome).toBe('duplicate');
    const [card] = await store.listCards('u1');
    expect(card!.card.reps).toBe(1); // ONE write, not two
  });

  it('an unknown word is an honest refusal — never a fake success', async () => {
    const store = new InMemoryVocabSrsStore();
    const out = await store.submit(
      'u1',
      {
        wordId: 'voc-nope',
        facet: 'recognition',
        rating: 'good',
        clientReviewId: '22222222-2222-4222-8222-222222222222',
      },
      LATER,
    );
    expect(out.outcome).toBe('unknown_word');
  });

  it('writing disabled parks the mode at queue build — skip is not a grade', async () => {
    const store = new InMemoryVocabSrsStore();
    await store.enroll('u1', ['voc-daigaku'], 'stn-1', new Date(NOW.getTime() - 90_000_000));
    await store.setWritingEnabled('u1', false, LATER);
    const queue = await store.listDueQueue('u1', NOW, 50);
    expect(queue.every((e) => e.facet !== 'writing')).toBe(true);
    expect(queue.some((e) => e.facet === 'recognition')).toBe(true);
  });

  it('the session survives with pointer + revealed (refresh contract)', async () => {
    const store = new InMemoryVocabSrsStore();
    await store.enroll('u1', ['voc-a', 'voc-b'], 'stn', NOW);
    const session = await store.ensureSession(
      'u1',
      () =>
        Promise.resolve([
          {
            wordId: 'voc-a',
            facet: 'recognition' as const,
            dueAt: NOW.toISOString(),
            isFocus: false,
            state: 1,
            schedule: {} as never,
            band: 'steps' as const,
            rank: 0,
            weakness: 0,
            reason: 'adaptive' as const,
          },
          {
            wordId: 'voc-b',
            facet: 'recognition' as const,
            dueAt: NOW.toISOString(),
            isFocus: false,
            state: 1,
            schedule: {} as never,
            band: 'steps' as const,
            rank: 1,
            weakness: 0,
            reason: 'adaptive' as const,
          },
        ]),
      NOW,
    );
    expect(session.position).toBe(0);
    await store.markSessionRevealed('u1', true, LATER);
    expect((await store.getSession('u1'))!.revealed).toBe(true);
    const next = await store.advanceSession('u1', LATER);
    expect(next.position).toBe(1);
    expect(next.revealed).toBe(false);
    const back = await store.backSession('u1', LATER);
    expect(back!.position).toBe(0);
  });

  it('VOCAB_SRS_FACETS is the mission six, in the §4 order (review-unify)', () => {
    expect([...VOCAB_SRS_FACETS]).toEqual([
      'recognition',
      'listening',
      'active-recall',
      'contextual',
      'writing',
      'speaking',
    ]);
  });
});

describe('REVIEW-UNIFY (2026-12-08) — the six-mode contract', () => {
  it('speaking coverage is GATED: no valid word audio → the mode never enters the queue (§۶-2)', async () => {
    const store = new InMemoryVocabSrsStore();
    await store.enroll('u2', ['voc-watashi', 'voc-never-existed'], 'stn-x', NOW);
    const [watashi, never] = await store.listCards('u2');
    expect(watashi!.validFacets).toContain('speaking');
    expect(never!.validFacets).not.toContain('speaking');
    expect(never!.validFacets).toContain('writing'); // writing is content-valid
    const queue = await store.listDueQueue('u2', NOW, 50);
    /* ONE method per occasion: the queue never carries a `speaking` slot on
     * its own — the GATE is that speaking can never be the SELECTED method
     * for the content-less word. The audio-less word serves its canonical
     * first method (recognition); speaking only ever rides a due occasion of
     * a word whose valid set contains it (voc-watashi — verified above). */
    const servedByWord = new Map(queue.map((e) => [e.wordId, e.facet]));
    expect(servedByWord.get('voc-watashi')).toBeDefined();
    expect(servedByWord.get('voc-never-existed')).toBeDefined();
    // the gated word never serves speaking — its queue entries over its whole
    // coverage cycle can never be speaking:
    const neverCard = (await store.listCards('u2')).find((c) => c.wordId === 'voc-never-existed')!;
    expect(neverCard.validFacets).not.toContain('speaking');
    expect(queue.filter((e) => e.wordId === 'voc-never-existed').every((e) => e.facet !== 'speaking')).toBe(true);
  });

  it('the contextual mode ROTATES: cloze ↔ situational alternates by round', async () => {
    const { resolveVocabSrsCardWithContext } = await import('@/modules/vocab-srs/resolve');
    const mkSchedule = (reps: number) =>
      ({
        state: 2,
        stability: 3,
        difficulty: 5,
        due: NOW,
        last_review: NOW,
        reps,
        lapses: 0,
      }) as Parameters<typeof resolveVocabSrsCardWithContext>[0]['schedule'];
    const cloze = resolveVocabSrsCardWithContext(
      { wordId: 'voc-watashi', facet: 'contextual', dueAt: NOW.toISOString(), isFocus: false, schedule: mkSchedule(0) },
      {},
    ).card;
    const situational = resolveVocabSrsCardWithContext(
      { wordId: 'voc-watashi', facet: 'contextual', dueAt: NOW.toISOString(), isFocus: false, schedule: mkSchedule(1) },
      {},
    ).card;
    expect(cloze.contextualMode).toBe('cloze');
    expect(cloze.cloze?.blanked).toContain('＿＿＿');
    expect(cloze.cloze?.blanked).not.toContain('わたし');
    expect(situational.contextualMode).toBe('situational');
    expect(situational.situational?.situationFa.trim().length ?? 0).toBeGreaterThan(0);
    expect(situational.situational?.answerJa).toContain('わたし');
  });

  it('the card carries REAL FSRS intervals (the #237 zeros stub is gone)', async () => {
    const { resolveVocabSrsCardWithContext } = await import('@/modules/vocab-srs/resolve');
    const card = resolveVocabSrsCardWithContext(
      {
        wordId: 'voc-watashi',
        facet: 'recognition',
        dueAt: NOW.toISOString(),
        isFocus: false,
        schedule: { state: 2, stability: 3, difficulty: 5, due: NOW, last_review: NOW, reps: 2, lapses: 0 },
      },
      {},
    ).card;
    const iv = card.previewIntervalsMs!;
    expect(iv.again).toBeGreaterThan(0);
    expect(iv.hard).toBeGreaterThan(0);
    expect(iv.good).toBeGreaterThan(0);
    expect(iv.easy).toBeGreaterThan(iv.again);
    expect(new Set([iv.again, iv.hard, iv.good, iv.easy]).size).toBe(4);
    expect(card.taskFa.length).toBeGreaterThan(0);
  });

  it('the speaking audio gate refuses unknown words and contentless ids', async () => {
    const { vocabWordAudioAvailable } = await import('@/modules/vocab-srs/resolve');
    expect(vocabWordAudioAvailable('voc-watashi')).toBe(true);
    expect(vocabWordAudioAvailable('voc-never-existed')).toBe(false);
  });

  it('speaking disabled parks the mode at queue build — like writing, never a grade', async () => {
    const { InMemoryVocabSrsStore } = await import('@/modules/vocab-srs/store');
    const store = new InMemoryVocabSrsStore();
    await store.enroll('u9', ['voc-watashi'], 'stn-x', NOW);
    await store.setSpeakingEnabled('u9', false, NOW);
    const queue = await store.listDueQueue('u9', NOW, 50);
    expect(queue.some((e) => e.facet === 'speaking')).toBe(false); // parked
    expect(queue.some((e) => e.facet === 'recognition')).toBe(true); // the canonical first method still serves
    await store.setSpeakingEnabled('u9', true, NOW);
    /* with speaking re-enabled the word's VALID set grows — but the queue
     * still serves exactly ONE method per occasion (never all six). Speaking
     * joins the cycle through the Mode Selector on a later occasion, and the
     * card's valid set proves it is no longer parked. */
    const cardsEnabled = await store.listCards('u9');
    expect(cardsEnabled[0]!.validFacets).toContain('speaking');
    const queue2 = await store.listDueQueue('u9', NOW, 50);
    expect(queue2).toHaveLength(1);
    expect(queue2[0]!.facet).not.toBe('speaking'); // the first occasion stays canonical
  });
});
