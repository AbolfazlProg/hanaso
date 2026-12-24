'use client';
/**
 * HANASO — KanaWritingCanvas (REVIEW-WRITING §1, 2026-12-13).
 *
 * A compound kana (りゃ・ヒャ…) is NOT one glyph drawn on one canvas. It is TWO
 * independent glyphs, each with its OWN renderer, its OWN 1024×1024 drawing
 * bounds and its OWN stroke/attempt state:
 *
 *   [ り  standard ]  [ ゃ  smaller, bottom-right ]
 *
 * The old `WritingCanvas` received the whole string and the writing-data
 * builder concatenated the two vendored glyphs at FULL SIZE in the same
 * coordinate space — the strokes landed on top of each other (the broken
 * りゃ/ヒャ screenshots). This wrapper renders one `WritingCanvas` per code
 * point, lays them out LTR (never reversed by the Persian RTL page), and
 * sequences them: the base kana first (standard size), then the small kana
 * (smaller). The parent sees ONE global attempt state (stroke numbers are
 * continuous across the parts), so progress and feedback never leak or restart
 * between the two glyphs. A single-code-point glyph takes the direct
 * `WritingCanvas` path — byte-identical to the pre-fix behavior.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { WritingCanvas, type WritingMode } from './writing-canvas';
import { createAttemptState, type StrokeJudgement, type WritingAttemptState } from '@/modules/writing/engine';
import { loadWritingCharData, writingAvailability, type WritingCharData } from '@/modules/writing';

export interface KanaWritingCanvasProps {
  glyph: string;
  mode: WritingMode;
  restartSignal?: number;
  replaySignal?: number;
  hintSignal?: number;
  onIntroDone?: () => void;
  onReplayDone?: () => void;
  onDemoStrokeStart?: (strokeIndex: number) => void;
  onJudgement?: (judgement: StrokeJudgement, state: WritingAttemptState) => void;
  onAttemptComplete?: (state: WritingAttemptState) => void;
  revealOnDone?: boolean;
  className?: string;
}

/** The small kana's share of the row (the base keeps the standard size). */
const SMALL_PART_FRACTION = '40%';

/** CP1 (SKELETON PARITY, 2026-12-24): the row's EXACT geometry law — the
 * container classes AND the per-part width fractions live here, shared by
 * the loaded row AND its skeleton. Loading and loaded must be the SAME
 * structure (same flex row, same child widths, frames on the children): the
 * old single `aspect-square` box was ~1.7× taller than the real 58/40 row
 * (height = width vs height ≈ 58% of width) and jumped the layout when the
 * stroke data landed — the exact pattern ROOT-FIX §2A deleted from
 * `writing-canvas.tsx`, ported here. */
const COMPOSITE_ROW_CLASSES =
  'flex w-full max-w-[26rem] flex-nowrap items-end justify-center gap-[2%] @min-[42rem]:max-w-[44rem]';

/** Part i's width fraction of the row (base = 58%, every small kana = 40%). */
function compositePartWidth(i: number): string {
  return i === 0 ? '58%' : SMALL_PART_FRACTION;
}

/** One skeleton cell — the SAME framed square the real child canvas renders
 * (`frame-ink rounded-lg bg-paper shadow-card`), with the same calm ink pulse
 * the single-glyph canvas skeleton plays. Static frame + pulsing ink circle:
 * the border never breathes, only the glyph-to-come does. */
function CompositeSkeletonCell({ partIndex }: { partIndex: number }) {
  return (
    <div
      className="relative aspect-square w-full overflow-hidden rounded-lg bg-paper shadow-card frame-ink"
      data-kana-writing-skeleton-part={partIndex}
    >
      <div
        className="ink-shimmer absolute left-1/2 top-1/2 size-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-ink/30"
        aria-hidden
      />
    </div>
  );
}

/** Prefix sums of the parts' stroke counts — the GLOBAL stroke numbering. */
function offsetsOf(parts: WritingCharData[]): number[] {
  const out = [0];
  for (const p of parts) out.push(out[out.length - 1]! + p.medians.length);
  return out;
}

/** Merge the parts' attempt states into ONE global state (offsets applied). */
function mergeStates(parts: string[], states: WritingAttemptState[], offsets: number[]): WritingAttemptState {
  const completed: number[] = [];
  const history: Array<{ strokeIndex: number; judge: WritingAttemptState['history'][number]['judge'] }> = [];
  let expectedIndex = 0;
  let totalMisses = 0;
  let firstTry = 0;
  let assistedCount = 0;
  let missesOnStroke = 0;
  states.forEach((s, i) => {
    const off = offsets[i] ?? 0;
    for (const c of s.completed) completed.push(c + off);
    for (const h of s.history) history.push({ ...h, strokeIndex: h.strokeIndex + off });
    expectedIndex = off + s.expectedIndex;
    totalMisses += s.totalMisses;
    firstTry += s.firstTry;
    assistedCount += s.assistedCount;
    missesOnStroke = s.missesOnStroke;
  });
  return {
    character: parts.join(''),
    expectedIndex,
    completed,
    missesOnStroke,
    totalMisses,
    firstTry,
    assistedCount,
    history,
  };
}

