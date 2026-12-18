/**
 * HANASO — the vocab review's per-learner kanji truth (REVIEW-UNIFY §۶).
 *
 * One walk per request: the learner's COMPLETED stations → the Knowledge
 * Registry's learner view (getLearnerJaView) → the compact lookup the card
 * resolver consumes. The ONLY truth the vocab card's kanji display may
 * consult — presence in content/dialogue is never teaching (the same law
 * the Smart Ruby provider follows).
 */
import { getStationProgressStore } from '@/lib/poc/stores';
import { getLearnerJaView, listCourseStationSlugs } from '@/modules/curriculum/knowledge/learner-ja-server';
import type { VocabLearnerKanjiView } from './resolve';

/** Resolve the learner's kanji view once per request (never per card). */
export async function loadVocabLearnerKanji(userId: string): Promise<VocabLearnerKanjiView> {
  try {
    const store = getStationProgressStore();
    const states = await store.listForUnit(userId, listCourseStationSlugs());
    const completed = new Set(states.filter((s) => s.status === 'completed').map((s) => s.stationSlug));
    const view = getLearnerJaView(completed);
    const byLiteral = new Map(view.kanji.map((k) => [k.literal, { taught: k.taught, readings: k.readings }]));
    return {
      get: (literal: string) => byLiteral.get(literal),
    };
  } catch {
    // honest degrade: an unavailable registry view reads as all-untaught
    // (every furigana shows — the beginner-safe default)
    return { get: () => undefined };
  }
}
