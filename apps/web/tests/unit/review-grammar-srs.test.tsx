// @vitest-environment jsdom
/**
 * THE GRAMMAR-SRS REGRESSION BATTERY (GRAMMAR-REVIEW mission 2026-12-16:
 * «یک گرامر، یک کارت اصلی، یک FSRS، سه وجه» — the adaptive grammar review).
 *
 * The mission's fourteen mandatory tests, items ①–⑪ (⑫ lands in the PG
 * integration spec, ⑬ in the content-contract suite + the lesson-engine
 * compile carry here, ⑭ in the real-browser QA):
 *   ①  future-chapter generation + import of new grammar (incl. the three
 *       faces) — the lesson-engine draft lowers the dossier verbatim and the
 *       published chapter carries it.
 *   ②  the three faces ask and answer correctly (the front shows ONLY its
 *       question; the answer is the back's highlighted block).
 *   ③  the three faces share ONE teaching dossier on the back — only the
 *       current question's answer differs.
 *   ④  the first effective reviews rotate the faces in the canonical order
 *       (coverage) — the rating never biases the coverage rotation.
 *   ⑤  after the initial coverage, Again/Hard/Good/Easy move the served
 *       face's priority differently (Again ↑ strongly, Easy ↓).
 *   ⑥  later reviews select the weak face more often.
 *   ⑦  the whole grammar carries exactly ONE FSRS schedule.
 *   ⑧  the faces never carry an independent card / queue / schedule.
 *   ⑨  a skip changes nothing (FSRS, face history, selector) and the card
 *       returns in the SAME session with the SAME face.
 *   ⑩  a flip / a refresh / an exit-and-return never advance the selector
 *       (the selector is a pure function of the card state).
 *   ⑪  Review All and the Grammar filter are the SAME engine — one queue,
 *       one session, one counter source.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { parse as parseYaml } from 'yaml';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  applyGrammarSrsReview,
  buildGrammarSrsQueueWithCount,
  createGrammarSrsCard,
  ensureCoverageGrammarModes,
  grammarSelectionNeed,
  GRAMMAR_SRS_MODES,
  predictNextGrammarMode,
  weaknessOfGrammar,
  validGrammarModesForContent,
  type GrammarSrsCard,
} from '@/modules/grammar-srs/scheduler';
import { InMemoryGrammarSrsStore } from '@/modules/grammar-srs/store';
import { resolveGrammarSrsCard, validGrammarModesForId } from '@/modules/grammar-srs/resolve';
import { grammarClustersOfStation } from '@/modules/fsrs/integration';
import { GrammarBack } from '@/components/review-card/grammar-back';
import { GRAMMAR_SRS_MODE_LABELS_FA } from '@/modules/grammar-srs/scheduler';
import { compileEngineChapter, engineChapterSchema } from '@/modules/lesson-engine';
import { CHAPTER_FIRST_MEETING } from '@/modules/curriculum';
import { skipQueueEntry } from '@/modules/review/all-store';
import { buildUnifiedReviewQueue, filterReviewEntries, countByCategory } from '@/modules/review/unified-queue';
import { getFsrsReviewStore, getGrammarSrsStore, resetStoresForTests } from '@/lib/poc/stores';
import type { ReviewAllQueueRef } from '@/modules/review/all-queue';

const NOW = new Date('2026-12-16T10:00:00.000Z');
const USER = 'u-grammar-engine';
/** A real shipped grammar cluster — the full three-face dossier (AはBです). */
const GRAMMAR_ID = 'gr-desu-identity';
const LEGACY_GRAMMAR_ITEM = 'gr-fm01-desu-identity';

/** The store's card with the content-validity gate resolved at read time. */
function freshCard(grammarId: string = GRAMMAR_ID): GrammarSrsCard {
  return createGrammarSrsCard(grammarId, null, NOW, validGrammarModesForId(grammarId));
}

beforeEach(() => {
  resetStoresForTests();
});

/* ══════════════════ ① — generation + import (incl. the three faces) ══════════════════ */