/** The part that owns a global stroke index (for the parent's narration). */
export function partOfStroke(offsets: number[], globalIndex: number): number {
  for (let i = offsets.length - 2; i >= 0; i -= 1) {
    if (globalIndex >= (offsets[i] ?? 0)) return i;
  }
  return 0;
}

export function KanaWritingCanvas({
  glyph,
  mode,
  restartSignal = 0,
  replaySignal = 0,
  hintSignal = 0,
  onIntroDone,
  onReplayDone,
  onDemoStrokeStart,
  onJudgement,
  onAttemptComplete,
  revealOnDone = true,
  className,
}: KanaWritingCanvasProps) {
  const parts = useMemo(() => [...glyph], [glyph]);
  const [partsData, setPartsData] = useState<WritingCharData[] | null>(null);
  const [availability, setAvailability] = useState<'loading' | 'available' | 'data_missing'>('loading');
  const [activePart, setActivePart] = useState(0);
  /** The part currently running a §2 replay (compound replays run in order). */
  const [replayPart, setReplayPart] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const partStatesRef = useRef<WritingAttemptState[]>(parts.map(() => createAttemptState(glyph)));
  const introDoneRef = useRef<Set<number>>(new Set());
  const onIntroDoneRef = useRef(onIntroDone);
  const onReplayDoneRef = useRef(onReplayDone);
  const onDemoStrokeStartRef = useRef(onDemoStrokeStart);
  const onJudgementRef = useRef(onJudgement);
  const onAttemptCompleteRef = useRef(onAttemptComplete);
  onIntroDoneRef.current = onIntroDone;
  onReplayDoneRef.current = onReplayDone;
  onDemoStrokeStartRef.current = onDemoStrokeStart;
  onJudgementRef.current = onJudgement;
  onAttemptCompleteRef.current = onAttemptComplete;

  const offsets = useMemo(() => (partsData ? offsetsOf(partsData) : [0]), [partsData]);

  // ---------------------------------------------------------------- data load
  useEffect(() => {
    let cancelled = false;
    if (parts.length === 1) {
      // the direct WritingCanvas path loads its own data — no duplicate fetch
      setAvailability('available');
      setPartsData(null);
      return () => {
        cancelled = true;
      };
    }
    setAvailability('loading');
    setPartsData(null);
    void Promise.all(
      parts.map((p) =>
        writingAvailability(p).then((a) => {
          if (a.status !== 'available') throw new Error(`stroke data for "${p}" not shipped`);
          return loadWritingCharData(p);
        }),
      ),
    )
      .then((d) => {
        if (cancelled) return;
        setPartsData(d);
        setAvailability('available');
      })
      .catch(() => {
        if (!cancelled) setAvailability('data_missing');
      });
    return () => {
      cancelled = true;
    };
  }, [glyph, parts]);

  // ---------------------------------------------------- restart / fresh cycle
  useEffect(() => {
    setActivePart(0);
    setReplayPart(0);
    introDoneRef.current = new Set();
    partStatesRef.current = parts.map(() => createAttemptState(glyph));
    // glyph/parts identity is the card identity; mode/restart is the stage reset
  }, [glyph, mode, restartSignal]);

  // ---------------------------------------------------------- replay sequence
  useEffect(() => {
    if (replaySignal === 0) return;
    // a NEW replay always starts from the base part
    setReplayPart(0);
    setReplayToken((n) => n + 1);
    introDoneRef.current = new Set();
  }, [replaySignal]);

  const handleJudgement = useCallback(
    (partIndex: number, judgement: StrokeJudgement, state: WritingAttemptState) => {
      partStatesRef.current[partIndex] = state;
      onJudgementRef.current?.(judgement, mergeStates(parts, partStatesRef.current, offsets));
    },
    [offsets, parts],
  );

  const handleAttemptComplete = useCallback(
    (partIndex: number, state: WritingAttemptState) => {
      partStatesRef.current[partIndex] = state;
      if (partIndex + 1 >= parts.length) {
        // ALL parts accepted — ONE global completion (the parent reports one
        // attempt with continuous stroke numbers and summed metrics).
        onAttemptCompleteRef.current?.(mergeStates(parts, partStatesRef.current, offsets));
        return;
      }
      // advance to the next glyph; its canvas mounts fresh (a new key) and the
      // finished part switches to its reference form in its own box.
      partStatesRef.current[partIndex + 1] = createAttemptState(parts[partIndex + 1]!);
      setActivePart(partIndex + 1);
    },
    [offsets, parts],
  );

  const handleIntroDone = useCallback(
    (partIndex: number) => {
      introDoneRef.current.add(partIndex);
      if (partIndex + 1 < parts.length) {
        setActivePart(partIndex + 1);
        return;
      }
      onIntroDoneRef.current?.();
    },
    [parts.length],
  );

  const handleReplayDone = useCallback(
    (partIndex: number) => {
      if (partIndex + 1 < parts.length) {
        setReplayPart(partIndex + 1);
        setReplayToken((n) => n + 1);
        return;
      }
      onReplayDoneRef.current?.();
    },
    [parts.length],
  );

  // ---------------------------------------------------------- the direct path
  if (parts.length === 1) {
    return (
      <WritingCanvas
        character={glyph}
        mode={mode}
        restartSignal={restartSignal}
        replaySignal={replaySignal}
        hintSignal={hintSignal}
        onIntroDone={onIntroDone}
        onReplayDone={onReplayDone}
        onDemoStrokeStart={onDemoStrokeStart}
        onJudgement={onJudgement}
        onAttemptComplete={onAttemptComplete}
        revealOnDone={revealOnDone}
        className={className}
      />
    );
  }

  if (availability === 'loading') {
    /* CP1 — the skeleton IS the row: same container, same dir, same child
     * widths (58/40), frames on the children exactly like the loaded state.
     * The height therefore matches the real row from the first paint — no
     * jump when the data lands. */
    return (
      <div
        className={`${COMPOSITE_ROW_CLASSES} ${className ?? ''}`}
        dir="ltr"
        style={{ unicodeBidi: 'isolate' }}
        data-kana-writing-skeleton
        data-kana-writing-composite={parts.join('')}
        aria-hidden
      >
        {parts.map((part, i) => (
          <div key={`${glyph}-${part}`} className="min-w-0" style={{ width: compositePartWidth(i) }}>
            <CompositeSkeletonCell partIndex={i} />
          </div>
        ))}
      </div>
    );
  }
  if (availability === 'data_missing' || !partsData) {
    return (
      <div className="rounded-md border border-ink-faint bg-card p-4" dir="rtl">
        <p className="text-small font-bold text-ink">دادهٔ نوشتار برای این نویسه موجود نیست</p>
        <p className="mt-1 text-small text-ink-faint">
          برای «{glyph}» هنوز دادهٔ ترتیب ضربه‌ها فراهم نشده؛ تمرین ساختگی ساخته نمی‌شود.
        </p>
      </div>
    );
  }

  const isReference = mode === 'reference';
  const isIntro = mode === 'intro';
  const isPractice = mode === 'guided' || mode === 'free';

  return (
    /* LTR ISLAND: the Persian page is RTL and would reverse the visual order
     * (ゃ before り). `dir="ltr"` + unicode-bidi isolate keeps the base kana on
     * the left and the small kana on the right — the Japanese writing order —
     * in every browser.
     *
     * FIXED LTR ROW: the container never wraps (`flex-nowrap`; the base's 58% +
     * the small kana's 40% + the 2% gap fill the row exactly), so the glyphs sit
     * side by side — base 58% on the left, small 40% on the right. */
    <div
      className={`${COMPOSITE_ROW_CLASSES} ${className ?? ''}`}
      dir="ltr"
      style={{ unicodeBidi: 'isolate' }}
      data-kana-writing-composite={parts.join('')}
      data-active-part={activePart}
    >
      {parts.map((part, i) => {
        const isActive = activePart === i;
        const isReplaying = replayPart === i;
        // A part that has not been reached yet NEVER previews its glyph: the
        // learner writes from memory (free) or traces the guide (guided) — a
        // reference of the next glyph would leak the answer. The finished
        // part, and both parts in reference mode, rest in soft ink.
        const showGlyph = isReference || isReplaying || (isActive && (isIntro || isPractice)) || i < activePart;
        const partMode: WritingMode = isReference ? 'reference' : isActive ? mode : 'reference';
        const width = compositePartWidth(i);
        return (
          <div
            key={`${glyph}-${i}-${restartSignal}`}
            className="min-w-0"
            style={{ width }}
            data-kana-writing-part={i}
            data-kana-writing-active={isActive ? 'true' : undefined}
          >
            {showGlyph ? (
              <WritingCanvas
                character={part}
                mode={partMode}
                restartSignal={restartSignal}
                replaySignal={isReplaying ? replayToken : 0}
                hintSignal={isActive ? hintSignal : 0}
                onIntroDone={() => handleIntroDone(i)}
                onReplayDone={() => handleReplayDone(i)}
                onDemoStrokeStart={(local) => onDemoStrokeStartRef.current?.((offsets[i] ?? 0) + local)}
                onJudgement={(j, state) => handleJudgement(i, j, state)}
                onAttemptComplete={(state) => handleAttemptComplete(i, state)}
                revealOnDone={revealOnDone}
              />
            ) : (
              /* the next glyph's slot — a clear, separate box with NO glyph */
              <div
                className="flex aspect-square w-full items-center justify-center rounded-lg border-2 border-dashed border-ink-faint/40 bg-paper shadow-card"
                data-kana-writing-placeholder={i}
                aria-hidden
              >
                <span className="text-caption font-bold text-ink-faint">{faDigit(i + 1)}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Persian digits for the next-glyph slot badge. */
function faDigit(n: number): string {
  return String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!);
}
