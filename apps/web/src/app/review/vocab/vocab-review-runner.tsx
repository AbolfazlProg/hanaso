'use client';
import { isRevealKey, ratingFromKey } from '@/modules/shortcuts/hotkeys';

import { offlineFetch } from '@/modules/offline/fetch';
/**
 * VocabReviewRunner — VOCAB-SRS on the SHARED CARD ENGINE (REVIEW-UNIFY,
 * owner mission 2026-12-08: «سیستم Review کانا باید مرجع اصلی و الگوی عینی
 * Review واژگان باشد»).
 *
 * The #237 build re-implemented the card (different border/shadow/perspective,
 * no drag hand, no real FSRS intervals under the buttons, native-title
 * tooltips, a text-box preview in the library) — a SECOND experience. THIS
 * build deletes that divergence: the stage, the 3D flip, the slide swap, the
 * drag hand, the flip locks, the rating system (real intervals + `!` hints),
 * the session frame and the recorder are the kana reference's OWN components
 * (components/review-card/*) consumed verbatim. Only the CONTENT differs.
 *
 * The six word modes (owner mission §۴), one Review Item per word, ONE
 * assessment mode per turn. All six measure the SAME word-level FSRS card
 * (one schedule, one due date); each mode's real history is recorded apart:
 *
 *  1 recognition — the Japanese word on the front; meaning+reading recalled.
 *    No reading/romaji/furigana/meaning on the front (the LEAK rule).
 *  2 listening — ONLY the independent word audio (DD-119); no Japanese text
 *    on the front. Never a stand-in sentence audio.
 *  3 active-recall — the Persian meaning on the front; the word recalled.
 *  4 contextual — alternates per review round between Sentence Cloze (the
 *    taught dialogue line blanked) and Situational Recall (the taught line's
 *    real scene, word recalled). Rotation on the facet's reps — never one
 *    fixed sentence for every review.
 *  5 writing — OPTIONAL (prefs), the kana/kanji writing engine (WritingCanvas),
 *    staged per writing unit (dakuten/handakuten/yōon/っ/ー correct), per-unit
 *    results recorded locally, ONE FSRS grade for the whole word's writing.
 *  6 speaking — OPTIONAL (prefs + a real independent word audio). Record,
 *    compare with the reference sample, SELF-assessed rating only — no fake
 *    pronunciation scoring, ever.
 *
 * Preview mode mirrors the kana contract exactly (V10 §A): the real card,
 * real flip, real sounds — every write inert.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft, Mic, MicOff, Play, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { WordFormText } from '@/components/patterns/word-form-text';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { WritingReviewStepper } from '@/components/review-card/writing-stepper';
import { VocabBack, jaTermSizeClass } from '@/components/review-card/vocab-back';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import { useRecorder } from '@/components/review-card/use-recorder';
import { VOCAB_SRS_FACET_LABELS_FA } from '@/modules/vocab-srs/scheduler';
import type { VocabSrsReviewCard, VocabWritingUnit } from '@/modules/vocab-srs/resolve';

/* `jaTermSizeClass` stays re-exported from this module for the existing
 * regression-test import sites — its one definition now lives with the
 * shared back (components/review-card/vocab-back). */
export { jaTermSizeClass };

/* ------------------------------------------- the audio hook (kana pattern) */

function useWordAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const play = useCallback(async (src: { opus: string; m4a: string } | null) => {
    if (!src) return;
    try {
      audioRef.current?.pause();
      const audio = getCachedAudio(src.opus);
      audioRef.current = audio ?? new Audio(src.opus);
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch {
      reportPlaybackError(src.opus);
    }
  }, []);
  useEffect(() => () => audioRef.current?.pause(), []);
  return play;
}

/* ------------------------------- the WRITING-UX font ladder (mission §4) ---
 * One Japanese word, ANY length, inside the FIXED card box: the size adapts
 * to the word's length (code points), never the other way round. The ONE
 * definition lives with the shared back (components/review-card/vocab-back)
 * and is re-exported above for the regression tests. */

/** ROOT-FIX §4 (Issue #247) — the cloze line's Persian translation rides the
 *  front COMPLETE and natural: no span is masked (the learner needs the full
 *  situation to produce the missing word). Pure — exported for the regression
 *  tests as the old masking behavior's tombstone. */
