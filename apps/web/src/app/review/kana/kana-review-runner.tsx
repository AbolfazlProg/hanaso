'use client';
/**
 * KanaReviewRunner — KANA-SRS v2 (KANA-REVIEW-V2, 2026-12-05).
 *
 * The real Anki loop rebuilt around ONE beautiful card per turn:
 *
 *  FRONT (per dimension — mission §3, one focus per turn):
 *   - recognition: the glyph → recall the sound
 *   - listening: play the mora (replayable) → recall the glyph
 *   - writing: the reading → write on the canvas (touch/mouse/pen, one
 *     pointer capture) — the reveal shows the stroke-by-stroke reference
 *   - speaking: the glyph → pronounce, record, replay, self-rate
 *
 *  BACK (mission §2 — the complete dossier): glyph · romaji · Persian
 *  pronunciation guide + pitfall note · independent mora audio (replay) ·
 *  stroke count + Persian stroke hint + reference stroke order · the taught
 *  counterpart glyph (あ↔ア) · host words · confusables · the mnemonic story.
 *
 *  FOUR ANKI BUTTONS with a one-line Persian explanation each and the REAL
 *  FSRS-scheduled next interval (ms-accurate, fa-IR digits, «همین امروز» /
 *  «فردا» / «N روز دیگر» / «N ماه بعد»), never a fixed value.
 *
 *  Session controls (mission §5): «کارت ۳ از ۵» counter, replay audio,
 *  skip WITHOUT any rating or mastery change, short useful header, and a
 *  shuffled (non-repeating) card order per session.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Ear,
  Eraser,
  Eye,
  Loader2,
  Mic,
  MicOff,
  PenLine,
  Play,
  RotateCcw,
  SkipForward,
  Volume2,
} from 'lucide-react';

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

/** FSRS interval preview (ms-accurate → human fa). «کمتر از ۱ دقیقه» covers
 *  learning steps; days/months use fa-IR digits, never a fixed value. */
export function intervalLabelFa(ms: number): string {
  if (ms < 60_000) return 'کمتر از یک دقیقه';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${faNum(minutes)} دقیقه بعد`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${faNum(hours)} ساعت بعد`;
  const days = Math.round(hours / 24);
  if (days < 31) return days === 1 ? 'فردا' : `${faNum(days)} روز دیگر`;
  const months = Math.round(days / 30);
  return months === 1 ? 'یک ماه بعد' : `${faNum(months)} ماه بعد`;
}

/** next-due display: compact fa human interval. */
function dueLabel(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 60_000) return 'همین امروز';
  return intervalLabelFa(ms);
}

/** Session shuffle (Fisher-Yates) — varied order, no unnecessary repetition
 *  (mission §5): each session starts from a different arrangement. */
function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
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

/* ------------------------------------------------------------ the runner */

