/**
 * HANASO — KANJI-SRS learner view (owner mission 2026-12-19 §۴/§۵).
 *
 * ONE walk per request — the same shape the vocab engine established with
 * `loadVocabLearnerKanji`:
 *  - the learner's COMPLETED stations → the Knowledge Registry's learner
 *    view (taught kanji/readings — the §5 spelling-law oracle) AND the
 *    eligible anchor-word set (the §4 vocabulary-prerequisite gate: a word
 *    serves a kanji facet only when the SAME learner completed a station
 *    teaching it — the vocab engine's own `VOCAB_WORD_SOURCE` map, never
 *    presence in content alone);
 *  - one context object feeds every card resolve on the page (never per
 *    card).
 */
import { getStationProgressStore } from '@/lib/poc/stores';
import { getLearnerJaView, listCourseStationSlugs } from '@/modules/curriculum/knowledge/learner-ja-server';
import { VOCAB_WORD_SOURCE, isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';
import type { KanjiLearnerContext } from './resolve';
import { emptyKanjiLearnerContext } from './resolve';

/** The word ids whose teaching station this learner completed (§۴) — one
 *  walk over the completed-station set joined against the SAME source map
 *  the vocab engine's eligibility filter reads. */
function eligibleWordIdsOf(completedStations: ReadonlySet<string>): Set<string> {
  const out = new Set<string>();
  if (completedStations.size === 0) return out;
  for (const [wordId, source] of VOCAB_WORD_SOURCE) {
    void isVocabReviewChapter;
    if (source.stations.some((slug) => completedStations.has(slug))) out.add(wordId);
  }
  return out;
}

/** Resolve the kanji review's learner context once per request. An
 *  unavailable registry read degrades honestly (all-untaught — the
 *  beginner-safe default; no card ever resolves a vessel on a guess). */
export async function loadKanjiLearnerContext(userId: string): Promise<KanjiLearnerContext> {
  try {
    const store = getStationProgressStore();
    const states = await store.listForUnit(userId, listCourseStationSlugs());
    const completed = new Set(states.filter((s) => s.status === 'completed').map((s) => s.stationSlug));
    const view = getLearnerJaView(completed);
    const byLiteral = new Map(view.kanji.map((k) => [k.literal, { taught: k.taught, readings: k.readings }]));
    return {
      eligibleWordIds: eligibleWordIdsOf(completed),
      kanjiView: { get: (literal: string) => byLiteral.get(literal) },
    };
  } catch {
    return emptyKanjiLearnerContext();
  }
}
