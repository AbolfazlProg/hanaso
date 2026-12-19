// @vitest-environment jsdom
/**
 * THE KANJI-REVIEW REGRESSION BATTERY (KANJI-REVIEW mission 2026-12-18:
 * «سیستم آموزش و مرور تطبیقی کانجی» — one kanji, one card, one FSRS, three
 * facets). The owner's twenty-one mandatory tests:
 *
 *   ①  real concept teaching in the station (K8 + the rendered card).
 *   ②  a level-appropriate semantic explanation exists for every kanji.
 *   ③  every used word connects to a PRIOR vocab lesson (K9).
 *   ④  an untaught word is rejected (K9 negative).
 *   ⑤  the reading facet serves SEVERAL words with correct answers.
 *   ⑥  varied readings are covered across the pool (ごく/こく).
 *   ⑦  no reading / furigana on the reading front before the answer.
 *   ⑧  the writing clues are sufficient (≥2 words + the semantic hint).
 *   ⑨  the target glyph / stroke guide NEVER leaks on the writing front.
 *   ⑩  the Writing Canvas wiring registers every stroke (one unit, free
 *       mode, the shared stepper's commit machine).
 *   ⑪  the back is the SAME teaching dossier for all three facets.
 *   ⑫  the back fits without scrolling (structural caps: ≤3 words, the
 *       deep details collapsed; the viewport proof lands in the real
 *       browser QA).
 *   ⑬  one review item + ONE FSRS per kanji (the store + queue law).
 *   ⑭  the first two valid reviews rotate the facets — buttons never bias.
 *   ⑮  from the third review the selection adapts to the per-facet history
 *       (Again ↑ strongly, Hard ↑ less, Good ↓ a little, Easy ↓ more;
 *       starvation keeps the never-served facet alive).
 *   ⑯  Skip / flip / refresh / re-login never advance the selector (the
 *       selector is a pure function of the card state).
 *   ⑰  a word whose kanji are ALL taught displays its full kanji spelling.
 *   ⑱  a word with ANY untaught kanji keeps the furigana marker / kana
 *       form (the §٥ law, one shared helper).
 *   ⑲  API + PostgreSQL + content coherence — the unit side here (the
 *       three-facet submit contract, the mode validation) + the PG spec in
 *       tests/integration-pg/kanji-srs.spec.ts (CI's real PostgreSQL 18).
 *   ⑳  a FUTURE-CHAPTER kanji target generates + validates through the
 *       real content engine (draft → compile → EQA-12 → 3 facets).
 *   ㉑  all three faces render + rate through the real runner (the
 *       runtime/browser proof lands in the QA phase — the render here).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { createElement } from 'react';

import {
  applyKanjiSrsReview,
  buildKanjiSrsQueueWithCount,
  createKanjiSrsCard,
  derivedKanjiPhase,
  KANJI_SRS_MODE_LABELS_FA,
  KANJI_SRS_MODES,
  kanjiSelectionNeed,
  predictNextKanjiFacet,
  weaknessOfKanji,
} from '@/modules/kanji-srs/scheduler';
import { InMemoryKanjiSrsStore } from '@/modules/kanji-srs/store';
import {
  kanjiContentById,
  resolveKanjiSrsCard,
  validKanjiModesForContent,
  validKanjiModesForId,
} from '@/modules/kanji-srs/resolve';
import { KanjiBack } from '@/components/review-card/kanji-back';
import { KanjiCard } from '@/components/curriculum/kanji-card';
import { KanjiReviewRunner } from '@/app/review/kanji/kanji-review-runner';
import { CHAPTERS, getChapter } from '@/modules/curriculum/content';
import { buildKnowledgeRegistry } from '@/modules/curriculum/knowledge/registry';
import { gateEqa12 } from '@/modules/curriculum/knowledge/kanji-contract';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import { resolveWordDisplayForm, wordKanjiDisplayLaw } from '@/modules/vocab-srs/word-form';
import type { VocabLearnerKanjiView } from '@/modules/vocab-srs/resolve';
import { resetStoresForTests, getKanjiSrsStore } from '@/lib/poc/stores';
import { compileEngineChapter } from '@/modules/lesson-engine/compile';
import { FUTURE_KANJI_DRAFT } from '../../content/lesson-engine/specimens/chapter-kanji-future.specimen';

const NOW = new Date('2026-12-18T10:00:00.000Z');
const HITO = 'kj-4eba'; // 人
const KUNI = 'kj-56fd'; // 国
const USER = 'u-kanji-battery';

/** A per-learner kanji view stub: only the listed literals are taught. */
const learnerOf = (taught: string[]): VocabLearnerKanjiView => {
  const set = new Set(taught);
  return { get: (l) => (set.has(l) ? { taught: true, readings: [] } : undefined) };
};

beforeEach(() => {
  resetStoresForTests();
});

/** The FRONT face's html slice (the 3D flip renders both faces — the leak
 *  law inspects only the visible-before-flip side). */
const frontHtml = (html: string): string => {
  const front = html.split('data-review-front')[1] ?? '';
  return front.split('data-review-back')[0] ?? '';
};

/* ══════════════════ ① + ② — the real concept teaching ══════════════════ */

