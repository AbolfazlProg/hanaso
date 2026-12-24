'use client';
import { isRevealKey, ratingFromKey } from '@/modules/shortcuts/hotkeys';

import { offlineFetch } from '@/modules/offline/fetch';
/**
 * KanjiReviewRunner — KANJI-SRS on the SHARED CARD ENGINE (KANJI-REVIEW
 * 2026-12-18: «یک کانجی، یک کارت اصلی، یک FSRS، سه وجه»).
 *
 * The stage, the 3D flip, the slide swap, the drag hand, the flip locks, the
 * rating system (real FSRS intervals) and the session frame are the shared
 * components (components/review-card/*) consumed verbatim — only the CONTENT
 * differs. ONE kanji = ONE card; the three FACETS are the assessment modes
 * of that card, one per display:
 *
 *   A. meaning — front: THE GLYPH; the CONCEPT is the answer (never on the
 *                front — the leak law).
 *   B. reading — front: the served TAUGHT words carrying the kanji (NO
 *                readings, NO furigana before the answer); the target
 *                kanji is highlighted, any untaught kanji inside the words
 *                carries the §٥ educational marker (dimmed + badge).
 *   C. writing — front: the clue words' kana readings + Persian meanings +
 *                the semantic hint, then the shared WritingReviewStepper
 *                (the SAME square-canvas, zero-spoiler-guide surface the
 *                vocab/kana writing rides). The glyph NEVER appears on the
 *                front.
 *
 * The back is THE ONE SHARED TEACHING DOSSIER (§۳ — the same reference for
 * every facet, only the current question's answer highlighted): KanjiBack.
 *
 * SKIP (§۶) never POSTs, never grades, never advances the facet selection —
 * the card returns at the END of the same session with the SAME facet (the
 * selector is a pure function of the card state).
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft } from 'lucide-react';

import { fa } from '@/messages/fa';
import { advanceInfoOfDueAfter, type OnAdvance } from '@/modules/review/learning-requeue';
import { JaBlock } from '@/components/patterns/ja-block';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import { KanjiBack } from '@/components/review-card/kanji-back';
import { WritingReviewStepper, type WritingReviewResult } from '@/components/review-card/writing-stepper';
import type { KanjiSrsReviewCard } from '@/modules/kanji-srs/resolve';
import { KANJI_SRS_MODE_LABELS_FA } from '@/modules/kanji-srs/scheduler';

export function KanjiReviewRunner({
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
  cards: KanjiSrsReviewCard[];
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
  /* §۲C: the writing facet's local results (the stepper's commit rows) —
   * they ride the rating as metadata; the FSRS grade itself is the learner's
   * four-button self-assessment (the whole review system's law). */
  const [writingResults, setWritingResults] = useState<WritingReviewResult[] | null>(null);
  const writingResultsRef = useRef<WritingReviewResult[] | null>(null);
  writingResultsRef.current = writingResults;

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);

  /* THE SHARED ENGINE — identical motion to the kana/vocab/grammar runners. */
  const engine = useCardEngine<KanjiSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback((_card: KanjiSrsReviewCard | undefined, isRevealed: boolean) => {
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
          '/api/review/kanji',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              kanjiId: card.kanjiId,
              mode: card.facet,
              rating,
              clientReviewId: id,
            }),
          },
          { schedule: card.schedule, rating, label: card.kanjiId },
        );
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { dueAfter?: string | null };
        };
        if (!res.ok || !json.ok) {
          setError(fa.kanjiReview.submitFailed);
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
        setError(fa.kanjiReview.submitFailed);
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
      engine.showSkipNote(fa.kanjiReview.skippedNote);
      /* §۶ SKIP: not an answer — it never POSTs, never grades, never
       * advances the facet selection. The skipped card returns at the END of
       * the same session with the SAME facet (the facet is a pure function of
       * the card state). */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      /* SKIP RE-QUEUE: the skipped card moves to the END of THIS deck and is
       * served again before the session can end — never graded, never dropped. */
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
  const facetLabel = KANJI_SRS_MODE_LABELS_FA[card.facet];

  /* The per-facet FRONT — asks ONLY this facet's question (the LEAK law):
   * the glyph carries no concept, the words carry no readings, the writing
   * clues carry no glyph. No face ever shows an answer before the flip. */
  const front = (
    <>
      {card.unknown ? (
        /* an unresolvable card is HONESTLY inert — the rating keys never
         * appear (rating an invisible card pollutes the schedule). */
        <div className="flex flex-col items-center gap-3 py-4" data-unknown-card>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.kanjiReview.unknownKanji}</p>
          <p className="text-caption text-ink-faint">{fa.kanjiReview.unknownKanjiNote}</p>
        </div>
      ) : card.facet === 'meaning' ? (
        /* A — the glyph IS the question; the concept is the answer. */
        <div className="flex w-full flex-col items-center gap-2" data-kanji-front="meaning">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.kanjiReview.facetLabel}: {facetLabel}
          </p>
          <JaBlock className="text-hero-ja font-medium leading-none text-ink" data-kanji-meaning-glyph>
            {card.literal}
          </JaBlock>
          <p className="max-w-md text-small text-ink-soft" dir="rtl">
            {fa.kanjiReview.meaningPrompt}
          </p>
        </div>
      ) : card.facet === 'reading' && card.readingWords && card.readingWords.length > 0 ? (
        /* B — the served words ONLY: the target kanji highlighted, untaught
         * kanji dimmed (the §٥ marker), NO readings/furigana anywhere. */
        <div className="flex w-full flex-col items-center gap-2" data-kanji-front="reading">
          <p className="text-caption font-bold text-indigo-deep">
            {fa.kanjiReview.facetLabel}: {facetLabel}
          </p>
          <p className="text-small text-ink-soft" dir="rtl">
            {fa.kanjiReview.readingPrompt}
          </p>
          <ul className="flex flex-col items-center gap-1.5" dir="ltr" lang="ja" data-kanji-reading-words>
            {card.readingWords.map((w) => (
              <li key={w.wordId} className="text-h2 font-medium leading-relaxed text-ink">
                {w.segments.map((s, i) =>
                  s.isTarget ? (
                    <span key={i} className="rounded-sm bg-indigo-wash px-0.5 text-indigo-deep" data-kanji-target>
                      {s.ch}
                    </span>
                  ) : s.isKanji && !s.taught ? (
                    /* §٥'s educational marker: the untaught kanji is DIMMED
                     * and dashed-underlined — readable as «not yet learned»,
                     * never a bare untaught glyph. */
                    <span
                      key={i}
                      className="text-ink-faint/70 [text-decoration:underline_dashed_2px] [text-decoration-color:theme(colors.ink-faint)] [text-underline-offset:4px]"
                      data-kanji-untaught
                    >
                      {s.ch}
                    </span>
                  ) : (
                    <span key={i}>{s.ch}</span>
                  ),
                )}
              </li>
            ))}
          </ul>
          {card.readingHasUntaught ? (
            <p className="max-w-md text-caption text-ink-faint" dir="rtl" data-kanji-untaught-badge>
              {fa.kanjiReview.readingUntaughtBadge}
            </p>
          ) : null}
        </div>
      ) : card.facet === 'writing' && card.writingClues && card.writingClues.length > 0 ? (
        /* C — the clue rows (kana + Persian meaning) + the hint + the shared
         * writing stepper: write FROM MEMORY in the square canvas; the
         * zero-spoiler guide law is the stepper's own (hint button only). */
        <div
          className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-1.5"
          data-kanji-front="writing"
        >
          <p className="text-caption font-bold text-indigo-deep">
            {fa.kanjiReview.facetLabel}: {facetLabel}
          </p>
          <ul className="flex flex-col items-center gap-1" dir="ltr" lang="ja" data-kanji-writing-clues>
            {card.writingClues.map((c) => (
              <li key={c.wordId} className="text-body font-bold text-ink">
                <span lang="ja" className="font-medium">
                  {c.kana}
                </span>
                <span className="text-caption text-ink-soft" dir="rtl">
                  {' '}
                  — {c.meaningFa}
                </span>
              </li>
            ))}
          </ul>
          {card.writingHintFa ? (
            <p
              className="max-w-md text-caption leading-[var(--leading-fa)] text-ink-soft"
              dir="rtl"
              data-kanji-writing-hint
            >
              {card.writingHintFa}
            </p>
          ) : null}
          <WritingReviewStepper
            /* the glyph NEVER appears in the prompt — the hint is the only
             * guidance; the answer reveals on the back (and the completed
             * slot after the learner writes it). The pad's aria-label is
             * NEUTRAL too (§۲ zero-leak: the default would NAME the glyph). */
            units={[{ char: card.literal, kind: 'kanji', available: true }]}
            promptFa={fa.kanjiReview.writingPrompt}
            reading={null}
            readingHiddenDefault
            audioAvailable={false}
            padAriaLabelFa="محل نوشتن کانجی از حافظه"
            onDone={(results) => setWritingResults(results)}
            doneLabelFa={fa.kanjiReview.writingAnswerLabel}
          />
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
          {fa.kanjiReview.revealHint}
          <ArrowLeft aria-hidden className="size-4" />
        </button>
      ) : null}
    </>
  );

  /* The BACK — THE ONE SHARED TEACHING DOSSIER (§۳): the same fixed
   * reference for every facet, only the current question's answer
   * highlighted. */
  const backContent = <KanjiBack card={card} facetLabel={facetLabel} />;

  return (
    <section className="relative grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-kanji-runner>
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
