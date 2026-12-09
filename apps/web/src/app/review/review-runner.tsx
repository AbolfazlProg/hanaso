'use client';
/**
 * ReviewRunner — Part-2 ج: the client island of the /review page.
 *
 * One card at a time: the learner recalls from the FRONT (glyph for kn cards,
 * meaning for word cards), reveals, then rates the retrieval honestly —
 * again/hard/good/easy map 1:1 to the FSRS grades the submission API expects.
 * Ratings are SCHEDULING DATA (they move the next due date), never a score:
 * the UI shows no points, no percentages, no rank — only the remaining count.
 */
import { useCallback, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Ear, Loader2, Volume2 } from 'lucide-react';
import { fa } from '@/messages/fa';
import { JaBlock } from '@/components/patterns/ja-block';
import { SmartJaText, SmartMixedFaJaText } from '@/components/patterns/smart-ja-text';
import { WordPronunciation } from '@/components/curriculum/word-pronunciation';
import { getCachedAudio, reportPlaybackError } from '@/modules/audio/client-cache';
import type { ResolvedReviewCard } from '@/modules/fsrs/item-registry';

export type ReviewCard = ResolvedReviewCard;

type Phase = 'recall' | 'revealed' | 'done';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

export function ReviewRunner({
  cards,
  dueCount,
  loadFailed,
  embedded = false,
  onAdvance,
}: {
  cards: ReviewCard[];
  /** optional — ROOT-FIX §5: the session header no longer shows a due chip;
   * the counter line falls back to the deck length when absent. */
  dueCount?: number;
  loadFailed: boolean;
  /** ROOT-FIX §۶ (Review All): EMBEDDED MODE — one card, no chrome; the
   *  mixed session owns the pointer (onAdvance hands control back). */
  embedded?: boolean;
  onAdvance?: (outcome: 'rated' | 'skipped') => void;
}) {
  const onAdvanceRef = useRef(onAdvance);
  onAdvanceRef.current = onAdvance;
  const embeddedRef = useRef(embedded);
  embeddedRef.current = embedded;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('recall');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Items the learner chose to skip (stay due — an honest no-op). */
  const [skipped, setSkipped] = useState(0);

  const card = cards[index];
  const remaining = useMemo(() => Math.max(cards.length - index, 0), [cards.length, index]);

  const play = useCallback((audio: { opus: string; m4a: string } | null | undefined) => {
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

  const rate = useCallback(
    async (rating: 'again' | 'hard' | 'good' | 'easy') => {
      if (!card || submitting || card.unknown) return;
      setSubmitting(true);
      setError(null);
      try {
        // uuidv7 via crypto (the API idempotency key — one review = one id)
        const id =
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
        const res = await fetch('/api/review', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ reviews: [{ itemId: card.itemId, rating, clientReviewId: id }] }),
        });
        const json = (await res.json()) as { ok?: boolean; data?: { applied?: number } };
        if (!res.ok || !json.ok) {
          setError(fa.review.submitFailed);
          return;
        }
        /* ROOT-FIX §۶: the mixed session's pointer is the one that moves. */
        if (embeddedRef.current) {
          onAdvanceRef.current?.('rated');
          return;
        }
        if (index + 1 >= cards.length) setPhase('done');
        else {
          setIndex((i) => i + 1);
          setPhase('recall');
        }
      } catch {
        setError(fa.review.submitFailed);
      } finally {
        setSubmitting(false);
      }
    },
    [card, cards.length, index, submitting],
  );

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-md border border-error bg-card p-5 text-body text-ink">
        {fa.review.loadFailed}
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
        <p className="text-h3 font-black text-success">{fa.review.doneTitle}</p>
        <p className="text-body text-ink-soft">
          {fa.review.doneBody}
          {skipped > 0 ? ` (${faNum(skipped)} ${fa.review.skip})` : ''}
        </p>
        <Link
          href="/"
          className="mx-auto flex h-12 w-fit items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
        >
          {fa.review.backHome}
          {/* ENGINE-NEXTGEN W-A: a RETURN home points RIGHT (→) — the app-wide
           * back-link convention; forward CTAs keep ArrowLeft. */}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    );
  }

  if (!card) return null;
  const total = dueCount ?? cards.length;
  const progressLine = `${faNum(total - remaining + 1)} / ${faNum(total)}`;

  return (
    <section className="flex flex-col gap-5">
      {!embedded ? (
        <p className="text-caption text-ink-soft" aria-live="polite">
          {fa.review.dueCount(total)} — {progressLine}
        </p>
      ) : null}

      <article className="flex flex-col items-center gap-4 rounded-md border-2 border-indigo bg-card p-6 text-center">
        {card.unknown ? (
          /*
           * UX-AUDIT #134: an unresolvable card is HONESTLY inert — the
           * learner sees why, and the rating keys never appear (rating an
           * invisible card pollutes the schedule). Skip is the only action.
           */
          <div className="flex flex-col items-center gap-3 py-4" data-unknown-card>
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.review.unknownCard}</p>
            <p className="text-caption text-ink-faint">{fa.review.unknownCardNote}</p>
          </div>
        ) : card.kind === 'kj-wri' ? (
          /* KANJI-TWO-PHASE §۳ — kj-wri FRONT is the meaning + readings (the
           * recall target is the CHARACTER + its stroke order — revealed after
           * the attempt; the glyph is never shown up front). */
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
        ) : card.glyph ? (
          <>
            {/* ENGINE-NEXTGEN W-B: two font-size utilities collided on this
               element (h1 vs hero-ja — cascade-dependent winner) — the hero
               token alone IS the intended kana-glyph review size. */}
            <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
            {card.audio ? (
              <button
                type="button"
                onClick={() => play(card.audio)}
                className="flex items-center gap-1.5 text-small text-ai underline underline-offset-4"
              >
                <Ear aria-hidden className="size-4" />
                {fa.review.playSound}
              </button>
            ) : null}
          </>
        ) : card.term ? (
          <>
            {/* SMART-RUBY §۲ — the Memory Station front rides the learner-aware
                law: the reading rides above an untaught kanji and HIDES once
                the kanji + that reading are taught to THIS learner (the front
                stays a honest recall target; the reveal shows it regardless).
                No tap affordance here — inspecting would spoil the recall. */}
            <JaBlock className="text-h2 font-black">
              <SmartJaText tokens={[{ surface: card.term, reading: card.readingKana }]} inspect={false} />
            </JaBlock>
            <p className="text-lead font-bold text-ink">{card.meaningFa}</p>
            {/* ENGINE-NEXTGEN W-D: word cards carry the SAME derived dual
             * pronunciation the teaching card shows — the ONE shared component
             * (reading · romaji + آوانویسی). Cards without romaji (expression
             * cards) keep the plain reading. */}
            {card.readingKana ? (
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
                className="flex items-center gap-1.5 text-small text-ai underline underline-offset-4"
              >
                <Volume2 aria-hidden className="size-4" />
                {fa.review.playSound}
              </button>
            ) : null}
          </>
        ) : null}

        {card.note ? (
          <p className="text-small text-ink-soft">
            <SmartMixedFaJaText text={card.note} />
          </p>
        ) : null}

        {phase === 'recall' && !card.unknown ? (
          <button
            type="button"
            onClick={() => setPhase('revealed')}
            className="mt-2 flex h-12 w-fit items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.review.revealHint}
            <ArrowLeft aria-hidden className="size-4" />
          </button>
        ) : null}

        {/*
         * KANJI-TWO-PHASE §۳ — the kanji reveal: meaning + readings (on/kun)
         * + stroke count + the anchor words the kanji rides inside. kj-wri
         * cards run the same reveal in reverse (meaning is the front — the
         * glyph + strokes ARE the recall target).
         */}
        {phase === 'revealed' && card.kind === 'kj-rec' ? (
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
        ) : null}

        {phase === 'revealed' && card.kind === 'kj-wri' ? (
          <div className="flex flex-col items-center gap-2" data-kanji-writing-reveal>
            <JaBlock className="text-hero-ja font-black">{card.glyph}</JaBlock>
            <p className="text-small text-ink-soft">
              {faNum(card.strokeCount ?? 0)} ضرب — {fa.review.kanjiStrokeNote}
            </p>
          </div>
        ) : null}

        {phase === 'revealed' && card.glyph && card.kind !== 'kj-rec' && card.kind !== 'kj-wri' ? (
          <p className="text-lead font-bold text-ink" dir="ltr">
            {card.romaji}
          </p>
        ) : null}

        {phase === 'revealed' && !card.unknown ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            {(
              [
                ['again', fa.review.again],
                ['hard', fa.review.hard],
                ['good', fa.review.good],
                ['easy', fa.review.easy],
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
          /* ROOT-FIX §۶: hand the pointer back to the mixed session. */
          if (embeddedRef.current) {
            onAdvanceRef.current?.('skipped');
            return;
          }
          if (index + 1 >= cards.length) setPhase('done');
          else {
            setIndex((i) => i + 1);
            setPhase('recall');
          }
        }}
        className="w-fit text-small text-ink-soft underline underline-offset-4"
      >
        {fa.review.skip}
      </button>
    </section>
  );
}