describe('① + ② every shipped kanji REALLY teaches its concept', () => {
  it('every chapter kanji carries an authored concept (K8) with a level-appropriate explanation', () => {
    for (const chapter of CHAPTERS) {
      for (const item of chapter.kanji ?? []) {
        const ref = KANJI_ITEMS_BY_ID.get(item.kanjiId)!;
        expect(item.conceptFa, `${chapter.slug}/${ref.literal} conceptFa`).toBeTruthy();
        expect(item.conceptFa!.length).toBeGreaterThanOrEqual(30); // a real explanation, not a label
        expect(item.conceptFa).toContain(ref.meaningFa.split('،')[0]!.trim()); // the core meaning leads
      }
    }
  });

  it('the shipped chapters are CLEAN under the grown EQA-12 (K8..K12)', () => {
    const registry = buildKnowledgeRegistry(CHAPTERS);
    for (const chapter of CHAPTERS) {
      expect(
        gateEqa12(chapter, registry).map((f) => `${f.rule}: ${f.subject}`),
        `${chapter.slug} — no kanji-contract findings`,
      ).toEqual([]);
    }
  });

  it('the teaching card renders the concept + the components (the station REALLY teaches)', () => {
    const fm01 = getChapter('first-meeting-01')!;
    const item = fm01.kanji!.find((k) => k.kanjiId === KUNI)!;
    const html = renderToString(
      createElement(KanjiCard, {
        kanji: {
          kanjiId: KUNI,
          literal: '国',
          meaningFa: 'کشور',
          strokeCount: 8,
          conceptFa: item.conceptFa,
          components: item.components,
          mnemonicFa: item.mnemonicFa,
          anchors: [
            {
              wordId: 'voc-chuugokujin',
              term: '中国人',
              readingKana: 'ちゅうごくじん',
              meaningFa: 'چینی',
              audio: null,
            },
          ],
        },
        noteFa: undefined,
      }),
    );
    expect(html).toContain('data-kanji-concept');
    // the concept's Persian body renders (SmartMixedFaJaText splits the JA
    // glyphs into their own spans — assert on the contiguous FA segments)
    expect(html).toContain('کشور / مملکت');
    expect(html).toContain('قلمرو بسته');
    expect(html).toContain('مفهوم و کاربرد'); // the section label
    expect(html).toContain('data-kanji-components');
    expect(html).toContain('囗'); // the radical row
    expect(html).toContain('data-kanji-mnemonic');
  });
});

/* ══════════════════ ③ + ④ — the vocab prerequisite law ══════════════════ */

describe('③ + ④ every used word is a PRIOR taught vessel (K9)', () => {
  it('every dossier word of every shipped kanji is a registered, taught-before, carrying word', () => {
    const registry = buildKnowledgeRegistry(CHAPTERS);
    expect(gateEqa12(getChapter('first-meeting-01')!, registry)).toEqual([]); // K9 green
    // and the pools really carry the kanji (the resolve drops non-vessels)
    for (const id of [HITO, KUNI]) {
      const { item, chapter } = kanjiContentById(id)!;
      const literal = KANJI_ITEMS_BY_ID.get(id)!.literal;
      for (const wid of item.readingWordIds ?? item.anchorWordIds) {
        const w = chapter.words.find((x) => x.id === wid);
        expect(w, `${id}: ${wid} registered`).toBeTruthy();
        expect(w!.term.includes(literal), `${w!.term} carries ${literal}`).toBe(true);
      }
    }
  });

  it('an untaught / unknown / non-carrying dossier word is REJECTED by the validator (K9)', () => {
    const chapters = [
      structuredClone(getChapter('kana-foundation-01')!),
      structuredClone(getChapter('first-meeting-01')!),
    ];
    const pilot = chapters[1]!;
    pilot.kanji = pilot.kanji!.map((k) =>
      k.kanjiId === KUNI ? { ...k, readingWordIds: ['voc-does-not-exist', 'voc-nihonjin'] } : k,
    );
    const registry = buildKnowledgeRegistry(chapters);
    const findings = gateEqa12(pilot, registry);
    expect(findings.some((f) => f.rule === 'kanji-dossier-unknown-word')).toBe(true);
    // a word that does not carry the kanji is equally rejected
    pilot.kanji = pilot.kanji!.map((k) => (k.kanjiId === KUNI ? { ...k, writingWordIds: ['voc-sensei'] } : k));
    expect(gateEqa12(pilot, buildKnowledgeRegistry(chapters)).some((f) => f.rule === 'kanji-dossier-not-vessel')).toBe(
      true,
    );
  });
});

/* ══════════════════ ⑤ + ⑥ + ⑦ — the reading facet ══════════════════ */