export function fullTranslationFa(translationFa: string): string {
  return translationFa;
}

/* ------------------------------------------- the writing stepper (§2-۵) */

/** One writing unit's local result (kept in state; the summary rides submit). */
interface UnitResult {
  character: string;
  verdict: 'pass' | 'fail' | 'skipped';
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  durationMs: number;
}

export function VocabWritingPad({
  units,
  meaningFa,
  reading,
  readingHiddenDefault,
  onPlayAudio,
  audioAvailable,
  onDone,
}: {
  units: VocabWritingUnit[];
  /** §2B — the front's ONLY prompt: the COMPLETE Persian meaning. */
  meaningFa: string;
  /** §2B — the reading rides above the canvas ONLY for a KANJI target. */
  reading: string | null;
  readingHiddenDefault: boolean;
  onPlayAudio: () => void;
  audioAvailable: boolean;
  onDone: (results: UnitResult[]) => void;
}) {
  /* REVIEW-WRITING §3 (2026-12-13): the SAME writing surface as the kana
   * review — one prompt, one state machine, one canvas-per-unit law. Only the
   * prompt content differs (meaning vs the kana's sound). */
  return (
    <WritingReviewStepper
      units={units}
      promptFa={meaningFa}
      reading={reading}
      readingHiddenDefault={readingHiddenDefault}
      onPlayAudio={onPlayAudio}
      audioAvailable={audioAvailable}
      /* §۲ zero-leak: the word's characters are the ANSWER — the pad's aria
       * label must not name them (the Persian meaning prompt stays). */
      padAriaLabelFa="محل نوشتن واژه از حافظه"
      onDone={onDone}
    />
  );
}

/* ------------------------------------------------ the back's kanji ruby (§3) */

/** The word's display form with the learner's OWN furigana policy:
 *  - a kanji whose WORD reading the learner has not been taught shows its
 *    furigana by default (the ruby the learner needs to read it);
 *  - a taught reading renders clean — the furigana is HIDDEN by default and
 *    revealed by tapping the row (mission §۳: «با لمس یا کلیک نمایش داده
 *    شود»). One tap toggles; the state never rides the review. */
/** THE FRONT TERM — shown ONCE, with its real ruby furigana attached to the
 *  kanji (owner 2026-12-10: the old front rendered a plain term plus a second
 *  word-with-furigana strip underneath — the same duplicate the back had).
 *  An untaught reading is open by default; a fully-taught word hides the ruby
 *  and a tiny «نمایش خوانش» button reveals it. The term itself is NOT a
 *  button, so tapping the word still flips the card. */
