/**
 * HANASO — THE WORD-DISPLAY LAW (pre-release fix 2026-12-19 — owner order:
 * restore the ORIGINAL kana-until-taught word display).
 *
 * THE PRODUCT LAW this module implements — the one law every WORD surface
 * answers from (review fronts/backs, the teaching vocab-card, Library,
 * kanji-review question faces):
 *
 *   - a word whose kanji are not ALL taught yet renders on its FULL KANA
 *     reading (the whole word, never a kanji/kana hybrid — 中国人 with 中
 *     untaught renders ちゅうごくじん);
 *   - the day the LAST required kanji's station completes, the word flips to
 *     its STANDARD kanji form — the same review item, no re-faceting, no
 *     FSRS touch (the resolve is fresh per request);
 *   - the furigana is HIDDEN BY DEFAULT everywhere; one tap on the word
 *     reveals the ruby (per-kanji readings) and a second tap hides it again;
 *   - the teaching truth is the per-learner view (COMPLETED stations only —
 *     `loadVocabLearnerKanji` server-side / the LearnerJaProvider view
 *     client-side). FSRS mastery of the WORD is NEVER the criterion — the
 *     display says nothing about the word's own review state;
 *   - NO GUESSING: a reading the registry cannot decompose over the term
 *     keeps the word on its safe kana form and reports the gap (the content
 *     audit fixes the registry; the display never invents per-kanji spans).
 *
 * History note (why this file exists): the #265 addendum had switched the
 * display to "standard form always + all-or-nothing open furigana"; the
 * owner's pre-release order (2026-12-19) restored the original substitution
 * law above. `resolveWordDisplayFormWithModel` is the ONE implementation —
 * `vocab-srs/word-form.ts` (server) and the shared `WordFormText` component
 * (client) both delegate to it, so the display can never fork again.
 *
 * PURE module — importable from BOTH server and client (no node/browser
 * deps); the reading model arrives as a parameter, never imported here.
 */
import { alignBaseToReading, isKanjiChar, type ReadingModel } from './reading-model';

/** The per-learner kanji view the law consults (completed stations only). */
export interface WordLearnerKanjiView {
  /** literal → taught state + the readings this learner was taught. */
  get(literal: string): { taught: boolean; readings: string[] } | undefined;
}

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
  /** The kanji segment's OWN reading from the registry alignment — ALWAYS set
   *  on kanji segments so a surface can offer the tap-to-show furigana even
   *  when the reading is taught (ruby hidden by default there). Kana segments
   *  are their own reading — never set. */
  reading?: string;
}

export interface ResolvedWordForm {
  /** The full display string — the KANA reading while any required kanji is
   *  untaught, the STANDARD kanji form once every one of them is taught. */
  form: string;
  /** The per-segment breakdown (ruby renderers + the audit consume it). */
  segments: WordFormSegment[];
  /** At least one required kanji is still untaught for this learner. */
  partial: boolean;
  /** The WHOLE word rendered as kana (no kanji in the term, or safe fallback). */
  kanaOnly: boolean;
  /** True ONLY when EVERY required kanji's station is completed AND the
   *  word's own reading is taught — the single gate for the writing target's
   *  kanji form (the DISPLAY gate is `form` itself; kanjiReady is stricter). */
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
 * Resolve the learner-specific display form of one word — THE law.
 *
 * @param term the word's canonical (kanji) form — the content's own shape
 * @param reading the word's full kana reading (the whole-run ruby source)
 * @param learnerKanji the CALLER's per-learner view (completed stations only)
 * @param model the caller's reading model (the server passes the course
 *        model; the client passes the LearnerJaProvider transport)
 */
