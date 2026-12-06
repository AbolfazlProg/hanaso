'use client';
/**
 * KanaReviewRunner — KANA-SRS v5 (KANA-REVIEW-V5, owner field report 2026-12-06 #2).
 *
 * One logical card per character, one dimension per turn.
 *
 * TWO ANIMATIONS (owner: «دو نوع انیمیشن باید داشته باشیم»):
 *  1. THE FLIP — the WHOLE white card frame turns over, background and border
 *     included. The rotating element IS the card box itself (rounded-2xl,
 *     bg-card, border, shadow all on it), holding both faces stacked in ONE
 *     CSS-grid cell. Previously the frame was a STATIC wrapper and only the
 *     inner content turned — that is exactly what the owner rejected
 *     («هنوزم کل کارت نمیگرده فقط محتوای درونش میگرده»): the white card now
 *     visibly flips as one physical object.
 *  2. CARD TRANSITION — on advance, the current card slides OUT to the RIGHT
 *     edge of the page and the next card slides IN from the LEFT edge
 *     (owner: «کارت از سمت راست خارج بشه و بعدی از سمت چپ بیاد»), like real
 *     cards being swapped. The two moves overlap — the old card leaves while
 *     the new one enters.
 *
 * THE STROKE-ORDER SHEET (owner #2: «به جای خودِ کانا، ترتیب نوشتن رو بزار،
 * و شماره‌ها روی خود کانا نوشته بشه»): the back's sheet is now the GLYPH
 * IMAGE with each stroke's number printed ON the glyph at the stroke's start
 * point (KanjiVG medians) — which stroke comes first is readable on the image
 * itself. The old side-list («ضربهٔ ۱ از ۴» …) was useless filler and is GONE.
 * Still a STILL image — no animation.
 *
 * MOBILE FIT (owner #3): the card gets a bounded max-height on small screens
 * (minus the sticky button bar) and its BACK SCROLLS INTERNALLY — the whole
 * dossier stays, no font shrinking, no content removal, no page-level scroll
 * hunt. The four Anki buttons are STICKY at the bottom of the viewport so
 * «خوب» و «سخت» are always visible without scrolling.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Ear,
  Eraser,
  Eye,
  Mic,
  MicOff,
  PenLine,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import type { KanaSrsReviewCard, KanaStrokeSheet } from '@/modules/kana-srs/resolve';
import type { KanaSrsDimension } from '@/modules/kana-srs/scheduler';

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

/** FSRS interval (ms → human fa). «کمتر از ۱ دقیقه» covers learning steps. */
function intervalLabelFa(ms: number): string {
  if (ms < 60_000) return 'کمتر از ۱ دقیقه';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${faNum(minutes)} دقیقه بعد`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${faNum(hours)} ساعت بعد`;
  const days = Math.round(hours / 24);
  if (days < 31) return days === 1 ? 'فردا' : `${faNum(days)} روز دیگر`;
  const months = Math.round(days / 30);
  return months === 1 ? 'یک ماه بعد' : `${faNum(months)} ماه بعد`;
}

/** next-due display after submit: compact fa human interval. */
function dueLabel(iso: string): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 60_000) return 'همین امروز';
  return intervalLabelFa(ms);
}

/** Session shuffle (Fisher-Yates) — varied order, no unnecessary repetition. */
function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Flip duration (ms) — the lock window matches the animation. */
const FLIP_MS = 480;
/** Card-swap duration (ms): out to the right + in from the left. */
const SWAP_MS = 420;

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
    setUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setState('idle');
  }, []);

  return { state, url, start, stop, reset };
}

/* ------------------------------------------- the stroke-order sheet image */

/** A STILL stroke-order image (owner V5): the glyph drawn from the SAME KanjiVG
 *  paths the writing engine judges on, with EACH STROKE'S NUMBER printed ON
 *  the glyph at the stroke's start point (from the medians) — the order is
 *  readable on the image itself. No side-list, no animation.
 *  The 1024² coordinate space of writing-data maps 1:1 into the viewBox. */
