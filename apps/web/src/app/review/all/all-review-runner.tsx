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
 *   1. POSTs the pointer move so the SERVER session follows the client (a
 *      failed POST never blocks the learner — the pinned session reconciles
 *      with the live queue on the next load anyway);
 *   2. steps the local index — the counter «کارت X از Y» reads THIS merged
 *      queue (the same data the hub's total counts), so it can no longer
 *      drift from the real page.
 *
 * WRITING-UX-RESTORE §3 (2026-12-13) — THE CARD SWAP ANIMATION IS BACK. The
 * embedded single-card runners cannot play the deck transition themselves
 * (their deck is exactly one card), so the previous behavior — rate/skip and
 * the card just blinked into the next one — was lost. This runner now plays
 * the SAME exit/enter motion the card engine defines (SWAP_MS out, SWAP_IN_MS
 * in, translateX ±115%, the same easing and the stage fade):
 *   - advance (a rating, a skip, a LEFT throw): the current card slides OUT
 *     to the LEFT and the next card enters from the RIGHT;
 *   - back (a RIGHT throw): the current card slides OUT to the RIGHT and the
 *     previous card re-enters from the LEFT.
 * The embedded runner remounts (key=refKey) exactly at the content-swap
 * moment, so no stale writing/guide state can survive a card change.
 *
 * DIRECTION-PASS (2026-12-14, owner mission §۲/§۳): the swap motion now moves
 * ONLY the card. The animated element is the embedded shell's card stage
 * (`[data-review-stage]`, driven by the `data-all-swap` attribute through the
 * stylesheet — see the REVIEW SWAP block in src/styles/globals.css); the
 * outer wrapper (`data-all-swap-stage`) is a STATIC container, so the rating
 * buttons and every evaluation control stay exactly where they are while the
 * card flies out and the next one slides in. The 'in' phases park the card
 * instantly OFF-SCREEN at the entry edge (transition: none) and the opacity
 * crossfade is gone — both directions read unambiguously, with the same
 * durations, easing and rhythm as before.
 *
 * A refresh re-lands on the server's pinned position (page passes
 * initialIndex) — an unanswered card is never consumed, and a re-serve of an
 * already-graded card is impossible: entries behind the pointer stay behind.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { fa } from '@/messages/fa';