export function resolveWordDisplayFormWithModel(
  term: string,
  reading: string,
  learnerKanji: WordLearnerKanjiView | undefined,
  model: ReadingModel,
): ResolvedWordForm {
  const unresolved: WordFormGap[] = [];
  const hasKanji = [...term].some(isKanjiChar);
  if (!hasKanji) {
    // a purely kana word has exactly one legal form — no kanji prerequisites
    // exist, so the all-taught gate is trivially satisfied.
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
      kanjiReady: false, // the reading is unknown → the writing gate cannot pass
      unresolved,
    };
  }

  // kanji the reference cannot even name — reported before any alignment
  for (const ch of term) {
    if (isKanjiChar(ch) && !model.kanjiByLiteral.has(ch)) {
      unresolved.push({ literal: ch, reason: 'no-registry-entry' });
    }
  }

  // the segmentation is the REGISTRY's own alignment (known readings only,
  // backtracking over the N5 reference's on/kun + voiced variants) — null
  // means the honest unaligned state, never a guess
  const aligned = alignBaseToReading(term, reading, model);
  if (!aligned) {
    unresolved.push({ literal: term, reason: 'unsegmentable-reading' });
    // SAFE FALLBACK: the whole word on its kana form — legal, readable,
    // honest (the audit fixes the registry; the display never guesses).
    return {
      form: reading,
      segments: [{ text: reading, kind: 'kana' }],
      partial: false,
      kanaOnly: true,
      kanjiReady: false,
      unresolved,
    };
  }

  /* ---- THE RESTORED WORD-DISPLAY LAW (owner order 2026-12-19) ----
   * ONE word-level judgment, never a per-kanji hybrid:
   *  - ANY required kanji untaught → the WHOLE word renders on its kana
   *    reading (中国人 with 中 untaught = ちゅうごくじん);
   *  - EVERY required kanji taught → the standard kanji form returns, with
   *    each kanji segment's registry reading attached for the TAP-TO-SHOW
   *    ruby (hidden by default — the user toggles it on the word itself).
   * The kanjiReady gate (kanji + the exhibited reading taught) stays the
   * WRITING target's own, stricter decision — untouched by this law. */
  const kanjiSegs = aligned.filter((s) => s.isKanji);
  const allTaught = kanjiSegs.every((s) => learnerKanji?.get(s.ch)?.taught === true);
  if (!allTaught) {
    // untaught kanji are NOT content gaps — they are the learner's own state;
    // the audit gaps (no-registry-entry / unsegmentable) already ride along.
    return {
      form: reading,
      segments: [{ text: reading, kind: 'kana' }],
      partial: true,
      kanaOnly: true,
      kanjiReady: false,
      unresolved,
    };
  }
  const segments: WordFormSegment[] = [];
  let allReadingsTaught = true;
  for (const seg of aligned) {
    if (!seg.isKanji) {
      segments.push({ text: seg.ch, kind: 'kana' });
      continue;
    }
    const learner = learnerKanji?.get(seg.ch);
    const readingTaught = (learner?.readings ?? []).some((r) => !!r && r === seg.reading);
    if (!readingTaught) allReadingsTaught = false;
    segments.push({
      text: seg.ch,
      kind: 'kanji',
      reading: seg.reading,
      ...(readingTaught ? {} : { furigana: seg.reading }),
    });
  }
  return {
    form: term,
    segments,
    partial: !allReadingsTaught,
    kanaOnly: false, // every kanji is taught — the kanji form displays
    kanjiReady: allReadingsTaught,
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
 * `resolveWordDisplayFormWithModel` above IS this law for the standard word
 * form; this helper exposes the per-literal verdict for the surfaces that
 * render per-glyph (the kanji reading facet's segments).
 */
export interface WordKanjiDisplayLaw {
  /** True when EVERY kanji of the term is taught — the full kanji spelling
   *  may display bare. */
  kanjiSpellingAllowed: boolean;
  /** Per-literal verdict in term order (kana rows carry taught=true). */
  literals: Array<{ literal: string; isKanji: boolean; taught: boolean }>;
}

export function wordKanjiDisplayLaw(term: string, learnerKanji: WordLearnerKanjiView | undefined): WordKanjiDisplayLaw {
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