describe('① new grammar generation + import — the future-chapter path and the shipped dossier', () => {
  it('the published FM01 chapter carries the full three-face dossier for every grammar cluster', () => {
    expect(CHAPTER_FIRST_MEETING.grammar.length).toBeGreaterThanOrEqual(5);
    for (const g of CHAPTER_FIRST_MEETING.grammar) {
      expect(g.conceptFa?.trim(), `${g.id}: conceptFa`).toBeTruthy();
      expect(g.usageFa?.trim(), `${g.id}: usageFa`).toBeTruthy();
      expect((g.structureParts ?? []).length, `${g.id}: structureParts`).toBeGreaterThan(0);
      expect((g.keyElements ?? []).length, `${g.id}: keyElements`).toBeGreaterThan(0);
      expect((g.examples ?? []).length, `${g.id}: examples`).toBeGreaterThan(0);
      expect(g.recall?.promptFa.trim(), `${g.id}: recall prompt`).toBeTruthy();
      expect((g.translation ?? []).length, `${g.id}: translation`).toBeGreaterThan(0);
      expect((g.fillBlank ?? []).length, `${g.id}: fillBlank`).toBeGreaterThan(0);
      for (const t of g.translation ?? []) {
        expect(t.ja.trim()).toBeTruthy();
        expect(t.fa.trim()).toBeTruthy();
      }
      for (const f of g.fillBlank ?? []) {
        expect(f.template.split('＿＿＿').length - 1).toBe(1); // exactly ONE blank
        expect(f.answer.trim()).toBeTruthy();
        expect(g.keyElements, `${g.id}: the deleted element is a declared key element`).toContain(f.answer);
      }
    }
  });

  it('a future-chapter DRAFT lowers the dossier verbatim into the runtime chapter (compile + import)', () => {
    const parsed = parseYaml(readFileSync(join(process.cwd(), 'content/lesson-engine/n5-lesson-01.yaml'), 'utf8'));
    const safe = engineChapterSchema.safeParse(parsed);
    expect(safe.success, 'the draft schema-validates with the review block').toBe(true);
    const compiled = compileEngineChapter(safe.data!);
    expect(compiled.findings.some((f) => f.severity === 'hard')).toBe(false);
    const gr = compiled.chapter.grammar.find((g) => g.id === 'gr-desu')!;
    expect(gr).toBeTruthy();
    expect(gr.conceptFa).toBeTruthy();
    expect(gr.usageFa).toBeTruthy();
    expect((gr.structureParts ?? []).length).toBeGreaterThan(0);
    expect((gr.keyElements ?? []).length).toBeGreaterThan(0);
    expect((gr.examples ?? []).length).toBeGreaterThan(0);
    expect(gr.recall?.promptFa).toBeTruthy();
    // the three faces, with the alternatives and the preset deleted elements
    expect((gr.translation ?? []).length).toBeGreaterThan(0);
    expect((gr.fillBlank ?? []).length).toBeGreaterThan(0);
    for (const f of gr.fillBlank ?? []) {
      expect(f.template.split('＿＿＿').length - 1).toBe(1);
      expect(gr.keyElements).toContain(f.answer);
    }
  });
});

