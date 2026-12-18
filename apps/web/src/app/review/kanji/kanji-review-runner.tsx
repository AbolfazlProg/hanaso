'use client';
/**
 * KanjiReviewRunner — KANJI-ADAPTIVE-SRS on the SHARED CARD ENGINE (owner
 * mission 2026-12-19 «سیستم تطبیقی آموزش و مرور کانجی»).
 *
 * ONE card per kanji, ONE facet per turn, ONE FSRS schedule under the hood.
 * The three facets (§۲), each leak-free on its front:
 *
 *  A meaning-recognition — the glyph IS the front; the core meaning is the
 *    answer. No reading, no meaning on the front.
 *  B vocabulary-reading — the learner's TAUGHT anchor words (2–3, rotating
 *    by round) — the word SHAPES only; the readings (the answer) never ride
 *    the front: no furigana, no reading row. The back shows each word's
 *    reading + meaning with a per-word self-verification toggle.
 *  C active-writing — the cue is a taught word's KANA reading + Persian
 *    meaning + a semantic hint; the kanji's shape NEVER appears on the
 *    front (the canvas runs FREE mode — no guide, no ghost, no hint
 *    button; only the learner's own strokes render). The back shows the
 *    correct glyph + the numbered stroke-order animation.
 *
 * The SHARED BACK (§۳, fixed order) is one component — identical across the
 * three facets: big glyph → core meaning + short explanation → visual
 * components/radical → selected words (reading+meaning) → stroke count +
 * the stroke-order entry. The current facet's answer renders ABOVE it,
 * clearly labeled. The back is compact by design: the fixed card face never
 * needs a scroll for the necessary information.
 *
 * §۶ session laws: only an applied rating advances (the API moves the
 * pinned session pointer); SKIP is fully neutral — the card re-queues at
 * the END of the same session with the SAME facet (the skip endpoint does
 * advanceSession + extendSession); flip/refresh/exit never touch the
 * selection.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft, HelpCircle, RotateCcw } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { loadWritingCharData, type WritingAttemptState } from '@/modules/writing';
import { WritingCanvas } from '@/components/writing/writing-canvas';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader, SkipNote } from '@/components/review-card/session-frame';
import { KANJI_SRS_FACET_LABELS_FA } from '@/modules/kanji-srs/scheduler';
import type { KanjiSrsReviewCard, KanjiSharedBack } from '@/modules/kanji-srs/resolve';

/* --------------------------------------------------- the writing attempt */

/** The single kanji's local attempt result (rides the submit payload). */
export interface KanjiWritingResult {
  character: string;
  verdict: 'pass' | 'fail' | 'skipped';
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  durationMs: number;
}

/** The active-writing front: the CUE above a FREE-mode canvas. The canvas
 *  shows ONLY the learner's strokes — no guide, no ghost glyph, no hint
 *  flash (the §۲-C zero-leak law: the stroke guide never renders before
 *  the answer). The judge's per-stroke accept/reject is interaction
 *  feedback, never the answer's shape. */
