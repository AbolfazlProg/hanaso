'use client';
/**
 * ReviewRunner — the LEGACY FSRS surface on THE SHARED CARD ENGINE.
 *
 * ROOT-FIX §6 (Issue #247, 2026-12-10): the legacy deck's cards used to run
 * on a private, primitive island — a plain bordered box, wrapped rating
 * buttons without FSRS intervals, no flip stage, no drag hand, no session
 * frame — so Review All (which embeds this runner for its legacy entries)
 * looked like «a second, uglier review experience». The mission's law: Review
 * All is ONE experience; no simplified renderer survives.
 *
 * This rebuild moves the legacy surface onto the SAME components the kana and
 * vocab runners ride (components/review-card/*): the card engine (3D flip,
 * slide swap, drag hand, flip locks), the shell (fixed box, one scroll per
 * face), the rating system (real FSRS intervals under the four buttons), the
 * session frame (small counter + skip note + done screen). Only the CONTENT
 * differs — each legacy kind renders its honest template front/back
 * (modules/fsrs/review-contract.ts):
 *
 *   w        front: the term            → back: meaning + reading + audio
 *   s        front: the word's audio    → back: the word + pronunciation
 *   w-p      front: the Persian meaning → back: the term + reading
 *   s-line   front: the sentence        → back: the line's translation
 *   gr       front: the pattern          → back: the function
 *   chrk     front: the expression       → back: the function + reading
 *   kn       front: the glyph            → back: the sound (romaji) + audio
 *   kj-rec   front: the glyph            → back: meaning + readings + anchors
 *   kj-wri   front: the meaning+readings→ back: the glyph + stroke count
 *
 * The API calls are unchanged: POST /api/review (idempotent on
 * clientReviewId) with the same ratings; a skip is an honest local no-op.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { ArrowLeft, Ear, Volume2 } from 'lucide-react';

import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { WordPronunciation } from '@/components/curriculum/word-pronunciation';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import { faNum, ReviewCardShell, useCardEngine, type Rating } from '@/components/review-card/card-engine';
import { RatingButtons } from '@/components/review-card/rating-buttons';
import { DoneScreen, EmptyQueue, LoadFailed, SessionHeader } from '@/components/review-card/session-frame';
import type { ResolvedReviewCard } from '@/modules/fsrs/item-registry';

export type ReviewCard = ResolvedReviewCard;

/* the audio hook (the kana pattern — one element, restart-safe) */
function useLegacyAudio() {
  const play = useCallback((src: { opus: string; m4a: string } | null | undefined) => {
    if (!src) return;
    const el = getCachedAudio(src.opus);
    if (!el) return;
    try {
      el.playbackRate = 1;
      el.preservesPitch = true;
      el.currentTime = 0;
      const p = el.play();
      if (p && typeof p.then === 'function') p.catch(() => reportPlaybackError(el.src));
    } catch {
      reportPlaybackError(src.opus);
    }
  }, []);
  return play;
}

/** The legacy size ladder — one law with the vocab runner's proportions. */
function legacyTermSizeClass(term: string): string {
  const len = [...term].length;
  if (len <= 2) return 'text-[44px] sm:text-[56px]';
  if (len <= 4) return 'text-[36px] sm:text-[44px]';
  if (len <= 6) return 'text-[30px] sm:text-[36px]';
  return 'text-[24px] sm:text-[28px]';
}