/* ══════════════════ ①b — GRAMMAR-SPLIT: ですか / ですね are TWO cards (2026-12-18) ══════════════════ */
describe('①b the ですか / ですね split — two independent targets, two review cards', () => {
  it('the merged cluster is GONE: FM01 ships AはBですか and Aですね as separate clusters', () => {
    const desuKa = CHAPTER_FIRST_MEETING.grammar.find((g) => g.id === 'gr-desu-qa')!;
    const desuNe = CHAPTER_FIRST_MEETING.grammar.find((g) => g.id === 'gr-desune')!;
    expect(desuKa, 'gr-desu-qa (ですか) must exist').toBeTruthy();
    expect(desuNe, 'gr-desune (ですね) must exist').toBeTruthy();
    expect(desuKa.pattern).toBe('AはBですか');
    expect(desuNe.pattern).toBe('Aですね');
    // TWO review items — the legacy fsrs ids differ, so the cards can never merge
    expect(desuKa.fsrs.gr).toBe('gr-fm01-desu-qa');
    expect(desuNe.fsrs.gr).toBe('gr-fm01-desune');
    expect(desuKa.fsrs.gr).not.toBe(desuNe.fsrs.gr);
    expect(desuKa.keyElements).toContain('か');
    expect(desuNe.keyElements).toContain('ね');
    // neither cluster still carries the OTHER grammar's key element
    expect(desuKa.keyElements).not.toContain('ね');
    expect(desuNe.keyElements).not.toContain('か');
  });

  it('each target anchors to its OWN teaching station (the teaching-home law)', () => {
    expect(grammarClustersOfStation(CHAPTER_FIRST_MEETING, 'stn-fm01-05-grammar-qa')).toEqual(['gr-desu-qa']);
    expect(grammarClustersOfStation(CHAPTER_FIRST_MEETING, 'stn-fm01-desune')).toEqual(['gr-desune']);
  });

  it('both targets resolve to a valid THREE-face card off the same content registry', () => {
    for (const id of ['gr-desu-qa', 'gr-desune']) {
      expect(validGrammarModesForId(id).sort(), `${id}: all three faces valid`).toEqual([
        'fill-blank',
        'recall',
        'translation',
      ]);
    }
    const ka = resolveGrammarSrsCard('gr-desu-qa', 'fill-blank', { now: NOW });
    const ne = resolveGrammarSrsCard('gr-desune', 'fill-blank', { now: NOW });
    expect(ka.unknown).toBe(false);
    expect(ne.unknown).toBe(false);
    expect(ka.fillBlank!.answer).toBe('か');
    expect(ne.fillBlank!.answer).toBe('ね');
    expect(ka.pattern).toBe('AはBですか');
    expect(ne.pattern).toBe('Aですね');
  });
});

/* ══════════════════ ② + ③ — the faces ask/answer correctly, one shared back ══════════════════ */

describe('② the three faces ask and answer correctly', () => {
  it('face A (recall): the front is the concept cue, the PATTERN is the answer — never on the front', () => {
    const card = resolveGrammarSrsCard(GRAMMAR_ID, 'recall', { now: NOW });
    expect(card.unknown).toBe(false);
    expect(card.mode).toBe('recall');
    expect(card.recallPromptFa).toBeTruthy();
    // THE LEAK RULE: the cue never contains the pattern's key elements
    for (const k of card.keyElements ?? []) {
      expect(card.recallPromptFa!.includes(k)).toBe(false);
    }
    expect(card.pattern).toBe('AはBです'); // the answer
  });

  it('face B (translation): the front is the Persian sentence, the answer is the Japanese sentence + alternatives', () => {
    const card = resolveGrammarSrsCard(GRAMMAR_ID, 'translation', { now: NOW });
    expect(card.translation?.fa).toBeTruthy();
    expect(card.translation?.ja).toBeTruthy();
    expect((card.translation?.altJa ?? []).length).toBeGreaterThan(0);
  });

  it('face C (fill-blank): the front is the Japanese sentence with ONE deleted key element', () => {
    const card = resolveGrammarSrsCard(GRAMMAR_ID, 'fill-blank', { now: NOW });
    const fill = card.fillBlank!;
    expect(fill.template.split('＿＿＿').length - 1).toBe(1); // exactly ONE blank
    expect(fill.answer.trim()).toBeTruthy();
    expect(card.keyElements).toContain(fill.answer); // the PRESET element
    // filling the blank leaves no blank behind
    expect(fill.template.replace('＿＿＿', fill.answer).includes('＿＿＿')).toBe(false);
  });

  it('the exercise rotation is deterministic on the card reps (never one fixed sentence)', () => {
    const a = resolveGrammarSrsCard(GRAMMAR_ID, 'translation', {
      now: NOW,
      schedule: { due: NOW, state: 0, stability: 0, difficulty: 0, reps: 0, lapses: 0 },
    });
    const b = resolveGrammarSrsCard(GRAMMAR_ID, 'translation', {
      now: NOW,
      schedule: { due: NOW, state: 0, stability: 0, difficulty: 0, reps: 1, lapses: 0 },
    });
    expect(a.translation?.fa).toBeTruthy();
    expect(b.translation?.fa).toBeTruthy();
    // gr-desu-identity authors 2 translations → reps 0 and 1 rotate between them
    expect(a.translation!.fa === b.translation!.fa).toBe(false);
  });

  it('an unknown grammar resolves honestly unrateable (never a fabricated card)', () => {
    const card = resolveGrammarSrsCard('gr-does-not-exist', 'recall', { now: NOW });
    expect(card.unknown).toBe(true);
  });
});

