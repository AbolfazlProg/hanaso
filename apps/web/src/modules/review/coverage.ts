/**
 * HANASO — REVIEW COVERAGE (owner mission §۲, 2026-12-08; R4 2026-12-10):
 * the honest «X از Y واژه» line on the hub's vocab category + the shared
 * word→source map for the Review Library.
 *
 * It answers the exact expectation gap the owner hit: chapter 2 carries 11
 * vocab words across TWO stations (8 + 3); completing ONE section enrolls
 * only its own words. The coverage line says so with REAL numbers — the
 * chapter's taught-by-a-vocab-card words vs what the learner's completed
 * stations have actually enrolled — never a projection, never a guess.
 *
 * R4 (the scope law): the inventory and the source map now come from
 * `modules/vocab-srs/eligibility` — the SAME module the Pg store filters by.
 * The kana chapters never enter the word-review scope, and a word counts as
 * covered only when a station that teaches it is actually completed.
 */
import { CHAPTERS } from '@/modules/curriculum';
import { getFsrsReviewStore, getStationProgressStore, getVocabSrsStore } from '@/lib/poc/stores';
import { VOCAB_WORD_SOURCE, isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';

/** The legacy FSRS card fields the coverage line reads (kind + enrolling station). */
import type { Station } from '@/modules/curriculum/types';

/** The vocab inventory per chapter: vocab-card blocks ONLY (dialogue-only
 *  words are not reviewable — the mission's §۵ admission rule), restricted to
 *  the review scope (first-meeting-01 onward). */
const CHAPTER_VOCAB: Array<{ slug: string; words: string[] }> = CHAPTERS.filter((chapter) =>
  isVocabReviewChapter(chapter.slug),
).map((chapter) => ({
  slug: chapter.slug,
  words: [...VOCAB_WORD_SOURCE].filter(([, source]) => source.chapter === chapter.slug).map(([wordId]) => wordId),
}));

/** wordId → { chapter, stations } — re-exported from the ONE eligibility
 *  source so the library page, the library feed API and the store filter can
 *  never disagree. */
export { VOCAB_WORD_SOURCE };

export interface VocabCoverage {
  /** words the learner has been TAUGHT — a completed station carries their vocab-card (the R4 scope law) */
  taught: number;
  /** taught words that hold a review card (the integrity number: must equal `taught`) */
  enrolled: number;
  chapters: Array<{ slug: string; total: number; taught: number; enrolled: number }>;
}

/*
 * L02-QUALITY-REMEDIATION 2026-12 — the honest denominator. Before this the
 * hub said «۴ واژه از ۸۴ واژهٔ فصل‌های تمام‌شده‌ات در مرور است» to a learner who
 * had completed TWO stations of Lesson 01: 84 was every word of every chapter
 * in review scope (Lessons 01 + 02), none of them «completed chapters». A
 * learner reading «4 of 84» concludes the other 80 cards were never created —
 * the exact report this mission answers. The denominator is now the words the
 * learner's COMPLETED stations actually teach, so the line is a true
 * integrity check (enrolled == taught) instead of a false promise.
 */
export async function countChapterVocabCoverage(learnerId: string): Promise<VocabCoverage> {
  const [cards, progress, legacyCards] = await Promise.all([
    getVocabSrsStore().listCards(learnerId),
    getStationProgressStore().listForUser(learnerId),
    getFsrsReviewStore()
      .listCards(learnerId)
      .catch(() => []),
  ]);
  const completed = new Set(progress.filter((r) => r.status === 'completed').map((r) => r.stationSlug));
  const enrolledWords = new Set(cards.map((c) => c.wordId));
  /* LEARNER-QA L3-0019: the hub's «کارت در مخزن» for واژه counts the word cards
   * PLUS the single-word expressions the two-label law shows as words (はい,
   * そうですか…). The coverage line counted only the word cards and read
   * «۸۴ واژهٔ درس‌داده‌شده» next to «۹۳ کارت در مخزن». The taught and enrolled
   * numbers now carry the same single-word expression cards, so the integrity
   * check (enrolled == taught) is the one the learner can verify on screen. */
  const legacyExpressionIds = new Set(legacyCards.filter((c) => c.kind === 'chrk').map((c) => c.itemId));
  /* CP12 (production r01): the two-label law was read through the review-card
   * registry, which resolves to «unknown» on the server until its index is
   * built — the line still read «۸۴» next to «۹۳ کارت در مخزن». The authored
   * term is content data: a chrk expression whose Japanese has no space is a
   * word (the same law the library applies), read straight from the chapter. */
  type Expr = { id: string; ja?: string; fsrs?: { chrk?: string } };
  const expressionById = new Map<string, Expr>();
  for (const chapter of CHAPTERS)
    for (const e of (chapter as { expressions?: Expr[] }).expressions ?? []) expressionById.set(e.id, e);
  const countedSingleWords = new Set<string>();
  for (const chapter of CHAPTERS) {
    for (const station of chapter.stations as Station[]) {
      if (!completed.has(station.slug)) continue;
      for (const block of station.blocks ?? []) {
        if (block.kind !== 'expression-card') continue;
        /* the block names the content id; the learner's card carries the fsrs id
         * (Lesson 1: chrk-soodesuka → chrk-fm01-soodesuka) — match either. */
        const expr = expressionById.get(block.expressionId);
        const cardId = expr?.fsrs?.chrk ?? block.expressionId;
        if (!legacyExpressionIds.has(cardId) && !legacyExpressionIds.has(block.expressionId)) continue;
        const term = expr?.ja ?? '';
        if (term && !/\s/.test(term)) countedSingleWords.add(cardId);
      }
    }
  }
  const chapters = CHAPTER_VOCAB.map(({ slug, words }) => ({
    slug,
    total: words.length,
    taught: words.filter((w) => (VOCAB_WORD_SOURCE.get(w)?.stations ?? []).some((st) => completed.has(st))).length,
    enrolled: words.filter((w) => enrolledWords.has(w)).length,
  }));
  /* one card, one count — the same expression may be hosted by two stations */
  const singleWordExpressions = countedSingleWords.size;
  const taught = chapters.reduce((a, c) => a + c.taught, 0) + singleWordExpressions;
  const enrolled = chapters.reduce((a, c) => a + c.enrolled, 0) + singleWordExpressions;
  return { taught, enrolled, chapters };
}
