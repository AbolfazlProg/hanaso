'use client';
/**
 * HANASO — WritingReviewStepper (REVIEW-WRITING §2/§3, 2026-12-13).
 *
 * THE ONE writing surface for every review view. Vocabulary writing and Kana
 * writing are the SAME interaction: a prompt, the target units (one kana, or the
 * characters of a word), a brand-new canvas per unit, the same per-stroke
 * validation, the same optional flip/rate, the same feedback. Only the
 * CONTENT differs (meaning vs the kana's sound) — the behavior does not.
 *
 * The commit is an explicit state machine:
 *
 *   idle ──judgement──▶ writing ──last stroke accepted──▶ validating
 *        ◀──reset── accepting ──confirm beat──▶ advancing ──▶ reset
 *
 * `commitUnit` is the ONLY place a unit is recorded. It runs synchronously in
 * the canvas's onAttemptComplete event (never inside a state updater, so React
 * can never drop or double-run it), takes the committed index lock BEFORE
 * publishing, and publishes the results to the parent BEFORE any reset. The
 * last character therefore registers exactly once and cannot get stuck;
 * clearing the canvas afterwards cannot delete the recorded progress.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { HelpCircle, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { WritingCanvas } from '@/components/writing/writing-canvas';
import { loadWritingCharData } from '@/modules/writing';

export interface WritingReviewUnit {
  char: string;
  kind: 'kanji' | 'kana';
  available: boolean;
}

export interface WritingReviewResult {
  character: string;
  verdict: 'pass' | 'fail' | 'skipped';
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  durationMs: number;
}

export interface WritingReviewStepperProps {
  units: WritingReviewUnit[];
  /** The front's prompt: the COMPLETE Persian meaning (vocab) or the kana's
   *  sound/romaji (kana). Never the target glyph — that is the answer. */
  promptFa: string;
  /** The reading rides above the canvas ONLY for a KANJI target. */
  reading: string | null;
  /** A taught reading defaults HIDDEN (one tap reveals); untaught shows. */
  readingHiddenDefault: boolean;
  onPlayAudio?: () => void;
  audioAvailable: boolean;
  onDone: (results: WritingReviewResult[]) => void;
  /** The completion line («واژه تکمیل شد» vs «نویسه تکمیل شد»). */
  doneLabelFa?: string;
}

type PadPhase = 'idle' | 'writing' | 'validating' | 'accepted' | 'advancing' | 'reset' | 'done';

