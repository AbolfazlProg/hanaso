/**
 * HANASO — VOCAB REVIEW ELIGIBILITY (owner mission 2026-12-10 «ROOT-FIX
 * ساختار و تجربه Review» §۲, R4).
 *
 * THE SCOPE LAW (the owner's words):
 *  «محدوده‌ی Review واژگان باید از فصل دوم یعنی first-meeting-01 شروع شود.
 *   واژگان فصل اول نباید وارد Review واژگان شوند. واژگان یک ایستگاه تا
 *   زمانی که همان ایستگاه واقعاً توسط همان کاربر Completed نشده، نباید در
 *   Review، Library، Preview، Review All یا شمارنده‌ها نمایش داده شوند.»
 *
 * This module is the ONE pure source for both halves of that law:
 *  1. the chapter scope — only chapters from `first-meeting-01` onward carry
 *     reviewable vocabulary. The kana chapters (chapter 01 / 01+) teach
 *     characters, not words; a vocab-card block there (current content has
 *     none) would never enter the word-review engine.
 *  2. the station-completion gate — a word is eligible only when the SAME
 *     learner has actually COMPLETED a station that teaches it. Merely
 *     visiting the lesson, reading the dialogue or seeing an example is not
 *     completion (the mission's «صرف مشاهده ... تکمیل ایستگاه نیست»).
 *
 * `VOCAB_WORD_SOURCE` is built once per process from the SAME content registry
 * the station route and the backfill read, so the three can never disagree.
 * The Postgres store applies `eligibleVocabCards` to every read (listCards +
 * queue); the in-memory DEV/TEST twin stays permissive so unit tests can pin
 * the scheduler/counters without seeding a progress table — the law itself is
 * pinned by the pure tests below and by the Pg integration test.
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { Station } from '@/modules/curriculum/types';

/** The first chapter whose vocabulary belongs to the word-review scope. */
export const VOCAB_REVIEW_START_CHAPTER = 'first-meeting-01';

const START_INDEX = CHAPTERS.findIndex((c) => c.slug === VOCAB_REVIEW_START_CHAPTER);
if (START_INDEX < 0) {
  throw new Error(
    `vocab-srs/eligibility: the review start chapter «${VOCAB_REVIEW_START_CHAPTER}» is missing from CHAPTERS — the content contract changed`,
  );
}

/** True for `first-meeting-01` and every chapter after it; false for the kana
 *  chapters. Unknown slugs are out of scope (honest exclusion, never a guess). */
export function isVocabReviewChapter(chapterSlug: string): boolean {
  const index = CHAPTERS.findIndex((c) => c.slug === chapterSlug);
  return index >= START_INDEX;
}

export interface VocabWordSource {
  /** The chapter whose vocab-card block teaches this word. */
  chapter: string;
  /** Every station (in the review scope) carrying a vocab-card for it. */
  stations: string[];
}

/** wordId → { chapter, stations } — ONE shared source for the library, the
 *  coverage line, the store eligibility filter and any future drill-down. */
export const VOCAB_WORD_SOURCE = new Map<string, VocabWordSource>();
for (const chapter of CHAPTERS) {
  if (!isVocabReviewChapter(chapter.slug)) continue; // chapter 01 words never enter
  for (const station of chapter.stations as Station[]) {
    for (const block of station.blocks ?? []) {
      if (block.kind !== 'vocab-card' || !block.wordId) continue;
      const source = VOCAB_WORD_SOURCE.get(block.wordId) ?? { chapter: chapter.slug, stations: [] };
      if (!source.stations.includes(station.slug)) source.stations.push(station.slug);
      VOCAB_WORD_SOURCE.set(block.wordId, source);
    }
  }
}

/**
 * Keep only the cards the learner is allowed to see: the word must live in the
 * review-scope content AND at least one station that teaches it (or the
 * station that enrolled it, if content moved since) must be COMPLETED by the
 * SAME learner. History is never deleted — an ineligible row simply stops
 * being served, counted or previewed (the mission's «سوابق معتبر را حفظ کن»).
 */
export function eligibleVocabCards<T extends { wordId: string; enrolledStation?: string | null }>(
  cards: T[],
  completedStations: ReadonlySet<string>,
): T[] {
  return cards.filter((card) => {
    const source = VOCAB_WORD_SOURCE.get(card.wordId);
    if (!source) return false; // not in the review scope's content
    const taughtByCompletedStation = source.stations.some((slug) => completedStations.has(slug));
    const enrolledByCompletedStation =
      card.enrolledStation !== null && card.enrolledStation !== undefined
        ? completedStations.has(card.enrolledStation)
        : false;
    return taughtByCompletedStation || enrolledByCompletedStation;
  });
}