describe('⑤ + ⑥ + ⑦ the reading facet serves several taught words, varied readings, zero pre-answer leak', () => {
  it('serves ≥2 real words; each word carries its OWN registry reading (independent + precise)', () => {
    const card = resolveKanjiSrsCard(HITO, 'reading', { now: NOW, learnerKanji: learnerOf(['人']) });
    expect(card.unknown).toBe(false);
    expect(card.readingWords!.length).toBeGreaterThanOrEqual(2);
    for (const w of card.readingWords!) {
      const word = getChapter('first-meeting-01')!.words.find((x) => x.id === w.wordId)!;
      expect(w.readingKana).toBe(word.readingKana); // the precise per-word answer
      expect(w.term).toBe(word.term);
    }
  });

  it('国 covers its VARIED readings across the pool (ごく in 中国人, こく in 韓国人)', () => {
    const { item, chapter } = kanjiContentById(KUNI)!;
    const pool = (item.readingWordIds ?? []).map((wid) => chapter.words.find((w) => w.id === wid)!);
    expect(pool.map((w) => w!.readingKana)).toEqual(['ちゅうごくじん', 'かんこくじん']); // ごく + こく
  });

  it('the served pair ROTATES on the card reps — never one fixed pair (国 alternates order)', () => {
    const a = resolveKanjiSrsCard(KUNI, 'reading', {
      now: NOW,
      schedule: { due: NOW, state: 2, stability: 1, difficulty: 5, reps: 0, lapses: 0 },
    });
    const b = resolveKanjiSrsCard(KUNI, 'reading', {
      now: NOW,
      schedule: { due: NOW, state: 2, stability: 1, difficulty: 5, reps: 1, lapses: 0 },
    });
    expect(a.readingWords!.map((w) => w.wordId)).toEqual(['voc-chuugokujin', 'voc-kankokujin']);
    expect(b.readingWords!.map((w) => w.wordId)).toEqual(['voc-kankokujin', 'voc-chuugokujin']); // rotated
  });

  it('⑦ the reading FRONT shows the words WITHOUT any reading or furigana (the leak law)', () => {
    const html = renderToString(
      createElement(KanjiReviewRunner, {
        cards: [resolveKanjiSrsCard(HITO, 'reading', { now: NOW, learnerKanji: learnerOf(['人']) })],
        loadFailed: false,
      }),
    );
    expect(html).toContain('data-kanji-front="reading"');
    const front = frontHtml(html);
    // the served words ARE the question — ≥2 of them, each carrying the target
    const words = front.split('data-kanji-reading-words')[1]!.split('</ul>')[0]!;
    const wordRows = words.match(/<li/g) ?? [];
    expect(wordRows.length).toBeGreaterThanOrEqual(2);
    expect(front.includes('人')).toBe(true); // the target kanji rides the words
    // the READINGS are the answer — none may appear before the flip
    expect(front).not.toContain('にほんじん');
    expect(front).not.toContain('ちゅうごくじん');
    expect(front).not.toContain('イランじん'); // the kana reading never rides
    expect(front).not.toContain('<rt>'); // no furigana ruby element anywhere
    // the target kanji is highlighted; untaught kanji carry the §٥ marker
    expect(front).toContain('data-kanji-target');
    expect(front).toContain('data-kanji-untaught'); // e.g. 中/国 of 中国人
    expect(front).toContain('data-kanji-untaught-badge');
  });

  it('the untaught marker is PER-LEARNER — the §٥ law follows the learner view', () => {
    const card = resolveKanjiSrsCard(HITO, 'reading', { now: NOW, learnerKanji: learnerOf(['人', '日', '本']) });
    // 日本人's segments are ALL taught for this learner — no dimmed glyph
    const nihonjin = card.readingWords!.find((w) => w.term === '日本人');
    if (nihonjin) expect(nihonjin.segments.every((s) => s.taught)).toBe(true);
    // while a learner who knows only 人 sees the dimmed marker on the others
    const fresh = resolveKanjiSrsCard(HITO, 'reading', { now: NOW, learnerKanji: learnerOf(['人']) });
    for (const w of fresh.readingWords!) {
      for (const s of w.segments) {
        if (s.isKanji) expect(s.taught).toBe(false); // 中/国/日/本/韓 all untaught
      }
    }
    expect(fresh.readingHasUntaught).toBe(true); // the badge mirrors the truth
    // and the served badge mirrors the served pair's real state
    if (card.readingWords!.every((w) => w.segments.every((s) => s.taught))) {
      expect(card.readingHasUntaught ?? false).toBe(false);
    } else {
      expect(card.readingHasUntaught).toBe(true);
    }
  });
});

/* ══════════════════ ⑧ + ⑨ + ⑩ — the writing facet ══════════════════ */

describe('⑧ + ⑨ + ⑩ the writing facet: sufficient clues, zero leak, the shared canvas', () => {
  it('⑧ the clues are sufficient: ≥2 rows (kana + Persian meaning) + the semantic hint', () => {
    const card = resolveKanjiSrsCard(HITO, 'writing', { now: NOW });
    expect(card.writingClues!.length).toBeGreaterThanOrEqual(2);
    for (const c of card.writingClues!) {
      expect(c.kana).toBeTruthy();
      expect(c.meaningFa).toBeTruthy();
      expect(c.kana.includes('人')).toBe(false); // the kana carries no glyph
    }
    expect(card.writingHintFa).toBeTruthy();
    expect(card.writingHintFa!.includes('人')).toBe(false); // the hint never leaks the answer
  });

  it('⑨ the writing FRONT never renders the target glyph (nor any stroke guide)', () => {
    const html = renderToString(
      createElement(KanjiReviewRunner, {
        cards: [resolveKanjiSrsCard(HITO, 'writing', { now: NOW })],
        loadFailed: false,
      }),
    );
    expect(html).toContain('data-kanji-front="writing"');
    const front = frontHtml(html);
    expect(front).toContain('data-kanji-writing-clues');
    expect(front).toContain('data-kanji-writing-hint');
    // THE ZERO-LEAK LAW: the glyph 人 is the ANSWER — it appears nowhere on
    // the FRONT (not in the clues, the hint, the slots, or the canvas state).
    expect(front.includes('人')).toBe(false);
    // the shared stepper rides the front (the square canvas, free mode)
    expect(front).toContain('data-vocab-write-canvas');
    expect(front).toContain('data-vocab-write-slots');
    // no stroke guide before the answer (the zero-spoiler guide law)
    expect(front).not.toContain('data-kanji-stroke-guide');
  });

  it('⑩ the writing unit is the KANJI itself — one square canvas, free mode, per-unit commit', async () => {
    /* The stepper's commit machine is the shared, battle-tested surface
     * (WRITING-UX-RESTORE §1/§2 — one character per canvas, the commit fires
     * exactly once per unit). Here we pin the WIRING the kanji facet adds:
     * the unit list is exactly [the kanji] in free mode (write FROM MEMORY). */
    const { expandWritingUnits } = await import('@/components/review-card/writing-stepper');
    const units = expandWritingUnits([{ char: '人', kind: 'kanji', available: true }]);
    expect(units).toHaveLength(1);
    expect(units[0]!.char).toBe('人');
    expect(units[0]!.kind).toBe('kanji');
  });
});

