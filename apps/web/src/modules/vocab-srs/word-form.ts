/**
 * HANASO — THE CENTRAL WORD-FORM RESOLVER (server entry).
 *
 * REVIEW-PRE-RELEASE 2026-12-19: the word-display LAW itself moved to
 * `curriculum/knowledge/word-display.ts` — a PURE module importable from
 * both server and client — so the shared `WordFormText` component (every
 * word surface: review fronts/backs, the teaching vocab-card, Library)
 * consumes the ONE implementation and the law can never fork again.
 *
 * The LAW (owner order 2026-12-19 — the restored original):
 *  - a word whose kanji are not ALL taught renders on its FULL KANA reading
 *    (whole word — never a kanji/kana hybrid);
 *  - the day the last required kanji's station completes, the word flips to
 *    its STANDARD kanji form — same review item, no FSRS touch;
 *  - furigana HIDDEN BY DEFAULT everywhere; one tap on the word shows the
 *    ruby, a second tap hides it;
 *  - the criterion is the per-learner TEACHING view (completed kanji
 *    stations only — `loadVocabLearnerKanji`), NEVER the word's own FSRS
 *    mastery; the stricter `kanjiReady` gate (exhibited reading taught)
 *    stays the writing target's own decision;
 *  - NO GUESSING: unalignable readings keep the safe kana form + a reported
 *    gap for the content audit.
 *
 * This file keeps the server-side API stable: `resolveWordDisplayForm`
 * (full course model), plus the re-exported law/types for the existing
 * consumers (vocab-srs/resolve, the Library page, the tests).
 */
import { getCourseReadingModel } from '@/modules/curriculum/knowledge/learner-ja-server';
import type { VocabLearnerKanjiView } from './resolve';
import {
  resolveWordDisplayFormWithModel,
  wordKanjiDisplayLaw,
  wordReadingOf,
  type ResolvedWordForm,
  type WordFormGap,
  type WordFormGapReason,
  type WordFormSegment,
  type WordKanjiDisplayLaw,
  type WordLearnerKanjiView,
} from '../curriculum/knowledge/word-display';

export {
  wordKanjiDisplayLaw,
  wordReadingOf,
  type ResolvedWordForm,
  type WordFormGap,
  type WordFormGapReason,
  type WordFormSegment,
  type WordKanjiDisplayLaw,
  type WordLearnerKanjiView,
};

/**
 * Resolve the learner-specific display form of one word (the server path —
 * the full course reading model).
 *
 * @param term the word's canonical (kanji) form — the content's own shape
 * @param reading the word's full kana reading (the whole-run ruby source)
 * @param learnerKanji the CALLER's per-learner view (completed stations only)
 */
export function resolveWordDisplayForm(
  term: string,
  reading: string,
  learnerKanji: VocabLearnerKanjiView | undefined,
): ResolvedWordForm {
  return resolveWordDisplayFormWithModel(term, reading, learnerKanji, getCourseReadingModel());
}