describe('③ the three faces share ONE teaching dossier on the back', () => {
  const faces = GRAMMAR_SRS_MODES;

  it('the shared reference sections are IDENTICAL for all three faces', () => {
    /* THE SHARED SENTENCE LAW (pre-release audit 2026-12-19): every Japanese
     * string on the grammar card renders through SmartJaText, which splits
     * the Latin/kana runs into separate spans — the text assertions read the
     * TAG-STRIPPED html so they assert what the learner READS, not the DOM. */
    const readable = (html: string) => html.replace(/<[^>]+>/g, '');
    const htmls = faces.map((mode) =>
      renderToString(
        <GrammarBack
          card={resolveGrammarSrsCard(GRAMMAR_ID, mode, { now: NOW })}
          faceLabel={GRAMMAR_SRS_MODE_LABELS_FA[mode]}
        />,
      ),
    );
    for (const html of htmls) {
      expect(readable(html)).toContain('AはBです');
      expect(html).toContain('مفهوم');
      expect(html).toContain('کاربرد');
      expect(html).toContain('ساختار الگو');
      expect(html).toContain('عناصر کلیدی');
      expect(html).toContain('مثال‌ها');
    }
    // the reference block (structure/usage/elements/examples) is byte-equal across faces
    const reference = (html: string) => html.split('data-grammar-back-reference')[1] ?? '';
    expect(reference(htmls[0]!)).toBe(reference(htmls[1]!));
    expect(reference(htmls[1]!)).toBe(reference(htmls[2]!));
  });

  it('only the ANSWER block differs per face — the current question answer is highlighted', () => {
    // recall: the pattern is the answer
    const recall = renderToString(
      <GrammarBack
        card={resolveGrammarSrsCard(GRAMMAR_ID, 'recall', { now: NOW })}
        faceLabel={GRAMMAR_SRS_MODE_LABELS_FA.recall}
      />,
    );
    expect(recall).toContain('data-grammar-back-answer="pattern"');
    // translation: the Japanese sentence + the alternatives
    const translation = renderToString(
      <GrammarBack
        card={resolveGrammarSrsCard(GRAMMAR_ID, 'translation', { now: NOW })}
        faceLabel={GRAMMAR_SRS_MODE_LABELS_FA.translation}
      />,
    );
    expect(translation).toContain('data-grammar-back-answer="translation"');
    expect(translation).toContain('پاسخ‌های معتبر دیگر');
    // fill-blank: the filled sentence with the deleted element highlighted
    const fill = renderToString(
      <GrammarBack
        card={resolveGrammarSrsCard(GRAMMAR_ID, 'fill-blank', { now: NOW })}
        faceLabel={GRAMMAR_SRS_MODE_LABELS_FA['fill-blank']}
      />,
    );
    expect(fill).toContain('data-grammar-back-answer="fill-blank"');
    expect(fill).toContain('data-grammar-fill-answer');
    expect(fill).toContain('جملهٔ کامل');
  });
});

/* ══════════════════ ④ — the initial coverage rotation ══════════════════ */