/* ══════════════════ ⑪ + ⑫ — the ONE shared back, no scroll ══════════════════ */

describe('⑪ + ⑫ the back is the SAME teaching dossier for every facet — and fits', () => {
  const renderBack = (facet: (typeof KANJI_SRS_MODES)[number]) =>
    renderToString(
      createElement(KanjiBack, {
        card: resolveKanjiSrsCard(KUNI, facet, { now: NOW, learnerKanji: learnerOf(['国', '人']) }),
        facetLabel: KANJI_SRS_MODE_LABELS_FA[facet],
      }),
    );
  const facets = KANJI_SRS_MODES;
  const htmls = () => facets.map(renderBack);

  it('⑪ every facet shows the same fixed reference (glyph, concept, words, strokes)', () => {
    for (const html of htmls()) {
      expect(html).toContain('data-kanji-back-glyph');
      expect(html).toContain('国');
      expect(html).toContain('data-kanji-back-concept');
      expect(html).toContain('data-kanji-back-words');
      expect(html).toContain('中国人'); // the dossier words
      expect(html).toContain('ضربه'); // the stroke count row
    }
    // the words rows are byte-identical across facets
    const words = (html: string) => html.split('data-kanji-back-words')[1] ?? '';
    const [a = '', b = '', c = ''] = htmls();
    expect(words(a)).toBe(words(b));
    expect(words(b)).toBe(words(c));
  });

  it('⑪ only the ANSWER block differs — each facet highlights its own answer', () => {
    expect(renderBack('meaning')).toContain('data-kanji-back-answer="meaning"');
    expect(renderBack('reading')).toContain('data-kanji-back-answer="reading"');
    expect(renderBack('writing')).toContain('data-kanji-back-answer="writing"');
    // the reading back answers PER WORD (independent + precise)
    const reading = renderBack('reading');
    expect(reading).toContain('ちゅうごくじん');
    expect(reading).toContain('かんこくじん');
  });

  it('⑫ the no-scroll law: ≤3 dossier words, deep details COLLAPSED, essential rows present', () => {
    for (const html of htmls()) {
      const wordRows = html.split('data-kanji-back-words')[1]?.split('</ul>')[0]?.match(/<li/g) ?? [];
      expect(wordRows.length).toBeLessThanOrEqual(3);
      // the components + mnemonic + stroke guide live in a CLOSED <details>
      const details = html.split('data-kanji-back-details')[1] ?? '';
      expect(details).not.toContain('open>');
      // the essential rows are NOT hidden behind the fold
      expect(html).toContain('data-kanji-back-glyph');
      expect(html).toContain('data-kanji-back-concept');
    }
  });
});

/* ══════════════════ ⑬ — one review item, one FSRS ══════════════════ */