function KanjiWritingFace({
  target,
  cue,
  onResult,
}: {
  target: string;
  cue: { reading: string; wordMeaningFa: string; hintFa: string };
  onResult: (r: KanjiWritingResult) => void;
}) {
  const [charDataMissing, setCharDataMissing] = useState(false);
  const [attemptDone, setAttemptDone] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const committedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    setCharDataMissing(false);
    setAttemptDone(false);
    committedRef.current = false;
    setStartedAt(Date.now());
    loadWritingCharData(target)
      .then(() => {
        if (!cancelled) setCharDataMissing(false);
      })
      .catch(() => {
        if (!cancelled) setCharDataMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [target, restartSignal]);

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-1.5" data-kanji-front="writing">
      {/* the CUE — reading + meaning + hint. NO glyph anywhere. */}
      <div className="flex w-full max-w-full flex-col items-center gap-0.5" data-no-flip>
        <div className="flex items-baseline gap-2">
          <span className="text-caption font-bold text-indigo-deep">{fa.kanjiReview.writingCueReadingSection}:</span>
          <JaBlock className="text-h3 font-black leading-none text-ink" data-kanji-cue-reading>
            {cue.reading}
          </JaBlock>
        </div>
        <p className="text-body font-bold text-ink" dir="rtl" data-kanji-cue-meaning>
          {cue.wordMeaningFa}
        </p>
        <p className="max-w-full text-caption leading-relaxed text-ink-soft" dir="rtl" data-kanji-cue-hint>
          {cue.hintFa}
        </p>
      </div>
      {charDataMissing ? (
        <p className="text-small text-ink-faint">{fa.kanjiReview.writingDataMissing}</p>
      ) : (
        <div className="flex min-h-0 w-full flex-1 items-center justify-center" data-kanji-write-canvas>
          <WritingCanvas
            character={target}
            mode="free"
            fit="face"
            revealOnDone={false}
            restartSignal={restartSignal}
            onAttemptComplete={(state: WritingAttemptState) => {
              /* one commit per attempt (the vocab pad's committedRef law) */
              if (committedRef.current) return;
              committedRef.current = true;
              setAttemptDone(true);
              const strokesTotal = state.completed.length;
              onResult({
                character: target,
                verdict: 'pass',
                strokesTotal,
                strokesFirstTry: state.firstTry,
                totalMistakes: state.totalMisses,
                durationMs: Date.now() - startedAt,
              });
            }}
          />
        </div>
      )}
      <div className="flex items-center gap-2" data-no-flip>
        <span className="text-caption font-bold text-indigo-deep" data-kanji-write-status>
          {attemptDone ? fa.kanjiReview.writingDone : fa.kanjiReview.writingPrompt}
        </span>
        <button
          type="button"
          onClick={() => setRestartSignal((n) => n + 1)}
          data-no-flip
          className="flex h-8 items-center gap-1.5 rounded-full border border-ink/30 px-2.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
          data-kanji-write-restart
        >
          <RotateCcw aria-hidden className="size-3.5" />
          {fa.kanjiReview.writingClear}
        </button>
      </div>
    </div>
  );
}

/** The numbered stroke-order animation — the back's writing entry (§۳:
 *  «تعداد خط + ورودی اطلاعات نوشتن»). The demo pass plays once; the
 *  replay button restarts it in place. */