export function ReviewRunner({
  cards,
  loadFailed,
  embedded = false,
  initialRevealed = false,
  onAdvance,
  onBack,
  kanjiContext,
}: {
  cards: ReviewCard[];
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — exactly ONE card, only the
   *  card-face + grade buttons; after an applied rating or a skip the MIXED
   *  session decides the next card (onAdvance), never this runner. */
  loadFailed: boolean;
  embedded?: boolean;
  /** REVIEW-WRITING §3: the pinned face for the current card (refresh). */
  initialRevealed?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
  /** WRITING-UX-RESTORE §3: EMBEDDED rewind — the unified runner plays the
   *  previous-card animation and moves the ONE session's pointer. */
  onBack?: () => void;
  /** KANJI-SRS (owner mission 2026-12-14): when set, the rendered card is a
   *  KANJI review item (the kj face payload) and the rating routes to the
   *  KANJI engine — the kanji's ONE card + the served method. Without it the
   *  legacy store submit path applies. */
  kanjiContext?: { kanjiId: string; mode: 'recognition' | 'writing' };
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  const kanjiRef = useRef(kanjiContext);
  kanjiRef.current = kanjiContext;
  // the deck IS the server session's order — NO client shuffle.
  const [deck, setDeck] = useState(() => [...cards]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextDue, setNextDue] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const play = useLegacyAudio();

  const skipRef = useRef<(fromGesture?: boolean) => void>(() => undefined);
  const backRef = useRef<() => void>(() => undefined);

  /* THE SHARED ENGINE — identical motion to the kana/vocab runners. */
  const engine = useCardEngine<ReviewCard>({
    deck,
    done,
    initialRevealed,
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
        // uuidv7 via crypto (the API idempotency key — one review = one id)
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        /* KANJI-SRS: the rendered card is a kanji review item — the rating
         * routes to the KANJI engine (the kanji's ONE card + the served
         * method); FSRS receives exactly one answer. */
        const kanji = kanjiRef.current;
        const res = kanji
          ? await fetch('/api/review/kanji', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({
                kanjiId: kanji.kanjiId,
                mode: kanji.mode,
                rating,
                clientReviewId: id,
              }),
            })
          : await fetch('/api/review', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ reviews: [{ itemId: card.itemId, rating, clientReviewId: id }] }),
            });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: { results?: { dueAfter?: string; outcome?: string }[]; dueAfter?: string };
        };
        if (!res.ok || !json.ok) {
          setError(fa.review.submitFailed);
          return;
        }
        const due = kanji ? json.data?.dueAfter : json.data?.results?.[0]?.dueAfter;
        setNextDue(due ?? null);
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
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
        setError(fa.review.submitFailed);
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
      engine.showSkipNote(fa.review.skipNote);
      if (embeddedRef.current) {
        onAdvanceRef.current?.('skipped');
        if (fromGesture) engine.resetDrag();
        return;
      }
      /* SKIP RE-QUEUE (owner mission §5): the skipped card moves to the END of
       * THIS deck and is served again before the session can end — never
       * graded, never dropped (the standalone legacy deck has no pinned
       * session; the card also stays due server-side). */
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
      engine.setIndex((i) => Math.max(i - 1, 0));
      setSkipped((n) => Math.max(n - 1, 0));
    });
  }, [submitting, flipLock, index, engine]);

  skipRef.current = skip;
  backRef.current = back;

  /** Keyboard: Space/Enter reveals; 1-4 rate (the shared contract). */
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
  if (done) return <DoneScreen skipped={skipped} />;
  if (!card) return null;

  const counter = `کارت ${faNum(index + 1)} از ${faNum(deck.length)}`;

  /* ---------------- the FRONT — each kind's honest question ---------------- */
  const front = (
    <>
      {/* UX-AUDIT #134: an unresolvable card is HONESTLY inert — the learner
          sees why, and the rating keys never appear (rating an invisible card
          pollutes the schedule). Skip is the only action. */}
      {card.unknown ? (
        <div className="flex flex-col items-center gap-3 py-4" data-unknown-card>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.review.unknownCard}</p>
          <p className="text-caption text-ink-faint">{fa.review.unknownCardNote}</p>
        </div>
      ) : card.kind === 'kj-wri' ? (
        /* KANJI-TWO-PHASE §۳ — kj-wri FRONT is the meaning + readings (the
         * recall target is the CHARACTER + its stroke order). */
        <div className="flex flex-col items-center gap-2" data-kanji-writing-front>
          <p className="text-lead font-bold text-ink">{card.meaningFa}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-small text-ink-soft" dir="ltr" lang="ja">
            {card.on && card.on.length > 0 ? (
              <span>
                <span className="text-ink-faint">音 </span>
                {card.on.join('・')}
              </span>
            ) : null}
            {card.kun && card.kun.length > 0 ? (
              <span>
                <span className="text-ink-faint">訓 </span>
                {card.kun.join('・')}
              </span>
            ) : null}
          </div>
        </div>
      ) : card.kind === 's' && card.audio ? (
        /* the 's' template: recall FROM SOUND — the front is the audio, the
         * word itself is the answer (the leak law). */
        <div className="flex flex-col items-center gap-3" data-no-flip>
          <button
            type="button"
            onClick={() => play(card.audio)}
            className="flex size-20 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep shadow-inner transition-all hover:scale-105 hover:bg-indigo hover:text-paper active:scale-95"
            aria-label={fa.review.playSound}
            data-legacy-front="audio"
          >
            <Volume2 aria-hidden className="size-9" />
          </button>
          <p className="text-small text-ink-soft">صدا را گوش کن و واژه‌اش را به یاد بیاور.</p>
        </div>
      ) : card.glyph ? (
        /* kn / kn-disc / kj-rec — the glyph IS the question (hear its sound). */
        <JaBlock className="text-hero-ja font-black" data-legacy-front="glyph">
          {card.glyph}
        </JaBlock>
      ) : card.term ? (
        /* w / w-p / gr / chrk / s-line — the template's front: the term (or
         * the Persian meaning for the production direction w-p). The old
         * island showed the meaning too — a leak the shared rebuild fixes. */
        card.kind === 'w-p' ? (
          <p className="max-w-sm text-h2 font-black leading-relaxed text-ink" data-legacy-front="meaning" dir="rtl">
            {card.meaningFa}
          </p>
        ) : (
          <JaBlock
            className={`${legacyTermSizeClass(card.term)} max-w-full font-black leading-tight break-words`}
            data-legacy-front="term"
          >
            {/* the learner-aware ruby law rides the untaught kanji; inspecting
                would spoil the recall so there is no tap affordance here */}
            <SmartJaText tokens={[{ surface: card.term, reading: card.readingKana }]} inspect={false} />
          </JaBlock>
        )
      ) : null}

      {/* the reveal stays an explicit affordance (the flip is also tap/gesture) */}
      {!card.unknown ? (
        <button
          type="button"
          onClick={engine.reveal}
          className="mt-1 flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper shadow-sm transition-colors hover:bg-indigo-deep active:scale-[0.98]"
          data-reveal-button
        >
          {fa.review.revealHint}
          <ArrowLeft aria-hidden className="size-4" />
        </button>
      ) : null}
    </>
  );

  /* ---------------- the BACK — each kind's honest answer ---------------- */
  const backContent = (
    <>
      {/* identity strip — survives the flip */}
      <p className="text-caption font-bold text-indigo-deep">{fa.review.cardOf}</p>

      {/* THE ANSWER: the biggest row on the back */}
      {card.unknown ? null : card.kind === 'kj-wri' ? (
        <div className="flex flex-col items-center gap-2" data-kanji-writing-reveal>
          <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
          <p className="text-small text-ink-soft">
            {faNum(card.strokeCount ?? 0)} ضرب — {fa.review.kanjiStrokeNote}
          </p>
        </div>
      ) : card.kind === 'kj-rec' ? (
        <div className="flex flex-col items-center gap-2" data-kanji-reveal>
          <p className="text-lead font-bold text-ink">{card.meaningFa}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-small text-ink-soft" dir="ltr" lang="ja">
            {card.on && card.on.length > 0 ? (
              <span>
                <span className="text-ink-faint">音 </span>
                {card.on.join('・')}
              </span>
            ) : null}
            {card.kun && card.kun.length > 0 ? (
              <span>
                <span className="text-ink-faint">訓 </span>
                {card.kun.join('・')}
              </span>
            ) : null}
            {card.strokeCount ? <span className="text-ink-faint">{faNum(card.strokeCount)} ضرب</span> : null}
          </div>
          {card.anchorWords && card.anchorWords.length > 0 ? (
            <ul className="flex flex-col items-center gap-1 pt-1" dir="ltr" lang="ja">
              {card.anchorWords.slice(0, 3).map((a) => (
                <li key={a.term} className="text-small text-ink-soft">
                  <span className="font-bold text-ink">
                    <SmartJaText tokens={[{ surface: a.term, reading: a.readingKana }]} />
                  </span>
                  <span className="text-ink-faint"> · </span>
                  {a.meaningFa}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : card.glyph ? (
        /* kn / kn-disc — the reveal is the SOUND */
        <div className="flex flex-col items-center gap-1">
          <p className="text-lead font-bold text-ink" dir="ltr">
            {card.romaji}
          </p>
          {card.audio ? (
            <button
              type="button"
              onClick={() => play(card.audio)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
              aria-label={fa.review.playSound}
            >
              <Volume2 aria-hidden className="size-5" />
            </button>
          ) : null}
        </div>
      ) : (
        <div className="flex w-full flex-col items-center gap-1">
          {card.kind === 'w-p' || card.kind === 's' ? (
            /* production / from-sound — the WORD is the answer */
            <JaBlock
              className={`${legacyTermSizeClass(card.term ?? '')} font-black leading-none break-words`}
              data-legacy-back="term"
            >
              <SmartJaText tokens={[{ surface: card.term ?? '', reading: card.readingKana }]} />
            </JaBlock>
          ) : null}
          <p className="text-lead font-bold text-indigo-deep" dir="rtl">
            {card.meaningFa}
          </p>
          {/* the shared derived pronunciation (reading · romaji + آوانویسی) */}
          {card.readingKana && card.kind !== 's-line' && card.kind !== 'gr' ? (
            card.romaji ? (
              <WordPronunciation
                className="mt-0.5"
                readingKana={card.readingKana}
                romaji={card.romaji}
                translitFa={card.translitFa}
              />
            ) : (
              <p className="text-small text-ink-soft" dir="ltr" lang="ja">
                {card.readingKana}
              </p>
            )
          ) : null}
          {card.audio ? (
            <button
              type="button"
              onClick={() => play(card.audio)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-indigo bg-indigo-wash text-indigo-deep transition-colors hover:bg-indigo hover:text-paper"
              aria-label={fa.review.playSound}
              data-legacy-back="audio"
            >
              <Ear aria-hidden className="size-5" />
            </button>
          ) : null}
        </div>
      )}

      {card.note ? (
        <p className="text-small text-ink-soft" dir="rtl">
          {card.note}
        </p>
      ) : null}
    </>
  );

  return (
    <section className="relative flex min-h-[calc(100dvh-10.5rem)] flex-col gap-3" data-legacy-runner>
      <SessionHeader counter={counter} hidden={embedded} />

      {/* ============ THE FLASHCARD — the SHARED card shell ============ */}
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-x-clip">
        <ReviewCardShell engine={engine} surface="legacy" front={front} back={backContent} />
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