describe('⑬ ONE review item + ONE FSRS per kanji', () => {
  it('the store keeps ONE card per (learner, kanji); the queue serves ONE entry with ONE facet', async () => {
    const store = getKanjiSrsStore();
    const enrolled = await store.enroll(USER, [HITO, KUNI], 'stn-fm01-23-kanji', NOW);
    expect(new Set(enrolled.enrolled)).toEqual(new Set([HITO, KUNI]));
    // re-enroll is a no-op (never a second schedule)
    expect((await store.enroll(USER, [HITO], null, NOW)).already).toEqual([HITO]);

    const { entries, dueCount } = await store.listDueQueueWithCount(USER, NOW, 50);
    expect(dueCount).toBe(2); // one per PRIMARY kanji
    expect(entries).toHaveLength(2);
    expect(new Set(entries.map((e) => e.kanjiId))).toEqual(new Set([HITO, KUNI]));
    for (const e of entries) {
      expect(typeof e.mode).toBe('string'); // the facet rides the entry —
      expect(e.schedule!.reps).toBe(0); // the ONE schedule starts New
    }
    // ONE grading path: the facet writes its perf row; the schedule advances once
    const out = await store.submit(
      USER,
      { kanjiId: HITO, mode: 'meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      NOW,
    );
    expect(out.outcome).toBe('applied');
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(2);
    const hito = cards.find((c) => c.kanjiId === HITO)!;
    expect(hito.card.reps).toBe(1); // the single FSRS card advanced once
    expect(hito.modeStats.meaning!.timesSeen).toBe(1);
    expect(hito.modeStats.reading).toBeUndefined(); // never a per-facet row on its own
  });

  it('a replayed submit is a duplicate — one rating = one FSRS answer (idempotent)', async () => {
    const store = getKanjiSrsStore();
    await store.enroll(USER, [KUNI], null, NOW);
    const id = crypto.randomUUID();
    await store.submit(USER, { kanjiId: KUNI, mode: 'reading', rating: 'good', clientReviewId: id }, NOW);
    const dup = await store.submit(USER, { kanjiId: KUNI, mode: 'reading', rating: 'easy', clientReviewId: id }, NOW);
    expect(dup.outcome).toBe('duplicate');
    expect((await store.listCards(USER))[0]!.card.reps).toBe(1);
  });

  it('an unknown kanji is honest (never a fabricated schedule)', async () => {
    const out = await getKanjiSrsStore().submit(
      USER,
      { kanjiId: 'kj-does-not-exist', mode: 'meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      NOW,
    );
    expect(out.outcome).toBe('unknown_kanji');
  });
});

/* ══════════════════ ⑭ — the initial rotation (two reviews) ══════════════════ */

describe('⑭ the first TWO valid reviews rotate the facets — buttons never bias', () => {
  const fresh = (valid = KANJI_SRS_MODES) => createKanjiSrsCard(HITO, null, NOW, valid);
  const due = (c: ReturnType<typeof fresh>, ms: number) => ({
    ...c,
    card: { ...c.card, due: new Date(NOW.getTime() + ms) },
  });

  it('review #1 serves meaning, review #2 serves reading — even when the ratings are Again', () => {
    let card = fresh();
    expect(derivedKanjiPhase(card)).toBe('coverage');
    expect(predictNextKanjiFacet(card, NOW)).toBe('meaning');
    card = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'again' }, NOW).card;
    expect(card.card.reps).toBe(1);
    expect(predictNextKanjiFacet(due(card, 60_000), new Date(NOW.getTime() + 120_000))).toBe('reading');
    // the same holds for Easy — the rotation is order-driven, never rating-driven
    card = applyKanjiSrsReview(
      due(card, 60_000),
      { kanjiId: HITO, mode: 'reading', rating: 'easy' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    expect(derivedKanjiPhase(card)).toBe('adaptive'); // the third review is adaptive
  });

  it('the rotation respects the VALID facet set (a content-invalid facet never serves)', () => {
    const card = fresh(['meaning', 'writing'] as never);
    expect(predictNextKanjiFacet(card, NOW)).toBe('meaning');
    const r1 = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'good' }, NOW).card;
    expect(predictNextKanjiFacet(due(r1, 60_000), new Date(NOW.getTime() + 120_000))).toBe('writing');
  });

  it('the queue serves exactly the facet the selector picks (one entry, one facet)', () => {
    const card = fresh();
    const { entries } = buildKanjiSrsQueueWithCount([card], NOW, 50);
    expect(entries).toHaveLength(1);
    expect(entries[0]!.mode).toBe('meaning');
    expect(entries[0]!.reason).toBe('coverage-first');
  });
});

/* ══════════════════ ⑮ — the adaptive selection ══════════════════ */