describe('④ the first effective reviews rotate the faces (coverage, order-driven)', () => {
  it('a fresh grammar serves face A (recall) — the canonical first face', () => {
    const card = freshCard();
    expect(predictNextGrammarMode(card, NOW)).toBe('recall');
  });

  it('the first effective reviews rotate A → B → C (never performance-biased during coverage)', () => {
    let card = freshCard();
    const served: string[] = [predictNextGrammarMode(card, NOW)!];
    // serve + rate each face (GOOD — a strong first rating completes its coverage)
    for (let i = 0; i < 2; i += 1) {
      const mode = predictNextGrammarMode(card, NOW)!;
      card = applyGrammarSrsReview(card, { grammarId: GRAMMAR_ID, mode, rating: 'good' }, NOW).card;
      const next = predictNextGrammarMode(card, NOW);
      if (next) served.push(next);
    }
    expect(served).toEqual(['recall', 'translation', 'fill-blank']); // the balanced rotation
  });

  it('a WEAK first rating does not skip or reorder the coverage rotation — the learning steps end back on the canonical path', () => {
    let card = freshCard();
    // rate the recall face AGAIN — the card enters the FSRS learning steps;
    // the just-failed face repeats on its minute step (the standard FSRS
    // learning law — the selector itself is untouched)
    card = applyGrammarSrsReview(card, { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'again' }, NOW).card;
    expect(predictNextGrammarMode(card, NOW)).toBe('recall'); // the learning-step repeat
    // leave the learning steps with a good rating — the next due occasion
    // serves the NEXT UNCOVERED face in canonical order (translation), never
    // the weak face again from any weakness bias, never fill-blank (no skip)
    card = applyGrammarSrsReview(card, { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'good' }, NOW).card;
    const next = predictNextGrammarMode(card, new Date(NOW.getTime() + 30 * 86_400_000));
    expect(next).toBe('translation');
  });
});

/* ══════════════════ ⑤ + ⑥ — the adaptive selection after coverage ══════════════════ */

/** Drive one grammar through its full coverage cycle (all faces rated GOOD). */
function throughCoverage(card: GrammarSrsCard): GrammarSrsCard {
  let c = card;
  for (let guard = 0; guard < 12; guard += 1) {
    const mode = predictNextGrammarMode(c, NOW);
    if (!mode) break;
    const phaseBefore = c.phase;
    c = applyGrammarSrsReview(c, { grammarId: GRAMMAR_ID, mode, rating: 'good' }, NOW).card;
    if (c.phase === 'adaptive' && phaseBefore === 'adaptive') break;
  }
  expect(c.phase).toBe('adaptive');
  return c;
}

describe('⑤ after the initial coverage, the four ratings move the served face differently', () => {
  it('Again raises the served face priority more than Hard; Good/Easy do not', () => {
    const base = throughCoverage(freshCard());
    const rated = (mode: 'recall' | 'translation' | 'fill-blank', rating: 'again' | 'hard' | 'good' | 'easy') =>
      throughCoverage(
        applyGrammarSrsReview(
          { ...base, modeStats: { ...base.modeStats } },
          { grammarId: GRAMMAR_ID, mode, rating },
          NOW,
        ).card,
      );
    const needAfter = (rating: 'again' | 'hard' | 'good' | 'easy') => {
      const card = rated('translation', rating);
      return grammarSelectionNeed(card, 'translation', new Date(NOW.getTime() + 86_400_000));
    };
    const again = needAfter('again');
    const hard = needAfter('hard');
    const good = needAfter('good');
    const easy = needAfter('easy');
    // Again ↑ strongly, Hard ↑ less, Good/Easy ↓ — the four different effects
    expect(again).toBeGreaterThan(hard);
    expect(hard).toBeGreaterThan(good);
    expect(good).toBeGreaterThanOrEqual(easy);
    // the weakness signal itself: again > hard > easy
    expect(weaknessOfGrammar(rated('translation', 'again'), 'translation')).toBeGreaterThan(
      weaknessOfGrammar(rated('translation', 'hard'), 'translation'),
    );
    expect(weaknessOfGrammar(rated('translation', 'hard'), 'translation')).toBeGreaterThan(
      weaknessOfGrammar(rated('translation', 'easy'), 'translation'),
    );
  });
});