function FrontTerm({ card, marker, useKanji }: { card: VocabSrsReviewCard; marker: string; useKanji: boolean }) {
  /* PRE-RELEASE 2026-12-19 — the shared word renderer (the restored law):
   * kana form while any required kanji is untaught, the kanji form after,
   * furigana hidden by default and ONE TAP on the word toggling the ruby.
   * The learner's kanji-display OFF choice forces the word's kana form. */
  return (
    <div className="flex flex-col items-center gap-1">
      {/* VOCAB-IMAGE (OWN-10): the word's illustration sits above the term on the
       *          recognition front; it never replaces the word, it anchors it. */}
      {card.image ? (
        <img
          src={card.image}
          alt={card.imageAltFa ?? ''}
          loading="lazy"
          decoding="async"
          width={200}
          height={200}
          className="mb-2 h-auto max-h-40 w-auto rounded-md border border-ink-faint object-contain"
        />
      ) : null}
      <div data-vocab-front={marker}>
        <WordFormText
          wordForm={card.wordForm}
          kanaFallback={card.kanaForm || card.readingKana}
          forceKana={!useKanji}
          surface={marker}
          className={`${jaTermSizeClass(card.wordForm.form)} max-w-full font-medium leading-tight break-words text-ink`}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- the back's term */
/* THE SHARED BACK — the answer (term + furigana + independent audio), the
 * kana reading (primary), the meaning + part of speech, the auxiliary
 * pronunciation, the natural example, the note and the aggregated details
 * all live in components/review-card/vocab-back (owner mission §۳). This
 * runner only binds the audio. */

/* ------------------------------------------------------------ the runner */

export function VocabReviewRunner({
  cards,
  loadFailed,
  initialRevealed = false,
  /** WRITING-UX §7 — the learner's kanji-display choice (vocab prefs): ON →
   *  the recognition/speaking fronts show the personalized display form
   *  (kanji ONLY where the learner really completed the station — the
   *  word-form law); OFF → those fronts show the word's safe kana form.
   *  Either way an untaught kanji can never appear, and the back always
   *  shows the full truth. */
  kanjiDisplayEnabled = true,
  primaryOrder,
  primaryTotal,
  preview = false,
  embedded = false,
  onAdvance,
  onBack,
  onReveal,
}: {
  cards: VocabSrsReviewCard[];
  loadFailed: boolean;
  initialRevealed?: boolean;
  kanjiDisplayEnabled?: boolean;
  /** R4 (2026-12-10): the PRIMARY card ordinal of each deck entry (one per
   *  word) and the distinct-word total. The counter shows «کارت N از M» over
   *  PRIMARY items, never over facet turns. */
  primaryOrder?: number[];
  primaryTotal?: number;
  /** V10 §A — PREVIEW MODE: the exact review experience with every write
   *  inert (the library renders the REAL runner, not a look-alike). */
  preview?: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — exactly ONE card, only the
   *  card-face + grade buttons; after an applied rating or a skip the MIXED
   *  session decides the next card (onAdvance), never this runner. */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
  /** WRITING-UX-RESTORE §3: EMBEDDED rewind — the unified runner plays the
   *  previous-card animation and moves the ONE session's pointer. */
  onBack?: () => void;
  /** REVIEW-WRITING §3 (unified reveal): EMBEDDED in the unified runner the
   *  reveal heartbeat reports the face HERE — the MIXED session's ONE
   *  `revealed` flag is the one that survives a refresh; the per-category
   *  /vocab/reveal writes a different session and is never called. */
  onReveal?: (revealed: boolean) => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  // the deck IS the server session's order — NO client shuffle (V6 §7).
  const [deck, setDeck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [writingResults, setWritingResults] = useState<UnitResult[] | null>(null);
  const play = useWordAudio();

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);
  /* the live writing results — the submit payload reads them through a ref so
   * the engine/rate closures never rebind on every stroke */
  const writingResultsRef = useRef<UnitResult[] | null>(null);

  /* THE SHARED ENGINE — identical motion to the kana runner (review-unify). */
  const engine = useCardEngine<VocabSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback(
      (_card: VocabSrsReviewCard | undefined, isRevealed: boolean) => {
        if (preview) return; // preview: the face is never persisted
        /* EMBEDDED: the MIXED session's ONE reveal flag is persisted (via
         * onReveal) — never the per-category vocab session. */
        /* ONE SESSION ENGINE: the unified session's reveal rides onReveal
         * (embedded). Outside it the face is deliberately not persisted —
         * there is no per-category session any more. */
        onRevealRef.current?.(isRevealed);
      },
      [preview],
    ),
    gestureForward: () => skipRef.current?.(true), // LEFT throw → the next card (skip, no rating)
    gestureBackward: () => backRef.current?.(), // RIGHT throw → the previous card
  });
  const { card, revealed, flipLock, swap, index } = engine;

  writingResultsRef.current = writingResults;

  const recorder = useRecorder();
  const facetLabel = card ? VOCAB_SRS_FACET_LABELS_FA[card.facet] : '';

  /** Listening: autoplay the word once on card entry (its own file). */
  useEffect(() => {
    if (card?.facet === 'listening' && !revealed && swap === 'idle') void play(card.audio);
  }, [card, index, revealed, swap, play]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
        /* PREVIEW MODE: the answer flows exactly like a review (interval line
         * + exit animation) but nothing is submitted — no POST, no FSRS
         * write, no history row. The deck just moves on. */
        if (preview) {
          if (index + 1 >= deck.length) {
            window.setTimeout(() => setDone(true), 700);
          } else {
            engine.advance(() => {
              engine.setRevealed(false);
              engine.setIndex((i) => i + 1);
            });
          }
          setSubmitting(false);
          return;
        }
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await offlineFetch(
          '/api/review/vocab',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              ...(embeddedRef.current ? { managed: 'unified' as const } : {}),
              reviews: [
                {
                  wordId: card.wordId,
                  facet: card.facet,
                  rating,
                  clientReviewId: id,
                  ...(card.facet === 'writing' && writingResults
                    ? {
                        writingAttempt: writingResults.map((r) => ({
                          character: r.character,
                          verdict: r.verdict,
                          strokesTotal: r.strokesTotal,
                          strokesFirstTry: r.strokesFirstTry,
                          totalMistakes: r.totalMistakes,
                          durationMs: r.durationMs,
                        })),
                      }
                    : {}),
                },
              ],
            }),
          },
          { schedule: card.schedule, rating, label: card.displayTerm },
        );
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.vocabReview.submitFailed);
          return;
        }
        setWritingResults(null);
        const due = json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700); // let the due line land
        } else {
          engine.advance(() => {
            engine.setRevealed(false);
            engine.setIndex((i) => i + 1);
          });
        }
      } catch {
        setError(fa.vocabReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, preview, submitting, flipLock, revealed, writingResults, engine],
  );

  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      engine.showSkipNote(fa.vocabReview.skippedNote);
      /* ONE SESSION ENGINE (owner mission 2026-12-14): a skip is not an
       * answer — it never POSTs, never grades, never advances anything. */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      if (preview) {
        // preview: the inert demo deck simply moves on (a one-card preview must
        // be able to end — no session exists to re-queue into).
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 300);
        } else {
          engine.advance(() => {
            engine.setRevealed(false);
            engine.setIndex((i) => i + 1);
          });
        }
      } else {
        // SKIP RE-QUEUE (owner mission §5): the skipped card moves to the END
        // of THIS deck and is served again before the session can end — never
        // graded, never dropped.
        if (card) setDeck((prev) => [...prev, card]);
        engine.advance(() => {
          engine.setRevealed(false);
          engine.setIndex((i) => i + 1);
        });
      }
      if (fromGesture) engine.resetDrag();
    },
    [card, deck.length, index, preview, submitting, flipLock, engine],
  );

  /** WRITING-UX-RESTORE §3: the RIGHT throw — rewinds the deck AND the
   *  server pointer (0 stays 0); the previous card lands on its FRONT. */
  const back = useCallback(() => {
    if (embeddedRef.current && onBackRef.current) {
      engine.resetDrag();
      onBackRef.current();
      return;
    }
    if (submitting || flipLock || index === 0) return;
    engine.resetDrag();
    /* ONE SESSION ENGINE: the rewind is the unified session's business
     * (embedded — onBack); the standalone deck rewinds locally only. */
    engine.retreat(() => {
      engine.setRevealed(false);
      engine.setIndex((i) => Math.max(i - 1, 0)); // the previous card lands on its front
      setSkipped((n) => Math.max(n - 1, 0));
    });
  }, [card, deck.length, index, preview, submitting, flipLock, engine]);

  skipRef.current = skip;
  backRef.current = back;

  /** Keyboard: Space/Enter reveals; 1-4 rate (the kana contract). */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.isComposing || e.repeat) return; // IME input / a held key — never a shortcut
      if (isRevealKey(e)) {
        e.preventDefault();
        engine.reveal();
        return;
      }
      if (!revealed || submitting || flipLock) return;
      const rating = ratingFromKey(e);
      if (rating) {
        e.preventDefault();
        void rate(rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, revealed, submitting, flipLock, engine, rate]);

  if (loadFailed) return <LoadFailed />;

  if (deck.length === 0) return <EmptyQueue />;

  if (done) return <DoneScreen preview={preview} skipped={skipped} />;

  if (!card) return null;

  const writingUnits = card.writingUnits ?? [];
  /* R4 (2026-12-10): the counter is over PRIMARY review items — one per word.
   * The deck may hold several method slots of the same word; they all report
   * that word's ordinal. A preview keeps its own 1:1 deck count. */
  const counter = preview
    ? `پیش‌نمایش ${faNum(index + 1)} از ${faNum(deck.length)}`
    : `کارت ${faNum(primaryOrder?.[index] ?? index + 1)} از ${faNum(primaryTotal ?? deck.length)}`;

  /* The per-facet FRONT — asks ONLY this facet's question (the LEAK rule).
   * speaking is a production exercise: the word + meaning ARE the prompt.
   * PRE-RELEASE 2026-12-19: the word display is the shared WordFormText law —
   * the kana form until every required kanji is taught, the kanji form
   * after, furigana hidden by default (tap the word to toggle). The
   * learner's kanji-display OFF choice still forces the full kana form. */
  const front = (
    <>
      {/* ROOT-FIX §5 (Issue #247) — the front asks ONLY its question: no facet
          label, no focus badge, no task paragraph — the card body owns the
          whole face. The back keeps the small identity strip. */}

      {card.facet === 'recognition' ? (
        <FrontTerm card={card} marker="term" useKanji={kanjiDisplayEnabled || card.kanaForm === ''} />
      ) : null}

      {card.facet === 'listening' ? (
        <div className="flex flex-col items-center gap-3" data-no-flip>
          <button
            type="button"
            onClick={() => void play(card.audio)}
            disabled={!card.audio}
            className="flex size-20 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep shadow-inner transition-all hover:scale-105 hover:bg-indigo hover:text-paper active:scale-95 disabled:opacity-40"
            aria-label={fa.kanaReview.playSound}
          >
            <Volume2 aria-hidden className="size-9" />
          </button>
          <p className="text-small text-ink-soft">{fa.vocabReview.listenPrompt}</p>
          {!card.audio ? <p className="text-caption text-ink-faint">{fa.vocabReview.audioMissing}</p> : null}
        </div>
      ) : null}

      {card.facet === 'active-recall' ? (
        <p className="max-w-sm text-h2 font-black leading-relaxed text-ink" data-vocab-front="meaning">
          {card.meaningFa}
        </p>
      ) : null}

      {card.facet === 'contextual' && card.contextualMode === 'situational' && card.situational ? (
        <div className="flex w-full flex-col items-center gap-2">
          <p className="max-w-sm rounded-lg border border-indigo/25 bg-indigo-wash/40 px-4 py-3 text-body leading-relaxed text-ink">
            {card.situational.situationFa}
          </p>
        </div>
      ) : null}
      {card.facet === 'contextual' && card.contextualMode !== 'situational' && card.cloze ? (
        <div className="flex w-full flex-col items-center gap-2">
          <JaBlock className="max-w-sm text-lead font-bold leading-loose" data-vocab-front="cloze">
            {/* THE SHARED SENTENCE LAW — the blanked sentence renders through
                SmartJaText (law-aware ruby on the OTHER words; the target is
                blanked by the content itself, so nothing leaks). */}
            <SmartJaText text={card.cloze.blanked} />
          </JaBlock>
          {/* ROOT-FIX §4 (Issue #247) — the sentence's COMPLETE, natural Persian
               translation rides the front. No masking: the learner must
               understand the full situation to produce the missing word — the
               old blank-the-meaning span made the meaning itself incomplete. */}
          <p
            className="max-w-sm rounded-lg border border-ink-faint/20 bg-paper px-3 py-2 text-small leading-relaxed text-ink-soft"
            data-vocab-front="cloze-translation"
            dir="rtl"
          >
            {card.cloze.translationFa}
          </p>
        </div>
      ) : null}
      {card.facet === 'contextual' && !card.cloze && !card.situational ? (
        <p className="text-small text-ink-soft">{fa.vocabReview.unknownWordNote}</p>
      ) : null}

      {card.facet === 'writing' && writingUnits.length > 0 ? (
        <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-2">
          <VocabWritingPad
            units={writingUnits}
            meaningFa={card.meaningFa}
            /* §2B — the reading rides above the canvas ONLY when the legal
             * target actually contains a kanji (the prompt for WHICH kanji);
             * a kana target gets NO reading — it would spell the answer. */
            /* ADDENDUM §4 (Issue #265): the full kana reading rides above the
             * canvas ONLY when the writing target is the KANJI form (the
             * learner knows the kana — the reading names WHICH kanji to
             * produce); a KANA target shows no reading — it IS the answer. */
            reading={writingUnits.some((u) => u.kind === 'kanji') ? card.readingKana || card.kanaForm : null}
            /* §2B — a reading the learner was already taught defaults hidden
             * (tap reveals); the untaught one shows as the needed prompt. */
            readingHiddenDefault={card.wordForm.kanjiReady}
            onPlayAudio={() => void play(card.audio)}
            audioAvailable={!!card.audio}
            onDone={(results) => setWritingResults(results)}
          />
        </div>
      ) : null}
      {card.facet === 'writing' && writingUnits.length === 0 ? (
        <p className="text-small text-ink-soft">{fa.vocabReview.writingDataMissing}</p>
      ) : null}

      {card.facet === 'speaking' ? (
        <div className="flex flex-col items-center gap-3" data-no-flip>
          <FrontTerm card={card} marker="speaking-term" useKanji={kanjiDisplayEnabled || card.kanaForm === ''} />
          <p className="text-body font-bold text-ink">{card.meaningFa}</p>
          {/* ROOT-FIX §3 (Issue #247) — every action button on this card is
              ONE uniform size: same height, same min-width, same padding,
              same font, same touch area. The old row mixed h-11 with uneven
              widths (the «main button looks smaller» report). */}
          <div className="flex flex-wrap items-center justify-center gap-2" data-vocab-speaking-actions>
            {recorder.state === 'recording' ? (
              <button
                type="button"
                onClick={recorder.stop}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg bg-error px-4 text-body font-bold text-paper transition-colors hover:bg-error/90"
                data-vocab-speaking="record-stop"
              >
                <MicOff aria-hidden className="size-4" />
                {fa.kanaReview.recordStop}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void recorder.start()}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="record-start"
              >
                <Mic aria-hidden className="size-4" />
                {fa.kanaReview.recordStart}
              </button>
            )}
            {card.audio ? (
              <button
                type="button"
                onClick={() => void play(card.audio)}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="play-word"
              >
                <Volume2 aria-hidden className="size-4" />
                {fa.kanaReview.playSound}
              </button>
            ) : null}
            {recorder.url ? (
              <button
                type="button"
                onClick={() => {
                  const a = new Audio(recorder.url ?? '');
                  void a.play();
                }}
                className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                data-vocab-speaking="play-recording"
              >
                <Play aria-hidden className="size-4" />
                {fa.kanaReview.playRecording}
              </button>
            ) : null}
          </div>
          {recorder.state === 'unsupported' ? (
            <p className="text-caption text-ink-faint">{fa.kanaReview.recordUnsupported}</p>
          ) : (
            <p className="text-caption text-ink-faint">{fa.kanaReview.selfRateHint}</p>
          )}
        </div>
      ) : null}

      {/* the reveal stays an explicit affordance (the flip is also tap/gesture) */}
      <button
        type="button"
        onClick={engine.reveal}
        className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
        data-reveal-button
      >
        {fa.vocabReview.revealHint}
        <ArrowLeft aria-hidden className="size-4" />
      </button>
    </>
  );

  /* The BACK — THE SHARED vocabulary dossier (owner mission §۳): the answer
   * (term + furigana + independent audio) first and biggest, the kana reading
   * PRIMARY, the meaning + the part of speech, the auxiliary pronunciation
   * (romaji + the Persian aid), the contextual answer, the natural example
   * with its fluent translation, the essential note, and the aggregated
   * details (collocations · kanji parts · similar words). Every optional
   * section is honest-absent — the shared renderer never fabricates data. */
  const backContent = <VocabBack card={card} facetLabel={facetLabel} onPlayAudio={() => void play(card.audio)} />;

  return (
    /* CARD-GEOMETRY (Issue #264): the section is a FULL-HEIGHT flex column —
       the card stage grows into the real free space between the page header
       and the rating row (flex-1 + min-h-0), so the vertical card fills what
       is left; the rating row stays pinned under the card in one line. */
    <section className="relative grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-vocab-runner>
      <SessionHeader counter={counter} preview={preview} hidden={embedded} />

      {/* ============ THE FLASHCARD (§1) — the SHARED card shell ============ */}
      <div className="flex min-h-0 items-center justify-center overflow-x-clip">
        <ReviewCardShell engine={engine} surface="vocab" front={front} back={backContent} />
      </div>

      {/* ============ THE FOUR BUTTONS (§4) — the SHARED rating system ============ */}
      <RatingButtons
        intervals={card.previewIntervalsMs}
        revealed={revealed}
        submitting={submitting}
        flipLock={flipLock}
        onRate={(r) => void rate(r)}
        nextDue={nextDue}
      />

      {error ? (
        <p role="alert" className="text-center text-small text-error">
          {error}
        </p>
      ) : null}
    </section>
  );
}