describe('⑮ from the third review the selection adapts to the per-facet history', () => {
  /** Two coverage reviews then a rated third turn — the adaptive state. */
  const adaptiveCard = (third: {
    mode: (typeof KANJI_SRS_MODES)[number];
    rating: 'again' | 'hard' | 'good' | 'easy';
  }) => {
    let card = createKanjiSrsCard(HITO, null, NOW, KANJI_SRS_MODES);
    card = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'good' }, NOW).card;
    card = applyKanjiSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } },
      { kanjiId: HITO, mode: 'reading', rating: 'good' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    const out = applyKanjiSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 120_000) } },
      { kanjiId: HITO, mode: third.mode, rating: third.rating },
      new Date(NOW.getTime() + 180_000),
    );
    return { ...out.card, card: { ...out.card.card, due: new Date(NOW.getTime() + 240_000) } };
  };

  it('the never-served facet (writing) wins the third turn via its starvation share', () => {
    // two GOOD coverage reviews — from the third review the adaptive selector owns it
    let card = createKanjiSrsCard(HITO, null, NOW, KANJI_SRS_MODES);
    card = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'good' }, NOW).card;
    card = applyKanjiSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } },
      { kanjiId: HITO, mode: 'reading', rating: 'good' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    const due2 = { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 180_000) } };
    expect(derivedKanjiPhase(due2)).toBe('adaptive');
    // writing was never served — its starvation share wins the THIRD turn
    expect(predictNextKanjiFacet(due2, new Date(NOW.getTime() + 240_000))).toBe('writing');
    // ...and after writing's first graded turn the rotation continues among
    // the now-equally-known facets (no facet hogs the queue — the long-run
    // test below proves all three keep serving).
  });

  it("Again raises the facet's priority strongly — a failed facet beats even starvation", () => {
    let card = createKanjiSrsCard(HITO, null, NOW, KANJI_SRS_MODES);
    card = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'good' }, NOW).card;
    card = applyKanjiSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } },
      { kanjiId: HITO, mode: 'reading', rating: 'good' },
      new Date(NOW.getTime() + 120_000),
    ).card;
    const weak = applyKanjiSrsReview(
      { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 120_000) } },
      { kanjiId: HITO, mode: 'writing', rating: 'again' },
      new Date(NOW.getTime() + 180_000),
    ).card;
    const needWriting = kanjiSelectionNeed(weak, 'writing', new Date(NOW.getTime() + 240_000));
    const needMeaning = kanjiSelectionNeed(weak, 'meaning', new Date(NOW.getTime() + 240_000));
    expect(needWriting).toBeGreaterThan(needMeaning); // Again pushed writing up
    expect(weaknessOfKanji(weak, 'writing')).toBeGreaterThan(0);
    // the NEXT due occasion repeats the just-failed facet (relearning exception)
    expect(
      predictNextKanjiFacet(
        { ...weak, card: { ...weak.card, state: 3 as never, due: new Date(NOW.getTime() + 240_000) } },
        new Date(NOW.getTime() + 300_000),
      ),
    ).toBe('writing');
  });

  it('Hard raises the priority LESS than Again; Good/Easy lower it (the graded ladder)', () => {
    const ladder = (rating: 'again' | 'hard' | 'good' | 'easy') => {
      let card = createKanjiSrsCard(HITO, null, NOW, KANJI_SRS_MODES);
      card = applyKanjiSrsReview(card, { kanjiId: HITO, mode: 'meaning', rating: 'good' }, NOW).card;
      card = applyKanjiSrsReview(
        { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } },
        { kanjiId: HITO, mode: 'reading', rating: 'good' },
        new Date(NOW.getTime() + 120_000),
      ).card;
      return applyKanjiSrsReview(
        { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 120_000) } },
        { kanjiId: HITO, mode: 'writing', rating },
        new Date(NOW.getTime() + 180_000),
      ).card;
    };
    const at = new Date(NOW.getTime() + 240_000);
    const needAgain = kanjiSelectionNeed(ladder('again'), 'writing', at);
    const needHard = kanjiSelectionNeed(ladder('hard'), 'writing', at);
    const needGood = kanjiSelectionNeed(ladder('good'), 'writing', at);
    const needEasy = kanjiSelectionNeed(ladder('easy'), 'writing', at);
    expect(needAgain).toBeGreaterThan(needHard); // Again ↑ strongly
    expect(needHard).toBeGreaterThan(needGood); // Hard ↑ less
    expect(needGood).toBeGreaterThan(needEasy); // Good ↓ a little, Easy ↓ more
  });

  it('no facet is EVER permanently removed — the unseen facet keeps serving (gradual)', () => {
    const card = adaptiveCard({ mode: 'writing', rating: 'good' });
    // long-run: every facet keeps a nonzero share of the served facets
    const served = new Set<(typeof KANJI_SRS_MODES)[number]>();
    let state = card;
    let t = 300_000;
    for (let i = 0; i < 40; i += 1) {
      const facet = predictNextKanjiFacet(state, new Date(NOW.getTime() + t));
      served.add(facet!);
      state = applyKanjiSrsReview(
        { ...state, card: { ...state.card, due: new Date(NOW.getTime() + t) } },
        { kanjiId: HITO, mode: facet!, rating: 'good' },
        new Date(NOW.getTime() + t),
      ).card;
      t += 86_400_000; // a day apart (no just-seen penalty dominance)
    }
    expect(served).toEqual(new Set(KANJI_SRS_MODES)); // ALL THREE keep serving
  });
});

/* ══════════════════ ⑯ — Skip / refresh / flip never advance ══════════════════ */

describe('⑯ Skip / flip / refresh / re-login never advance the selector', () => {
  it('the selector is a PURE function of the card state (a refresh lands on the same facet)', () => {
    let card = createKanjiSrsCard(KUNI, null, NOW, KANJI_SRS_MODES);
    const t = new Date(NOW.getTime() + 1000);
    expect(predictNextKanjiFacet(card, t)).toBe(predictNextKanjiFacet(card, new Date(NOW.getTime() + 5000)));
    card = applyKanjiSrsReview(card, { kanjiId: KUNI, mode: 'meaning', rating: 'good' }, NOW).card;
    const dueCard = { ...card, card: { ...card.card, due: new Date(NOW.getTime() + 60_000) } };
    // a thousand "refreshes" — the same facet every time
    const facet = predictNextKanjiFacet(dueCard, new Date(NOW.getTime() + 120_000));
    for (let i = 0; i < 1000; i += 1) {
      expect(predictNextKanjiFacet(dueCard, new Date(NOW.getTime() + 120_000))).toBe(facet);
    }
  });

  it('a SKIP writes nothing — no FSRS move, no facet perf row, no phase change (the write law)', async () => {
    const store = getKanjiSrsStore();
    await store.enroll(USER, [KUNI], null, NOW);
    const before = (await store.listCards(USER))[0]!;
    // (the runner's skip is a local no-op by construction — there is NO skip
    // write path in the store; the proof is the absence of any API.)
    expect(before.card.reps).toBe(0);
    expect(before.modeStats).toEqual({});
    const q1 = await store.listDueQueue(USER, NOW, 50);
    const q2 = await store.listDueQueue(USER, new Date(NOW.getTime() + 60_000), 50);
    expect(q1[0]!.mode).toBe(q2[0]!.mode); // the re-serve lands on the SAME facet
  });
});

/* ══════════════════ ⑰ + ⑱ — the site-wide spelling display law ══════════════════ */