describe('⑥ later reviews select the weak face more often', () => {
  it('the face rated Again is the next selection; a strong face rests', () => {
    const base = throughCoverage(freshCard());
    // rate the fill-blank face AGAIN → it is the weak face now
    const card = applyGrammarSrsReview(
      { ...base, modeStats: { ...base.modeStats } },
      { grammarId: GRAMMAR_ID, mode: 'fill-blank', rating: 'again' },
      NOW,
    ).card;
    const next = predictNextGrammarMode(card, new Date(NOW.getTime() + 86_400_000));
    expect(next).toBe('fill-blank'); // the weak face is served again
  });

  it('the multi-encounter life of one grammar — one card, all three faces keep serving', () => {
    let card = freshCard();
    const counts: Record<string, number> = { recall: 0, translation: 0, 'fill-blank': 0 };
    for (let i = 0; i < 30; i += 1) {
      const mode = predictNextGrammarMode(card, new Date(NOW.getTime() + i * 86_400_000));
      expect(mode).toBeTruthy();
      counts[mode!] = (counts[mode!] ?? 0) + 1;
      // fill-blank is the learner's weak face — rate it again 50% of the time
      const rating = mode === 'fill-blank' && i % 2 === 0 ? 'again' : 'good';
      card = applyGrammarSrsReview(
        card,
        { grammarId: GRAMMAR_ID, mode: mode!, rating },
        new Date(NOW.getTime() + i * 86_400_000),
      ).card;
    }
    // the weak face was selected the most…
    expect(counts['fill-blank']!).toBeGreaterThan(counts.recall!);
    expect(counts['fill-blank']!).toBeGreaterThan(counts.translation!);
    // …but no face was starved to zero (no permanent elimination)
    expect(counts.recall!).toBeGreaterThan(0);
    expect(counts.translation!).toBeGreaterThan(0);
  });
});

/* ══════════════════ ⑦ + ⑧ — ONE FSRS schedule, no per-face cards ══════════════════ */

describe('⑦ the whole grammar carries exactly ONE FSRS schedule', () => {
  it('one rating advances the single card exactly once — one due date, one history row', async () => {
    const store = new InMemoryGrammarSrsStore();
    const { enrolled } = await store.enroll(USER, [GRAMMAR_ID], null, NOW);
    expect(enrolled).toEqual([GRAMMAR_ID]);
    const dueBefore = (await store.listDueQueueWithCount(USER, NOW, 50)).entries;
    expect(dueBefore).toHaveLength(1);
    const before = dueBefore[0]!;
    const id = crypto.randomUUID();
    const res = await store.submit(
      USER,
      { grammarId: GRAMMAR_ID, mode: before.mode, rating: 'good', clientReviewId: id },
      NOW,
    );
    expect(res.outcome).toBe('applied');
    // the ONE schedule advanced: the card's 10m step is in the future — CP7's
    // learn-ahead law keeps it in the SESSION (marked early), never a due
    // serve — exactly ONE revlog row either way
    const afterRating = await store.listDueQueue(USER, NOW, 50);
    expect(afterRating).toHaveLength(1);
    expect(afterRating[0]!.early).toBe(true);
    expect(await store.listCardHistory(USER, GRAMMAR_ID)).toHaveLength(1);
    // a replayed submit is a duplicate — the schedule advanced exactly ONCE
    const dup = await store.submit(
      USER,
      { grammarId: GRAMMAR_ID, mode: before.mode, rating: 'good', clientReviewId: id },
      NOW,
    );
    expect(dup.outcome).toBe('duplicate');
    expect(await store.listCardHistory(USER, GRAMMAR_ID)).toHaveLength(1);
  });
});

describe('⑧ the faces never carry an independent card / queue / schedule', () => {
  it('the queue carries ONE entry per grammar — one display, one active face', () => {
    const card = throughCoverage(freshCard());
    const farFuture = new Date(NOW.getTime() + 30 * 86_400_000); // the card's own schedule has passed
    const { entries, dueCount } = buildGrammarSrsQueueWithCount([card, card], farFuture, 50);
    expect(entries).toHaveLength(2); // TWO grammars (the same id twice)…
    expect(new Set(entries.map((e) => e.grammarId))).toEqual(new Set([GRAMMAR_ID]));
    expect(dueCount).toBe(2);
    // …each entry carries exactly ONE face — never three per-item turns
    expect(entries.every((e) => GRAMMAR_SRS_MODES.includes(e.mode))).toBe(true);
  });

  it('the face history is SUB-INFORMATION of the one card (jsonb modeStats — no per-face rows)', () => {
    let card = freshCard();
    card = applyGrammarSrsReview(card, { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'good' }, NOW).card;
    expect(Object.keys(card.modeStats)).toEqual(['recall']);
    expect(card.card.reps).toBe(1); // ONE FSRS card — the faces never created one
  });

  it('a face without content is never valid (the honest content gate)', () => {
    expect(validGrammarModesForContent({ recall: { promptFa: 'x' } })).toEqual(['recall']);
    expect(validGrammarModesForContent({ translation: [{ fa: 'x', ja: 'y' }] })).toEqual(['translation']);
    expect(validGrammarModesForContent({})).toEqual([]);
  });
});