function KanjiStrokeOrder({ glyph }: { glyph: string }) {
  const [replaySignal, setReplaySignal] = useState(0);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let cancelled = false;
    loadWritingCharData(glyph)
      .then(() => {
        if (!cancelled) setMissing(false);
      })
      .catch(() => {
        if (!cancelled) setMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [glyph]);
  if (missing) {
    return (
      <p className="text-caption text-ink-faint" data-kanji-stroke-order-missing>
        {fa.kanjiReview.writingDataMissing}
      </p>
    );
  }
  return (
    <div className="flex items-center gap-2" data-kanji-stroke-order>
      <div className="size-20 shrink-0" data-no-flip>
        <WritingCanvas character={glyph} mode="demo" replaySignal={replaySignal} />
      </div>
      <button
        type="button"
        onClick={() => setReplaySignal((n) => n + 1)}
        data-no-flip
        className="flex h-8 items-center gap-1.5 rounded-full border border-ink/30 px-2.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
        data-kanji-stroke-replay
      >
        <RotateCcw aria-hidden className="size-3.5" />
        {fa.kanjiReview.strokeOrderReplay}
      </button>
    </div>
  );
}

/* ------------------------------------------------------- the shared back */

/** A compact row of the reading facet's ANSWER: the word + its reading +
 *  meaning + the self-check toggle. The toggle is an OBSERVATION (rides the
 *  submit payload; never FSRS, never a facet history — §۲-B
 *  «راستی‌آزمایی مستقل واژه‌به‌واژه»). */
function ReadingAnswerRow({
  word,
  onCheck,
}: {
  word: { wordId: string; term: string; reading: string; meaningFa: string };
  onCheck: (wordId: string, recalled: boolean) => void;
}) {
  const [recalled, setRecalled] = useState<boolean | null>(null);
  return (
    <div className="flex flex-col gap-0.5 py-0.5" data-kanji-reading-word={word.wordId}>
      <div className="flex items-baseline justify-between gap-2">
        <JaBlock className="text-body font-black text-ink">{word.term}</JaBlock>
        <JaBlock className="text-body font-bold text-indigo-deep" data-kanji-reading-answer>
          {word.reading}
        </JaBlock>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-caption text-ink-soft" dir="rtl">
          {word.meaningFa}
        </p>
        <button
          type="button"
          onClick={() => {
            const next = recalled === true ? false : recalled === false ? null : true;
            setRecalled(next);
            if (next !== null) onCheck(word.wordId, next);
          }}
          data-no-flip
          aria-pressed={recalled === true}
          className={`flex h-7 shrink-0 items-center gap-1 rounded-full border px-2.5 text-micro font-bold transition-colors ${
            recalled === true
              ? 'border-success bg-indigo-wash text-indigo-deep'
              : recalled === false
                ? 'border-error/50 bg-paper text-ink-soft'
                : 'border-ink-faint/40 bg-paper text-ink-faint'
          }`}
          data-kanji-reading-check
        >
          <HelpCircle aria-hidden className="size-3" />
          {recalled === true ? fa.kanjiReview.perWordSelfCheck : fa.kanjiReview.perWordSelfCheckOff}
        </button>
      </div>
    </div>
  );
}

/** THE SHARED BACK (§۳) — one component, identical data on every facet,
 *  fixed order: glyph → meaning + explanation → components/radical →
 *  selected words → stroke count + writing entry. Compact by design (the
 *  back NEVER scrolls for the necessary information). */
export function KanjiSharedBackView({ back }: { back: KanjiSharedBack }) {
  return (
    <div className="flex w-full flex-col items-center gap-1.5" data-kanji-shared-back>
      {/* 1 — the big glyph */}
      <JaBlock className="text-[56px] font-black leading-none text-ink" data-kanji-back-glyph>
        {back.glyph}
      </JaBlock>

      {/* 2 — the core meaning + the short explanation */}
      <p className="text-lead font-bold text-indigo-deep" dir="rtl" data-kanji-back-meaning>
        {back.meaningFa}
      </p>
      {back.explanationFa ? (
        <p className="max-w-full text-caption leading-relaxed text-ink-soft" dir="rtl" data-kanji-back-explanation>
          {back.explanationFa}
        </p>
      ) : null}

      {/* 3 — the visual components / radical (hidden honestly when absent) */}
      {back.componentsFa.length > 0 || back.radicalFa ? (
        <div className="w-full rounded-lg border border-ink-faint/20 bg-paper p-2" data-kanji-back-components>
          {back.radicalFa ? (
            <p className="text-caption leading-relaxed text-ink-soft" dir="rtl">
              <span className="font-bold text-indigo-deep">{fa.kanjiReview.backRadicalSection}: </span>
              {back.radicalFa}
            </p>
          ) : null}
          {back.componentsFa.map((c, i) => (
            <p key={i} className="text-caption leading-relaxed text-ink-soft" dir="rtl">
              {c}
            </p>
          ))}
        </div>
      ) : null}

      {/* 4 — the selected words (reading + meaning) */}
      {back.words.length > 0 ? (
        <div className="w-full rounded-lg border border-ink-faint/20 bg-paper p-2" data-kanji-back-words>
          <p className="text-caption font-bold text-indigo-deep">{fa.kanjiReview.backWordsSection}</p>
          {back.words.map((w) => (
            <div key={w.wordId} className="flex items-baseline justify-between gap-2 py-0.5">
              <JaBlock className="text-small font-bold text-ink">{w.term}</JaBlock>
              <span className="flex items-baseline gap-1.5">
                <JaBlock className="text-small font-bold text-indigo-deep">{w.reading}</JaBlock>
                <span className="text-micro text-ink-soft" dir="rtl">
                  {w.meaningFa}
                </span>
              </span>
            </div>
          ))}
        </div>
      ) : null}

      {/* 5 — the stroke count + the writing entry */}
      <div className="flex w-full items-center justify-between gap-2" data-kanji-back-strokes>
        <p className="text-caption font-bold text-ink-soft">
          {fa.kanjiReview.backStrokesSection}: {faNum(back.strokeCount)}
        </p>
        <KanjiStrokeOrder glyph={back.glyph} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- the runner */

export function KanjiReviewRunner({
  cards,
  loadFailed,
  initialRevealed = false,
  primaryOrder,
  primaryTotal,
  preview = false,
  embedded = false,
  onAdvance,
}: {
  cards: KanjiSrsReviewCard[];
  loadFailed: boolean;
  initialRevealed?: boolean;
  /** the PRIMARY card ordinal of each deck entry (one per kanji) and the
   *  distinct-kanji total — «کارت N از M» over PRIMARY items, never turns. */
  primaryOrder?: number[];
  primaryTotal?: number;
  /** PREVIEW MODE: the exact review experience with every write inert. */
  preview?: boolean;
  /** EMBEDDED MODE (Review All): exactly ONE card; the mixed session owns
   *  the next-card decision (onAdvance), never this runner. */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  // the deck IS the server session's order — NO client shuffle.
  const [deck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [writingResult, setWritingResult] = useState<KanjiWritingResult | null>(null);
  const [readingChecks, setReadingChecks] = useState<Array<{ wordId: string; recalled: boolean }> | null>(null);

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);
  const writingResultRef = useRef<KanjiWritingResult | null>(null);
  const readingChecksRef = useRef<Array<{ wordId: string; recalled: boolean }> | null>(null);

  const engine = useCardEngine<KanjiSrsReviewCard>({
    deck,
    initialRevealed,
    done,
    heartbeat: useCallback(
      (_card: KanjiSrsReviewCard | undefined, isRevealed: boolean) => {
        if (preview) return;
        void fetch('/api/review/kanji/reveal', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ revealed: isRevealed }),
          keepalive: true,
        }).catch(() => undefined);
      },
      [preview],
    ),
    gestureForward: () => skipRef.current?.(true),
    gestureBackward: () => backRef.current?.(),
  });
  const { card, revealed, flipLock, index } = engine;

  writingResultRef.current = writingResult;
  readingChecksRef.current = readingChecks;

  const facetLabel = card ? KANJI_SRS_FACET_LABELS_FA[card.facet] : '';

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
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
        const res = await fetch('/api/review/kanji', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reviews: [
              {
                kanjiId: card.kanjiId,
                facet: card.facet,
                rating,
                clientReviewId: id,
                ...(card.facet === 'active-writing' && writingResultRef.current
                  ? { writingAttempt: [writingResultRef.current] }
                  : {}),
                ...(card.facet === 'vocabulary-reading' && readingChecksRef.current
                  ? { readingCheck: readingChecksRef.current }
                  : {}),
              },
            ],
          }),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.kanjiReview.submitFailed);
          return;
        }
        setWritingResult(null);
        setReadingChecks(null);
        setNextDue(json.data?.results?.[0]?.dueAfter ?? null);
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700);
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
    [card, deck.length, index, preview, submitting, flipLock, revealed, engine],
  );

  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting || flipLock) return;
      setSkipped((n) => n + 1);
      engine.showSkipNote(fa.kanjiReview.skippedNote);
      if (card) {
        void (preview
          ? Promise.resolve()
          : fetch('/api/review/kanji/skip', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ kanjiId: card.kanjiId, facet: card.facet }),
              keepalive: true,
            }).catch(() => undefined));
      }
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      if (index + 1 >= deck.length) {
        window.setTimeout(() => setDone(true), 300);
      } else {
        engine.advance(() => {
          engine.setRevealed(false);
          engine.setIndex((i) => i + 1);
        });
      }
      if (fromGesture) engine.resetDrag();
    },
    [card, deck.length, index, preview, submitting, flipLock, engine],
  );

  const back = useCallback(() => {
    if (submitting || flipLock || index === 0) return;
    engine.resetDrag();
    void (preview
      ? Promise.resolve()
      : fetch('/api/review/kanji/back', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ kanjiId: card?.kanjiId, facet: card?.facet }),
          keepalive: true,
        }).catch(() => undefined));
    engine.retreat(() => {
      engine.setRevealed(false);
      engine.setIndex((i) => Math.max(i - 1, 0));
      setSkipped((n) => Math.max(n - 1, 0));
    });
  }, [card, index, preview, submitting, flipLock, engine]);

  skipRef.current = skip;
  backRef.current = back;

  /* collect the reading self-checks as the learner toggles them — pure
   * observation, submitted with the rating (never FSRS, never a grade). */
  const setReadingCheck = useCallback((wordId: string, recalled: boolean) => {
    setReadingChecks((prev) => {
      const next = (prev ?? []).filter((c) => c.wordId !== wordId);
      next.push({ wordId, recalled });
      return next;
    });
  }, []);

  /* keyboard: Space/Enter reveals; 1-4 rate (the shared contract). */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        engine.reveal();
        return;
      }
      if (!revealed || submitting || flipLock) return;
      const byKey: Record<string, Rating> = { '1': 'again', '2': 'hard', '3': 'good', '4': 'easy' };
      const rating = byKey[e.key];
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

  const counter = preview
    ? `پیش‌نمایش ${faNum(index + 1)} از ${faNum(deck.length)}`
    : `کارت ${faNum(primaryOrder?.[index] ?? index + 1)} از ${faNum(primaryTotal ?? deck.length)}`;

  /* ——— the per-facet FRONT (the LEAK rule: nothing that answers rides) ——— */
  const front = (
    <>
      {card.front.facet === 'meaning-recognition' ? (
        <div className="flex flex-col items-center gap-2" data-kanji-front="meaning">
          <JaBlock className="text-[76px] font-black leading-none text-ink" data-kanji-front-glyph>
            {card.front.glyph}
          </JaBlock>
          <p className="text-caption text-ink-soft" dir="rtl">
            {fa.kanjiReview.meaningPrompt}
          </p>
        </div>
      ) : null}

      {card.front.facet === 'vocabulary-reading' && card.front.words.length > 0 ? (
        <div className="flex w-full flex-col items-center gap-1.5" data-kanji-front="reading">
          <p className="text-caption text-ink-soft" dir="rtl">
            {fa.kanjiReview.readingPrompt}
          </p>
          {card.front.words.map((w) => (
            <div
              key={w.wordId}
              className="flex w-full max-w-full flex-col items-center gap-0.5"
              data-kanji-reading-word={w.wordId}
            >
              <JaBlock className="text-h2 font-black leading-tight text-ink">{w.displayTerm}</JaBlock>
              <p className="text-small text-ink-soft" dir="rtl">
                {w.meaningFa}
              </p>
            </div>
          ))}
        </div>
      ) : null}
      {card.front.facet === 'vocabulary-reading' && card.front.words.length === 0 ? (
        <p className="text-small text-ink-soft">{fa.kanjiReview.unknownKanjiNote}</p>
      ) : null}

      {card.front.facet === 'active-writing' ? (
        <KanjiWritingFace target={card.front.writingTarget} cue={card.front.cue} onResult={setWritingResult} />
      ) : null}

      <button
        type="button"
        onClick={engine.reveal}
        className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
        data-reveal-button
      >
        {fa.kanjiReview.revealHint}
        <ArrowLeft aria-hidden className="size-4" />
      </button>
    </>
  );

  /* ——— the BACK: the facet's answer ABOVE the identical shared block ——— */
  const backContent = (
    <>
      <div className="flex items-center gap-2">
        <span className="text-caption font-bold text-indigo-deep">{facetLabel}</span>
      </div>

      {/* THE CURRENT FACET'S ANSWER — clearly labeled, first and biggest. */}
      {card.facet === 'meaning-recognition' ? (
        <div className="flex w-full flex-col items-center gap-0.5" data-kanji-answer="meaning">
          <p className="text-caption font-bold text-ink-faint">{fa.kanjiReview.backAnswerMeaning}</p>
          <p className="text-h2 font-black text-indigo-deep" dir="rtl" data-kanji-answer-text>
            {card.back.meaningFa}
          </p>
        </div>
      ) : null}
      {card.facet === 'vocabulary-reading' && card.back.words.length > 0 ? (
        <div className="w-full rounded-lg border border-ink-faint/20 bg-paper p-2" data-kanji-answer="reading">
          <p className="text-caption font-bold text-indigo-deep">{fa.kanjiReview.backAnswerReading}</p>
          {card.back.words.map((w) => (
            <ReadingAnswerRow key={w.wordId} word={w} onCheck={setReadingCheck} />
          ))}
        </div>
      ) : null}
      {card.facet === 'active-writing' ? (
        <div className="flex w-full flex-col items-center gap-1" data-kanji-answer="writing">
          <p className="text-caption font-bold text-ink-faint">{fa.kanjiReview.backAnswerWriting}</p>
          <JaBlock className="text-h1 font-black leading-none text-ink" data-kanji-answer-glyph>
            {card.back.glyph}
          </JaBlock>
          <KanjiStrokeOrder glyph={card.back.glyph} />
        </div>
      ) : null}

      <KanjiSharedBackView back={card.back} />
    </>
  );

  return (
    <section className="grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-kanji-runner>
      <SkipNote note={engine.note} notePhase={engine.notePhase} />
      <SessionHeader counter={counter} preview={preview} hidden={embedded} />
      <div className="flex min-h-0 items-center justify-center">
        <ReviewCardShell engine={engine} surface="kanji" front={front} back={backContent} />
      </div>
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
