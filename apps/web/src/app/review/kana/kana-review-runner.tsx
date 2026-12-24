'use client';
import { isRevealKey, ratingFromKey } from '@/modules/shortcuts/hotkeys';

import { offlineFetch } from '@/modules/offline/fetch';
/**
 * KanaReviewRunner — KANA-SRS v6 (KANA-REVIEW-V6, owner mission 2026-12-06).
 *
 * A REAL flashcard experience. The design contract, verbatim from the owner:
 *
 * §1 THE CARD IS A FLASHCARD — one distinct, focused card centered on the
 *    page, bounded size, real card depth (shadow-raised + hairline frame),
 *    clear hierarchy: focus title → primary content → supplementary info.
 *    The FRONT asks ONLY the current dimension's question. The BACK is a
 *    tidy, condensed answer sheet — never a long cluttered page.
 *
 * §2 TWO SEPARATE ANIMATIONS — reveal flips the SAME card in place
 *    (rotateY 3D); front and back are never shown side by side. Moving to
 *    the next card slides the current card OUT to the page's RIGHT edge
 *    WITHOUT rotating, and the next card enters from the LEFT as an
 *    independent move. The card does NOT spin before leaving.
 *
 * §3 THE BACK'S LAYOUT — related info grouped, primaries first, supplements
 *    compact, duplicates removed, untaught info hidden, nothing clipped.
 *
 * §4 THE FOUR BUTTONS — Again/Hard/Good/Easy with the REAL FSRS interval
 *    under each and the gray `!` tooltip.
 *
 * §5 RESPONSIVE — desktop centers the card; mobile stacks without overlap.
 *
 * §7 STATE SURVIVES REFRESH — the server pins the session (queue + pointer +
 *    revealed); `initialRevealed` lands the card on the same face; the
 *    reveal heartbeat persists the face; only an explicit rating advances.
 *
 * REVIEW-UNIFY (2026-12-08): the card ENGINE (stage, 3D flip, slide swap,
 * drag hand, flip locks), the rating system, the session frame and the
 * recorder now live in `components/review-card/` and are consumed VERBATIM —
 * the same engine the vocab runner runs on. This file keeps ONLY the kana
 * surface's own content: the four dimension fronts, the back dossier rows,
 * the stroke sheet, and the kana API calls. No visual or behavioral change.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Ear, Eye, Mic, MicOff, PenLine, Play, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { advanceInfoOfDueAfter, type OnAdvance } from '@/modules/review/learning-requeue';
import { CardShareButton } from '@/components/review-card/card-share-button';
import { JaBlock } from '@/components/patterns/ja-block';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import { useRecorder } from '@/components/review-card/use-recorder';
import { WritingReviewStepper, type WritingReviewResult } from '@/components/review-card/writing-stepper';
import type { KanaSrsReviewCard, KanaStrokeSheet } from '@/modules/kana-srs/resolve';
import type { KanaSrsDimension } from '@/modules/kana-srs/scheduler';

const DIMENSION_LABEL: Record<KanaSrsDimension, string> = {
  recognition: 'تشخیص — از شکل به صدا',
  listening: 'شنیداری — از صدا به شکل',
  writing: 'نوشتن — ترتیب ضربه‌ها',
  speaking: 'گفتاری — تلفظ و خودارزیابی',
};

const DIMENSION_ICON: Record<KanaSrsDimension, typeof Eye> = {
  recognition: Eye,
  listening: Ear,
  writing: PenLine,
  speaking: Mic,
};

/* ------------------------------------------- the stroke-order sheet image */

/** A STILL stroke-order image (owner §3): the glyph drawn from the SAME
 *  KanjiVG paths the writing engine judges on, each stroke's number printed
 *  ON the glyph at the stroke's start point (medians) — the order is readable
 *  on the image itself. No animation, ever. §3 de-duplication: the stroke
 *  COUNT rides the sheet's caption, not a separate dossier row. */
