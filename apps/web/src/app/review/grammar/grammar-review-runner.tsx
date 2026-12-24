'use client';
import { isRevealKey, ratingFromKey } from '@/modules/shortcuts/hotkeys';

import { offlineFetch } from '@/modules/offline/fetch';
/**
 * GrammarReviewRunner — GRAMMAR-SRS on the SHARED CARD ENGINE (GRAMMAR-REVIEW
 * mission 2026-12-16: the adaptive grammar review — «یک گرامر، یک کارت اصلی،
 * یک FSRS، سه وجه»).
 *
 * The stage, the 3D flip, the slide swap, the drag hand, the flip locks, the
 * rating system (real FSRS intervals) and the session frame are the shared
 * components (components/review-card/*) consumed verbatim — only the CONTENT
 * differs. ONE grammar = ONE card; the three FACES are the assessment modes
 * of that card, one per display:
 *
 *   A. recall      — front: the concept/usage cue (Persian); the PATTERN is
 *                    the answer (never on the front — the LEAK rule).
 *   B. translation — front: the Persian sentence; the Japanese sentence (with
 *                    valid alternatives) is produced from memory.
 *   C. fill-blank  — front: the Japanese sentence with ONE preset key element
 *                    deleted; the learner retrieves that element.
 *
 * The back is THE ONE SHARED TEACHING DOSSIER (§۲ — the same reference for
 * every face, only the current question's answer highlighted): GrammarBack.
 *
 * SKIP (§۵) never POSTs, never grades, never advances the face selection —
 * the card returns at the END of the same session with the SAME face (the
 * selector is a pure function of the card state).
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft } from 'lucide-react';

import { fa } from '@/messages/fa';
import { advanceInfoOfDueAfter, type OnAdvance } from '@/modules/review/learning-requeue';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import { GrammarBack } from '@/components/review-card/grammar-back';
import { JaBlock } from '@/components/patterns/ja-block';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import type { GrammarSrsReviewCard } from '@/modules/grammar-srs/resolve';
import { GRAMMAR_SRS_MODE_LABELS_FA } from '@/modules/grammar-srs/scheduler';

export function GrammarReviewRunner({
  cards,
  loadFailed,
  embedded = false,
  initialRevealed = false,
  onAdvance,
  onBack,
  onReveal,
  primaryOrder,
  primaryTotal,
}: {
  cards: GrammarSrsReviewCard[];
  loadFailed: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — exactly ONE card, only the
   *  card-face + grade buttons; after an applied rating or a skip the MIXED
   *  session decides the next card (onAdvance), never this runner. */
  embedded?: boolean;
  /** REVIEW-WRITING §3: the pinned face for the current card (refresh). */
  initialRevealed?: boolean;
  onAdvance?: OnAdvance;
  /** WRITING-UX-RESTORE §3: EMBEDDED rewind — the unified runner plays the
   *  previous-card animation and moves the ONE session's pointer. */
  onBack?: () => void;
  /** REVIEW-WRITING §3 (unified reveal): the reveal heartbeat reports the
   *  face HERE — the ONE session's `revealed` flag is the one that persists. */
  onReveal?: (revealed: boolean) => void;
  primaryOrder?: number[];
  primaryTotal?: number;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  // the deck IS the server session's order — NO client shuffle.
  const [deck, setDeck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);

  /* THE SHARED ENGINE — identical motion to the kana/vocab runners. */
  const engine = useCardEngine<GrammarSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback((_card: GrammarSrsReviewCard | undefined, isRevealed: boolean) => {
      /* ONE SESSION ENGINE: the unified session's reveal rides onReveal
       * (embedded) — there is no per-category session any more. */
      onRevealRef.current?.(isRevealed);
    }, []),
    gestureForward: () => skipRef.current?.(true), // LEFT throw → the next card (skip, no rating)
    gestureBackward: () => backRef.current?.(), // RIGHT throw → the previous card
  });
  const { card, revealed, flipLock, index } = engine;

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed || card.unknown) return;
      setSubmitting(true);
      setError(null);
      try {
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await offlineFetch(
          '/api/review/grammar',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              grammarId: card.grammarId,
              mode: card.mode,
              rating,
              clientReviewId: id,
            }),
          },
          { schedule: card.schedule, rating, label: card.grammarId },
        );
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { dueAfter?: string | null };
        };
        if (!res.ok || !json.ok) {
          setError(fa.grammarReview.submitFailed);
          return;
        }
        setNextDue(json.data?.dueAfter ?? null);
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated', advanceInfoOfDueAfter(json.data?.dueAfter));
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
        setError(fa.grammarReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, submitting, flipLock, revealed, engine],
  );

  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      engine.showSkipNote(fa.grammarReview.skippedNote);
      /* ONE SESSION ENGINE (§۵): a skip is not an answer — it never POSTs,
       * never grades, never advances the face selection. The skipped card
       * returns at the END of the same session with the SAME face (the face
       * is a pure function of the card state). */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      /* SKIP RE-QUEUE (§۵): the skipped card moves to the END of THIS deck
       * and is served again before the session can end — never graded, never
       * dropped. */
      if (card) setDeck((prev) => [...prev, card]);
      engine.advance(() => {
        engine.setRevealed(false);
        engine.setIndex((i) => i + 1);
      });
      if (fromGesture) engine.resetDrag();
    },
    [card, submitting, flipLock, engine],
  );

  const back = useCallback(() => {
    /* WRITING-UX-RESTORE §3: EMBEDDED — the unified runner owns the rewind
     * (the ONE session's pointer + the shared card animation). */
    if (embeddedRef.current && onBackRef.current) {
      engine.resetDrag();
      onBackRef.current();
      return;
    }
    if (submitting || flipLock || index === 0) return;
    engine.resetDrag();
    engine.retreat(() => {
      engine.setRevealed(false);
      engine.setIndex((i) => Math.max(i - 1, 0)); // the previous card lands on its front
      setSkipped((n) => Math.max(n - 1, 0));
    });
  }, [submitting, flipLock, index, engine]);

  skipRef.current = skip;
  backRef.current = back;

  /** Keyboard: Space/Enter reveals; 1-4 rate (the shared contract). */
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
  if (done) return <DoneScreen skipped={skipped} />;
  if (!card) return null;

  const counter = `کارت ${faNum(primaryOrder?.[index] ?? index + 1)} از ${faNum(primaryTotal ?? deck.length)}`;
  const faceLabel = GRAMMAR_SRS_MODE_LABELS_FA[card.mode];

  /* The per-face FRONT — asks ONLY this face's question (the LEAK rule):
   * the recall cue never shows the pattern, the translation front shows only
   * the Persian sentence, the fill-blank front shows the sentence with the
   * element DELETED. No face ever shows an answer or a helper option before
   * the flip — the goal is real retrieval, not a multiple choice. */
  const front = (
    <>
      {card.unknown ? (
        /* an unresolvable card is HONESTLY inert — the rating keys never
         * appear (rating an invisible card pollutes the schedule). */
        <div className="flex flex-col items-center gap-3 py-4" data-unknown-card>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.grammarReview.unknownGrammar}</p>
          <p className="text-caption text-ink-faint">{fa.grammarReview.unknownGrammarNote}</p>
        </div>
      ) : card.mode === 'recall' && card.recallPromptFa ? (
        <div className="flex w-full flex-col items-center gap-2" data-grammar-front="recall">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.grammarReview.faceLabel}: {faceLabel}
          </p>
          <p className="max-w-md text-h3 font-black leading-[var(--leading-fa)] text-ink" dir="rtl">
            {card.recallPromptFa}
          </p>
        </div>
      ) : card.mode === 'translation' && card.translation ? (
        <div className="flex w-full flex-col items-center gap-2" data-grammar-front="translation">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.grammarReview.faceLabel}: {faceLabel}
          </p>
          <p className="max-w-md text-h3 font-black leading-[var(--leading-fa)] text-ink" dir="rtl">
            {card.translation.fa}
          </p>
        </div>
      ) : card.mode === 'fill-blank' && card.fillBlank ? (
        <div className="flex w-full flex-col items-center gap-2" data-grammar-front="fill-blank">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.grammarReview.faceLabel}: {faceLabel}
          </p>
          <JaBlock className="max-w-full text-h2 font-medium leading-loose break-words text-ink">
            {/* THE SHARED SENTENCE LAW (pre-release audit 2026-12-19): the
                cloze template's runs render through SmartJaText — never
                raw text (an untaught kanji keeps its law-aware ruby). */}
            {card.fillBlank.template.split('＿＿＿').map((part, i, arr) => (
              <span key={i}>
                {part ? <SmartJaText text={part} /> : null}
                {i < arr.length - 1 ? (
                  <span
                    className="mx-1 inline-block min-w-16 rounded-lg border-b-4 border-indigo/60 bg-indigo-wash/60 px-2 text-indigo-deep"
                    data-grammar-blank
                  >
                    ＿＿＿
                  </span>
                ) : null}
              </span>
            ))}
          </JaBlock>
        </div>
      ) : null}

      {/* the reveal stays an explicit affordance (the flip is also tap/gesture) */}
      {!card.unknown ? (
        <button
          type="button"
          onClick={engine.reveal}
          className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
          data-reveal-button
        >
          {fa.grammarReview.revealHint}
          <ArrowLeft aria-hidden className="size-4" />
        </button>
      ) : null}
    </>
  );

  /* The BACK — THE ONE SHARED TEACHING DOSSIER (§۲): the same fixed reference
   * for every face, only the current question's answer highlighted. */
  const backContent = <GrammarBack card={card} faceLabel={faceLabel} />;

  return (
    <section className="relative grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-grammar-runner>
      <SessionHeader counter={counter} hidden={embedded} />

      {/* ============ THE FLASHCARD — the SHARED card shell ============ */}
      <div className="flex min-h-0 items-center justify-center overflow-x-clip">
        <ReviewCardShell engine={engine} surface="vocab" front={front} back={backContent} />
      </div>

      {/* ============ THE FOUR BUTTONS — the SHARED rating system ============ */}
      <RatingButtons
        intervals={card.previewIntervalsMs}
        revealed={revealed && !card.unknown}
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