function KanaStrokeSheet({ sheet }: { sheet: KanaStrokeSheet }) {
  const badge = 150; // badge circle diameter, in the 1024² space
  return (
    <div className="flex justify-center" data-stroke-sheet>
      <svg
        viewBox="0 0 1024 1024"
        className="size-32 shrink-0 rounded-lg border border-ink-faint/20 bg-paper sm:size-36"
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
    </div>
  );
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
  const [revealed, setRevealed] = useState(false);
  const [flipLock, setFlipLock] = useState(false); // clicks swallowed mid-flip
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [done, setDone] = useState(false);
  const [nextDue, setNextDue] = useState<string | null>(null);
  /** Card-swap animation: 'idle' | 'out' (leaving right) | 'in' (entering left). */
  const [swap, setSwap] = useState<'idle' | 'out' | 'in'>('idle');

  const card = deck[index];
  const remaining = Math.max(deck.length - index, 0);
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

  /** AUTO-PLAY ON FLIP (owner 2026-12-06): the mora sounds the moment the
   *  card turns to its back — the reveal is also the pronunciation moment. */
  useEffect(() => {
    if (revealed && card?.audio && swap === 'idle') play(card.audio);
  }, [revealed, card, swap, play]);

  /** Reset per-card transient state on advance. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
  }, [index, recorder.reset]);

  /** THE CARD SWAP (owner #2): the current card slides out to the RIGHT edge
   *  and the next slides in from the LEFT — real cards changing hands. Both
   *  moves are transform-based (GPU) so the flip's preserve-3d stays clean. */
  const advance = useCallback((next: () => void) => {
    setFlipLock(true);
    setSwap('out'); // leave toward the right edge
    window.setTimeout(() => {
      next();
      setSwap('in'); // enter from the left edge
      window.setTimeout(() => {
        setSwap('idle');
        setFlipLock(false);
      }, SWAP_MS);
    }, SWAP_MS);
  }, []);

  /** THE FLIP — the WHOLE white card frame turns over. The lock releases when
   *  the turn finishes; clicks during the turn are swallowed. */
  const reveal = useCallback(() => {
    if (revealed || flipLock) return;
    setFlipLock(true);
    setRevealed(true);
    window.setTimeout(() => setFlipLock(false), FLIP_MS);
  }, [revealed, flipLock]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || flipLock || !revealed) return;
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
        setNextDue(due ?? null);
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700); // let the due line land
        } else {
          // flip the card BACK, then SWAP it out right while the next enters left
          setFlipLock(true);
          setRevealed(false);
          window.setTimeout(() => {
            advance(() => setIndex((i) => i + 1));
          }, FLIP_MS);
        }
      } catch {
        setError(fa.kanaReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, submitting, flipLock, revealed, recorder.state, advance],
  );

  /** Skip — NO submit, NO rating, NO mastery change (still a card swap). */
  const skip = useCallback(() => {
    if (submitting || flipLock) return;
    setSkipped((n) => n + 1);
    if (index + 1 >= deck.length) setDone(true);
    else advance(() => setIndex((i) => i + 1));
  }, [deck.length, index, submitting, flipLock, advance]);

  /** Keyboard: Space/Enter reveals; 1-4 rate. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!revealed) reveal();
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
  }, [done, revealed, submitting, flipLock, reveal, rate]);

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

  if (done) {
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
  /* «کارت ۳ از ۵» — unambiguous RTL counter. */
  const counter = `کارت ${faNum(dueCount - remaining + 1)} از ${faNum(dueCount)}`;

  /* The card-swap transform: OUT exits toward the page's right edge, IN
   * enters from the left edge (owner: right-out / left-in like real cards). */
  const swapTransform = swap === 'out' ? 'translateX(115%)' : swap === 'in' ? 'translateX(-115%)' : 'translateX(0)';
  const swapOpacity = swap === 'idle' ? 1 : 0;

  /* The four buttons — each carries its OWN real FSRS interval. */
  const ANKI_BUTTONS: {
    value: Rating;
    label: string;
    hint: string;
    tone: string;
    intervalMs: number | null;
  }[] = [
    {
      value: 'again',
      label: fa.kanaReview.again,
      hint: fa.kanaReview.againHint,
      tone: 'border-error/60 text-error hover:bg-error/10',
      intervalMs: card.previewIntervalsMs?.again ?? null,
    },
    {
      value: 'hard',
      label: fa.kanaReview.hard,
      hint: fa.kanaReview.hardHint,
      tone: 'border-amber-600/60 text-amber-700 hover:bg-amber-100',
      intervalMs: card.previewIntervalsMs?.hard ?? null,
    },
    {
      value: 'good',
      label: fa.kanaReview.good,
      hint: fa.kanaReview.goodHint,
      tone: 'border-indigo/60 text-indigo-deep hover:bg-indigo-wash',
      intervalMs: card.previewIntervalsMs?.good ?? null,
    },
    {
      value: 'easy',
      label: fa.kanaReview.easy,
      hint: fa.kanaReview.easyHint,
      tone: 'border-success/60 text-success hover:bg-success/10',
      intervalMs: card.previewIntervalsMs?.easy ?? null,
    },
  ];

  return (
    <section className="flex flex-col gap-3" data-kana-runner>
      {/* session header — compact, one row */}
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

      {/* ================= THE CARD — the whole white frame rotates =================
          The rotating element IS the card box (rounded-2xl + bg-card + border +
          shadow), so the WHITE CARD ITSELF visibly turns over — not just the
          content inside it (owner: «کل کارت باید بگرده نه فقط محتوا»).
          The same box carries the swap animation (out right / in left). */}
      <article
        className="grid rounded-2xl border border-indigo/25 bg-card shadow-card [perspective:1400px]"
        data-kana-card
        style={{
          gridTemplateAreas: '"card"',
          transformStyle: 'preserve-3d',
          transform: `${revealed ? 'rotateY(180deg)' : 'rotateY(0deg)'} ${swapTransform}`,
          opacity: swapOpacity,
          transition:
            'transform 480ms cubic-bezier(.2,.7,.3,1), ' +
            `transform ${SWAP_MS}ms cubic-bezier(.4,.1,.6,.9), opacity ${SWAP_MS}ms ease-out`,
        }}
        data-flipped={revealed ? 'true' : 'false'}
        data-swap={swap}
        aria-live="polite"
      >
        {/* ------------------- FRONT FACE ------------------- */}
        <div
          className="flex flex-col items-center justify-center gap-3 px-4 py-4 text-center"
          style={{ gridArea: 'card', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          data-kana-front
        >
          {/* the dimension strip lives INSIDE each face (so the white frame
              carries it on both sides through the flip) */}
          <div className="flex items-center gap-2">
            <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
            <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
            {card.isFocus ? (
              <span className="rounded-full bg-error/10 px-2.5 py-0.5 text-caption font-bold text-error">
                {fa.kanaReview.focusBadge}
              </span>
            ) : null}
          </div>

          <p className="text-small text-ink-soft">{card.taskFa}</p>

          {card.dimension === 'recognition' ? (
            <JaBlock className="text-[64px] font-black leading-none sm:text-[84px]" data-kana-front="glyph">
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
            <div className="flex w-full flex-col items-center gap-2">
              <p className="text-lead font-bold text-ink" dir="ltr">
                {card.romaji}
              </p>
              {card.pronunciationFa ? <p className="text-caption text-ink-soft">{card.pronunciationFa}</p> : null}
              <p className="text-caption text-ink-soft">{fa.kanaReview.writePrompt}</p>
              <KanaWritingPad />
            </div>
          ) : null}

          {card.dimension === 'speaking' ? (
            <div className="flex flex-col items-center gap-3">
              <JaBlock className="text-[64px] font-black leading-none sm:text-[84px]">{card.glyph}</JaBlock>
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

          <button
            type="button"
            onClick={reveal}
            className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
            data-reveal-button
          >
            {fa.kanaReview.revealHint}
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <p className="text-caption text-ink-faint">{fa.kanaReview.keyboardHint}</p>
        </div>

        {/* ------------------- BACK FACE (pre-rotated 180°) ------------------- */}
        {/* Mobile (owner #3): the dossier keeps EVERYTHING — no font shrink,
            no section removal — and scrolls INTERNALLY when the card's
            bounded height runs out. Desktop keeps the natural fit. */}
        <div
          className="flex flex-col gap-2 px-4 py-3 sm:px-6 max-sm:max-h-[min(58dvh,520px)] max-sm:overflow-y-auto"
          style={{
            gridArea: 'card',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          data-kana-back
        >
          {/* dimension strip on the back too — the identity survives the flip */}
          <div className="flex items-center gap-2">
            <DimensionIcon aria-hidden className="size-4 text-indigo-deep" />
            <span className="text-caption font-bold text-indigo-deep">{DIMENSION_LABEL[card.dimension]}</span>
          </div>

          {/* 1 — the ANSWER line (compact: glyph + romaji + replay in one row) */}
          <div className="flex items-center justify-center gap-3">
            <JaBlock className="text-[40px] font-black leading-none sm:text-[48px]">{card.glyph}</JaBlock>
            <div className="flex flex-col items-start gap-0.5">
              <p className="text-lead font-bold text-ink" dir="ltr">
                {card.romaji}
              </p>
              {card.romajiNoteFa ? <p className="text-caption text-ink-faint">{card.romajiNoteFa}</p> : null}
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

          {/* 2 — the STILL stroke-order sheet: the glyph with the stroke
              numbers printed ON it at each stroke's start point (owner V5) */}
          {card.strokeSheet ? (
            <div className="flex flex-col gap-1 rounded-xl bg-indigo-wash/40 p-2.5">
              <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.strokesTitle}</p>
              <KanaStrokeSheet sheet={card.strokeSheet} />
              {card.strokeHintFa ? (
                <p className="text-caption leading-snug text-ink-soft">{card.strokeHintFa}</p>
              ) : null}
            </div>
          ) : null}

          {/* 3 — sound dossier (only what exists & was taught) */}
          <div className="grid gap-x-4 gap-y-1.5 rounded-xl bg-indigo-wash/40 p-2.5 sm:grid-cols-2">
            {card.pronunciationFa ? (
              <div className="flex flex-col gap-0.5 text-right">
                <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.pronunciationSection}</p>
                <p className="text-small text-ink">{card.pronunciationFa}</p>
                {card.pronunciationNoteFa ? (
                  <p className="text-caption leading-snug text-ink-soft">{card.pronunciationNoteFa}</p>
                ) : null}
              </div>
            ) : null}
            {card.strokes !== null ? (
              <div className="flex flex-col gap-0.5 text-right">
                <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.strokesTitle}</p>
                <p className="text-small text-ink">{fa.kanaReview.strokesSection(card.strokes)}</p>
              </div>
            ) : null}
          </div>

          {/* 4 — relations (counterpart / host words WITH audio / confusables) */}
          {card.counterpart || card.hostWords.length > 0 || card.confusableWith.length > 0 ? (
            <div className="flex flex-col gap-1 rounded-xl border border-ink-faint/20 bg-paper p-2.5">
              {card.counterpart ? (
                <p className="text-small text-ink">
                  <span className="text-caption font-bold text-indigo-deep">{fa.kanaReview.counterpartSection}: </span>
                  <span dir="ltr" lang="ja" className="text-lead font-bold">
                    {card.glyph} – {card.counterpart.glyph}
                  </span>{' '}
                  — {card.counterpart.script === 'kata' ? 'کاتاکانای همین صدا' : 'هیراگانای همین صدا'}
                </p>
              ) : null}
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
                          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                          aria-label={fa.kanaReview.playWord(w.word)}
                        >
                          <Volume2 aria-hidden className="size-4" />
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
              {card.confusableWith.length > 0 ? (
                <p className="text-small text-ink">
                  <span className="text-caption font-bold text-indigo-deep">{fa.kanaReview.confusableSection}: </span>
                  <span dir="ltr" lang="ja" className="font-bold">
                    {card.glyph} × {card.confusableWith.join(' · ')}
                  </span>
                </p>
              ) : null}
            </div>
          ) : null}

          {/* 5 — memory */}
          {card.mnemonic ? (
            <div className="flex flex-col gap-0.5 rounded-xl border border-ink-faint/20 bg-paper p-2.5">
              <p className="text-caption font-bold text-indigo-deep">
                {fa.kanaReview.mnemonicSection} ({card.mnemonic.honestLabelFa})
              </p>
              <p className="text-small leading-relaxed text-ink-soft">{card.mnemonic.storyFa}</p>
            </div>
          ) : null}
        </div>
      </article>

      {/* ================= THE BUTTONS — sticky bar on MOBILE only =================
          (owner #3: on mobile «خوب» و «سخت» fell off-screen — the bar sticks to
          the viewport bottom there. On ≥sm it stays a normal row below the
          card: a floating sticky bar OVERLAPPED the card and swallowed clicks
          on desktop (live finding: reveal covered at 657px viewport).) */}
      <div className="sticky bottom-0 z-10 -mx-1 bg-paper/95 pt-1 backdrop-blur-sm sm:static sm:z-auto sm:bg-transparent sm:backdrop-blur-none sm:mx-0 sm:pt-0">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" data-anki-buttons>
          {ANKI_BUTTONS.map((b) => (
            <button
              key={b.value}
              type="button"
              disabled={!revealed || submitting || flipLock}
              onClick={() => void rate(b.value)}
              className={`flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-xl border-2 bg-card px-2 py-2 text-center transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-50 ${b.tone}`}
              data-rating={b.value}
            >
              <span className="text-small font-black">{b.label}</span>
              <span className="text-caption leading-tight text-ink-soft">{b.hint}</span>
              {b.intervalMs !== null ? (
                <span className="text-caption font-bold leading-tight" data-interval={b.value}>
                  {intervalLabelFa(b.intervalMs)}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        {nextDue ? (
          <p className="mt-1 text-caption text-center text-ink-faint" data-next-due>
            {fa.kanaReview.nextDue(dueLabel(nextDue))}
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="mt-1 text-center text-small text-error">
            {error}
          </p>
        ) : null}
      </div>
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
    <div className="flex w-full flex-col items-center gap-1.5">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="touch-none rounded-xl border-2 border-dashed border-indigo/40 bg-paper shadow-inner sm:size-56"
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