import { SessionHeader } from '@/components/review-card/session-frame';
import { SWAP_MS, SWAP_IN_MS } from '@/components/review-card/card-engine';
import { KanaReviewRunner } from '@/app/review/kana/kana-review-runner';
import { VocabReviewRunner } from '@/app/review/vocab/vocab-review-runner';
import { GrammarReviewRunner } from '@/app/review/grammar/grammar-review-runner';
import { IdiomReviewRunner } from '@/app/review/idiom/idiom-review-runner';
import { KanjiReviewRunner } from '@/app/review/kanji/kanji-review-runner';
import { ReviewRunner } from '@/app/review/review-runner';
import type { KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import type { VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';
import type { GrammarSrsReviewCard } from '@/modules/grammar-srs/resolve';
import type { IdiomSrsReviewCard } from '@/modules/idiom-srs/resolve';
import type { IdiomSrsMode } from '@/modules/idiom-srs/scheduler';
import type { KanjiSrsReviewCard, KanjiSrsMode } from '@/modules/kanji-srs/resolve';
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
  /** KANJI-SRS (KANJI-REVIEW 2026-12-18): the kanji's ONE review card built
   *  for the SERVED facet (meaning / reading / writing) + the context the
   *  kanji runner needs (the rating routes to the KANJI engine — never the
   *  retired legacy kj-rec/kj-wri pair). */
  kanjiCard?: KanjiSrsReviewCard;
  kanjiContext?: { kanjiId: string; mode: KanjiSrsMode };
  /** GRAMMAR-SRS (GRAMMAR-REVIEW 2026-12-16): the grammar's ONE review card
   *  built for the SERVED face (recall / translation / fill-blank) + the
   *  context the grammar runner needs (the rating routes to the GRAMMAR
   *  engine — never the legacy single-method card). */
  grammarCard?: GrammarSrsReviewCard;
  grammarContext?: { grammarId: string; mode: 'recall' | 'translation' | 'fill-blank' };
  /** IDIOM-SRS (2026-12-19): the idiom's ONE review card built for the
   *  SERVED face (ja-meaning / meaning-ja) + the context the idiom runner
   *  needs (the rating routes to the IDIOM engine). */
  idiomCard?: IdiomSrsReviewCard;
  idiomContext?: { idiomId: string; mode: IdiomSrsMode };
  /** WRITING-UX §7: the learner's kanji-display choice rides the entry so
   *  the embedded vocab runner's fronts match /review/vocab exactly. */
  vocabKanjiDisplay?: boolean;
  /** CP7 (2026-12-24): the learning/relearning card entered the session
   *  through the learn-ahead window (its minute-step was still in the
   *  future at build time — Anki's law: the card stays in the session
   *  when the runnable deck drains). The header shows the honest
   *  «جلوتر از موعد» badge. */
  early?: boolean;
}

/** CP7 — the drained-deck learning-loop summary (GET /api/review/all →
 *  `early`): the learning/relearning cards whose minute-step is still in
 *  the future. `null` = nothing remains → the honest done screen. */
interface LearningLoopSummary {
  count: number;
  nextDueAt: string;
}

/** The waiting state — the honest drain screen (CP7, Anki's learn-ahead
 *  law): the runnable deck is empty but learning-loop cards remain; the
 *  countdown ticks live and «الان جلو برو» re-enters the session (the
 *  rebuild serves the learning cards early — the same law Anki applies
 *  when its queue drains). */
function LearningLoopWait({ early, onGoNow }: { early: LearningLoopSummary; onGoNow: () => void }) {
  const dueMs = Date.parse(early.nextDueAt);
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  const minutes = Math.max(0, Math.ceil((dueMs - nowMs) / 60_000));
  return (
    <div role="status" className="flex flex-col gap-3 rounded-lg border-2 border-indigo/40 bg-card p-8 text-center">
      <p className="text-h3 font-black text-indigo-deep">{fa.reviewHub.earlyBadge}</p>
      <p className="text-body font-bold text-ink">{fa.reviewHub.learningLoopTitle(early.count)}</p>
      <p className="text-small text-ink-soft">{fa.reviewHub.learningLoopNext(minutes)}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onGoNow}
          className="flex h-12 w-fit items-center gap-2 rounded-lg bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
        >
          {fa.reviewHub.learningLoopGoNow}
          <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function AllReviewRunner({
  entries: initialEntries,
  loadFailed,
  initialIndex = 0,
  primaryOrder: initialPrimaryOrder,
  primaryTotal,
  absoluteIndices: initialAbsoluteIndices,
  filter = 'all',
  initialRevealed = false,
  canReveal = true,
  offline = false,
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
  /** REVIEW-WRITING §3: only the view whose first entry IS the master
   *  pointer's current card may persist/apply a reveal. */
  canReveal?: boolean;
  /** PHASE-3 CP-2: the offline session — the local queue IS the session, so
   *  the server pointer/reveal POSTs are skipped (the pack is the snapshot). */
  offline?: boolean;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [advanceErr, setAdvanceErr] = useState(false);
  /** SKIP RE-QUEUE (owner mission §5, 2026-12-14): the LOCAL view of the one
   *  session queue. A skipped card is moved to the END here too (exactly like
   *  the server's queue), so it is served again in THIS session before the done
   *  screen can appear — the session is not finished while a skipped card is
   *  unresolved. The absolute indices shift with the server's splice. */
  const [entries, setEntries] = useState(initialEntries);
  const [primaryOrder, setPrimaryOrder] = useState<number[] | undefined>(initialPrimaryOrder);
  const [absoluteIndices, setAbsoluteIndices] = useState<Array<number | undefined> | undefined>(initialAbsoluteIndices);
  /** The embedded runner's remount epoch — every card change (including a
   *  re-queued card landing on the same refKey) gets a BRAND-NEW instance. */
  const [serveSeq, setServeSeq] = useState(0);
  /** WRITING-UX-RESTORE §3 — the unified deck transition (the engine's own
   *  swap states, applied to the whole embedded card). */
  const [swap, setSwap] = useState<'idle' | 'out' | 'in' | 'back-out' | 'back-in'>('idle');
  const swapTimers = useRef<number[]>([]);
  /** One transition at a time — a REF guard (never a side effect inside a
   *  state updater: React may drop or double-run those). */
  const swappingRef = useRef(false);
  const offlineRef = useRef(offline);
  offlineRef.current = offline;

  const clearSwapTimers = useCallback(() => {
    for (const t of swapTimers.current) window.clearTimeout(t);
    swapTimers.current = [];
  }, []);
  useEffect(
    () => () => {
      clearSwapTimers();
    },
    [clearSwapTimers],
  );
  /* new server props → the swap must never carry over to a fresh deck, and the
   * local queue view restarts from the server's slice */
  useEffect(() => {
    clearSwapTimers();
    swappingRef.current = false;
    setSwap('idle');
  }, [initialEntries, clearSwapTimers]);
  useEffect(() => {
    setEntries(initialEntries);
    setPrimaryOrder(initialPrimaryOrder);
    setAbsoluteIndices(initialAbsoluteIndices);
  }, [initialEntries, initialPrimaryOrder, initialAbsoluteIndices]);

  const entry = entries[index];

  /** §3 — the forward transition: out to the LEFT, content swap, in from the RIGHT. */
  const advance = useCallback(() => {
    if (swappingRef.current) return; // one transition at a time
    swappingRef.current = true;
    const absolute = absoluteIndices?.[index];
    // the server pointer follows (best-effort — reconcile repairs drift)
    if (!offlineRef.current)
      void fetch('/api/review/all', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(absolute === undefined ? { action: 'advance' } : { action: 'advanceTo', index: absolute }),
      })
        .then(() => setAdvanceErr(false))
        .catch(() => setAdvanceErr(true));
    setSwap('out');
    swapTimers.current.push(
      window.setTimeout(() => {
        setIndex((i) => i + 1); // the content swaps here — the old card is gone
        setServeSeq((s) => s + 1); // a BRAND-NEW embedded runner
        setSwap('in');
        swapTimers.current.push(
          window.setTimeout(() => {
            swappingRef.current = false;
            setSwap('idle');
          }, SWAP_IN_MS),
        );
      }, SWAP_MS),
    );
  }, [absoluteIndices, index]);

  /** SKIP (owner mission §5): the skipped card moves to the END of the same
   *  session's queue — server AND local view — and must be served again before
   *  the review can end. No rating, no FSRS event: only the queue moves. The
   *  exit/enter animation is the same as a rating's, but the local index stays
   *  (the next card slid into this slot when the skipped one left it). */
  const skipCard = useCallback(() => {
    if (swappingRef.current) return; // one transition at a time
    const skipped = entries[index];
    if (!skipped) return;
    swappingRef.current = true;
    const absolute = absoluteIndices?.[index];
    /* 1) the LOCAL queue: remove the skipped entry, shift the FOLLOWING
     *    entries' absolute indices down by one (the server's splice moves
     *    them), and append the skipped card at the END. Its own new absolute
     *    index is corrected from the server's answer below. */
    setEntries((prev) => [...prev.slice(0, index), ...prev.slice(index + 1), skipped]);
    setPrimaryOrder((prev) => {
      const base = prev ?? [];
      return [...base.slice(0, index), ...base.slice(index + 1), base[index] ?? index + 1];
    });
    setAbsoluteIndices((prev) => {
      const base = prev ?? [];
      return [
        ...base.slice(0, index),
        ...base.slice(index + 1).map((a) => (a === undefined ? undefined : Math.max(a - 1, 0))),
        undefined,
      ];
    });
    /* 2) the SERVER queue: the same move. The response's session.queue.length
     *    is the authoritative absolute index of the re-queued card. */
    if (!offlineRef.current)
      void fetch('/api/review/all', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(absolute === undefined ? { action: 'skip' } : { action: 'skip', index: absolute }),
      })
        .then(async (res) => {
          const json = (await res.json().catch(() => null)) as {
            data?: { session?: { queue?: unknown[] } };
          } | null;
          setAdvanceErr(false);
          return json?.data?.session?.queue?.length ?? null;
        })
        .then((queueLen) => {
          if (typeof queueLen === 'number') {
            setAbsoluteIndices((prev) => {
              const next = [...(prev ?? [])];
              if (next.length > 0) next[next.length - 1] = queueLen - 1;
              return next;
            });
          }
        })
        .catch(() => setAdvanceErr(true));
    /* 3) the SAME exit/enter animation — the next card slides into this slot. */
    setSwap('out');
    swapTimers.current.push(
      window.setTimeout(() => {
        setServeSeq((s) => s + 1); // a BRAND-NEW embedded runner
        setSwap('in');
        swapTimers.current.push(
          window.setTimeout(() => {
            swappingRef.current = false;
            setSwap('idle');
          }, SWAP_IN_MS),
        );
      }, SWAP_MS),
    );
  }, [absoluteIndices, entries, index]);

  /** §3 — the rewind transition: out to the RIGHT, previous card re-enters from the LEFT. */
  const goBack = useCallback(() => {
    if (index === 0) return; // no previous card in this view
    if (swappingRef.current) return; // one transition at a time
    swappingRef.current = true;
    if (!offlineRef.current)
      void fetch('/api/review/all', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'back', filter }),
      })
        .then(() => setAdvanceErr(false))
        .catch(() => setAdvanceErr(true));
    setSwap('back-out');
    swapTimers.current.push(
      window.setTimeout(() => {
        setIndex((i) => Math.max(i - 1, 0));
        setServeSeq((s) => s + 1); // a BRAND-NEW embedded runner
        setSwap('back-in');
        swapTimers.current.push(
          window.setTimeout(() => {
            swappingRef.current = false;
            setSwap('idle');
          }, SWAP_IN_MS),
        );
      }, SWAP_MS),
    );
  }, [filter, index]);

  /** REVIEW-WRITING §3 — the unified session's reveal heartbeat: an embedded
   *  runner's flip is persisted HERE (the ONE pinned session's `revealed`),
   *  never on a per-category session. Best-effort: reconcile repairs drift. */
  const reveal = useCallback(
    (isRevealed: boolean) => {
      if (!canReveal) return; // a filtered view whose first card is not the master current must not persist a face
      if (!offlineRef.current)
        void fetch('/api/review/all', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'reveal', revealed: isRevealed }),
        }).catch(() => {
          /* best-effort — reconcile repairs */
        });
    },
    [canReveal],
  );

  const done = entries.length === 0 || index >= entries.length;

  /* CP7 — the honest drain state: when the runnable deck drains, the runner
   *  asks the server ONCE whether learning/relearning cards remain (their
   *  minute-step still in the future — they entered nothing because the deck
   *  was non-empty at build time, or they re-stepped during this session's
   *  ratings). If they exist, the WAITING STATE replaces the done screen
   *  (Anki's learn-ahead law). Offline/local sessions and a failed fetch fall
   *  back to the plain done screen — never a fake wait. */
  const [earlyInfo, setEarlyInfo] = useState<LearningLoopSummary | null>(null);
  const [earlyChecked, setEarlyChecked] = useState(false);
  useEffect(() => {
    if (!done || offline) {
      setEarlyInfo(null);
      setEarlyChecked(false);
      return;
    }
    let cancelled = false;
    setEarlyChecked(false);
    fetch('/api/review/all', { cache: 'no-store' })
      .then(async (res) => (res.ok ? await res.json() : null))
      .then((body) => {
        if (cancelled) return;
        const early =
          body &&
          typeof body === 'object' &&
          'data' in body &&
          body.data &&
          typeof body.data === 'object' &&
          'early' in body.data
            ? ((body.data as { early?: LearningLoopSummary | null }).early ?? null)
            : null;
        setEarlyInfo(early);
        setEarlyChecked(true);
      })
      .catch(() => {
        if (!cancelled) {
          setEarlyInfo(null);
          setEarlyChecked(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [done, offline]);

  /* «الان جلو برو» — the learn-ahead re-entry: an EXPLICIT user action (never
   *  the forced-reload law's target — that law is about sync machinery): the
   *  page reload re-runs the server load; the pinned session (finished —
   *  pointer at the end) REBUILDS from the live queue, and the learning cards
   *  within the window re-enter and are served early. */
  const goNow = useCallback(() => {
    window.location.reload();
  }, []);

  if (loadFailed) {
    return (
      <div role="alert" className="rounded-lg border-2 border-error/40 bg-card p-6 text-center">
        <p className="text-body font-bold text-error">{fa.kanaReview.loadFailed}</p>
        <Link href="/review" className="mt-4 inline-block text-small font-bold text-indigo underline">
          {fa.vocabReview.backToReview}
        </Link>
      </div>
    );
  }

  if (done) {
    /* CP7 — the honest drain: learning-loop cards remain → the WAITING
     *  STATE, not the done screen (their minute-step is still in the
     *  future; Anki's law keeps them in the session). `earlyChecked` gates
     *  the fetch-in-flight moment so the done screen never flashes first. */
    if (!offline && earlyChecked && earlyInfo && earlyInfo.count > 0) {
      return (
        <div className="flex flex-col gap-3">
          <LearningLoopWait early={earlyInfo} onGoNow={() => void goNow()} />
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/review"
              className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink px-6 text-body font-bold text-ink transition-colors hover:bg-indigo-wash"
            >
              {fa.vocabReview.backToReview}
            </Link>
            <Link
              href="/"
              className="flex h-12 w-fit items-center gap-2 rounded-lg border border-ink/30 px-6 text-body font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            >
              {fa.kanaReview.backHome}
            </Link>
          </div>
        </div>
      );
    }
    return (
      <div role="status" className="flex flex-col gap-3 rounded-lg border-2 border-success/50 bg-card p-8 text-center">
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
        : entry.kind === 'grammar'
          ? fa.grammarReview.kindGrammar
          : entry.kind === 'idiom'
            ? fa.idiomReview.kindIdiom
            : fa.vocabReview.kindLegacy;

  /** The view's filter badge — the ONLY difference between the views. CP8:
   *  the two-label law — no «عبارت» badge exists (a stale phrases ref
   *  defensively reads اصطلاح, its home under the new taxonomy). */
  const categoryLabel = (c: ReviewCategory | 'all'): string =>
    c === 'kana'
      ? fa.vocabReview.kindKana
      : c === 'vocab'
        ? fa.vocabReview.kindVocab
        : c === 'kanji'
          ? 'کانجی'
          : c === 'grammar'
            ? 'گرامر'
            : c === 'idiom' || c === 'phrases'
              ? 'اصطلاح'
              : fa.vocabReview.kindLegacy;

  /* The unified deck transition state — DIRECTION-PASS: the swap state is
   * applied via the stylesheet (`data-all-swap` on the section → transform
   * on the card stage ONLY, see the REVIEW SWAP block in globals.css). The
   * wrapper below stays static; the rating row never moves. */

  return (
    <section
      className="grid min-h-0 grid-rows-[auto_1fr_auto] gap-2"
      data-all-runner
      data-all-swap={swap}
      data-all-queue-length={entries.length}
      data-all-index={index}
      style={
        {
          /* the swap durations live here so the stylesheet and the JS timers
           * can never drift apart (see the REVIEW SWAP block in globals.css) */
          '--swap-ms': `${SWAP_MS}ms`,
          '--swap-in-ms': `${SWAP_IN_MS}ms`,
        } as CSSProperties
      }
    >
      {/* ROOT-FIX §5 + owner mission 2026-12-11 — the mixed session uses the
          SAME compact corner counter as every other review surface, plus a
          tiny deck tag (functional in a mixed queue). No title, no skip
          button: the card owns the space and skipping is a swipe. */}
      {/* POST-RELEASE CP11 — the header AND the transient sync-notice live in
          ONE row-1 block: the section is `grid-rows-[auto_1fr_auto]` and a
          conditional <p> sibling would become its OWN grid row when it
          appears, shifting the card stage out of the 1fr row mid-session.
          One wrapper, stable rows in every state. */}
      <div className="flex flex-col gap-1">
        <SessionHeader
          counter={fa.vocabReview.counter((primaryOrder?.[index] ?? index + 1) - 1, primaryTotal ?? entries.length)}
          extraBadge={
            entry.early
              ? `${filter === 'all' ? kindLabel : categoryLabel(filter)} · ${fa.reviewHub.earlyBadge}`
              : filter === 'all'
                ? kindLabel
                : categoryLabel(filter)
          }
        />
        {advanceErr ? (
          <p className="text-center text-caption text-amber-700" role="status">
            وضعیت سرور با تأخیر هم‌گام می‌شود — نگران نباش، پاسخ تو ثبت شده است.
          </p>
        ) : null}
      </div>

      {/* the card — rendered by its OWN surface's runner in embedded mode.
       * The KANJI branch reuses the legacy runner's renderer (the kj face
       * payload) but routes the rating to the KANJI engine (one card, one
       * FSRS — the two-schedule kj pair is retired). DIRECTION-PASS: this
       * wrapper is a STATIC container. The swap motion is
       * applied by the stylesheet to the embedded shell's card stage ONLY
       * (`[data-all-swap] [data-review-stage]` — see the REVIEW SWAP block in
       * globals.css), so the rating buttons and every other control below the
       * card NEVER move or animate with the card. */}
      {/* PRE-RELEASE 2026-12-19 (mobile layout fix): the stage is a GRID so
          the embedded runner's section STRETCHES to fill the whole row —
          the card grows into the free space and the rating buttons land
          near the bottom on every viewport (the old plain block left a dead
          band under the buttons on phones). DIRECTION-PASS is untouched:
          the swap motion still targets `[data-review-stage]` inside. */}
      <div className="grid min-h-0" data-all-swap-stage>
        {entry.kind === 'kana' && entry.kanaCard ? (
          <KanaReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.kanaCard]}
            loadFailed={false}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
            onReveal={(r) => void reveal(r)}
          />
        ) : null}
        {entry.kind === 'vocab' && entry.vocabCard ? (
          <VocabReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.vocabCard]}
            loadFailed={false}
            kanjiDisplayEnabled={entry.vocabKanjiDisplay ?? true}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
            onReveal={(r) => void reveal(r)}
          />
        ) : null}
        {entry.kind === 'kanji' && entry.kanjiCard && entry.kanjiContext ? (
          <KanjiReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.kanjiCard]}
            loadFailed={false}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
            onReveal={(r) => void reveal(r)}
          />
        ) : null}
        {entry.kind === 'grammar' && entry.grammarCard ? (
          <GrammarReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.grammarCard]}
            loadFailed={false}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
            onReveal={(r) => void reveal(r)}
          />
        ) : null}
        {entry.kind === 'idiom' && entry.idiomCard ? (
          <IdiomReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.idiomCard]}
            loadFailed={false}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
            onReveal={(r) => void reveal(r)}
          />
        ) : null}
        {entry.kind === 'legacy' && entry.legacyCard ? (
          <ReviewRunner
            key={`${entry.refKey}#${serveSeq}`}
            cards={[entry.legacyCard]}
            loadFailed={false}
            embedded
            initialRevealed={index === 0 ? initialRevealed : false}
            onAdvance={(outcome) => void (outcome === 'skipped' ? skipCard() : advance())}
            onBack={() => goBack()}
          />
        ) : null}
        {/* an unresolvable entry is an honest skip-only card (never a fake card):
            the underlying content vanished from the registry while the schedule
            row survived — the learner sees why and moves on. */}
        {!entry.kanaCard &&
        !entry.vocabCard &&
        !entry.legacyCard &&
        !entry.kanjiCard &&
        !entry.grammarCard &&
        !entry.idiomCard ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-ink-faint/50 bg-card p-6 text-center">
            <p className="text-small text-ink-soft">{fa.review.unknownCard}</p>
            <p className="text-caption text-ink-faint">{fa.review.unknownCardNote}</p>
            <button
              type="button"
              onClick={() => void advance()}
              className="rounded-md border border-ink/30 px-4 py-1.5 text-caption font-bold text-ink-soft transition-colors hover:bg-indigo-wash"
            >
              {fa.vocabReview.skip}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