function KanaStrokeSheet({ sheet }: { sheet: KanaStrokeSheet }) {
  const badge = 150; // badge circle diameter, in the 1024² glyph space
  return (
    <div className="flex flex-col items-center gap-1.5" data-stroke-sheet>
      <svg
        viewBox="0 0 1024 1024"
        className="size-28 shrink-0 rounded-md border border-ink-faint/25 bg-paper sm:size-32"
        role="img"
        aria-label={fa.kanaReview.strokeSheetLabel(sheet.paths.length)}
      >
        {sheet.paths.map((d, i) => (
          <path
            key={`p${i}`}
            d={d}
            fill="none"
            stroke="#312e81"
            strokeWidth={64}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.9}
          />
        ))}
        {sheet.starts.map(([x, y], i) => (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r={badge / 2} fill="#4338ca" stroke="#ffffff" strokeWidth={16} />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={110}
              fontWeight="bold"
              fill="#ffffff"
            >
              {faNum(i + 1)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-caption text-ink-soft">{fa.kanaReview.strokesSection(sheet.paths.length)}</p>
    </div>
  );
}

/* ------------------------------------------------------------ the runner */

export function KanaReviewRunner({
  cards,
  loadFailed,
  initialRevealed = false,
  primaryOrder,
  primaryTotal,
  preview = false,
  embedded = false,
  onAdvance,
  onBack,
  onReveal,
}: {
  cards: KanaSrsReviewCard[];
  loadFailed: boolean;
  /** V6 §7 — the server-pinned reveal flag: refresh lands on the same face. */
  initialRevealed?: boolean;
  /** R4 (2026-12-10): the PRIMARY card ordinal of each deck entry (one per
   *  kana) and the distinct-kana total. The counter shows «کارت N از M» over
   *  PRIMARY items, never over dimension turns. */
  primaryOrder?: number[];
  primaryTotal?: number;
  /** V10 §A — PREVIEW MODE: the exact review experience (real card, real
   *  flip, real sounds) with every write inert: no rating POST, no skip/back
   *  POST, no reveal heartbeat. The session, FSRS state and history never
   *  move. */
  preview?: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — the runner owns exactly ONE
   *  card (deck=[card]) and only its card-face + grade buttons; the counter,
   *  header chip and done/empty screens belong to the unified runner. After
   *  an applied rating or a skip it hands control back via onAdvance — the
   *  MIXED session's pointer is the one that moves. */
  embedded?: boolean;
  onAdvance?: OnAdvance;
  /** WRITING-UX-RESTORE §3: EMBEDDED rewind — the unified runner plays the
   *  previous-card animation and moves the ONE session's pointer. */
  onBack?: () => void;
  /** REVIEW-WRITING §3 (unified reveal): EMBEDDED in the unified runner the
   *  reveal heartbeat reports the face HERE — the MIXED session's ONE
   *  `revealed` flag is the one that survives a refresh; the per-category
   *  /kana/reveal writes a different session and is never called. */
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
  // V6 §7 (live fix): the deck IS the server session's order — NO client
  // shuffle. The runner's card order and the pinned session's pointer must
  // stay 1:1, or the reveal heartbeat / advance guard would target the
  // wrong card (found live: session active hira-a/listening while the page
  // showed a shuffled first card — the heartbeat was rejected silently).
  const [deck, setDeck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [done, setDone] = useState(false);
  const [nextDue, setNextDue] = useState<string | null>(null);
  /** REVIEW-WRITING §3 — the kana writing front uses the SAME stepper as the
   *  vocab writing front. Its committed unit result rides the rating. */
  const writingResultsRef = useRef<WritingReviewResult[]>([]);
  /** V8 (report #3): refresh the server props when the session ends so the
   *  nav's review badge shows the TRUE remaining count (the skipped cards
   *  stay in today's list). */
  const router = useRouter();

  /* a NEW card starts with no writing result — per-exercise isolation. */
  useEffect(() => {
    writingResultsRef.current = [];
  }, [cards[0]?.kanaId, cards[0]?.dimension]);

  /* The gesture callbacks resolve AFTER skip/back are defined below — the
   * engine reads them through refs (its own), so these forwarders stay
   * stable across the circular definition. */
  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);

  /* THE SHARED ENGINE — the kana runner's own motion state machine, now
   * living in components/review-card (review-unify). Everything below binds
   * the kana API calls onto it. */
  const engine = useCardEngine<KanaSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback(
      (nextCard: KanaSrsReviewCard | undefined, isRevealed: boolean) => {
        if (!nextCard) return;
        if (preview) return; // V10 preview: the face is never persisted
        /* EMBEDDED: the MIXED session's ONE reveal flag is persisted (via
         * onReveal) — never the per-category kana session. */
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

  const recorder = useRecorder();
  const DimensionIcon = card ? DIMENSION_ICON[card.dimension] : Eye;

  const play = useCallback((audio: { opus: string; m4a: string } | null) => {
    if (!audio) return;
    const el = getCachedAudio(audio.opus);
    if (!el) return;
    try {
      el.playbackRate = 1;
      el.preservesPitch = true;
      el.currentTime = 0;
      const p = el.play();
      if (p && typeof p.then === 'function') p.catch(() => reportPlaybackError(el.src));
    } catch {
      reportPlaybackError(audio.opus);
    }
  }, []);

  /** Listening: autoplay the mora once on card entry (its own independent file). */
  useEffect(() => {
    if (card?.dimension === 'listening' && !revealed && swap === 'idle') play(card.audio);
  }, [card, index, revealed, swap, play]);

  /** AUTO-PLAY ON FLIP: the mora sounds the moment the card turns to its
   *  back — the reveal is also the pronunciation moment. */
  useEffect(() => {
    if (revealed && card?.audio && swap === 'idle') play(card.audio);
  }, [revealed, card, swap, play]);

  /** V8: the session ended → the server recomputes the badge (the skipped
   *  cards remain due). Re-fetches the page props exactly once, on done. */
  useEffect(() => {
    if (done) router.refresh();
  }, [done, router]);

  /** Reset per-card transient state on advance — the engine sweeps the drag
   *  state; the recorder and the due line are the runner's own. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
  }, [index, recorder.reset]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
        /* V10 §A — PREVIEW MODE: the answer flows exactly like a review
         * (interval line + exit animation) but nothing is submitted: no
         * POST, no FSRS write, no history row. The deck just moves on. */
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
          '/api/review/kana',
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              ...(embeddedRef.current ? { managed: 'unified' as const } : {}),
              reviews: [
                {
                  kanaId: card.kanaId,
                  dimension: card.dimension,
                  rating,
                  clientReviewId: id,
                  recorded: card.dimension === 'speaking' && recorder.state === 'recorded',
                  ...(card.dimension === 'writing' && writingResultsRef.current.length > 0
                    ? {
                        writingAttempt: writingResultsRef.current.map((r) => ({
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
          { schedule: card.schedule, rating, label: card.glyph },
        );
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { applied?: number; results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.kanaReview.submitFailed);
          return;
        }
        const due = json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: in the Review-All embedded mode the card advance is the
         * MIXED session's business — hand control back, never move locally. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated', advanceInfoOfDueAfter(due));
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700); // let the due line land
        } else {
          // §2 — the card EXITS un-rotated to the right; the next enters left.
          // (The card may currently be face-up on its back — that's fine: the
          // slide-out is the exit; the next card starts on its FRONT.)
          engine.advance(() => {
            engine.setRevealed(false);
            engine.setIndex((i) => i + 1);
          });
        }
      } catch {
        setError(fa.kanaReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, preview, submitting, flipLock, revealed, recorder.state, engine],
  );

  /** Skip — NO rating, NO mastery change (still a card exit). The SERVER
   *  session advances in lockstep (V7: the #231 bug class reborn — a purely
   *  client-side skip diverges the deck from the pinned pointer, so the next
   *  reveal heartbeat names a card the guard rejects). Fire-and-forget: the
   *  exit animation is the answer; a lost request just leaves the card due.
   *  V8 (report #3): an UNSWERED skip also raises the professional note —
   *  the learner must know the card stays in today's list. */
  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      engine.showSkipNote(fa.kanaReview.skippedNote);
      /* ONE SESSION ENGINE (owner mission 2026-12-14): a skip is not an
       * answer — it never POSTs, never grades, never advances anything. In
       * embedded mode the unified session re-queues the card (same method);
       * the standalone/preview decks just move on locally. */
      /* ROOT-FIX §۶: the mixed session decides the next card — hand back. */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      if (preview) {
        // V10 preview: the inert demo deck simply moves on (a one-card preview
        // must be able to end — no session exists to re-queue into).
        if (index + 1 >= deck.length) setDone(true);
        else
          engine.advance(() => {
            engine.setRevealed(false);
            engine.setIndex((i) => i + 1);
          });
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
   * server pointer (0 stays 0); the previous card lands on its FRONT (its
   * answer was already seen). EMBEDDED: the unified runner owns the rewind. */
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
      setSkipped((n) => Math.max(n - 1, 0)); // the returned card is no longer counted
    });
  }, [card, index, preview, submitting, flipLock, engine]);

  /* The gesture forwarders resolve through refs (defined before skip/back). */
  skipRef.current = skip;
  backRef.current = back;

  /** Keyboard: Space/Enter reveals; 1-4 rate. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.isComposing || e.repeat) return; // IME input / a held key — never a shortcut
      if (isRevealKey(e)) {
        e.preventDefault();
        if (!revealed) engine.reveal();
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
  /* «کارت ۳ از ۵» — unambiguous RTL counter.
   * FIX-A (owner 2026-12-07): the counter describes THIS pinned deck only:
   * position + 1 of deck.length. The global number keeps its own chip. */
  /* V10 §A: preview reads «پیش‌نمایش …» — the card LOOKS like a review but
   * never claims to be one (no session, no count against today's queue). */
  const counter = preview
    ? `پیش‌نمایش ${faNum(index + 1)} از ${faNum(deck.length)}`
    : `کارت ${faNum(primaryOrder?.[index] ?? index + 1)} از ${faNum(primaryTotal ?? deck.length)}`;

  return (
    <section className="relative grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-kana-runner>
      <SessionHeader counter={counter} preview={preview} hidden={embedded} />

      {/* ============ THE FLASHCARD (§1) — the SHARED card shell ============ */}
      <div className="flex min-h-0 items-center justify-center overflow-x-clip">
        <ReviewCardShell
          engine={engine}
          surface="kana"
          front={
            <>
              {/* ROOT-FIX §5 (Issue #247) — the front asks ONLY its question:
                no facet crown, no focus badge, no task paragraph — the card
                body owns the whole face. */}

              {card.dimension === 'recognition' ? (
                <JaBlock className="text-[64px] font-medium leading-none sm:text-[84px]" data-kana-front="glyph">
                  {card.glyph}
                </JaBlock>
              ) : null}

              {card.dimension === 'listening' ? (
                <div className="flex flex-col items-center gap-3" data-no-flip>
                  <button
                    type="button"
                    onClick={() => play(card.audio)}
                    disabled={!card.audio}
                    className="flex size-20 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep shadow-inner transition-all hover:scale-105 hover:bg-indigo hover:text-paper active:scale-95 disabled:opacity-40"
                    aria-label={fa.kanaReview.playSound}
                  >
                    <Volume2 aria-hidden className="size-9" />
                  </button>
                  <p className="text-small text-ink-soft">{fa.kanaReview.listenPrompt}</p>
                  {!card.audio ? <p className="text-caption text-ink-faint">{fa.kanaReview.audioMissing}</p> : null}
                </div>
              ) : null}

              {card.dimension === 'writing' ? (
                /* REVIEW-WRITING §3: the kana writing front is the SAME
                 * stepper the vocab writing front uses — one prompt, one
                 * canvas-per-unit law, one commit state machine, one optional
                 * flip/rate. Only the prompt content differs (the kana's
                 * sound instead of a word's meaning). */
                <div className="flex w-full flex-col items-center gap-2">
                  {card.pronunciationFa ? <p className="text-caption text-ink-soft">{card.pronunciationFa}</p> : null}
                  <p className="text-caption text-ink-soft">{fa.kanaReview.writePrompt}</p>
                  <WritingReviewStepper
                    units={[{ char: card.glyph, kind: 'kana', available: true }]}
                    promptFa={card.romaji}
                    reading={null}
                    readingHiddenDefault={false}
                    onPlayAudio={() => void play(card.audio)}
                    audioAvailable={!!card.audio}
                    /* §۲ zero-leak: the glyph is the ANSWER — the pad's aria
                     * label must not name it (the romaji prompt stays). */
                    padAriaLabelFa="محل نوشتن کانا از حافظه"
                    onDone={(results) => {
                      writingResultsRef.current = results;
                    }}
                    doneLabelFa={fa.kanaReview.writingDoneFa}
                  />
                </div>
              ) : null}

              {card.dimension === 'speaking' ? (
                <div className="flex flex-col items-center gap-3" data-no-flip>
                  <JaBlock className="text-[64px] font-medium leading-none sm:text-[84px]">{card.glyph}</JaBlock>
                  <p className="text-small text-ink-soft">{fa.kanaReview.speakPrompt}</p>
                  {/* ROOT-FIX §3 (Issue #247) — ONE uniform action-button size on
                    this card: same height/min-width/padding/font/touch area. */}
                  <div className="flex flex-wrap items-center justify-center gap-2" data-kana-speaking-actions>
                    {recorder.state === 'recording' ? (
                      <button
                        type="button"
                        onClick={recorder.stop}
                        className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg bg-error px-4 text-body font-bold text-paper transition-colors hover:bg-error/90"
                        data-kana-speaking="record-stop"
                      >
                        <MicOff aria-hidden className="size-4" />
                        {fa.kanaReview.recordStop}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void recorder.start()}
                        className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                        data-kana-speaking="record-start"
                      >
                        <Mic aria-hidden className="size-4" />
                        {fa.kanaReview.recordStart}
                      </button>
                    )}
                    {card.audio ? (
                      <button
                        type="button"
                        onClick={() => play(card.audio)}
                        className="flex h-12 w-30 items-center justify-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                        data-kana-speaking="play-word"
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
                        data-kana-speaking="play-recording"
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

              <button
                type="button"
                onClick={engine.reveal}
                className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
                data-reveal-button
              >
                {fa.kanaReview.revealHint}
                <ArrowLeft aria-hidden className="size-4" />
              </button>
            </>
          }
          back={
            <>
              {/* identity strip — survives the flip */}
              <div className="flex items-center gap-2">
                <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
                <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
                <CardShareButton
                  className="ms-auto"
                  content={{
                    title: card.glyph,
                    text: `${card.glyph} (${card.romaji}) — ${card.pronunciationFa ?? ''}`.trim(),
                  }}
                />
              </div>

              {/* 1 — THE ANSWER: glyph + romaji + pronunciation + replay */}
              <div className="flex items-center justify-center gap-3">
                <JaBlock className="text-[40px] font-medium leading-none sm:text-[48px]">{card.glyph}</JaBlock>
                <div className="flex flex-col items-start gap-0.5">
                  <p className="text-lead font-bold text-ink" dir="ltr">
                    {card.romaji}
                  </p>
                  {card.romajiNoteFa ? <p className="text-caption text-ink-faint">{card.romajiNoteFa}</p> : null}
                  {card.pronunciationFa ? <p className="text-small text-ink-soft">{card.pronunciationFa}</p> : null}
                  {card.pronunciationNoteFa ? (
                    <p className="text-caption leading-snug text-ink-soft">{card.pronunciationNoteFa}</p>
                  ) : null}
                </div>
                {card.audio ? (
                  <button
                    type="button"
                    onClick={() => play(card.audio)}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                    aria-label={fa.kanaReview.playSound}
                  >
                    <Volume2 aria-hidden className="size-5" />
                  </button>
                ) : null}
              </div>

              {/* 2 — the STILL stroke-order sheet: numbers ON the glyph, count
                in the caption (§3 — no duplicate dossier row) */}
              {card.strokeSheet ? (
                <div className="flex items-center justify-center gap-3 rounded-lg bg-indigo-wash/40 p-2">
                  <KanaStrokeSheet sheet={card.strokeSheet} />
                  {card.strokeHintFa ? (
                    <p className="max-w-40 text-caption leading-snug text-ink-soft">{card.strokeHintFa}</p>
                  ) : null}
                </div>
              ) : null}

              {/* 3 — relations: examples with audio · counterpart · confusables */}
              {card.hostWords.length > 0 || card.counterpart || card.confusableWith.length > 0 ? (
                <div className="flex flex-col gap-1 rounded-lg border border-ink-faint/20 bg-paper p-2">
                  {card.hostWords.length > 0 ? (
                    <div className="flex flex-col gap-0.5">
                      <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.exampleSection}</p>
                      {card.hostWords.map((w) => (
                        <div key={w.word} className="flex items-center gap-2">
                          <p className="text-small text-ink">
                            <span dir="ltr" lang="ja" className="font-bold">
                              {w.word}
                            </span>{' '}
                            — {w.meaningFa}
                          </p>
                          {w.audio ? (
                            <button
                              type="button"
                              onClick={() => play(w.audio ?? null)}
                              className="flex size-7 shrink-0 items-center justify-center rounded-full border border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                              aria-label={fa.kanaReview.playWord(w.word)}
                            >
                              <Volume2 aria-hidden className="size-3.5" />
                            </button>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {card.counterpart ? (
                    <p className="text-small text-ink">
                      <span className="text-caption font-bold text-indigo-deep">
                        {fa.kanaReview.counterpartSection}:{' '}
                      </span>
                      <span dir="ltr" lang="ja" className="text-lead font-bold">
                        {card.glyph} – {card.counterpart.glyph}
                      </span>{' '}
                      — {card.counterpart.script === 'kata' ? 'کاتاکانای همین صدا' : 'هیراگانای همین صدا'}
                    </p>
                  ) : null}
                  {card.confusableWith.length > 0 ? (
                    <p className="text-small text-ink">
                      <span className="text-caption font-bold text-indigo-deep">
                        {fa.kanaReview.confusableSection}:{' '}
                      </span>
                      <span dir="ltr" lang="ja" className="font-bold">
                        {card.glyph} × {card.confusableWith.join(' · ')}
                      </span>
                    </p>
                  ) : null}
                </div>
              ) : null}

              {/* 4 — memory (compact) */}
              {card.mnemonic ? (
                <div className="rounded-lg border border-ink-faint/20 bg-paper p-2">
                  <p className="text-caption font-bold text-indigo-deep">
                    {fa.kanaReview.mnemonicSection} ({card.mnemonic.honestLabelFa})
                  </p>
                  <p className="text-small leading-relaxed text-ink-soft">{card.mnemonic.storyFa}</p>
                </div>
              ) : null}
            </>
          }
        />
      </div>

      {/* ============ THE FOUR BUTTONS — the SHARED rating system ============ */}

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
