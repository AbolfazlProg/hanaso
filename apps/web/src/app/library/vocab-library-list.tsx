'use client';
/**
 * VocabLibraryList — ROOT-FIX mission §۳ج (2026-12-08); REVIEW-UNIFY
 * 2026-12-08: the vocabulary repository surface.
 *
 *  - search (wordId / chapter) + state/facet/due/weak/chapter filters;
 *  - item detail: the word's single FSRS state + each mode's own history
 *    (a readable state, never a fake mastery %),
 *    next focus, next due, the word's review history;
 *  - THE PREVIEW IS THE REAL RUNNER (owner mission §۷ — «باید همان کامپوننت
 *    واقعی کارت Review را با حالت Preview اجرا کند»): the kana list's
 *    data-live-preview pattern — the SAME VocabReviewRunner the session
 *    renders, in preview mode (every write inert). The #237 text-box
 *    look-alike is gone.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

import { fa } from '@/messages/fa';
import { VocabReviewRunner } from '@/app/review/vocab/vocab-review-runner';
import type { VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';

interface VocabFacetRow {
  facet: string;
  introduced: boolean;
  isFocus?: boolean;
  stateLabel?: string;
  state?: number;
  dueAt?: string;
  reps?: number;
  lapses?: number;
}

export interface VocabLibraryItem {
  category: 'vocab';
  wordId: string;
  /** REVIEW-STABILITY §3: the LEARNER's display form (the central word-form
   *  resolver) — kanji appear only for REALLY completed kanji stations. */
  displayTerm?: string;
  /** REVIEW-STABILITY §4: the HONEST facet producibility — a preview tab
   *  that cannot exist is disabled WITH its reason (never silently missing). */
  writingAvailable?: boolean;
  speakingOff?: boolean;
  speakingNoAudio?: boolean;
  chapter: string;
  stations: string[];
  enrolledStation: string | null;
  enrolledAt: string;
  facets: VocabFacetRow[];
  nextFocus: string | null;
  nextDueAt: string | null;
  reviewCount: number;
}

interface HistoryRow {
  facet: string;
  rating: string;
  reviewedAt: string;
  dueAfter: string;
}

const FACET_LABEL: Record<string, string> = {
  recognition: 'تشخیص',
  listening: 'شنیداری',
  'active-recall': 'یادآوری فعال',
  contextual: 'جمله',
  writing: 'نوشتن',
  speaking: 'گفتاری',
};
const FACET_ORDER = ['recognition', 'listening', 'active-recall', 'contextual', 'writing', 'speaking'];
const RATING_LABEL: Record<string, string> = { again: 'دوباره', hard: 'سخت', good: 'خوب', easy: 'آسان' };

const dueLabelFa = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString('fa-IR', { dateStyle: 'medium', timeStyle: 'short' });
};

