'use client';
/**
 * HANASO — WordFormText (pre-release fix 2026-12-19) — THE shared word
 * renderer. Every surface that displays a VOCABULARY WORD renders through
 * this one component, so the restored display law is byte-identical
 * everywhere:
 *
 *   - a word whose kanji are not ALL taught → the FULL KANA form (plain
 *     text, no toggle — the reading IS the display);
 *   - every kanji taught → the STANDARD kanji form with the furigana
 *     HIDDEN BY DEFAULT; ONE TAP on the word reveals the ruby (per-kanji
 *     readings) and a second tap hides it again (aria-pressed toggle,
 *     dotted-underline affordance, never flips the card — data-no-flip);
 *   - the teaching truth is the per-learner view (completed stations only);
 *     FSRS mastery of the word is never the criterion.
 *
 * Two input modes (ONE law):
 *   - `wordForm` — a pre-resolved ResolvedWordForm (server surfaces: the
 *     vocab review cards, Library rows);
 *   - `term` + `readingKana` — the component resolves client-side through
 *     the LearnerJaProvider (station vocab-cards), so it flips live the
 *     moment a kanji station completes (the provider's station-completion
 *     invalidation).
 *
 * `forceKana` honors the learner's kanji-display OFF choice: the fronts fall
 * back to the word's kana form (never a hybrid).
 */
import { useMemo, useState } from 'react';

import { cn } from '@/lib/utils';
import { fa } from '@/messages/fa';
import { useLearnerJa } from '@/components/patterns/learner-ja-provider';
import { FuriganaText, type FuriganaToken } from '@/components/patterns/furigana-text';
import {
  resolveWordDisplayFormWithModel,
  wordReadingOf,
  type ResolvedWordForm,
  type WordLearnerKanjiView,
} from '@/modules/curriculum/knowledge/word-display';

export interface WordFormTextProps {
  /** Pre-resolved form (server surfaces: the review cards, Library rows). */
  wordForm?: ResolvedWordForm;
  /** …or resolve client-side from the word itself (station vocab-cards). */
  term?: string;
  readingKana?: string;
  termFurigana?: string;
  /** The word's safe kana form (the card DTO's `kanaForm`) — used when the
   *  learner turns kanji display OFF. */
  kanaFallback?: string;
  /** The learner's kanji-display OFF choice → force the word's kana form. */
  forceKana?: boolean;
  /** Font-size/layout classes for the term (the caller owns the typography). */
  className?: string;
  /** Surface data hook (tests + per-surface CSS). */
  surface?: string;
}

/** Build the per-literal learner view from the provider's transport. */
function learnerKanjiOf(view: { kanji: Array<{ literal: string; taught: boolean; readings: string[] }> }) {
  const byLiteral = new Map(view.kanji.map((k) => [k.literal, k] as const));
  const api: WordLearnerKanjiView = {
    get(literal: string) {
      const k = byLiteral.get(literal);
      return k ? { taught: k.taught, readings: k.readings } : undefined;
    },
  };
  return api;
}

export function WordFormText({
  wordForm,
  term,
  readingKana,
  termFurigana,
  kanaFallback,
  forceKana = false,
  className,
  surface,
}: WordFormTextProps) {
  const { model, view } = useLearnerJa();
  const [revealed, setRevealed] = useState(false);

  const resolved = useMemo<ResolvedWordForm | null>(() => {
    if (wordForm) return wordForm;
    if (!term) return null;
    const reading = wordReadingOf(term, termFurigana, readingKana ?? '');
    return resolveWordDisplayFormWithModel(term, reading, learnerKanjiOf(view), model);
  }, [wordForm, term, termFurigana, readingKana, view, model]);

  if (!resolved) {
    return term ? (
      <span lang="ja" dir="ltr" className={cn('fg', className)}>
        {term}
      </span>
    ) : null;
  }

  /* The display: the learner's OFF choice forces the kana form; otherwise
   * the law's own form (kana while any kanji is untaught, kanji after). */
  const kanaForm = kanaFallback || wordReadingOf(term ?? '', termFurigana, readingKana ?? '') || resolved.form;
  const showKanji = !forceKana && !resolved.kanaOnly;
  const display = showKanji ? resolved.form : kanaForm;
  const kanjiSegments = showKanji ? resolved.segments.filter((s) => s.kind === 'kanji') : [];

  /* The kana display: plain text — the reading IS the display; there is no
   * kanji to hang a ruby on and nothing to reveal. */
  if (kanjiSegments.length === 0) {
    return (
      <span lang="ja" dir="ltr" className={cn('fg', className)} data-word-form="kana" data-word-surface={surface}>
        {display}
      </span>
    );
  }

  /* The kanji display: furigana hidden by default; ONE tap on the word
   * toggles the ruby. The toggle is a BUTTON so the card engine never reads
   * it as a flip (isInteractive) and screen readers announce the state. */
  const tokens: FuriganaToken[] = resolved.segments.map((s) =>
    s.kind === 'kanji' && revealed && s.reading
      ? { t: 'ruby', base: s.text, rt: s.reading }
      : { t: 'plain', v: s.text },
  );
  return (
    <button
      type="button"
      onClick={() => setRevealed((v) => !v)}
      aria-pressed={revealed}
      aria-label={fa.vocabReview.furiganaToggleAria}
      data-word-form={revealed ? 'kanji-ruby-on' : 'kanji-ruby-off'}
      data-word-surface={surface}
      data-word-ruby-toggle
      data-no-flip
      className={cn(
        'fg cursor-pointer rounded-sm underline decoration-dotted underline-offset-4 transition-colors hover:bg-indigo-wash/50',
        className,
      )}
    >
      <FuriganaText tokens={tokens} />
    </button>
  );
}