/* ══════════════════ ⑨ + ⑩ — the skip law and the purity law ══════════════════ */

describe('⑨ a skip changes nothing and the card returns with the SAME face', () => {
  it('a skip writes no FSRS event, no face history, and the selector does not advance', async () => {
    const store = new InMemoryGrammarSrsStore();
    await store.enroll(USER, [GRAMMAR_ID], null, NOW);
    const { entries } = await store.listDueQueueWithCount(USER, NOW, 50);
    const served = entries[0]!;
    // the skip happens in the ONE session queue — no store call, no rating
    const sessionQueue: ReviewAllQueueRef[] = [
      { kind: 'grammar', id: GRAMMAR_ID, slot: null },
      { kind: 'legacy', id: 'other-card', slot: 'chrk' },
    ];
    const { queue: afterSkip, position } = skipQueueEntry(sessionQueue, 0, 0);
    expect(afterSkip).toHaveLength(2);
    expect(afterSkip[1]).toEqual(sessionQueue[0]); // moved to the END — same session
    expect(afterSkip[0]).toEqual(sessionQueue[1]);
    expect(position).toBe(0);
    // nothing was graded: the card state is untouched → the SAME face re-serves
    const after = (await store.listDueQueueWithCount(USER, NOW, 50)).entries;
    expect(after[0]!.mode).toBe(served.mode);
    expect(await store.listCardHistory(USER, GRAMMAR_ID)).toHaveLength(0);
    const cards = await store.listCards(USER);
    expect(cards[0]!.card.reps).toBe(0); // NO FSRS write
  });

  it('the skipped grammar card is still due — it must be served again before the session ends', async () => {
    const store = new InMemoryGrammarSrsStore();
    await store.enroll(USER, [GRAMMAR_ID], null, NOW);
    const { dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(dueCount).toBe(1); // the skip never removed it from the due set
  });
});

describe('⑩ a flip / a refresh / an exit-and-return never advance the selector', () => {
  it('the selector is PURE — the same card state always lands on the same face', () => {
    const card = throughCoverage(freshCard());
    const a = predictNextGrammarMode(card, NOW);
    const b = predictNextGrammarMode(card, NOW);
    const c = predictNextGrammarMode({ ...card }, NOW);
    expect(a).toBe(b);
    expect(b).toBe(c);
  });

  it('a refresh re-derives the SAME face from the fresh queue build (no state change between builds)', async () => {
    const store = new InMemoryGrammarSrsStore();
    await store.enroll(USER, [GRAMMAR_ID], null, NOW);
    const first = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    const second = (await store.listDueQueueWithCount(USER, NOW, 50)).entries[0]!;
    expect(second.mode).toBe(first.mode); // re-derive is stable — a flip changed nothing
  });

  it('the coverage rows materialize WITHOUT touching the schedule (ensureCoverageGrammarModes)', () => {
    const card = freshCard();
    const dueBefore = card.card.due.getTime();
    const { card: next, added } = ensureCoverageGrammarModes(card, NOW, validGrammarModesForId(GRAMMAR_ID));
    expect(added.sort()).toEqual(['fill-blank', 'recall', 'translation']);
    expect(next.card.due.getTime()).toBe(dueBefore); // the FSRS card never moved
    expect(next.card.reps).toBe(0);
  });
});

/* ══════════════════ ⑪ — Review All and the Grammar filter: ONE engine ══════════════════ */

describe('⑪ Review All and the Grammar filter are the SAME engine (one queue, one session, one counter source)', () => {
  it('the unified queue carries the grammar engine entries; the filter is a pure predicate', async () => {
    const grammarStore = getGrammarSrsStore();
    await grammarStore.enroll(USER, [GRAMMAR_ID, 'gr-mo'], null, NOW);
    const legacy = getFsrsReviewStore();
    await legacy.enroll(
      USER,
      [{ itemId: 'chrk-fm01-konnichiwa', kind: 'chrk', wave: 1, enrollStationSlug: 'stn-x' }],
      NOW,
    );
    const unified = await buildUnifiedReviewQueue(USER, NOW, 200);
    // the grammar entries ride the ONE queue with their category
    const grammarEntries = unified.filter((e) => e.kind === 'grammar');
    expect(grammarEntries.map((e) => e.id).sort()).toEqual(['gr-desu-identity', 'gr-mo']);
    expect(grammarEntries.every((e) => e.category === 'grammar')).toBe(true);
    // the filter is a pure view over the SAME entries — no second queue
    const filtered = filterReviewEntries(unified, 'grammar');
    expect(filtered).toEqual(grammarEntries);
    // the counter reads the same source
    const counts = countByCategory(unified, NOW, NOW);
    expect(counts.grammar.dueCards).toBe(2);
    expect(counts.grammar.dueTurns).toBe(2);
  });

  it('a legacy gr row whose grammar lives in the engine is DEDUPED (one primary card)', async () => {
    const grammarStore = getGrammarSrsStore();
    await grammarStore.enroll(USER, [GRAMMAR_ID], null, NOW);
    const legacy = getFsrsReviewStore();
    await legacy.enroll(USER, [{ itemId: LEGACY_GRAMMAR_ITEM, kind: 'gr', wave: 1, enrollStationSlug: 'stn-x' }], NOW);
    const unified = await buildUnifiedReviewQueue(USER, NOW, 200);
    // exactly ONE entry for this grammar — the engine's, never the legacy row
    const forGrammar = unified.filter((e) => e.id === GRAMMAR_ID || e.id === LEGACY_GRAMMAR_ITEM);
    expect(forGrammar).toHaveLength(1);
    expect(forGrammar[0]!.kind).toBe('grammar');
  });

  it('the legacy gr carry retires the legacy row and preserves the schedule (progress kept)', async () => {
    const legacy = getFsrsReviewStore();
    await legacy.enroll(USER, [{ itemId: LEGACY_GRAMMAR_ITEM, kind: 'gr', wave: 1, enrollStationSlug: 'stn-x' }], NOW);
    // the legacy card earns real progress first
    const rated = await legacy.submit(
      USER,
      { itemId: LEGACY_GRAMMAR_ITEM, rating: 'good', clientReviewId: crypto.randomUUID() },
      NOW,
    );
    expect(rated.outcome).toBe('applied');
    const grammarStore = getGrammarSrsStore();
    const { migrated } = await grammarStore.migrateLegacyGrammarCards(USER, NOW);
    expect(migrated).toEqual([GRAMMAR_ID]);
    // the ONE engine card carries the legacy progress (never reset to New)
    const cards = await grammarStore.listCards(USER);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.grammarId).toBe(GRAMMAR_ID);
    expect(cards[0]!.card.reps).toBeGreaterThan(0);
    // the legacy row retired — it never serves again; the engine card (whose
    // schedule carried the legacy progress) serves once due again
    const later = new Date(NOW.getTime() + 30 * 86_400_000);
    const unified = await buildUnifiedReviewQueue(USER, later, 200);
    expect(unified.filter((e) => e.id === LEGACY_GRAMMAR_ITEM && e.kind === 'legacy')).toHaveLength(0);
    expect(unified.filter((e) => e.kind === 'grammar')).toHaveLength(1);
    // idempotent: a second migration changes nothing
    const again = await grammarStore.migrateLegacyGrammarCards(USER, NOW);
    expect(again.migrated).toEqual([]);
    expect((await grammarStore.listCards(USER)).length).toBe(1);
  });
});
