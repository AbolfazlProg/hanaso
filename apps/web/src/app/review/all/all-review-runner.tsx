'use client';
/**
 * AllReviewRunner — ROOT-FIX mission §۶ (2026-12-08): the ONE loop over the
 * mixed Review-All queue.
 *
 * The mixed session's pointer is the single source of truth: every entry is
 * rendered by its OWN surface's runner in EMBEDDED mode (kana →
 * KanaReviewRunner, vocab → VocabReviewRunner, legacy → ReviewRunner), so
 * each card keeps its full real experience (canvas writing, recorder, drag)
 * without any duplicated card faces. After an applied rating or a skip the
 * embedded runner hands control back here; this component then:
 *   1. POSTs {action:'advance'} so the SERVER pointer moves with the client
 *      (a failed POST never blocks the learner — the pinned session
 *      reconciles with the live queue on the next load anyway);
 *   2. steps the local index — the counter «کارت X از Y» reads THIS merged
 *      queue (the same data the hub's total counts), so it can no longer
 *      drift from the real page (the §۴ counter bug).
 *
 * A refresh re-lands on the server's pinned position (page passes
 * initialIndex) — an unanswered card is never consumed, and a re-serve of an
 * already-graded card is impossible: entries behind the pointer stay behind.
 */
import { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { fa } from '@/messages/fa';
import { SessionHeader } from '@/components/review-card/session-frame';
import { KanaReviewRunner } from '@/app/review/kana/kana-review-runner';
import { VocabReviewRunner } from '@/app/review/vocab/vocab-review-runner';
import { ReviewRunner } from '@/app/review/review-runner';
import type { KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import type { VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import type { ResolvedReviewCard } from '@/modules/fsrs/item-registry';
import type { ReviewAllKind } from '@/modules/review/all-queue';
import type { ReviewCategory } from '@/modules/review/unified-queue';

/** One resolved mixed entry (the page resolves the ref → real card). */
export interface AllRunnerEntry {
  kind: ReviewAllKind;
  refKey: string;
  kanaCard?: KanaSrsReviewCard;
  vocabCard?: VocabSrsReviewCard;
  legacyCard?: ResolvedReviewCard;
  /** WRITING-UX §7: the learner's kanji-display choice rides the entry so
   *  the embedded vocab runner's fronts match /review/vocab exactly. */
  vocabKanjiDisplay?: boolean;
}

export function AllReviewRunner({
  entries,
  loadFailed,
  initialIndex = 0,
  primaryOrder,
  primaryTotal,
  absoluteIndices,
  filter = 'all',
  initialRevealed = false,
  canReveal = true,
}: {
  entries: AllRunnerEntry[];
  loadFailed: boolean;
  /** The server-pinned session position (refresh resumes the same card). */
  initialIndex?: number;
  /** R4 (2026-12-10): the PRIMARY item ordinal of each entry (one per kana /
   *  word / legacy card) and the distinct-item total. The counter shows
   *  «کارت N از M» over PRIMARY items, never over method slots. */
  primaryOrder?: number[];
  primaryTotal?: number;
  /** REVIEW-WRITING §3: each entry's ABSOLUTE index in the ONE session queue.
   *  A filtered view rates an entry several slots ahead of the master pointer;
   *  `advanceTo` moves the master pointer past it without consuming the
   *  other-category cards in between. */
  absoluteIndices?: number[];
  /** The category predicate this view applies (pure — no own scheduler). */
  filter?: ReviewCategory | 'all';
  /** The pinned reveal state for the FIRST (current) card only. */
  initialRevealed?: boolean;
  /** REVIEW-WRITING §3 (reveal attribution): true only when this view's first
   *  entry IS the master pointer's current card. A filtered view whose first
   *  card is not the master current must not persist a reveal (it belongs to a
   *  different card) nor apply the pinned `initialRevealed` to its own card. */
  canReveal?: boolean;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [advanceErr, setAdvanceErr] = useState(false);

  const entry = entries[index];

  const advance = useCallback(async () => {
    // 1) the server pointer follows (best-effort — reconcile repairs drift).
    //    A filtered view moves PAST the rated entry's absolute index so the
    //    other-category cards in between stay due (never consumed by the filter).
    try {
      const absolute = absoluteIndices?.[index];
      await fetch('/api/review/all', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(absolute === undefined ? { action: 'advance' } : { action: 'advanceTo', index: absolute }),
      });
      setAdvanceErr(false);
    } catch {
      setAdvanceErr(true);
    }
    // 2) the local step (the counter reads the merged queue)
    setIndex((i) => i + 1);
  }, [absoluteIndices, index]);

  /** REVIEW-WRITING §3 — the unified session's reveal heartbeat: an embedded
   *  runner's flip is persisted HERE (the ONE pinned session's `revealed`),
   *  never on a per-category session. Best-effort: reconcile repairs drift. */
  const reveal = useCallback(
    async (isRevealed: boolean) => {
      // the ONE session's `revealed` is attributed to the MASTER current card:
      // a filtered view that starts past it is showing a different card.
      if (!canReveal) return;
      try {
        await fetch('/api/review/all', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'reveal', revealed: isRevealed }),
        });
      } catch {
        /* best-effort — reconcile repairs */
      }
    },
    [canReveal],
  );

  const done = entries.length === 0 || index >= entries.length;

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-2xl border-2 border-error/40 bg-card p-6 text-center">
        <p className="text-body font-bold text-error">{fa.kanaReview.loadFailed}</p>
        <Link href="/review" className="mt-4 inline-block text-small font-bold text-indigo underline">
          {fa.vocabReview.backToReview}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-2xl border-2 border-success/50 bg-card p-8 text-center">
        <p className="text-h3 font-black text-success">{fa.reviewHub.reviewAllEmpty}</p>
        <p className="text-small text-ink-soft">{fa.vocabReview.writingDoneBody}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/review"
            className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
          >
            {fa.vocabReview.backToReview}
          </Link>
          <Link
            href="/"
            className="flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.kanaReview.backHome}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!entry) return null;

  const kindLabel =
    entry.kind === 'kana'
      ? fa.vocabReview.kindKana
      : entry.kind === 'vocab'
        ? fa.vocabReview.kindVocab
        : fa.vocabReview.kindLegacy;

  /** The view's filter badge — the ONLY difference between the three views. */
  const categoryLabel = (c: ReviewCategory | 'all'): string =>
    c === 'kana'
      ? fa.vocabReview.kindKana
      : c === 'vocab'
        ? fa.vocabReview.kindVocab
        : c === 'kanji'
          ? 'کانجی'
          : c === 'grammar'
            ? 'گرامر'
            : c === 'phrases'
              ? 'عبارت'
              : fa.vocabReview.kindLegacy;

  return (
    <section className="grid min-h-0 grid-rows-[auto_1fr_auto] gap-2" data-all-runner>
      {/* ROOT-FIX §5 + owner mission 2026-12-11 — the mixed session uses the
          SAME compact corner counter as every other review surface, plus a
          tiny deck tag (functional in a mixed queue). No title, no skip
          button: the card owns the space and skipping is a swipe. */}
      <SessionHeader
        counter={fa.vocabReview.counter((primaryOrder?.[index] ?? index + 1) - 1, primaryTotal ?? entries.length)}
        extraBadge={filter === 'all' ? kindLabel : categoryLabel(filter)}
      />

      {advanceErr ? (
        <p className="text-center text-caption text-amber-700" role="status">
          وضعیت سرور با تأخیر هم‌گام می‌شود — نگران نباش، پاسخ تو ثبت شده است.
        </p>
      ) : null}

      {/* the card — rendered by its OWN surface's runner in embedded mode */}
      {entry.kind === 'kana' && entry.kanaCard ? (
        <KanaReviewRunner
          key={entry.refKey}
          cards={[entry.kanaCard]}
          loadFailed={false}
          embedded
          initialRevealed={index === 0 && canReveal ? initialRevealed : false}
          onAdvance={() => void advance()}
          onReveal={(r) => void reveal(r)}
        />
      ) : null}
      {entry.kind === 'vocab' && entry.vocabCard ? (
        <VocabReviewRunner
          key={entry.refKey}
          cards={[entry.vocabCard]}
          loadFailed={false}
          kanjiDisplayEnabled={entry.vocabKanjiDisplay ?? true}
          embedded
          initialRevealed={index === 0 && canReveal ? initialRevealed : false}
          onAdvance={() => void advance()}
          onReveal={(r) => void reveal(r)}
        />
      ) : null}
      {entry.kind === 'legacy' && entry.legacyCard ? (
        <ReviewRunner
          key={entry.refKey}
          cards={[entry.legacyCard]}
          loadFailed={false}
          embedded
          initialRevealed={index === 0 && canReveal ? initialRevealed : false}
          onAdvance={() => void advance()}
        />
      ) : null}
      {/* an unresolvable entry is an honest skip-only card (never a fake card):
          the underlying content vanished from the registry while the schedule
          row survived — the learner sees why and moves on. */}
      {!entry.kanaCard && !entry.vocabCard && !entry.legacyCard ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-ink-faint/50 bg-card p-6 text-center">
          <p className="text-small text-ink-soft">{fa.review.unknownCard}</p>
          <p className="text-caption text-ink-faint">{fa.review.unknownCardNote}</p>
          <button
            type="button"
            onClick={() => void advance()}
            className="rounded-full border border-ink/30 px-4 py-1.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
          >
            {fa.vocabReview.skip}
          </button>
        </div>
      ) : null}
    </section>
  );
}
