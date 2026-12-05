'use client';
/**
 * KanaReviewRunner — KANA-SRS (2026-12-05): the client island of /review/kana.
 *
 * One card, one dimension, one retrieval per turn (mission §1). The flow is
 * the classic Anki loop: prompt → recall attempt → reveal → back-of-card
 * info → four buttons (Again/Hard/Good/Easy). The four dimension fronts:
 *
 *  - recognition: see the glyph → recall its sound (reveal: romaji + audio)
 *  - listening: play the mora audio → recall the glyph (reveal: glyph)
 *  - writing: see/hear the mora → write it on the canvas with correct
 *    stroke order (reveal: the glyph + its stroke count; the canvas keeps
 *    the learner's trace so they compare against the reference)
 *  - speaking: pronounce the glyph aloud, record it, replay it, then
 *    self-rate — no automatic right/wrong (mission: بدون تشخیص خودکار)
 *
 * Ratings are SCHEDULING data only — no scores, no percentages.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Eraser, Mic, MicOff, Loader2, Play, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { writingAvailability } from '@/modules/writing';
import type { KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import type { KanaSrsDimension } from '@/modules/kana-srs/scheduler';

type Phase = 'prompt' | 'revealed' | 'done';
type Rating = 'again' | 'hard' | 'good' | 'easy';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

const DIMENSION_LABEL: Record<KanaSrsDimension, string> = {
  recognition: 'تشخیص: از شکل به صدا',
  listening: 'شنیداری: از صدا به شکل',
  writing: 'نوشتن: ترتیب ضربه‌ها',
  speaking: 'گفتاری: تلفظ و خودارزیابی',
};

/** next-due display: compact fa human interval (today / N روز دیگر). */
function dueLabel(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  const days = Math.ceil(ms / 86_400_000);
  if (days <= 0) return 'امروز';
  if (days === 1) return 'فردا';
  return `${faNum(days)} روز دیگر`;
}

/* ------------------------------------------------------- speech recording */

/** Minimal MediaRecorder wrapper — optional, never required (honest degrade). */
function useRecorder() {
  const [state, setState] = useState<'idle' | 'recording' | 'recorded' | 'unsupported'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const start = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setState('unsupported');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || 'audio/webm' });
        setUrl(URL.createObjectURL(blob));
        setState('recorded');
        stream.getTracks().forEach((t) => t.stop()); // release the mic
      };
      rec.start();
      recorderRef.current = rec;
      setState('recording');
    } catch {
      setState('unsupported');
    }
  }, []);

  const stop = useCallback(() => {
    recorderRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    if (url) URL.revokeObjectURL(url);
    setUrl(null);
    setState('idle');
  }, [url]);

  return { state, url, start, stop, reset };
}

/* ------------------------------------------------------------- the runner */