export function VocabLibraryList({
  initialItems,
  previews,
  chapters,
  kanjiDisplayEnabled = true,
}: {
  initialItems: VocabLibraryItem[];
  previews: Record<string, VocabSrsReviewCard>;
  chapters: string[];
  /** WRITING-UX §7: the learner's kanji-display choice — the preview IS the
   *  review card, so its recognition/speaking fronts honor the choice too. */
  kanjiDisplayEnabled?: boolean;
}) {
  const [items, setItems] = useState(initialItems);
  const [q, setQ] = useState('');
  const [stateF, setStateF] = useState('');
  const [facetF, setFacetF] = useState('');
  const [dueOnly, setDueOnly] = useState(false);
  const [chapterF, setChapterF] = useState('');
  const [open, setOpen] = useState<VocabLibraryItem | null>(null);
  const [history, setHistory] = useState<HistoryRow[] | null>(null);
  const [previewFacet, setPreviewFacet] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const firstRender = useRef(true);

  /* filters re-query the READ-ONLY feed server-side (the kana list pattern) */
  const requery = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (stateF) params.set('state', stateF);
      if (facetF) params.set('facet', facetF);
      if (dueOnly) params.set('due', 'today');
      if (chapterF) params.set('chapter', chapterF);
      const res = await fetch(`/api/review/vocab/library?${params.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { ok?: boolean; data?: { items?: VocabLibraryItem[] } };
      if (json.ok && json.data?.items) setItems(json.data.items);
    } catch {
      /* the seeded list stays — never a fake empty */
    } finally {
      setLoading(false);
    }
  }, [q, stateF, facetF, dueOnly, chapterF]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const t = setTimeout(() => void requery(), 250);
    return () => clearTimeout(t);
  }, [requery]);

  const openItem = useCallback(async (item: VocabLibraryItem) => {
    setOpen(item);
    setHistory(null);
    try {
      const res = await fetch(`/api/review/vocab/library/history?wordId=${encodeURIComponent(item.wordId)}`, {
        cache: 'no-store',
      });
      const json = (await res.json()) as { ok?: boolean; data?: { history?: HistoryRow[] } };
      if (json.ok && json.data?.history) setHistory(json.data.history);
    } catch {
      setHistory(null);
    }
  }, []);

  const filteredCount = items.length;

  return (
    <div className="flex flex-col gap-4">
      {/* search + filters */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 rounded-xl border-2 border-ink-faint/50 bg-card px-3">
          <Search aria-hidden className="size-4 text-ink-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={fa.library.searchPlaceholder}
            className="h-11 w-full bg-transparent text-body text-ink outline-none placeholder:text-ink-faint"
            aria-label={fa.library.searchAria}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={stateF}
            onChange={(e) => setStateF(e.target.value)}
            aria-label={fa.library.stateFilterAria}
            className="h-10 rounded-lg border border-ink-faint/50 bg-card px-2 text-caption font-bold text-ink"
          >
            <option value="">{fa.library.stateAll}</option>
            <option value="new">{fa.library.stateNew}</option>
            <option value="learning">{fa.library.stateLearning}</option>
            <option value="review">{fa.library.stateReview}</option>
            <option value="relearning">{fa.library.stateRelearning}</option>
          </select>
          <select
            value={facetF}
            onChange={(e) => setFacetF(e.target.value)}
            aria-label={fa.library.facetFilterAria}
            className="h-10 rounded-lg border border-ink-faint/50 bg-card px-2 text-caption font-bold text-ink"
          >
            <option value="">{fa.library.facetAll}</option>
            {FACET_ORDER.map((f) => (
              <option key={f} value={f}>
                {FACET_LABEL[f] ?? f}
              </option>
            ))}
          </select>
          <select
            value={chapterF}
            onChange={(e) => setChapterF(e.target.value)}
            aria-label={fa.library.chapterFilterAria}
            className="h-10 rounded-lg border border-ink-faint/50 bg-card px-2 text-caption font-bold text-ink"
          >
            <option value="">{fa.library.chapterAll}</option>
            {chapters.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setDueOnly((v) => !v)}
            className={`h-10 rounded-lg border px-3 text-caption font-bold transition-colors ${
              dueOnly ? 'border-indigo bg-indigo-wash text-indigo-deep' : 'border-ink-faint/50 bg-card text-ink-soft'
            }`}
          >
            {fa.library.dueToday}
          </button>
          {loading ? <span className="self-center text-caption text-ink-faint">…</span> : null}
        </div>
        <p className="text-caption text-ink-faint">{fa.library.vocabCount(filteredCount)}</p>
      </div>

      {/* the list — one row per word */}
      <ul className="flex flex-col gap-2">
        {items.map((item) => {
          const introduced = item.facets.filter((f) => f.introduced);
          const dueNow = item.facets.some((f) => f.introduced && f.dueAt && new Date(f.dueAt).getTime() <= Date.now());
          return (
            <li key={item.wordId}>
              <button
                type="button"
                onClick={() => void openItem(item)}
                className="flex w-full flex-col gap-1 rounded-xl border-2 border-ink-faint/30 bg-card p-4 text-start transition-colors hover:border-indigo"
                data-vocab-library-item={item.wordId}
              >
                <span className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    lang="ja"
                    className="text-body font-black text-ink"
                    data-vocab-library-term={item.wordId}
                  >
                    {item.displayTerm || item.wordId}
                  </span>
                  {dueNow ? (
                    <span className="rounded-full bg-shu px-2 py-0.5 text-micro font-black text-paper">
                      {fa.library.dueBadge}
                    </span>
                  ) : null}
                </span>
                <span className="text-caption text-ink-soft">
                  {item.chapter} · {fa.library.facetCount(introduced.length, item.facets.length)}
                  {item.nextFocus ? ` · ${fa.library.nextFocus(FACET_LABEL[item.nextFocus] ?? item.nextFocus)}` : ''}
                </span>
                {item.nextDueAt ? (
                  <span className="text-caption text-ink-faint">{fa.library.nextDue(dueLabelFa(item.nextDueAt))}</span>
                ) : null}
              </button>
            </li>
          );
        })}
        {items.length === 0 ? (
          <li className="rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
            {fa.library.vocabEmpty}
          </li>
        ) : null}
      </ul>

      {/* the detail drawer */}
      {open ? (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 sm:items-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
          data-vocab-library-drawer
        >
          <div className="max-h-[86dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-paper p-5 sm:rounded-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 dir="ltr" lang="ja" className="text-h3 font-black text-indigo" data-vocab-library-title>
                {open.displayTerm || open.wordId}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label={fa.library.closeAria}
                className="grid size-9 place-items-center rounded-lg border border-ink-faint/50 text-ink-soft"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            {/* per-mode slices (the word's schedule — never a mastery %) */}
            <ul className="mb-4 flex flex-col gap-1.5">
              {open.facets
                .slice()
                .sort((a, b) => FACET_ORDER.indexOf(a.facet) - FACET_ORDER.indexOf(b.facet))
                .map((f) => (
                  <li
                    key={f.facet}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-ink-faint/30 bg-card px-3 py-2"
                  >
                    <span className="text-small font-bold text-ink">
                      {FACET_LABEL[f.facet] ?? f.facet}
                      {f.isFocus ? (
                        <span className="ms-2 text-micro font-black text-shu">{fa.library.weakBadge}</span>
                      ) : null}
                    </span>
                    {f.introduced ? (
                      <span className="text-caption text-ink-soft">
                        {f.stateLabel}
                        {f.dueAt ? ` · ${fa.library.nextDue(dueLabelFa(f.dueAt))}` : ''}
                      </span>
                    ) : (
                      <span className="text-caption text-ink-faint">{fa.library.facetNotIntroduced}</span>
                    )}
                  </li>
                ))}
            </ul>

            {/* the review history (real revlog rows) */}
            <div className="mb-4">
              <p className="mb-1 text-caption font-black text-indigo-deep">{fa.library.historyTitle}</p>
              {history === null ? (
                <p className="text-caption text-ink-faint">…</p>
              ) : history.length === 0 ? (
                <p className="text-caption text-ink-faint">{fa.library.historyEmpty}</p>
              ) : (
                <ul className="flex flex-col gap-1">
                  {history.slice(0, 12).map((h, i) => (
                    <li
                      key={`${h.facet}-${h.reviewedAt}-${i}`}
                      className="flex items-center justify-between text-caption text-ink-soft"
                    >
                      <span>{FACET_LABEL[h.facet] ?? h.facet}</span>
                      <span>
                        {RATING_LABEL[h.rating] ?? h.rating} · {dueLabelFa(h.reviewedAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* the live preview — the REAL runner in preview mode (mission
                §۷): the same card, the same flip, the same rating surface;
                every write inert. Tabs pick the facet (kana list pattern). */}
            <p className="mb-2 text-caption font-black text-indigo-deep">{fa.library.previewTitle}</p>
            {/* REVIEW-STABILITY §4: ALL SIX facets get a tab. introduced → the
                live facet card; producible-but-unintroduced → the facet's
                FUTURE template (the kana list's own pattern); not producible →
                a DISABLED tab with its honest reason (preference off / no
                independent audio). No facet silently vanishes again. */}
            <div className="mb-2 flex flex-wrap gap-1.5">
              {FACET_ORDER.map((facet) => {
                const disabledReason =
                  facet === 'writing' && open.writingAvailable === false
                    ? fa.library.previewDisabledWriting
                    : facet === 'speaking' && open.speakingOff === true
                      ? fa.library.previewDisabledSpeakingOff
                      : facet === 'speaking' && open.speakingNoAudio === true
                        ? fa.library.previewDisabledSpeakingAudio
                        : null;
                return (
                  <button
                    key={facet}
                    type="button"
                    onClick={() => setPreviewFacet(facet)}
                    data-library-preview-tab={facet}
                    {...(disabledReason ? { 'data-library-preview-disabled': 'true' } : {})}
                    title={disabledReason ?? undefined}
                    aria-disabled={disabledReason ? true : undefined}
                    disabled={disabledReason ? true : undefined}
                    className={`rounded-full border px-3 py-1 text-caption font-bold transition-colors ${
                      previewFacet === facet
                        ? 'border-indigo bg-indigo-wash text-indigo-deep'
                        : disabledReason
                          ? 'cursor-not-allowed border-dashed border-ink-faint/40 bg-card text-ink-faint'
                          : 'border-ink-faint/40 bg-card text-ink-soft hover:border-indigo'
                    }`}
                  >
                    {FACET_LABEL[facet] ?? facet}
                  </button>
                );
              })}
            </div>
            {previewFacet && previews[`${open.wordId}\u0000${previewFacet}`] !== undefined ? (
              <div data-live-preview className="rounded-2xl bg-surface-warm/60 p-2 sm:p-3">
                {!open.facets.some((f) => f.facet === previewFacet && f.introduced) ? (
                  <p className="mb-1 text-caption text-ink-faint" data-library-preview-future>
                    {fa.library.previewNotIntroduced}
                  </p>
                ) : null}
                <VocabReviewRunner
                  key={`${open.wordId}-${previewFacet}`}
                  cards={[previews[`${open.wordId}\u0000${previewFacet}`]!]}
                  loadFailed={false}
                  kanjiDisplayEnabled={kanjiDisplayEnabled}
                  preview
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
