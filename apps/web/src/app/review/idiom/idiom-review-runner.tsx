'use client';
import { isRevealKey, ratingFromKey } from '@/modules/shortcuts/hotkeys';

import { offlineFetch } from '@/modules/offline/fetch';
/**
 * IdiomReviewRunner — IDIOM-SRS on the SHARED CARD ENGINE (IDIOM-REVIEW
 * mission 2026-12-19: «یک اصطلاح، یک Review Item، دو وجه، یک FSRS»).
 *
 * The stage, the 3D flip, the slide swap, the drag hand, the flip locks, the
 * rating system (real FSRS intervals) and the session frame are the shared
 * components (components/review-card/*) consumed verbatim — only the CONTENT
 * differs. ONE idiom = ONE card; the TWO FACES are the assessment modes of
 * that card, one per display:
 *
 *   A. ja-meaning  — front: the expression + its reading; the figurative
 *                    meaning is the answer (never on the front).
 *   B. meaning-ja  — front: ONLY the Persian cue; the expression is produced
 *                    from memory (the expression/reading never appear on this
 *                    front — no aria-label, title or metadata carries them).
 *
 * The back is THE ONE SHARED TEACHING DOSSIER (§۶ — the same reference for both
 * faces, only the current question's answer highlighted): IdiomBack.
 *
 * SKIP (§۴) never POSTs, never grades, never advances the face selection — the
 * card returns at the END of the same session with the SAME face (the selector
 * is a pure function of the card state).
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft } from 'lucide-react';

import { fa } from '@/messages/fa';
import { advanceInfoOfDueAfter, type OnAdvance } from '@/modules/review/learning-requeue';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import { IdiomBack } from '@/components/review-card/idiom-back';
import { JaBlock } from '@/components/patterns/ja-block';
import { WordFormText } from '@/components/patterns/word-form-text';
import type { IdiomSrsReviewCard } from '@/modules/idiom-srs/resolve';
import { IDIOM_SRS_MODE_LABELS_FA } from '@/modules/idiom-srs/scheduler';

export function IdiomReviewRunner({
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
  cards: IdiomSrsReviewCard[];
  loadFailed: boolean;
  /** Review All: EMBEDDED MODE — exactly ONE card, only the card-face + grade
   *  buttons; after an applied rating or a skip the MIXED session decides the
   *  next card (onAdvance), never this runner. */
  embedded?: boolean;
  /** The pinned face for the current card (refresh). */
  initialRevealed?: boolean;
  onAdvance?: OnAdvance;
  /** EMBEDDED rewind — the unified runner plays the previous-card animation. */
  onBack?: () => void;
  /** The reveal heartbeat reports the face HERE (the ONE session's flag). */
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

  /* THE SHARED ENGINE — identical motion to the kana/vocab/grammar runners. */
  const engine = useCardEngine<IdiomSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback((_card: IdiomSrsReviewCard | undefined, isRevealed: boolean) => {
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
          '/api/review/idiom',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              idiomId: card.idiomId,
              mode: card.mode,
              rating,
              clientReviewId: id,
            }),
          },
          { schedule: card.schedule, rating, label: card.idiomId },
        );
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { dueAfter?: string | null };
        };
        if (!res.ok || !json.ok) {
          setError(fa.idiomReview.submitFailed);
          return;
        }
        setNextDue(json.data?.dueAfter ?? null);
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
        setError(fa.idiomReview.submitFailed);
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
      engine.showSkipNote(fa.idiomReview.skippedNote);
      /* SKIP RE-QUEUE (§۴): a skip is not an answer — it never POSTs, never
       * grades, never advances the face selection. The skipped card returns at
       * the END of the same session with the SAME face. */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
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
    if (embeddedRef.current && onBackRef.current) {
      engine.resetDrag();
      onBackRef.current();
      return;
    }
    if (submitting || flipLock || index === 0) return;
    engine.resetDrag();
    engine.retreat(() => {
      engine.setRevealed(false);
      engine.setIndex((i) => Math.max(i - 1, 0));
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
  const faceLabel = IDIOM_SRS_MODE_LABELS_FA[card.mode];

  /* The per-face FRONT — asks ONLY this face's question (THE LEAK RULE):
   *   A. ja-meaning  — the expression + its reading; the meaning is the answer.
   *   B. meaning-ja  — ONLY the Persian cue. The expression and its reading
   *      never appear in the DOM of this front: no text, no aria-label, no
   *      title, no data attribute carries them (the kanji writing-face bug is
   *      not repeated here).
   */
  const front = (
    <>
      {card.unknown ? (
        /* an unresolvable card is HONESTLY inert — the rating keys never
         * appear (rating an invisible card pollutes the schedule). */
        <div className="flex flex-col items-center gap-3 py-4" data-unknown-card>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.idiomReview.unknownIdiom}</p>
          <p className="text-caption text-ink-faint">{fa.idiomReview.unknownIdiomNote}</p>
        </div>
      ) : card.mode === 'ja-meaning' ? (
        <div className="flex w-full flex-col items-center gap-2" data-idiom-front="ja-meaning">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.idiomReview.faceLabel}: {faceLabel}
          </p>
          {/* THE WORD LAW (pre-release audit 2026-12-19): the idiom's
              expression is a WORD display — the shared WordFormText renders
              it on its kana reading until EVERY kanji of the expression is
              taught, then the kanji form with the tap-to-toggle ruby. */}
          <JaBlock className="max-w-full text-hero-ja font-medium leading-relaxed text-ink">
            <WordFormText
              term={card.expressionJa}
              readingKana={card.readingKana}
              termFurigana={card.termFurigana}
              surface="idiom-front"
            />
          </JaBlock>
          <p className="text-caption text-ink-soft" dir="ltr" lang="ja">
            {card.readingKana}
          </p>
          <p className="mt-1 max-w-md text-center text-body font-bold leading-relaxed text-ink-soft" dir="rtl">
            {fa.idiomReview.jaMeaningPrompt}
          </p>
        </div>
      ) : (
        <div className="flex w-full flex-col items-center gap-2" data-idiom-front="meaning-ja">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.idiomReview.faceLabel}: {faceLabel}
          </p>
          <p className="mt-1 max-w-md text-center text-h3 font-black leading-relaxed text-ink" dir="rtl">
            {card.promptFa}
          </p>
          <p className="mt-1 max-w-md text-center text-small leading-relaxed text-ink-soft" dir="rtl">
            {fa.idiomReview.meaningJaPrompt}
          </p>
        </div>
      )}

      {/* the reveal stays an explicit affordance (the flip is also tap/gesture) */}
      {!card.unknown ? (
        <button
          type="button"
          onClick={engine.reveal}
          className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
          data-reveal-button
        >
          {fa.idiomReview.revealHint}
          <ArrowLeft aria-hidden className="size-4" />
        </button>
      ) : null}
    </>
  );

  /* The BACK — THE ONE SHARED TEACHING DOSSIER (§۶): the same fixed reference
   * for both faces, only the current question's answer highlighted. */
  const backContent = <IdiomBack card={card} faceLabel={faceLabel} />;

  return (
    <section className="relative grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-idiom-runner>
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