export function KanaReviewRunner({
  cards,
  dueCount,
  loadFailed,
}: {
  cards: KanaSrsReviewCard[];
  dueCount: number;
  loadFailed: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('prompt');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [strokes, setStrokes] = useState<number | null>(null);

  const card = cards[index];
  const remaining = useMemo(() => Math.max(cards.length - index, 0), [cards.length, index]);
  const recorder = useRecorder();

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

  /** Writing dimension: stroke count for the back (availability is honest). */
  useEffect(() => {
    if (card?.dimension === 'writing' || card?.dimension === 'recognition') {
      let alive = true;
      void writingAvailability(card.glyph).then((a) => {
        if (alive) setStrokes(a.status === 'available' ? a.strokes : null);
      });
      return () => {
        alive = false;
      };
    }
    setStrokes(null);
  }, [card]);

  /** Listening: autoplay the mora once on card entry (its own independent file). */
  useEffect(() => {
    if (card?.dimension === 'listening' && phase === 'prompt') play(card.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, phase]);

  /** Reset per-card transient state on advance. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting) return;
      setSubmitting(true);
      setError(null);
      try {
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await fetch('/api/review/kana', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reviews: [
              {
                kanaId: card.kanaId,
                dimension: card.dimension,
                rating,
                clientReviewId: id,
                recorded: card.dimension === 'speaking' && recorder.state === 'recorded',
              },
            ],
          }),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { applied?: number; results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.kanaReview.submitFailed);
          return;
        }
        const due = json.data?.results?.[0]?.dueAfter;
        if (json.data?.applied && due) setNextDue(due);
        else if (due) setNextDue(due);
        if (index + 1 >= cards.length) setPhase('done');
        else {
          setIndex((i) => i + 1);
          setPhase('prompt');
        }
      } catch {
        setError(fa.kanaReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, cards.length, index, submitting, recorder.state],
  );

  const advance = useCallback(() => {
    if (index + 1 >= cards.length) setPhase('done');
    else {
      setIndex((i) => i + 1);
      setPhase('prompt');
    }
  }, [cards.length, index]);

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-md border border-error bg-card p-5 text-body text-ink">
        {fa.kanaReview.loadFailed}
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <p className="rounded-md border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
        {fa.home.reviewEmpty}
      </p>
    );
  }

  if (phase === 'done') {
    return (
      <div role="status" className="flex flex-col gap-4 rounded-md border-2 border-success bg-card p-6 text-center">
        <p className="text-h3 font-black text-success">{fa.kanaReview.doneTitle}</p>
        <p className="text-body text-ink-soft">
          {fa.kanaReview.doneBody}
          {skipped > 0 ? ` (${faNum(skipped)} ${fa.kanaReview.skip})` : ''}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="flex h-12 w-fit items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.kanaReview.backHome}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href="/review"
            className="flex h-12 w-fit items-center gap-2 rounded-md border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
          >
            {fa.kanaReview.backToReview}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!card) return null;
  const progressLine = `${faNum(dueCount - remaining + 1)} / ${faNum(dueCount)}`;

  return (
    <section className="flex flex-col gap-5">
      <p className="text-caption text-ink-soft" aria-live="polite">
        {fa.kanaReview.dueCount(dueCount)} — {progressLine}
      </p>

      <article className="flex flex-col items-center gap-4 rounded-md border-2 border-indigo bg-card p-6 text-center">
        {/* dimension chip + focus badge */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-indigo-wash px-3 py-1 text-caption font-bold text-indigo-deep">
            {fa.kanaReview.dimensionLabel}: {DIMENSION_LABEL[card.dimension]}
          </span>
          {card.isFocus ? (
            <span className="rounded-full bg-error/10 px-3 py-1 text-caption font-bold text-error">
              {fa.kanaReview.focusBadge}
            </span>
          ) : null}
        </div>

        <p className="text-small text-ink-soft">{card.taskFa}</p>

        {/* ---------------- FRONT: the retrieval cue per dimension ---------------- */}
        {card.dimension === 'recognition' ? <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock> : null}

        {card.dimension === 'listening' ? (
          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => play(card.audio)}
              disabled={!card.audio}
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper disabled:opacity-40"
              aria-label={fa.kanaReview.playSound}
            >
              <Volume2 aria-hidden className="size-7" />
            </button>
            <p className="text-small text-ink-soft">{fa.kanaReview.listenPrompt}</p>
            {!card.audio ? <p className="text-caption text-ink-faint">فایل مستقل این مورا موجود نیست.</p> : null}
          </div>
        ) : null}

        {card.dimension === 'writing' ? (
          <div className="flex flex-col items-center gap-2">
            <p className="text-lead font-bold text-ink" dir="ltr">
              {card.romaji}
            </p>
            <p className="text-caption text-ink-soft">{fa.kanaReview.writePrompt}</p>
            {/* the learner writes on paper/their hand — the canvas here is a
                voluntary scratchpad; the reveal compares glyph + stroke count */}
            <KanaWritingPad />
          </div>
        ) : null}

        {card.dimension === 'speaking' ? (
          <div className="flex flex-col items-center gap-2">
            <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
            <p className="text-small text-ink-soft">{fa.kanaReview.speakPrompt}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {recorder.state === 'recording' ? (
                <button
                  type="button"
                  onClick={recorder.stop}
                  className="flex h-11 items-center gap-2 rounded-md bg-error px-4 text-body font-bold text-paper"
                >
                  <MicOff aria-hidden className="size-4" />
                  {fa.kanaReview.recordStop}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void recorder.start()}
                  className="flex h-11 items-center gap-2 rounded-md border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                >
                  <Mic aria-hidden className="size-4" />
                  {fa.kanaReview.recordStart}
                </button>
              )}
              {card.audio ? (
                <button
                  type="button"
                  onClick={() => play(card.audio)}
                  className="flex h-11 items-center gap-2 rounded-md border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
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
                  className="flex h-11 items-center gap-2 rounded-md border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                >
                  <Play aria-hidden className="size-4" />
                  {fa.kanaReview.playRecording}
                </button>
              ) : null}
            </div>
            {recorder.state === 'unsupported' ? (
              <p className="text-caption text-ink-faint">
                ضبط صدا در این مرورگر در دسترس نیست — بدون ضبط هم می‌توانی رتبه بدهی.
              </p>
            ) : (
              <p className="text-caption text-ink-faint">{fa.kanaReview.selfRateHint}</p>
            )}
          </div>
        ) : null}

        {phase === 'prompt' ? (
          <button
            type="button"
            onClick={() => setPhase('revealed')}
            className="mt-2 flex h-12 w-fit items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.kanaReview.revealHint}
            <ArrowLeft aria-hidden className="size-4" />
          </button>
        ) : null}

        {/* ---------------- BACK: the answer + every dimension's info ---------------- */}
        {phase === 'revealed' ? (
          <div className="flex w-full flex-col items-center gap-4 border-t border-ink-faint/20 pt-4" data-kana-back>
            {/* THE ANSWER of this dimension */}
            {card.dimension === 'recognition' || card.dimension === 'listening' ? (
              <div className="flex flex-col items-center gap-2">
                <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.romajiNoteFa ? <p className="text-caption text-ink-faint">{card.romajiNoteFa}</p> : null}
              </div>
            ) : null}
            {card.dimension === 'writing' ? (
              <div className="flex flex-col items-center gap-2">
                <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
                {strokes !== null ? (
                  <p className="text-small text-ink-soft">{fa.kanaReview.strokesSection(strokes)}</p>
                ) : (
                  <p className="text-caption text-ink-faint">دادهٔ ضربه‌ها برای این نویسه ارسال نشده.</p>
                )}
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
              </div>
            ) : null}
            {card.dimension === 'speaking' ? (
              <div className="flex flex-col items-center gap-1">
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.audio ? (
                  <button
                    type="button"
                    onClick={() => play(card.audio)}
                    className="flex items-center gap-1.5 text-small text-ai underline underline-offset-4"
                  >
                    <Volume2 aria-hidden className="size-4" />
                    {fa.kanaReview.playSound}
                  </button>
                ) : null}
              </div>
            ) : null}

            {/* shared back info: host word · confusables · mnemonic */}
            <div className="flex w-full flex-col gap-3 rounded-md bg-indigo-wash/50 p-4 text-right">
              <p className="text-caption font-bold text-ink-soft">{fa.kanaReview.backTitle}</p>
              {card.hostWord ? (
                <div className="flex flex-col gap-0.5">
                  <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.exampleSection}</p>
                  <p className="text-small text-ink">
                    <span className="font-bold" dir="ltr" lang="ja">
                      {card.hostWord.word}
                    </span>{' '}
                    — {card.hostWord.meaningFa}
                  </p>
                </div>
              ) : null}
              {card.confusableWith.length > 0 ? (
                <div className="flex flex-col gap-0.5">
                  <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.confusableSection}</p>
                  <p className="text-small text-ink" dir="ltr" lang="ja">
                    {card.confusableWith.join(' · ')}
                  </p>
                </div>
              ) : null}
              {card.mnemonic ? (
                <div className="flex flex-col gap-0.5">
                  <p className="text-caption font-bold text-indigo-deep">
                    {fa.kanaReview.mnemonicSection} ({card.mnemonic.honestLabelFa})
                  </p>
                  <p className="text-small text-ink-soft">{card.mnemonic.storyFa}</p>
                </div>
              ) : null}
              <p className="text-caption text-ink-faint">{fa.kanaReview.dimensionsSection}</p>
              <p className="text-caption text-ink-faint">
                {DIMENSION_LABEL.recognition} · {DIMENSION_LABEL.listening} · {DIMENSION_LABEL.writing} ·{' '}
                {DIMENSION_LABEL.speaking}
              </p>
            </div>

            {/* the four classic Anki buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {(
                [
                  ['again', fa.kanaReview.again],
                  ['hard', fa.kanaReview.hard],
                  ['good', fa.kanaReview.good],
                  ['easy', fa.kanaReview.easy],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  disabled={submitting}
                  onClick={() => void rate(value)}
                  className="flex h-11 min-w-20 items-center justify-center gap-2 rounded-md border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash disabled:opacity-50"
                >
                  {submitting ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
                  {label}
                </button>
              ))}
            </div>
            {nextDue ? <p className="text-caption text-ink-faint">{fa.kanaReview.nextDue(dueLabel(nextDue))}</p> : null}
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="text-small text-error">
            {error}
          </p>
        ) : null}
      </article>

      <button
        type="button"
        onClick={() => {
          setSkipped((n) => n + 1);
          advance();
        }}
        className="w-fit text-small text-ink-soft underline underline-offset-4"
      >
        {fa.kanaReview.skip}
      </button>
    </section>
  );
}

/* ------------------------------------------------------- writing scratchpad */

/** Voluntary scratchpad for the writing front — the reveal is the judgment. */
function KanaWritingPad() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const clear = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    return { x: (e.clientX - rect.left) * scale, y: (e.clientY - rect.top) * scale };
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="touch-none rounded-md border-2 border-dashed border-indigo/50 bg-paper"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          const ctx = canvasRef.current?.getContext('2d');
          const p = point(e);
          if (ctx && p) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineWidth = 8;
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#312e81';
          }
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = canvasRef.current?.getContext('2d');
          const p = point(e);
          if (ctx && p) {
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }}
        onPointerUp={() => {
          drawing.current = false;
        }}
        onPointerLeave={() => {
          drawing.current = false;
        }}
      />
      <button
        type="button"
        onClick={clear}
        className="flex items-center gap-1.5 text-small text-ink-soft underline underline-offset-4"
      >
        <Eraser aria-hidden className="size-4" />
        پاک کردن
      </button>
    </div>
  );
}
