'use client';
/**
 * VocabReviewRunner — VOCAB-SRS (owner mission 2026-12-07).
 *
 * The KANA review experience carried to words verbatim (the same design
 * contract — the card is a flashcard; §2 two separate animations; §3 the
 * back's tidy dossier; §4 the four buttons with the REAL FSRS interval;
 * §5 responsive; §7 state survives refresh) with the five word facets:
 *
 *  1 recognition — the Japanese word on the front; meaning+reading recalled.
 *  2 listening — ONLY the independent word audio; no text on the front.
 *  3 active-recall — the Persian meaning on the front; the word recalled.
 *  4 contextual — a taught dialogue sentence with the word blanked (＿＿＿).
 *  5 writing — the word split into writing units, written one by one in a
 *     small canvas (mission §2-۵: never the whole word in one tiny square).
 *
 * LEAK RULE (mission §2 per-facet «answers must not leak»): the front of
 * every facet shows ONLY that facet's question — no reading, no furigana,
 * no meaning, no romaji; the writing front shows only the expected units
 * count + the unit being written. The BACK is the full dossier (§3).
 *
 * Writing specifics (mission §2-۵):
 *  - per-character results are kept in LOCAL state only; the FSRS grade is
 *    ONE submit for the whole word's writing facet (never per character);
 *  - the structured attempt summary rides the submit (idempotent);
 *  - the facet's toggle (writingEnabled) skips it — never a penalty.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { Eraser, Play, SkipForward, Volume2, PenLine } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { loadWritingCharData } from '@/modules/writing';
import { WritingCanvas } from '@/components/writing/writing-canvas';
import type { VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import type { VocabSrsFacet } from '@/modules/vocab-srs/scheduler';

type Rating = 'again' | 'hard' | 'good' | 'easy';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

const FACET_LABEL: Record<VocabSrsFacet, string> = {
  recognition: 'تشخیص — شکل واژه',
  listening: 'شنیداری — صدا',
  'active-recall': 'یادآوری فعال — معنی',
  contextual: 'جمله — جای خالی',
  writing: 'نوشتن — حرف‌به‌حرف',
};

function intervalLabelFa(ms: number): string {
  if (ms < 50_000) return 'کمتر از ۱ دقیقه';
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${faNum(minutes)} دقیقه بعد`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${faNum(hours)} ساعت بعد`;
  const days = Math.round(hours / 24);
  if (days < 31) return `${faNum(days)} روز بعد`;
  return `${faNum(Math.round(days / 30))} ماه بعد`;
}

/* ---------------------------------------------------- the audio hook (kana) */

function useWordAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const play = useCallback(async (src: { opus: string; m4a: string } | null) => {
    if (!src) return;
    try {
      audioRef.current?.pause();
      const audio = getCachedAudio(src.opus);
      audioRef.current = audio ?? new Audio(src.opus);
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch {
      reportPlaybackError(src.opus);
    }
  }, []);
  useEffect(() => () => audioRef.current?.pause(), []);
  return play;
}

/* ------------------------------------------- the writing stepper (§2-۵) */

/** One writing unit's local result (kept in state; the summary rides submit). */
interface UnitResult {
  character: string;
  verdict: 'pass' | 'fail' | 'skipped';
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  durationMs: number;
}

