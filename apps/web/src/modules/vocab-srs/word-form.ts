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
 * The rules (ADDENDUM CONTRACT 2026-12-10, Issue #265 — the owner's
 * word-first education law):
 *  - the word renders in its STANDARD kanji form ALWAYS — even when some
 *    required kanji are still untaught (addendum §3);
 *  - the furigana is ALL-OR-NOTHING per word: the full reading rides the
 *    ruby when ANY required kanji is untaught OR the word's reading is not
 *    taught yet; the ruby hides (dashed-underline toggle) ONLY when every
 *    required kanji AND the word reading are all taught;
 *  - `kanjiReady` is the ONE flag downstream surfaces key off (both the
 *    writing target §4 and the furigana default §3);
 *  - NO GUESSING still: when the word's reading cannot be decomposed into
 *    per-kanji spans with KNOWN readings, `unresolved` reports the gap for
 *    the content audit and kanjiReady stays false (the safe defaults).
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
  /** The full display string — the STANDARD kanji form whenever the word has
   *  one (the kana form only for words that ship none). */
  form: string;
  /** The per-segment breakdown (ruby renderers + the audit consume it). */
  segments: WordFormSegment[];
  /** At least one required kanji is still untaught for this learner. */
  partial: boolean;
  /** The WHOLE word rendered as kana (no kanji in the term, or safe fallback). */
  kanaOnly: boolean;
  /** ADDENDUM §3/§4 (Issue #265): true ONLY when EVERY required kanji's
   *  station is completed AND the word's own reading is taught — the single
   *  gate for hiding the furigana and switching the writing target to the
   *  kanji form. False whenever ANY prerequisite is missing. */
  kanjiReady: boolean;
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
    // a purely kana word has exactly one legal form — no kanji prerequisites
    // exist, so the addendum's all-taught gate is trivially satisfied.
    return {
      form: term,
      segments: [{ text: term, kind: 'kana' }],
      partial: false,
      kanaOnly: false,
      kanjiReady: true,
      unresolved,
    };
  }
  if (!reading) {
    // no reading shipped: the standard term is the only renderable form —
    // never fabricated kana; the gap is reported so content adds the reading
    for (const ch of term) if (isKanjiChar(ch)) unresolved.push({ literal: ch, reason: 'no-reading' });
    return {
      form: term,
      segments: [{ text: term, kind: 'kana' }],
      partial: false,
      kanaOnly: false,
      kanjiReady: false, // the reading is unknown → the §3 gate cannot pass
      unresolved,
    };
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
    // SAFE FALLBACK: the whole word on its kana form — legal, readable,
    // honest (the audit fixes the registry; the display never guesses).
    // The reading maps to nothing per-kanji → kanjiReady stays false.
    return {
      form: reading,
      segments: [{ text: reading, kind: 'kana' }],
      partial: false,
      kanaOnly: true,
      kanjiReady: false,
      unresolved,
    };
  }

  /* ---- assemble the form (ADDENDUM §3, Issue #265) ----
   * The word renders in its STANDARD kanji form ALWAYS: every aligned kanji
   * segment renders the kanji glyph (no kana substitution — the addendum
   * replaced the old substitution law). The safety net stays for the
   * per-segment data: furigana rides the segment when that kanji (or the
   * word's reading) is not taught yet, and the WORD-level gate kanjiReady
   * is true only when EVERY required kanji is taught AND the word's reading
   * is among the taught readings. The old mixed-run/whole-run kana
   * fallbacks no longer touch the display form — the addendum wants the
   * standard form with an ALL-or-NOTHING ruby, never a kana hybrid. */
  const segments: WordFormSegment[] = [];
  let form = '';
  let partial = false; // any untaught prerequisite → furigana stays open
  let allReadingsTaught = true;
  for (const seg of aligned) {
    if (!seg.isKanji) {
      segments.push({ text: seg.ch, kind: 'kana' });
      form += seg.ch;
      continue;
    }
    const learner = learnerKanji?.get(seg.ch);
    const taught = learner?.taught === true;
    const readingTaught = taught && (learner?.readings ?? []).some((r) => !!r && r === seg.reading);
    if (!taught || !readingTaught) partial = true;
    if (!readingTaught) allReadingsTaught = false;
    // the STANDARD form: the kanji glyph, with its registry reading as the
    // hidden-by-default ruby and the OPEN furigana while untaught
    segments.push({
      text: seg.ch,
      kind: 'kanji',
      reading: seg.reading,
      ...(readingTaught ? {} : { furigana: seg.reading }),
    });
    form += seg.ch;
  }
  return {
    form,
    segments,
    partial,
    kanaOnly: false, // a kanji word never renders kana-only under §3
    kanjiReady: !partial && allReadingsTaught,
    unresolved,
  };
}

/* ------------------------------------------------------- the §٥ display law */

/**
 * KANJI-REVIEW 2026-12-18 §٥ — the SITE-WIDE kanji-spelling display law, the
 * ONE shared helper every surface answers from (lessons' SmartRuby, the
 * vocab review/library display form, the kanji review's question faces):
 *
 *  - a word whose EVERY kanji is taught may display its full kanji spelling
 *    (clean — the furigana then follows the ruby law);
 *  - a word with ANY untaught kanji keeps its furigana marker open (the
 *    reading rides the ruby — the educational marker; a question surface
 *    that must NOT show readings instead renders the untaught glyphs
 *    DIMMED with the not-yet-learned badge — never a bare untaught kanji);
 *  - the display says NOTHING about the learner's mastery of the WORD
 *    itself (kanji display ≠ word mastery — the word keeps its own review).
 *
 * `resolveWordDisplayForm` above IS this law for the standard word form;
 * this helper exposes the per-literal verdict for the surfaces that render
 * per-glyph (the kanji reading facet's segments).
 */
export interface WordKanjiDisplayLaw {
  /** True when EVERY kanji of the term is taught — the full kanji spelling
   *  may display bare. */
  kanjiSpellingAllowed: boolean;
  /** Per-literal verdict in term order (kana rows carry taught=true). */
  literals: Array<{ literal: string; isKanji: boolean; taught: boolean }>;
}

export function wordKanjiDisplayLaw(
  term: string,
  learnerKanji: VocabLearnerKanjiView | undefined,
): WordKanjiDisplayLaw {
  const literals: WordKanjiDisplayLaw['literals'] = [];
  let kanjiSpellingAllowed = true;
  for (const literal of term) {
    if (!isKanjiChar(literal)) {
      literals.push({ literal, isKanji: false, taught: true });
      continue;
    }
    const taught = learnerKanji?.get(literal)?.taught === true;
    if (!taught) kanjiSpellingAllowed = false;
    literals.push({ literal, isKanji: true, taught });
  }
  return { kanjiSpellingAllowed, literals };
}
