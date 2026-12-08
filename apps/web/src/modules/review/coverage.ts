/**
 * HANASO — REVIEW COVERAGE (owner mission §۲, 2026-12-08): the honest
 * «X از Y واژه» line on the hub's vocab category + the shared word→source
 * map for the Review Library.
 *
 * It answers the exact expectation gap the owner hit: chapter 2 carries 11
 * vocab words across TWO stations (8 + 3); completing ONE section enrolls
 * only its own words. The coverage line says so with REAL numbers — the
 * chapter's taught-by-a-vocab-card words vs what the learner's completed
 * stations have actually enrolled — never a projection, never a guess.
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { Station } from '@/modules/curriculum/types';
import { getVocabSrsStore } from '@/lib/poc/stores';

/** The vocab inventory per chapter: vocab-card blocks ONLY (dialogue-only
 *  words are not reviewable — the mission's §۵ admission rule). */
const CHAPTER_VOCAB: Array<{ slug: string; words: string[]; stationsByWord: Map<string, string[]> }> = CHAPTERS.map(
  (chapter) => {
    const words: string[] = [];
    const stationsByWord = new Map<string, string[]>();
    for (const station of chapter.stations as Station[]) {
      for (const block of station.blocks ?? []) {
        if (block.kind === 'vocab-card' && block.wordId) {
          if (!words.includes(block.wordId)) words.push(block.wordId);
          const stations = stationsByWord.get(block.wordId) ?? [];
          if (!stations.includes(station.slug)) stations.push(station.slug);
          stationsByWord.set(block.wordId, stations);
        }
      }
    }
    return { slug: chapter.slug, words, stationsByWord };
  },
);

/** wordId → { chapter, stations } — ONE shared source for the library page,
 *  the library feed API and any future drill-down. */
export const VOCAB_WORD_SOURCE = new Map<string, { chapter: string; stations: string[] }>();
for (const chapter of CHAPTER_VOCAB) {
  for (const wordId of chapter.words) {
    VOCAB_WORD_SOURCE.set(wordId, {
      chapter: chapter.slug,
      stations: chapter.stationsByWord.get(wordId) ?? [],
    });
  }
}

export interface VocabCoverage {
  /** Distinct vocab words across ALL chapters' vocab-card blocks. */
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