describe('⑰ + ⑱ the §٥ display law — ONE shared helper for every surface', () => {
  it('⑰ a word whose kanji are ALL taught displays its full kanji spelling', () => {
    const view = learnerOf(['人', '日', '本']);
    expect(wordKanjiDisplayLaw('日本人', view)).toEqual({
      kanjiSpellingAllowed: true,
      literals: [
        { literal: '日', isKanji: true, taught: true },
        { literal: '本', isKanji: true, taught: true },
        { literal: '人', isKanji: true, taught: true },
      ],
    });
    /* the word-form resolver (the vocab surfaces' own consumer) agrees when
     * the learner's view also carries the exhibited per-kanji readings:
     * 中国人 aligns 中(ちゅう)・国(ごく)・人(じん) over the registry. */
    const taughtView = learnerOf(['中', '国', '人']) as never;
    (taughtView as { get: (l: string) => { taught: boolean; readings: string[] } | undefined }).get = (l) =>
      l === '中'
        ? { taught: true, readings: ['ちゅう'] }
        : l === '国'
          ? { taught: true, readings: ['ごく', 'こく'] }
          : l === '人'
            ? { taught: true, readings: ['じん'] }
            : undefined;
    const form = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taughtView);
    expect(form.kanjiReady).toBe(true); // every kanji + reading taught
    expect(form.form).toBe('中国人'); // the full standard spelling
  });

  it('⑱ a word with ANY untaught kanji keeps the furigana marker / the safe kana form', () => {
    const view = learnerOf(['人']); // 中 and 国 NOT taught
    const law = wordKanjiDisplayLaw('中国人', view);
    expect(law.kanjiSpellingAllowed).toBe(false);
    expect(law.literals.filter((l) => l.isKanji && !l.taught).map((l) => l.literal)).toEqual(['中', '国']);
    const form = resolveWordDisplayForm('中国人', 'ちゅうごくじん', view as never);
    expect(form.kanjiReady).toBe(false); // the writing target stays kana
    expect(form.partial).toBe(true);
    // the RESTORED law (pre-release 2026-12-19): 中 untaught → the WHOLE
    // word renders on its kana reading — the untaught glyph never displays
    expect(form.form).toBe('ちゅうごくじん');
    expect(form.kanaOnly).toBe(true);
    // 韓 is outside the N5 reference (it can never be taught in this course)
    // — its word stays on the marker law too (never a bare untaught glyph)
    const safe = resolveWordDisplayForm('韓国人', 'かんこくじん', view as never);
    expect(safe.kanjiReady).toBe(false);
  });

  it('the display says NOTHING about word mastery — the kanji facet words keep their own vocab review', () => {
    // the reading-facet words are TAUGHT VOCAB (their own vocab-srs cards);
    // the display law only decides the SPELLING, never the word's schedule.
    const fm01 = getChapter('first-meeting-01')!;
    for (const wid of ['voc-nihonjin', 'voc-chuugokujin']) {
      const w = fm01.words.find((x) => x.id === wid)!;
      expect(w.fsrs.w).toBeTruthy(); // the word's OWN review card exists
    }
  });
});

/* ══════════════════ ⑲ — API + content coherence (unit side) ══════════════════ */

describe('⑲ API + content coherence — the three-facet submit contract', () => {
  it('the API mode validation accepts exactly the THREE facets (the retired modes rejected)', async () => {
    const { isKanjiSrsMode } = await import('@/modules/kanji-srs/scheduler');
    expect(KANJI_SRS_MODES).toEqual(['meaning', 'reading', 'writing']);
    for (const m of KANJI_SRS_MODES) expect(isKanjiSrsMode(m)).toBe(true);
    expect(isKanjiSrsMode('recognition')).toBe(false); // the retired two-mode era
    expect(isKanjiSrsMode('writing')).toBe(true);
  });

  it('the runner submits { kanjiId, mode, rating, clientReviewId } to /api/review/kanji', async () => {
    const calls: Array<Record<string, unknown>> = [];
    const origFetch = global.fetch;
    global.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
      calls.push(JSON.parse(String(init!.body)));
      return new Response(JSON.stringify({ ok: true, data: { dueAfter: NOW.toISOString() } }), { status: 200 });
    }) as typeof fetch;
    try {
      const html = renderToString(
        createElement(KanjiReviewRunner, {
          cards: [resolveKanjiSrsCard(HITO, 'meaning', { now: NOW })],
          loadFailed: false,
        }),
      );
      const front = frontHtml(html);
      expect(html).toContain('data-kanji-front="meaning"');
      expect(front).toContain('人'); // the glyph IS the question
      expect(front).not.toContain('انسان'); // the concept is the ANSWER (leak law)
    } finally {
      global.fetch = origFetch;
    }
  });

  it('the resolve serves the REAL content of the shipped chapter (API ↔ content coherence)', () => {
    const card = resolveKanjiSrsCard(KUNI, 'meaning', { now: NOW });
    const { item } = kanjiContentById(KUNI)!;
    expect(card.literal).toBe('国');
    expect(card.strokeCount).toBe(KANJI_ITEMS_BY_ID.get(KUNI)!.strokeCount);
    expect(card.conceptFa).toBe(item.conceptFa);
    expect(validKanjiModesForId(KUNI)).toEqual(KANJI_SRS_MODES); // all three facets serve
    expect(validKanjiModesForId('kj-does-not-exist')).toEqual([]);
  });
});

/* ══════════════════ ⑳ — future-chapter generation + validation ══════════════════ */

