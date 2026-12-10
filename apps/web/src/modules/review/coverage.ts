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
import { getVocabSrsStore } from '@/lib/poc/stores';
import { VOCAB_WORD_SOURCE, isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';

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
  /** Distinct vocab words across the review-scope chapters' vocab-card blocks. */
  chapterTotal: number;
  /** Of those, the learner holds an enrolled vocab card. */
  enrolled: number;
  /** Per-chapter detail (slugs + counts) — for future drill-downs. */
  chapters: Array<{ slug: string; total: number; enrolled: number }>;
}

export async function countChapterVocabCoverage(learnerId: string): Promise<VocabCoverage> {
  const cards = await getVocabSrsStore().listCards(learnerId);
  const enrolledWords = new Set(cards.map((c) => c.wordId));
  const chapters = CHAPTER_VOCAB.map(({ slug, words }) => ({
    slug,
    total: words.length,
    enrolled: words.filter((w) => enrolledWords.has(w)).length,
  }));
  const chapterTotal = chapters.reduce((a, c) => a + c.total, 0);
  const enrolled = chapters.reduce((a, c) => a + c.enrolled, 0);
  return { chapterTotal, enrolled, chapters };
}