function VocabWritingPad({ units, onDone }: { units: string[]; onDone: (results: UnitResult[]) => void }) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<UnitResult[]>([]);
  const [unitStart, setUnitStart] = useState(() => Date.now());
  const [charDataMissing, setCharDataMissing] = useState(false);
  const [attemptDone, setAttemptDone] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0);
  const unit = units[index]!;

  useEffect(() => {
    let cancelled = false;
    setCharDataMissing(false);
    loadWritingCharData(unit)
      .then(() => setCharDataMissing(false))
      .catch(() => !cancelled && setCharDataMissing(true));
    return () => {
      cancelled = true;
    };
  }, [unit]);

  const recordUnit = useCallback(
    (verdict: UnitResult['verdict'], metrics: Omit<UnitResult, 'verdict' | 'character' | 'durationMs'>) => {
      const row: UnitResult = {
        character: unit,
        verdict,
        ...metrics,
        durationMs: Date.now() - unitStart,
      };
      const next = [...results, row];
      setResults(next);
      setAttemptDone(false);
      setRestartSignal((n) => n + 1);
      if (index + 1 >= units.length) {
        onDone(next);
      } else {
        setIndex((i) => i + 1);
        setUnitStart(Date.now());
      }
    },
    [index, onDone, results, unit, unitStart, units.length],
  );

  if (charDataMissing) {
    return (
      <div className="rounded-lg border border-ink-faint/30 bg-card p-4 text-center text-small text-ink-soft">
        {fa.vocabReview.writingDataMissing}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-1.5" data-no-flip>
      <p className="text-caption font-bold text-indigo-deep">
        {fa.vocabReview.writingProgress(index + 1, units.length)}
      </p>
      {/* the square shows ONLY the current unit — a big readable target */}
      <div className="flex items-center gap-3">
        <div
          className="flex size-14 items-center justify-center rounded-xl border-2 border-indigo/40 bg-indigo-wash text-h2 font-black text-indigo-deep"
          aria-hidden
        >
          {unit}
        </div>
        <div className="flex flex-col gap-0.5 text-caption text-ink-soft">
          {units.map((u, i) => (
            <span
              key={`${u}-${i}`}
              className={i === index ? 'font-black text-indigo-deep' : i < index ? 'text-success' : 'text-ink-faint'}
            >
              {i < index ? '✓' : ''} {u}
            </span>
          ))}
        </div>
      </div>
      <WritingCanvas
        character={unit}
        mode="guided"
        key={`${unit}-${restartSignal}`}
        restartSignal={restartSignal}
        onAttemptComplete={(state) => {
          setAttemptDone(true);
          recordUnit('pass', {
            strokesTotal: state.completed.length,
            strokesFirstTry: state.firstTry,
            totalMistakes: state.totalMisses,
          });
        }}
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setAttemptDone(false);
            setRestartSignal((n) => n + 1);
          }}
          className="flex items-center gap-1.5 rounded-full border border-ink/30 px-3 py-1 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
        >
          <Eraser aria-hidden className="size-3.5" />
          {fa.vocabReview.writingClear}
        </button>
        {attemptDone ? null : (
          <button
            type="button"
            onClick={() => recordUnit('skipped', { strokesTotal: 0, strokesFirstTry: 0, totalMistakes: 0 })}
            className="rounded-full border border-ink/30 px-3 py-1 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
          >
            {fa.vocabReview.skip}
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ the runner */

export function VocabReviewRunner({
  cards,
  dueCount,
  loadFailed,
  initialRevealed = false,
  writingEnabled = true,
  embedded = false,
  onAdvance,
}: {
  cards: VocabSrsReviewCard[];
  dueCount: number;
  loadFailed: boolean;
  initialRevealed?: boolean;
  writingEnabled?: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — exactly ONE card, only the
   *  card-face + grade buttons; after an applied rating or a skip the MIXED
   *  session decides the next card (onAdvance), never this runner. */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  const [deck] = useState(() => [...cards]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(initialRevealed);
  const [flipLock, setFlipLock] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [swap, setSwap] = useState<'idle' | 'out' | 'in' | 'back-out' | 'back-in'>('idle');
  const [writingResults, setWritingResults] = useState<UnitResult[] | null>(null);
  const play = useWordAudio();

  const card = deck[index] as VocabSrsReviewCard | undefined;
  const remaining = Math.max(deck.length - index, 0);

  const heartbeat = useCallback((c: VocabSrsReviewCard, revealed: boolean) => {
    void fetch('/api/review/vocab/reveal', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ revealed }),
      keepalive: true,
    }).catch(() => undefined);
    void c;
  }, []);

  const advance = useCallback((then: () => void) => {
    setSwap('out');
    window.setTimeout(() => {
      then();
      setSwap('in');
      window.setTimeout(() => setSwap('idle'), 90);
    }, 120);
  }, []);

  const flip = useCallback(() => {
    if (flipLock || !card) return;
    setFlipLock(true);
    setRevealed((r) => {
      const next = !r;
      heartbeat(card, next);
      return next;
    });
    window.setTimeout(() => setFlipLock(false), 500);
  }, [flipLock, card, heartbeat]);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!card || submitting || !revealed) return;
      setSubmitting(true);
      setError(null);
      try {
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await fetch('/api/review/vocab', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reviews: [
              {
                wordId: card.wordId,
                facet: card.facet,
                rating,
                clientReviewId: id,
                ...(card.facet === 'writing' && writingResults
                  ? {
                      writingAttempt: writingResults.map((r) => ({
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
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { results?: { dueAfter?: string }[] };
        };
        if (!res.ok || !json.ok) {
          setError(fa.vocabReview.submitFailed);
          return;
        }
        setWritingResults(null);
        const due = json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= deck.length) {
          window.setTimeout(() => setDone(true), 700);
        } else {
          advance(() => {
            setRevealed(false);
            setIndex((i) => i + 1);
          });
        }
      } catch {
        setError(fa.vocabReview.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, deck.length, index, revealed, submitting, advance, writingResults],
  );

  const skip = useCallback(
    (fromGesture = false) => {
      if (submitting) return;
      setSkipped((n) => n + 1);
      setNote(fa.vocabReview.skippedNote);
      window.setTimeout(() => setNote(null), 2600);
      if (card) {
        void fetch('/api/review/vocab/skip', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ wordId: card.wordId, facet: card.facet }),
          keepalive: true,
        }).catch(() => undefined);
      }
      void fromGesture;
      /* ROOT-FIX §۶: the mixed session decides the next card — hand back. */
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        return;
      }
      if (index + 1 >= deck.length) {
        window.setTimeout(() => setDone(true), 300);
      } else {
        advance(() => {
          setRevealed(false);
          setIndex((i) => i + 1);
        });
      }
    },
    [card, index, deck.length, submitting, advance],
  );

  const back = useCallback(() => {
    if (index === 0) return;
    setSwap('back-out');
    window.setTimeout(() => {
      setIndex((i) => Math.max(i - 1, 0));
      setRevealed(false);
      setSwap('back-in');
      window.setTimeout(() => setSwap('idle'), 90);
    }, 120);
    void fetch('/api/review/vocab/back', { method: 'POST' }).catch(() => undefined);
  }, [index]);

  const counter = `کارت ${faNum(index + 1)} از ${faNum(deck.length)}`;

  /* keyboard: space flips · 1..4 rate (desktop a11y, the kana contract) */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done) return;
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        flip();
      } else if (['1', '2', '3', '4'].includes(e.key) && revealed) {
        const rating = (['again', 'hard', 'good', 'easy'] as const)[Number(e.key) - 1]!;
        void rate(rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flip, rate, revealed, done]);

  if (loadFailed) {
    return (
      <div className="rounded-xl border-2 border-error/40 bg-card p-6 text-center">
        <p className="text-body font-bold text-error">{fa.vocabReview.loadFailed}</p>
        <Link href="/" className="mt-4 inline-block text-small font-bold text-indigo underline">
          {fa.vocabReview.backHome}
        </Link>
      </div>
    );
  }

  if (deck.length === 0) {
    return (
      <div className="rounded-xl border-2 border-success/50 bg-card p-6 text-center">
        <p className="text-body font-bold text-success">{fa.vocabReview.writingDoneTitle}</p>
        <p className="mt-2 text-small text-ink-soft">{fa.vocabReview.leadShort}</p>
        <div className="mt-4 flex justify-center gap-3">
          <Link href="/review" className="text-small font-bold text-indigo underline">
            {fa.vocabReview.backToReview}
          </Link>
          <Link href="/" className="text-small font-bold text-indigo underline">
            {fa.vocabReview.backHome}
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-xl border-2 border-success/50 bg-card p-6 text-center" role="status">
        <p className="text-h3 font-black text-success">{fa.vocabReview.writingDoneTitle}</p>
        <p className="mt-2 text-small text-ink-soft">{fa.vocabReview.writingDoneBody}</p>
        {skipped > 0 ? (
          <p className="mt-1 text-caption text-ink-soft">{fa.vocabReview.doneSkippedNote(skipped)}</p>
        ) : null}
        <div className="mt-4 flex justify-center gap-3">
          <Link href="/review" className="text-small font-bold text-indigo underline">
            {fa.vocabReview.backToReview}
          </Link>
          <Link href="/" className="text-small font-bold text-indigo underline">
            {fa.vocabReview.backHome}
          </Link>
        </div>
      </div>
    );
  }

  if (!card) return null;

  const unresolvable = card.term === '' && card.meaningFa === '';

  /* the writing facet's stepper: units + local results, ONE grade at the end */
  const writingUnits = card.writingUnits?.map((u) => u.char) ?? [];

  return (
    <section className="flex flex-col gap-3" data-vocab-runner>
      {note ? (
        <div
          role="status"
          className="mx-auto flex w-fit items-center gap-2 rounded-xl border-2 border-indigo/40 bg-indigo-wash px-4 py-2 shadow-card"
        >
          <SkipForward aria-hidden className="size-4 text-indigo-deep" />
          <p className="text-small font-bold text-indigo-deep">{note}</p>
        </div>
      ) : null}

      <div className={embedded ? 'hidden' : 'flex flex-wrap items-center justify-between gap-2'} aria-live="polite">
        <p className="text-body font-bold text-ink">
          {counter}
          {!writingEnabled ? (
            <span className="ms-2 rounded-full border border-ink-faint/40 px-2.5 py-0.5 text-caption font-bold text-ink-soft">
              {fa.vocabReview.writingToggleOff}
            </span>
          ) : null}
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-wash px-3 py-1 text-caption font-bold text-indigo-deep">
            {fa.vocabReview.dueCount(dueCount)}
          </span>
          <button
            type="button"
            onClick={() => skip(false)}
            className="flex items-center gap-1.5 rounded-full border border-ink/30 px-3 py-1 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            title={fa.vocabReview.skipHint}
          >
            <SkipForward aria-hidden className="size-3.5" />
            {fa.vocabReview.skip}
          </button>
        </div>
      </div>

      <div style={{ perspective: '1200px' }} className="mx-auto w-full max-w-md">
        <div
          data-vocab-card
          data-flipped={revealed}
          data-swap={swap}
          role="button"
          tabIndex={0}
          aria-label={fa.vocabReview.revealHint}
          onClick={() => {
            if (card.facet === 'writing' && !revealed) return; // the writing front is the stepper's own surface
            flip();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (card.facet === 'writing' && !revealed) return;
              flip();
            }
          }}
          className="relative min-h-[26rem] w-full cursor-pointer rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card transition-transform"
          style={{
            transform: `rotateY(${revealed ? 180 : 0}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* ——— FRONT (the facet's question ONLY — the leak rule) ——— */}
          <div
            className="flex min-h-[22rem] flex-col items-center justify-center gap-4 text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-caption font-bold text-indigo-deep">{FACET_LABEL[card.facet]}</p>

            {card.facet === 'recognition' ? (
              <>
                <JaBlock className="text-title font-black">{card.term}</JaBlock>
                <p className="text-caption text-ink-soft">{fa.vocabReview.revealHint}</p>
              </>
            ) : null}

            {card.facet === 'listening' ? (
              <>
                <p className="text-lead font-bold text-ink">{fa.vocabReview.listenPrompt}</p>
                {card.audio ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      void play(card.audio);
                    }}
                    className="flex size-16 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                    aria-label={fa.vocabReview.playSound}
                  >
                    <Play aria-hidden className="size-7" />
                  </button>
                ) : (
                  <p className="text-small text-ink-soft">{fa.vocabReview.audioMissing}</p>
                )}
              </>
            ) : null}

            {card.facet === 'active-recall' ? (
              <>
                <p className="text-caption text-ink-soft">{fa.vocabReview.meaningPrompt}</p>
                <p className="text-h2 font-black text-ink">{card.meaningFa}</p>
              </>
            ) : null}

            {card.facet === 'contextual' && card.cloze ? (
              <>
                <p className="text-caption text-ink-soft">{fa.vocabReview.clozePrompt}</p>
                <JaBlock className="text-lead font-bold">{card.cloze.blanked}</JaBlock>
              </>
            ) : null}
            {card.facet === 'contextual' && !card.cloze ? (
              <p className="text-small text-ink-soft">{fa.vocabReview.unknownWordNote}</p>
            ) : null}

            {card.facet === 'writing' && writingUnits.length > 0 ? (
              <div className="w-full" onClick={(e) => e.stopPropagation()}>
                <p className="mb-2 text-caption text-ink-soft">{fa.vocabReview.writingPrompt}</p>
                <VocabWritingPad units={writingUnits} onDone={(results) => setWritingResults(results)} />
                {writingResults ? (
                  <div className="mt-3 rounded-lg border border-success/40 bg-indigo-wash/30 p-3 text-caption">
                    <p className="font-bold text-success">{fa.vocabReview.writingSummary}</p>
                    <ul className="mt-1 flex flex-wrap justify-center gap-2">
                      {writingResults.map((r, i) => (
                        <li
                          key={`${r.character}-${i}`}
                          className={`rounded-full border px-2 py-0.5 ${r.verdict === 'pass' ? 'border-success/50 text-success' : 'border-amber-600/50 text-amber-700'}`}
                        >
                          {r.character} —{' '}
                          {r.verdict === 'pass' ? fa.vocabReview.writingCharOk : fa.vocabReview.writingCharMiss}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-ink-soft">{fa.vocabReview.revealHint}</p>
                  </div>
                ) : null}
              </div>
            ) : null}
            {card.facet === 'writing' && writingUnits.length === 0 ? (
              <p className="text-small text-ink-soft">{fa.vocabReview.writingDataMissing}</p>
            ) : null}
          </div>

          {/* ——— BACK (§3: the full dossier, answer first) ——— */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-paper p-5 text-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <JaBlock className="text-h2 font-black text-indigo">{card.term}</JaBlock>
            <p className="text-lead font-bold text-ink">{card.meaningFa}</p>
            <p className="text-body text-ink-soft" dir="ltr" lang="ja">
              {card.readingKana} · {card.romaji}
            </p>
            {card.audio ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  void play(card.audio);
                }}
                className="flex size-11 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
                aria-label={fa.vocabReview.playWord(card.term)}
              >
                <Volume2 aria-hidden className="size-5" />
              </button>
            ) : null}
            {card.noteFa ? (
              <p className="rounded-lg border border-ink-faint/20 bg-card p-2 text-caption leading-snug text-ink-soft">
                <span className="font-bold text-indigo-deep">{fa.vocabReview.noteSection}: </span>
                {card.noteFa}
              </p>
            ) : null}
            {card.examples.length > 0 ? (
              <div className="flex flex-col gap-0.5 rounded-lg border border-ink-faint/20 bg-card p-2">
                <p className="text-caption font-bold text-indigo-deep">{fa.vocabReview.examplesSection}</p>
                {card.examples.map((ex, i) => (
                  <div key={`${ex.ja}-${i}`} className="flex flex-col">
                    <JaBlock className="text-small font-bold text-ink">{ex.ja}</JaBlock>
                    <p className="text-caption text-ink-soft">{ex.fa}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {nextDue ? <p className="text-caption text-ink-faint">مرور بعدی: {nextDue}</p> : null}
          </div>
        </div>
      </div>

      {error ? <p className="text-center text-small font-bold text-error">{error}</p> : null}

      {/* the four buttons (§4) — real FSRS intervals + gray `!` tooltip hints */}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {(
          [
            { value: 'again', label: fa.vocabReview.again, tone: 'border-error/60 text-error hover:bg-error/10' },
            {
              value: 'hard',
              label: fa.vocabReview.hard,
              tone: 'border-amber-600/60 text-amber-700 hover:bg-amber-100',
            },
            {
              value: 'good',
              label: fa.vocabReview.good,
              tone: 'border-indigo/60 text-indigo-deep hover:bg-indigo-wash',
            },
            { value: 'easy', label: fa.vocabReview.easy, tone: 'border-success/60 text-success hover:bg-success/10' },
          ] as const
        ).map((b) => (
          <button
            key={b.value}
            type="button"
            disabled={!revealed || submitting || unresolvable}
            onClick={() => void rate(b.value as Rating)}
            title={fa.vocabReview[`${b.value}Hint` as 'againHint']}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl border-2 bg-paper px-2 py-2 text-body font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${b.tone}`}
          >
            <span>{b.label}</span>
          </button>
        ))}
      </div>

      {/* prev/next strip (the kana hand gestures' button equivalents) — the
          Review-All embedded mode hides it: the mixed session is one-way. */}
      {!embedded ? (
        <div className="flex items-center justify-between text-caption">
          <button
            type="button"
            onClick={back}
            disabled={index === 0}
            className="font-bold text-ink-soft disabled:opacity-30"
          >
            ← کارت قبلی
          </button>
          <span className="text-ink-faint">{fa.vocabReview.gestureHint}</span>
          <button
            type="button"
            onClick={() => skip(true)}
            disabled={remaining <= 1}
            className="font-bold text-ink-soft disabled:opacity-30"
          >
            کارت بعدی →
          </button>
        </div>
      ) : null}
    </section>
  );
}