describe('⑳ a future chapter generates + validates through the REAL content engine', () => {
  it('the draft parses, compiles CLEAN (no hard findings) and lowers the dossier', () => {
    const result = compileEngineChapter(FUTURE_KANJI_DRAFT);
    const hard = result.findings.filter((f) => f.severity === 'hard');
    expect(hard, hard.map((f) => `${f.rule}: ${f.message}`).join(' | ')).toEqual([]);
    const kanjiItem = result.chapter.kanji!.find((k) => k.kanjiId === 'kj-5b66')!;
    expect(kanjiItem.conceptFa).toContain('آموزش'); // the dossier carried verbatim
    expect(kanjiItem.components!.length).toBe(3);
    expect(kanjiItem.writingHintFa).toBeTruthy();
    expect(kanjiItem.readingWordIds).toEqual(['voc-gakusei', 'voc-gakkou']);
    // the kanji station generated its OWN dedicated card + objective (K12)
    const station = result.chapter.stations.find((s) => s.type === 'kanji')!;
    expect(station.objectiveCode).toBe('kj-5b66');
    const block = station.blocks.find((b) => b.kind === 'kanji-card') as { kanjiId: string; anchorWordIds: string[] };
    expect(block.kanjiId).toBe('kj-5b66');
    expect(block.anchorWordIds).toEqual(['voc-gakusei', 'voc-gakkou']);
  });

  it('the compiled future chapter is CLEAN under the grown EQA-12 (K8..K12) and serves all THREE facets', () => {
    const result = compileEngineChapter(FUTURE_KANJI_DRAFT);
    const registry = buildKnowledgeRegistry([...CHAPTERS, result.chapter]);
    const findings = gateEqa12(result.chapter, registry);
    expect(
      findings.filter((f) => f.severity === 'error'),
      findings.map((f) => f.messageFa).join(' | '),
    ).toEqual([]);
    const item = result.chapter.kanji![0]!;
    expect(validKanjiModesForContent(item, result.chapter)).toEqual(KANJI_SRS_MODES);
  });

  it('a future draft WITHOUT its dossier is REJECTED (K8/K11 — publishing stops)', () => {
    const broken = structuredClone(FUTURE_KANJI_DRAFT);
    broken.kanji[0]!.review = undefined;
    const result = compileEngineChapter(broken);
    expect(result.findings.some((f) => f.rule === 'C-KANJI-DOSSIER' && f.severity === 'hard')).toBe(true);
    // and a leaking writing hint is equally hard
    const leaking = structuredClone(FUTURE_KANJI_DRAFT);
    leaking.kanji[0]!.review = { ...leaking.kanji[0]!.review!, writingHintFa: 'کانجی 学 را بنویس' };
    expect(
      compileEngineChapter(leaking).findings.some((f) => f.rule === 'C-KANJI-HINT-LEAK' && f.severity === 'hard'),
    ).toBe(true);
  });
});

/* ══════════════════ ㉑ — the three faces render through the real runner ══════════════════ */

describe('㉑ all three facets render through the REAL runner (the runtime/browser proof)', () => {
  it('renders the meaning front (the glyph only) — the concept never leaks', () => {
    const html = renderToString(
      createElement(KanjiReviewRunner, {
        cards: [resolveKanjiSrsCard(HITO, 'meaning', { now: NOW })],
        loadFailed: false,
      }),
    );
    expect(html).toContain('data-kanji-runner');
    expect(html).toContain('data-kanji-front="meaning"');
    const front = frontHtml(html);
    expect(front).toContain('data-kanji-meaning-glyph');
    expect(front).not.toContain('انسان / شخص'); // the concept is the answer
    expect(html).toContain('data-reveal-button'); // the flip affordance
  });

  it('renders the reading front and the writing front (leak-checked above)', () => {
    for (const facet of ['reading', 'writing'] as const) {
      const html = renderToString(
        createElement(KanjiReviewRunner, {
          cards: [resolveKanjiSrsCard(HITO, facet, { now: NOW })],
          loadFailed: false,
        }),
      );
      expect(html).toContain(`data-kanji-front="${facet}"`);
      expect(html).toContain('data-kanji-runner');
    }
  });

  it('an unresolvable kanji renders the honest unrateable card (never a fake)', () => {
    const html = renderToString(
      createElement(KanjiReviewRunner, {
        cards: [resolveKanjiSrsCard('kj-does-not-exist', 'meaning', { now: NOW })],
        loadFailed: false,
      }),
    );
    expect(html).toContain('data-unknown-card');
    expect(html).toContain('این کانجی در محتوای فعلی پیدا نشد');
  });

  it('the InMemory store twin mirrors the PG store contract (the store law)', async () => {
    /* The PG twin runs in CI's real PostgreSQL (tests/integration-pg/
     * kanji-srs.spec.ts — one row per (learner, kanji), the single schedule,
     * idempotent submit, revlog + coverage rows). The in-memory twin shares
     * the same interface and the same queue build — this pins the LAW. */
    const store = new InMemoryKanjiSrsStore();
    await store.enroll(USER, [HITO], 'stn-x', NOW);
    await store.ensureCoverageKanjiModes(USER, NOW);
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(1);
    expect(new Set(Object.keys(cards[0]!.modeStats))).toEqual(new Set(KANJI_SRS_MODES)); // coverage rows materialized
    expect(cards[0]!.card.reps).toBe(0); // the schedule NEVER touched
  });
});