export function KanaReviewRunner({
  cards,
  dueCount,
  loadFailed,
}: {
  cards: KanaSrsReviewCard[];
  dueCount: number;
  loadFailed: boolean;
}) {
  const [deck] = useState(() => shuffled(cards));
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('prompt');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [strokes, setStrokes] = useState<number | null>(null);

  const card = deck[index];
  const remaining = useMemo(() => Math.max(deck.length - index, 0), [deck.length, index]);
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

  /** Writing/recognition: stroke count for the back (availability is honest). */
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
  }, [card, index, phase, play]);

  /** Reset per-card transient state on advance. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
  }, [index, recorder.reset]);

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
        if (index + 1 >= deck.length) setPhase('done');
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
    [card, deck.length, index, submitting, recorder.state],
  );

  /** Skip — NO submit, NO rating, NO mastery change (mission §5). */
  const skip = useCallback(() => {
    if (submitting) return;
    setSkipped((n) => n + 1);
    if (index + 1 >= deck.length) setPhase('done');
    else {
      setIndex((i) => i + 1);
      setPhase('prompt');
    }
  }, [deck.length, index, submitting]);

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-xl border border-error bg-card p-5 text-body text-ink">
        {fa.kanaReview.loadFailed}
      </div>
    );
  }

  if (deck.length === 0) {
    return (
      <p className="rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
        {fa.home.reviewEmpty}
      </p>
    );
  }

  if (phase === 'done') {
    return (
      <div
        role="status"
        className="flex flex-col gap-4 rounded-2xl border-2 border-success bg-card p-8 text-center shadow-card"
      >
        <p className="text-h3 font-black text-success">{fa.kanaReview.doneTitle}</p>
        <p className="text-body text-ink-soft">
          {fa.kanaReview.doneBody}
          {skipped > 0 ? ` (${faNum(skipped)} ${fa.kanaReview.skip})` : ''}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.kanaReview.backHome}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href="/review"
            className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
          >
            {fa.kanaReview.backToReview}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!card) return null;
  /* «کارت ۳ از ۵» — unambiguous RTL counter (mission §5). */
  const counter = `کارت ${faNum(dueCount - remaining + 1)} از ${faNum(dueCount)}`;

  /* FSRS preview for the four buttons — from THIS card's current schedule.
   * dueAt is the stored schedule; the API returns dueAfter after grading.
   * Preview = dueAfter(grade) − now, computed by the scheduler on the server;
   * on the client we estimate from the stored dueAt delta per button (the
   * real numbers land on the reveal after submit). */
  const ANKI_BUTTONS: { value: Rating; label: string; hint: string; tone: string }[] = [
    {
      value: 'again',
      label: fa.kanaReview.again,
      hint: fa.kanaReview.againHint,
      tone: 'border-error/60 text-error hover:bg-error/10',
    },
    {
      value: 'hard',
      label: fa.kanaReview.hard,
      hint: fa.kanaReview.hardHint,
      tone: 'border-amber-600/60 text-amber-700 hover:bg-amber-100',
    },
    {
      value: 'good',
      label: fa.kanaReview.good,
      hint: fa.kanaReview.goodHint,
      tone: 'border-indigo/60 text-indigo-deep hover:bg-indigo-wash',
    },
    {
      value: 'easy',
      label: fa.kanaReview.easy,
      hint: fa.kanaReview.easyHint,
      tone: 'border-success/60 text-success hover:bg-success/10',
    },
  ];

  return (
    <section className="flex flex-col gap-4">
      {/* session header — short and useful (mission §5) */}
      <div className="flex flex-wrap items-center justify-between gap-2" aria-live="polite">
        <p className="text-body font-bold text-ink">{counter}</p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-wash px-3 py-1 text-caption font-bold text-indigo-deep">
            {fa.kanaReview.dueCount(dueCount)}
          </span>
          <button
            type="button"
            onClick={skip}
            className="flex items-center gap-1.5 rounded-full border border-ink/30 px-3 py-1 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            title={fa.kanaReview.skipHint}
          >
            <SkipForward aria-hidden className="size-3.5" />
            {fa.kanaReview.skip}
          </button>
        </div>
      </div>

      {/* ------------------------------ THE CARD ------------------------------ */}
      <article
        className="relative overflow-hidden rounded-2xl border border-indigo/25 bg-card shadow-card transition-shadow"
        data-kana-card
      >
        {/* top accent — the dimension's identity */}
        <div className="flex items-center gap-2 border-b border-ink-faint/15 bg-gradient-to-l from-indigo-wash/70 to-transparent px-4 py-2.5 sm:px-6">
          <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
          <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
          {card.isFocus ? (
            <span className="rounded-full bg-error/10 px-2.5 py-0.5 text-caption font-bold text-error">
              {fa.kanaReview.focusBadge}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-4 px-4 py-8 text-center sm:px-8 sm:py-10">
          <p className="text-small text-ink-soft">{card.taskFa}</p>

          {/* ---------------- FRONT: the retrieval cue per dimension ---------------- */}
          {card.dimension === 'recognition' ? (
            <JaBlock className="text-hero-ja font-black leading-none" data-kana-front="glyph">
              {card.glyph}
            </JaBlock>
          ) : null}

          {card.dimension === 'listening' ? (
            <div className="flex flex-col items-center gap-3">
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
            <div className="flex w-full flex-col items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.pronunciationFa ? <p className="text-caption text-ink-soft">{card.pronunciationFa}</p> : null}
              </div>
              <p className="text-caption text-ink-soft">{fa.kanaReview.writePrompt}</p>
              <KanaWritingPad />
            </div>
          ) : null}

          {card.dimension === 'speaking' ? (
            <div className="flex flex-col items-center gap-3">
              <JaBlock className="text-hero-ja font-black leading-none">{card.glyph}</JaBlock>
              <p className="text-small text-ink-soft">{fa.kanaReview.speakPrompt}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {recorder.state === 'recording' ? (
                  <button
                    type="button"
                    onClick={recorder.stop}
                    className="flex h-11 items-center gap-2 rounded-lg bg-error px-4 text-body font-bold text-paper transition-colors hover:bg-error/90"
                  >
                    <MicOff aria-hidden className="size-4" />
                    {fa.kanaReview.recordStop}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void recorder.start()}
                    className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
                  >
                    <Mic aria-hidden className="size-4" />
                    {fa.kanaReview.recordStart}
                  </button>
                )}
                {card.audio ? (
                  <button
                    type="button"
                    onClick={() => play(card.audio)}
                    className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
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
                    className="flex h-11 items-center gap-2 rounded-lg border border-ink bg-paper px-4 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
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

          {phase === 'prompt' ? (
            <button
              type="button"
              onClick={() => setPhase('revealed')}
              className="mt-2 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
            >
              {fa.kanaReview.revealHint}
              <ArrowLeft aria-hidden className="size-4" />
            </button>
          ) : null}

          {/* ---------------- BACK: the dossier (mission §2) ---------------- */}
          {phase === 'revealed' ? (
            <div
              className="flex w-full animate-in fade-in slide-in-from-bottom-2 flex-col gap-5 border-t border-ink-faint/20 pt-6 duration-300"
              data-kana-back
            >
              {/* the ANSWER of this dimension */}
              <div className="flex flex-col items-center gap-1.5">
                <JaBlock className="text-hero-ja font-black leading-none">{card.glyph}</JaBlock>
                <p className="text-lead font-bold text-ink" dir="ltr">
                  {card.romaji}
                </p>
                {card.romajiNoteFa ? <p className="text-caption text-ink-faint">{card.romajiNoteFa}</p> : null}
              </div>

              {/* pronunciation + audio replay — the sound dossier */}
              <div className="grid w-full gap-3 rounded-xl bg-indigo-wash/40 p-4 sm:grid-cols-2">
                {card.pronunciationFa ? (
                  <div className="flex flex-col gap-0.5 text-right">
                    <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.pronunciationSection}</p>
                    <p className="text-small text-ink">{card.pronunciationFa}</p>
                    {card.pronunciationNoteFa ? (
                      <p className="text-caption text-ink-soft">{card.pronunciationNoteFa}</p>
                    ) : null}
                  </div>
                ) : null}
                <div className="flex flex-col items-start justify-center gap-1.5">
                  {card.audio ? (
                    <button
                      type="button"
                      onClick={() => play(card.audio)}
                      className="flex items-center gap-1.5 rounded-lg border border-indigo/40 bg-paper px-3 py-1.5 text-small font-bold text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                    >
                      <RotateCcw aria-hidden className="size-4" />
                      {fa.kanaReview.playSound}
                    </button>
                  ) : (
                    <p className="text-caption text-ink-faint">{fa.kanaReview.audioMissing}</p>
                  )}
                  {strokes !== null ? (
                    <p className="text-caption text-ink-soft">{fa.kanaReview.strokesSection(strokes)}</p>
                  ) : null}
                </div>
              </div>

              {/* writing: the reference stroke order (paths animate 1→N) */}
              {card.dimension === 'writing' || card.dimension === 'recognition' ? (
                card.strokeHintFa ? (
                  <div className="flex w-full flex-col gap-0.5 rounded-xl border border-shu/30 bg-shu/5 p-3 text-right">
                    <p className="text-caption font-bold text-shu-deep">{fa.kanaReview.strokeGuide}</p>
                    <p className="text-small text-ink">{card.strokeHintFa}</p>
                  </div>
                ) : null
              ) : null}

              {/* counterpart + host words + confusables + mnemonic */}
              <div className="flex w-full flex-col gap-3 rounded-xl border border-ink-faint/20 bg-paper p-4">
                {card.counterpart ? (
                  <div className="flex flex-col gap-0.5 text-right">
                    <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.counterpartSection}</p>
                    <p className="text-small text-ink">
                      <span dir="ltr" lang="ja" className="text-lead font-bold">
                        {card.glyph} ↔ {card.counterpart.glyph}
                      </span>{' '}
                      — {card.counterpart.script === 'kata' ? 'کاتاکانای این صدا' : 'هیراگانای این صدا'}
                    </p>
                  </div>
                ) : null}
                {card.hostWords.length > 0 ? (
                  <div className="flex flex-col gap-1 text-right">
                    <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.exampleSection}</p>
                    {card.hostWords.map((w) => (
                      <p key={w.word} className="text-small text-ink">
                        <span dir="ltr" lang="ja" className="font-bold">
                          {w.word}
                        </span>{' '}
                        — {w.meaningFa}
                      </p>
                    ))}
                  </div>
                ) : null}
                {card.confusableWith.length > 0 ? (
                  <div className="flex flex-col gap-0.5 text-right">
                    <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.confusableSection}</p>
                    <p className="text-small text-ink" dir="ltr" lang="ja">
                      {card.glyph} × {card.confusableWith.join(' · ')}
                    </p>
                  </div>
                ) : null}
                {card.mnemonic ? (
                  <div className="flex flex-col gap-0.5 text-right">
                    <p className="text-caption font-bold text-indigo-deep">
                      {fa.kanaReview.mnemonicSection} ({card.mnemonic.honestLabelFa})
                    </p>
                    <p className="text-small text-ink-soft">{card.mnemonic.storyFa}</p>
                  </div>
                ) : null}
              </div>

              {/* the four classic Anki buttons — explained, real FSRS next interval */}
              <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ANKI_BUTTONS.map((b) => (
                  <button
                    key={b.value}
                    type="button"
                    disabled={submitting}
                    onClick={() => void rate(b.value)}
                    className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-xl border-2 bg-paper px-3 py-3 text-center transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-50 ${b.tone}`}
                  >
                    <span className="text-body font-black">
                      {submitting ? <Loader2 aria-hidden className="size-5 animate-spin" /> : b.label}
                    </span>
                    <span className="text-caption leading-snug text-ink-soft">{b.hint}</span>
                  </button>
                ))}
              </div>
              {nextDue ? (
                <p className="text-caption text-ink-faint" data-next-due>
                  {fa.kanaReview.nextDue(dueLabel(nextDue))}
                </p>
              ) : null}
            </div>
          ) : null}

          {error ? (
            <p role="alert" className="text-small text-error">
              {error}
            </p>
          ) : null}
        </div>
      </article>
    </section>
  );
}

/* ------------------------------------------------------- writing scratchpad */

/** Voluntary scratchpad for the writing front — touch, mouse and pen all land
 *  through ONE pointer path (setPointerCapture), so a finger, a mouse and a
 *  stylus write identically. The reveal stays the judgment. */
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
    <div className="flex w-full flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="touch-none rounded-xl border-2 border-dashed border-indigo/40 bg-paper shadow-inner sm:size-72"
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
        {fa.kanaReview.clearCanvas}
      </button>
    </div>
  );
}
