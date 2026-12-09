/**
 * HANASO — THE CENTRAL WORD-FORM RESOLVER (REVIEW-STABILITY 2026-12-09, mission §3).
 *
 * THE PRODUCT LAW it implements: a kanji appears in a word ONLY when the
 * learner has REALLY completed the kanji station that teaches it. Seeing the
 * kanji in a dialogue/example/board is NOT learning; opening a station is NOT
 * completing it. The ONE truth is the Knowledge Registry's per-learner view
 * (completed stations ONLY — `loadVocabLearnerKanji`), never global or other
 * learners' data, and never the moment the word ENTERED review.
 *
 * Why a central resolver (mission §3 — «در یک Resolver مرکزی و قابل‌استفادهٔ
 * مجدد»): the display form must be IDENTICAL on every surface — review card
 * front/back, contextual recall, examples, stepped writing, Library, Preview,
 * word detail. A word whose kanji station completes on day 2 renders with the
 * kanji on day 3 WITHIN THE SAME review item (no new item, no re-faceting, no
 * FSRS reset — the resolve is fresh per request; the station route's client
 * invalidation covers the only stale window, the 5-min learner-ja cache).
 *
 * The rules, verbatim from the mission:
 *  - kanji station completed            → the kanji renders (shape taught);
 *  - station not completed              → the kanji is substituted by ITS OWN
 *    kana span from the word's reading (the kana form the learner CAN read);
 *  - mixed words are judged PER KANJI   → a naturally valid Japanese form
 *    (イラン人 / イランじん), never an illegal hybrid;
 *  - a taught kanji whose reading is not taught yet rides its FURIGANA
 *    (tap-to-show on the surfaces that render ruby);
 *  - NO GUESSING: when the word's reading cannot be decomposed into per-kanji
 *    spans with KNOWN readings (a composite reading the model never taught,
 *    e.g. にほん for 日本; content drift; no reading at all), the resolver
 *    does NOT invent a hybrid — it falls back to the SAFE kana form (or the
 *    plain term when no reading exists) and REPORTS the gap (`unresolved`)
 *    for the content audit.
 *
 * The per-kanji segmentation itself is NOT re-implemented here — it IS the
 * course reading model's own `alignBaseToReading` (the same alignment the
 * ruby law and the registry use), so the display form and the ruby can never
 * disagree about where a kanji's reading starts and ends.
 */

import { getCourseReadingModel } from '@/modules/curriculum/knowledge/learner-ja-server';
import { alignBaseToReading, isKanjiChar } from '@/modules/curriculum/knowledge/reading-model';
import type { VocabLearnerKanjiView } from './resolve';

/** Why a word could not be mapped to its per-kanji form (content audit). */
export type WordFormGapReason =
  /** The kanji literal has no reference entry at all — the content team must
   *  give it a teaching home before it can ever resolve. */
  | 'no-registry-entry'
  /** The word's reading does not decompose over the term with KNOWN readings
   *  (composite readings the model never taught) — the WHOLE word stays on
   *  its safe kana form until content teaches it. */
  | 'unsegmentable-reading'
  /** The word ships no reading at all — the kanji form is the only legal one. */
  | 'no-reading';

export interface WordFormGap {
  literal: string;
  reason: WordFormGapReason;
}

export interface WordFormSegment {
  /** The display text of this segment (kanji or kana). */
  text: string;
  /** 'kanji' = a kanji whose shape the learner completed; 'kana' = kana. */
  kind: 'kanji' | 'kana';
  /** The reading this segment carries — set ONLY for a kanji whose WORD
   *  reading the learner has not been taught yet (the furigana decision). */
  furigana?: string;
  /** WRITING-UX §3: the kanji segment's OWN reading from the registry
   *  alignment — ALWAYS set on kanji segments so a surface can offer the
   *  tap-to-show furigana even when the reading is taught (ruby hidden by
   *  default there). Kana segments are their own reading — never set. */
  reading?: string;
}

export interface ResolvedWordForm {
  /** The full display string (イラン人 / イランじん / ちゅうごくじん). */
  form: string;
  /** The per-segment breakdown (ruby renderers + the audit consume it). */
  segments: WordFormSegment[];
  /** At least one kanji was substituted with kana (a partial form). */
  partial: boolean;
  /** The WHOLE word rendered as kana (no kanji shape taught, or safe fallback). */
  kanaOnly: boolean;
  /** The mapping gaps hit — surfaced for the content audit, never swallowed. */
  unresolved: WordFormGap[];
}