export function WritingReviewStepper({
  units,
  promptFa,
  reading,
  readingHiddenDefault,
  onPlayAudio,
  audioAvailable,
  onDone,
  doneLabelFa = fa.vocabReview.writingDone,
}: WritingReviewStepperProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<PadPhase>('idle');
  /** Remount epoch — every unit gets a BRAND-NEW canvas, even when two
   * consecutive units carry the same character (っ/ー or repeated kana). */
  const [epoch, setEpoch] = useState(0);
  const [charDataMissing, setCharDataMissing] = useState(false);
  const [feedbackFa, setFeedbackFa] = useState<string | null>(null);
  const [attemptDone, setAttemptDone] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0);
  const [hintSignal, setHintSignal] = useState(0);
  const [readingShown, setReadingShown] = useState(() => !readingHiddenDefault);
  const slotSizeClass = 'size-7';
  const unitStartRef = useRef<number>(Date.now());
  /** The recorded results — a REF: the reset/advance path can never lose a
   *  committed row, and the parent receives an immutable copy. */
  const resultsRef = useRef<WritingReviewResult[]>([]);
  /** The re-entry lock: exactly ONE commit per unit index per card. */
  const committedRef = useRef<Set<number>>(new Set());
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const advanceTimer = useRef<number | null>(null);
  const [wordCompleted, setWordCompleted] = useState(false);
  const unit: WritingReviewUnit | undefined = wordCompleted
    ? undefined
    : index >= 0 && index < units.length
      ? units[index]
      : units[units.length - 1];

  /* unmount sweep — a pending advance beat never fires into a dead card */
  useEffect(
    () => () => {
      if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    },
    [],
  );

  /* A NEW card resets the machine completely — per-exercise isolation. */
  useEffect(() => {
    committedRef.current = new Set();
    resultsRef.current = [];
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    setIndex(0);
    setPhase('idle');
    setEpoch((e) => e + 1);
    setAttemptDone(false);
    setFeedbackFa(null);
    setWordCompleted(false);
    setReadingShown(!readingHiddenDefault);
    setHintSignal(0);
    setRestartSignal(0);
    unitStartRef.current = Date.now();
    // readingHiddenDefault is card-derived and travels with units; units is the
    // card identity, so resetting on it is enough.
  }, [units]);

  const liveChar = unit?.char;
  useEffect(() => {
    if (!liveChar) return; // the completed state has no live unit
    let cancelled = false;
    setCharDataMissing(false);
    setFeedbackFa(null);
    loadWritingCharData(liveChar)
      .then(() => {
        if (!cancelled) setCharDataMissing(false);
      })
      .catch(() => {
        if (!cancelled) setCharDataMissing(true);
      });
    return () => {
      cancelled = true;
    };
  }, [liveChar]);

  const commitUnit = useCallback(
    (metrics: Omit<WritingReviewResult, 'verdict' | 'character' | 'durationMs'>) => {
      if (committedRef.current.has(index)) return; // idempotent: one cycle per character
      const target = units[index];
      if (!target) return;
      committedRef.current.add(index);
      const row: WritingReviewResult = {
        character: target.char,
        verdict: 'pass',
        ...metrics,
        durationMs: Date.now() - unitStartRef.current,
      };
      resultsRef.current = [...resultsRef.current, row];
      onDoneRef.current?.([...resultsRef.current]); // registered BEFORE reset
      setAttemptDone(true);
      setFeedbackFa(fa.vocabReview.writingUnitAccepted);
      setPhase((p) => (p === 'writing' || p === 'idle' ? 'validating' : p));
      const isLast = index + 1 >= units.length;
      if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        if (isLast) {
          setWordCompleted(true);
          setPhase('done');
          return;
        }
        setPhase('advancing');
        setIndex((i) => Math.min(i + 1, units.length - 1));
        setEpoch((e) => e + 1); // a BRAND-NEW canvas — no stroke survives
        setRestartSignal((n) => n + 1);
        setAttemptDone(false);
        setFeedbackFa(null);
        unitStartRef.current = Date.now();
        setPhase('reset');
        requestAnimationFrame(() => setPhase('idle'));
      }, 700);
    },
    [index, units],
  );

  const slotClass = (i: number) =>
    `grid place-items-center rounded-lg border-2 text-h3 font-black ${slotSizeClass} ${
      i < index || wordCompleted
        ? 'border-success/60 bg-indigo-wash/60 text-indigo-deep'
        : i === index
          ? 'border-indigo bg-paper text-ink-faint animate-pulse'
          : 'border-dashed border-ink-faint/40 bg-card text-ink-faint'
    }`;

  return (
    <div
      className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-1.5"
      data-write-phase={phase}
      data-write-unit={wordCompleted ? 'complete' : index}
    >
      {/* THE PROMPT */}
      <div
        className="flex w-full max-w-full flex-wrap items-center justify-center gap-1.5"
        data-write-prompt
        data-vocab-front="write-prompt"
      >
        <p className="max-w-full truncate text-body font-black leading-snug text-ink">{promptFa}</p>
        {audioAvailable && onPlayAudio ? (
          <button
            type="button"
            onClick={onPlayAudio}
            data-no-flip
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-ink/30 px-3 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            aria-label={fa.vocabReview.playSound}
            data-vocab-write-audio
          >
            <Volume2 aria-hidden className="size-4" />
            {fa.vocabReview.playSound}
          </button>
        ) : null}
      </div>
      {/* the reading line — ONLY for a kanji target */}
      {reading ? (
        readingShown ? (
          <div className="flex items-baseline gap-2" data-vocab-front="write-reading">
            <span className="text-caption font-bold text-indigo-deep">{fa.vocabReview.readingSection}</span>
            <JaBlock className="text-h3 font-black leading-none text-ink" data-vocab-reading-text>
              {reading}
            </JaBlock>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setReadingShown((v) => !v)}
            data-no-flip
            className="text-caption font-bold text-ink-soft underline underline-offset-4"
            data-vocab-reading-reveal
          >
            {fa.vocabReview.readingShow}
          </button>
        )
      ) : null}
      <span className="text-caption font-bold text-indigo-deep" data-vocab-write-progress>
        {wordCompleted ? doneLabelFa : fa.vocabReview.writingProgress(Math.min(index + 1, units.length), units.length)}
      </span>
      {/* the slot row is an LTR ISLAND — the RTL page never reverses the glyphs */}
      <div
        className="flex flex-wrap items-center justify-center gap-1"
        dir="ltr"
        style={{ unicodeBidi: 'isolate' }}
        data-vocab-write-slots
      >
        {units.map((u, i) => (
          <span key={`${u.char}-${i}`} className={slotClass(i)} aria-hidden>
            {i < index || wordCompleted ? u.char : ''}
          </span>
        ))}
      </div>
      {wordCompleted ? (
        <div className="flex flex-col items-center gap-2 py-2" data-vocab-write-complete>
          <span className="text-caption font-bold text-success">{doneLabelFa}</span>
          <JaBlock className="text-h2 font-black leading-none tracking-wide text-indigo-deep" data-vocab-write-final>
            {units.map((u) => u.char).join('')}
          </JaBlock>
        </div>
      ) : charDataMissing ? (
        <div className="w-full rounded-lg border border-ink-faint/30 bg-card p-2 text-center text-caption text-ink-soft">
          {fa.vocabReview.writingDataMissing}
        </div>
      ) : (
        <div
          className="flex min-h-[14rem] w-full flex-[3_1_0%] items-center justify-center"
          data-vocab-write-canvas
          data-no-flip
        >
          {unit ? (
            <WritingCanvas
              character={unit.char}
              mode="free" // write FROM MEMORY — no dashed ghost, no outline
              fit="face"
              key={`${epoch}-${index}-${unit.char}`}
              restartSignal={restartSignal}
              hintSignal={hintSignal}
              onJudgement={(j, state) => {
                setFeedbackFa(j.feedbackFa);
                setPhase((p) => (p === 'idle' ? 'writing' : p));
                if (state.totalMisses >= 2) setHintSignal((n) => n + 1);
              }}
              onAttemptComplete={(state) => {
                setPhase('writing');
                commitUnit({
                  strokesTotal: state.completed.length,
                  strokesFirstTry: state.firstTry,
                  totalMistakes: state.totalMisses,
                });
              }}
            />
          ) : null}
        </div>
      )}
      {feedbackFa ? (
        <p className="text-caption text-ink-soft" data-vocab-write-feedback>
          {feedbackFa}
        </p>
      ) : null}
      <div className="flex items-center gap-2" data-no-flip>
        {attemptDone || wordCompleted ? null : (
          <button
            type="button"
            onClick={() => setHintSignal((n) => n + 1)}
            className="flex h-8 items-center gap-1.5 rounded-full border border-ink/30 px-2.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            data-vocab-write-hint
          >
            <HelpCircle aria-hidden className="size-3.5" />
            {fa.vocabReview.writingHint}
          </button>
        )}
      </div>
    </div>
  );
}
