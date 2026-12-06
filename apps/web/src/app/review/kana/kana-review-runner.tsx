'use client';
/**
 * KanaReviewRunner — KANA-SRS v4 (KANA-REVIEW-V4, owner field report 2026-12-06).
 *
 * One logical card per character, one dimension per turn, a REAL 3D flip.
 *
 * THE WHITE CARD FRAME ROTATES (owner: «کادر سفید کارت ک پشتشه کلا نمیچرخه …
 * اطلاعات ازش خارجن و داخل این کادر نیستن»):
 *  - the whole WHITE card (rounded frame + dimension strip + BOTH faces) is
 *    the rotating element — nothing is appended outside the frame's box;
 *  - the two faces are stacked with CSS GRID (`place-items: stretch`, both
 *    children in cell 1/1) so both faces are EXACTLY the card's height and
 *    NOTHING can overflow the white frame — the card grows to whichever
 *    face is taller and the dossier stays INSIDE the frame (no spill);
 *  - front is backface-hidden at 0°, back is backface-hidden at 180° — only
 *    one face is ever visible, and the flip turns the WHITE frame over.
 *
 * THE BUTTONS LIVE OUTSIDE THE CARD (owner: «زیر اون کارد به صورت جدا دکمه‌ها
 * باید باشن»): the four Anki buttons are a separate row BELOW the card,
 * always visible, never part of the rotating element.
 *
 * AUTO-PLAY ON FLIP (owner: «صدای پشت کارت‌ها باید اتومات هم پلی بشه»): the
 * mora audio plays when the card turns (and the listening front autoplays on
 * entry as before). Word sounds on the back are manual replay buttons.
 *
 * THE BACK (owner: stroke image + word audio + hierarchy):
 *  1. answer line: glyph + romaji + replay
 *  2. the STROKE-ORDER SHEET — a STILL numbered image rendered from the same
 *     KanjiVG paths the writing engine judges on (`strokeSheet` from the
 *     server DTO; each stroke numbered by order — «فقط به صورت یه تصویر»)
 *  3. sound: Persian pronunciation guide (+pitfall) + stroke count + hint
 *  4. relations: counterpart, host words WITH their own audio buttons,
 *     confusables
 *  5. memory: mnemonic
 *
 * FRONT per dimension (no cross-dimension asks):
 *  - recognition: glyph → recall sound · listening: play the mora
 *  - writing: romaji + guide + scratchpad · speaking: glyph + mic + self-rate
 *
 * FOUR ANKI BUTTONS BELOW THE CARD: each shows its REAL next interval under
 * itself (server-computed previewIntervalsMs — the same engine as submit).
 * Keyboard: Space reveals, 1-4 rate. flipLock swallows clicks mid-turn.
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
import type { KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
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

/** A STILL numbered stroke-order image (owner: «طریقه نوشتنش … فقط به صورت یه
 *  تصویر»). Rendered from the SAME KanjiVG paths the writing engine judges on;
 *  each stroke gets a numbered badge (شمارهٔ ترتیب) — no animation, ever.
 *  The glyph box carries the 1024² coordinate space of writing-data.
 *  Compact (§5 no-scroll): the image and the ordered list sit side by side in
 *  ONE row — the sheet never grows the card. */
function KanaStrokeSheet({ paths }: { paths: string[] }) {
  return (
    <div className="flex items-center gap-3" data-stroke-sheet>
      <svg
        viewBox="0 0 1024 1024"
        className="size-20 shrink-0 rounded-lg border border-ink-faint/20 bg-paper sm:size-24"
        role="img"
        aria-label={fa.kanaReview.strokeSheetLabel(paths.length)}
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#312e81"
            strokeWidth={64}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.9}
          />
        ))}
      </svg>
      <ol className="flex flex-wrap gap-x-2 gap-y-0.5 text-right" dir="rtl">
        {paths.map((_, i) => (
          <li key={i} className="text-caption text-ink-soft">
            {fa.kanaReview.strokeOrderItem(i + 1, paths.length)}
          </li>
        ))}
      </ol>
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
    if (card?.dimension === 'listening' && !revealed) play(card.audio);
  }, [card, index, revealed, play]);

  /** AUTO-PLAY ON FLIP (owner 2026-12-06): the mora sounds the moment the
   *  card turns to its back — the reveal is also the pronunciation moment. */
  useEffect(() => {
    if (revealed && card?.audio) play(card.audio);
  }, [revealed, card, play]);

  /** Reset per-card transient state on advance. */
  useEffect(() => {
    recorder.reset();
    setNextDue(null);
  }, [index, recorder.reset]);

  /** THE FLIP — the WHITE card frame turns over. The lock releases when the
   *  turn finishes; clicks during the turn are swallowed. */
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
          // flip the card BACK before advancing — the next front enters clean
          setFlipLock(true);
          setRevealed(false);
          window.setTimeout(() => {
            setIndex((i) => i + 1);
            setFlipLock(false);
          }, FLIP_MS);
        }
      } catch {
        setError(fa.kanaReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, submitting, flipLock, revealed, recorder.state],
  );

  /** Skip — NO submit, NO rating, NO mastery change. */
  const skip = useCallback(() => {
    if (submitting || flipLock) return;
    setSkipped((n) => n + 1);
    if (index + 1 >= deck.length) setDone(true);
    else setIndex((i) => i + 1);
  }, [deck.length, index, submitting, flipLock]);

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

      {/* ================= THE WHITE CARD — the whole frame rotates ================= */}
      <article
        className="overflow-hidden rounded-2xl border border-indigo/25 bg-card shadow-card"
        data-kana-card
        style={{ perspective: '1400px' }}
        aria-live="polite"
      >
        {/* the flip stage — ONE rotating element holding BOTH faces.
            CSS GRID stacks the faces in cell 1/1 with place-items:stretch, so
            each face is EXACTLY the card's height and NOTHING can spill out
            of the white frame (owner 2026-12-06: «از کادر میزنه بیرون»). */}
        <div
          className="grid transition-transform duration-500 [transition-timing-function:cubic-bezier(.2,.7,.3,1)]"
          style={{
            gridTemplateAreas: '"card"',
            transformStyle: 'preserve-3d',
            transform: revealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
          data-flip-inner
          data-flipped={revealed ? 'true' : 'false'}
        >
          {/* ------------------- FRONT FACE ------------------- */}
          <div
            className="grid-area-[card] flex flex-col items-center justify-center gap-3 px-4 py-4 text-center"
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
          <div
            className="flex flex-col gap-2 px-4 py-3 sm:px-6"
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

            {/* 2 — the STILL stroke-order sheet image (owner 2026-12-06) */}
            {card.strokeSheet ? (
              <div className="flex flex-col gap-1 rounded-xl bg-indigo-wash/40 p-2.5">
                <p className="text-caption font-bold text-indigo-deep">{fa.kanaReview.strokesTitle}</p>
                <KanaStrokeSheet paths={card.strokeSheet.paths} />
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
                    <span className="text-caption font-bold text-indigo-deep">
                      {fa.kanaReview.counterpartSection}:{' '}
                    </span>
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
        </div>
      </article>

      {/* ================= THE BUTTONS — a separate row BELOW the card ================= */}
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
        <p className="text-caption text-center text-ink-faint" data-next-due>
          {fa.kanaReview.nextDue(dueLabel(nextDue))}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-center text-small text-error">
          {error}
        </p>
      ) : null}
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