/** The word's FULL kana reading — the segmentation input. `readingKana` is
 *  the schema-guaranteed whole-word form (イランじん); the furigana DSL
 *  (`イラン人[じん]`) carries the DISPLAY ruby for the kanji run only and is
 *  used solely when no readingKana exists. Keeping these apart is what makes
 *  the display form and the ruby never disagree. */
export function wordReadingOf(term: string, termFurigana: string | undefined, readingKana: string): string {
  if (readingKana) return readingKana;
  if (termFurigana) {
    const m = termFurigana.match(/^(.*)\[(.*)\]$/);
    if (m && m[1] === term) return m[2]!;
  }
  return '';
}

/**
 * Resolve the learner-specific display form of one word.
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
  const unresolved: WordFormGap[] = [];
  const hasKanji = [...term].some(isKanjiChar);
  if (!hasKanji) {
    // a purely kana word has exactly one legal form
    return { form: term, segments: [{ text: term, kind: 'kana' }], partial: false, kanaOnly: false, unresolved };
  }
  if (!reading) {
    // no reading shipped: the kanji term is the only renderable form — never
    // fabricated kana; the gap is reported so content adds the reading
    for (const ch of term) if (isKanjiChar(ch)) unresolved.push({ literal: ch, reason: 'no-reading' });
    return { form: term, segments: [{ text: term, kind: 'kana' }], partial: false, kanaOnly: false, unresolved };
  }

  // kanji the reference cannot even name — reported before any alignment
  const model = getCourseReadingModel();
  for (const ch of term) {
    if (isKanjiChar(ch) && !model.kanjiByLiteral.has(ch)) unresolved.push({ literal: ch, reason: 'no-registry-entry' });
  }

  // the segmentation is the REGISTRY's own alignment (known readings only,
  // backtracking over the N5 reference's on/kun + voiced variants) — null
  // means the honest unaligned state, never a guess
  const aligned = alignBaseToReading(term, reading, model);
  if (!aligned) {
    unresolved.push({ literal: term, reason: 'unsegmentable-reading' });
    // SAFE FALLBACK: the whole word on its kana form — legal, readable, honest
    return { form: reading, segments: [{ text: reading, kind: 'kana' }], partial: false, kanaOnly: true, unresolved };
  }

  /* ---- assemble the form: PER-KANJI judgment inside NATURAL units ----
   * The mission's «قانونی بودن» rule: a kanji substituted by kana inside a
   * SOLID kanji compound (中国人 → ちゅう国人) is NOT natural Japanese —
   * illegal combinations are forbidden. So the judgment is per kanji, but
   * the unit is the RUN of consecutive kanji characters:
   *  - the whole run taught            → the run renders in kanji;
   *  - the whole run untaught          → the run renders as its kana reading;
   *  - a MIXED run                     → the run falls back to kana AS A
   *    WHOLE (the word's own kana form — natural, legal, readable);
   *  - kanji separated by literal kana (イラン人) are their own runs and
   *    resolve independently — イランじん ⇄ イラン人 are both real Japanese. */
  const segments: WordFormSegment[] = [];
  let form = '';
  let partial = false;
  let kanaOnly = true;
  for (let i = 0; i < aligned.length;) {
    const seg = aligned[i]!;
    if (!seg.isKanji) {
      segments.push({ text: seg.ch, kind: 'kana' });
      form += seg.ch;
      i += 1;
      continue;
    }
    // the contiguous kanji run starting here
    let j = i;
    while (j < aligned.length && aligned[j]!.isKanji) j += 1;
    const run = aligned.slice(i, j);
    const taughtStates = run.map((s) => learnerKanji?.get(s.ch)?.taught === true);
    const allTaught = taughtStates.every(Boolean);
    const noneTaught = taughtStates.every((t) => !t);
    if (!noneTaught && !allTaught) {
      // MIXED run — no illegal hybrid: the run's own kana reading as a whole
      for (const s of run) {
        segments.push({ text: s.reading, kind: 'kana' });
        form += s.reading;
      }
      partial = true;
    } else {
      for (const s of run) {
        const taught = learnerKanji?.get(s.ch)?.taught === true;
        if (taught) {
          kanaOnly = false;
          const readingTaught = (learnerKanji?.get(s.ch)?.readings ?? []).some((r) => !!r && r === s.reading);
          segments.push({
            text: s.ch,
            kind: 'kanji',
            reading: s.reading,
            ...(readingTaught ? {} : { furigana: s.reading }),
          });
          form += s.ch;
        } else {
          partial = true;
          segments.push({ text: s.reading, kind: 'kana' });
          form += s.reading;
        }
      }
    }
    i = j;
  }
  return { form, segments, partial, kanaOnly: kanaOnly && partial, unresolved };
}
