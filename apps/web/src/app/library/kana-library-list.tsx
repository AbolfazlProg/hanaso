/**
 * HANASO — KanaLibraryList (KANA-REVIEW-V9 §5, 2026-12-06).
 *
 * The Anki-Browse-like review repository surface (mission §5):
 *  - category tabs (Kana active; Kanji/Vocabulary/Grammar/Expressions are
 *    architecture-ready placeholders — «به‌زودی», never fake content);
 *  - the learner's REAL kana cards: search + state/facet/due/focus filters;
 *  - item detail: per-facet state (خوانندهٔ وضعیت، نه نمرهٔ تسلط ساختگی),
 *    next focus, next due, and the item's review history;
 *  - Front/Back PREVIEW for every facet template, rendered exactly as the
 *    runner renders them — read-only: no state, no queue, no FSRS writes.
 */
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Ear, Eye, Mic, PenLine, Search, Volume2, X } from 'lucide-react';

import { fa } from '@/messages/fa';
import { KanaReviewRunner } from '@/app/review/kana/kana-review-runner';
import { JaBlock } from '@/components/patterns/ja-block';
import type { KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import type { KanaSrsDimension } from '@/modules/kana-srs/scheduler';

/* ------------------------------------------------------------------ types */

interface FacetRow {
  dimension: string;
  introduced: boolean;
  isFocus?: boolean;
  stateLabel?: string;
  state?: number;
  dueAt?: string;
  reps?: number;
  lapses?: number;
}

export interface LibraryItem {
  category: string;
  kanaId: string;
  glyph: string;
  romaji: string;
  script: string;
  enrolledStation: string | null;
  enrolledAt: string;
  migrated: boolean;
  facets: FacetRow[];
  nextFocus: string | null;
  nextDueAt: string | null;
  reviewCount: number;
}

interface HistoryRow {
  dimension: string;
  rating: string;
  reviewedAt: string;
  dueAfter: string;
}

const CATEGORIES: Array<{ key: string; label: string; active: boolean }> = [
  { key: 'kana', label: 'کانا', active: true },
  { key: 'kanji', label: 'کانجی', active: false },
  { key: 'vocabulary', label: 'واژگان', active: false },
  { key: 'grammar', label: 'گرامر', active: false },
  { key: 'expressions', label: 'اصطلاحات', active: false },
];

const FACET_ICON: Record<string, typeof Eye> = {
  recognition: Eye,
  listening: Ear,
  writing: PenLine,
  speaking: Mic,
};

/* V10 §B: the learning sequence the scheduler introduces facets in —
 * shown as «۱»..«۴» in the drawer so the learner sees the ORDER, not just
 * a bag of states (owner: «ترتیب حالت‌های یادگیریم چیه و بعدی قراره چی یاد
 * بگیرم بر اساس تشخیص سیستم»). */
const FACET_ORDER: string[] = ['recognition', 'listening', 'writing', 'speaking'];
const FACET_ORDER_LABEL: Record<string, string> = {
  recognition: '۱',
  listening: '۲',
  writing: '۳',
  speaking: '۴',
};
/** why the scheduler currently focuses a facet (mirrors scheduler priority). */
const FOCUS_REASON: Record<string, string> = {
  recognition: 'سیستم تشخیص را اول می‌آورد؛ تا دیده نشود، سراغ بقیه نمی‌رود.',
  listening: 'شنیداری ضعیف‌تر دیده شده — تمرکز همان‌جا می‌ماند تا تثبیت شود.',
  writing: 'نوشتن هنوز نیازمند تمرین است — تکرارِ هدایت‌شده ادامه دارد.',
  speaking: 'تلفظ در بازبینی است؛ خودارزیابیِ ضبطشده ملاک است.',
};

const FACET_LABEL: Record<string, string> = {
  recognition: 'تشخیص',
  listening: 'شنیداری',
  writing: 'نوشتن',
  speaking: 'گفتاری',
};

const RATING_LABEL: Record<string, string> = {
  again: 'دوباره',
  hard: 'سخت',
  good: 'خوب',
  easy: 'آسان',
};

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

function faDateTime(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'short', timeStyle: 'short' }).format(d);
}

/* ------------------------------------------------------------------ component */

export function KanaLibraryList({
  initialItems,
  previews,
}: {
  /** SSR-seeded items (server-resolved, read-only) — filters re-query. */
  initialItems?: LibraryItem[];
  previews: Record<string, KanaSrsReviewCard>;
}) {
  const [category, setCategory] = useState('kana');
  const [q, setQ] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [dueFilter, setDueFilter] = useState(false);
  const [focusFilter, setFocusFilter] = useState(false);
  const [items, setItems] = useState<LibraryItem[] | null>(initialItems ?? null);
  const [selected, setSelected] = useState<LibraryItem | null>(null);
  const [history, setHistory] = useState<HistoryRow[] | null>(null);
  const [previewFacet, setPreviewFacet] = useState<string | null>(null);

  // seed with the SSR items; every filter interaction re-queries the honest API
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    if (initialItems && items === null) setItems(initialItems);
  }, [initialItems, items]);

  const load = useCallback(async () => {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (stateFilter) params.set('state', stateFilter);
    if (dueFilter) params.set('due', 'today');
    if (focusFilter) params.set('focus', 'weak');
    try {
      const res = await fetch(`/api/review/kana/library?${params.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { ok?: boolean; data?: { items?: LibraryItem[] } };
      setItems(json.ok ? (json.data?.items ?? []) : []);
    } catch {
      setItems([]);
    }
  }, [q, stateFilter, dueFilter, focusFilter]);

  useEffect(() => {
    if (category === 'kana') void load();
  }, [category, load]);

  const loadHistory = useCallback(async (kanaId: string) => {
    try {
      const res = await fetch(`/api/review/kana/library/history?kanaId=${encodeURIComponent(kanaId)}`, {
        cache: 'no-store',
      });
      const json = (await res.json()) as { ok?: boolean; data?: { history?: HistoryRow[] } };
      setHistory(json.ok ? (json.data?.history ?? []) : []);
    } catch {
      setHistory([]);
    }
  }, []);

  const openDetail = (item: LibraryItem) => {
    setSelected(item);
    setHistory(null);
    setPreviewFacet(null);
    void loadHistory(item.kanaId);
  };

  const filtered = useMemo(() => items ?? [], [items]);

  return (
    <div className="flex flex-col gap-3" data-kana-library>
      {/* category tabs — only Kana operational; others honest «به‌زودی» */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="دسته‌بندی مخزن">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={category === c.key}
            onClick={() => setCategory(c.key)}
            className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-small font-bold transition-colors ${
              category === c.key
                ? 'border-indigo bg-indigo-wash text-indigo-deep'
                : 'border-ink/20 text-ink-soft hover:bg-surface-warm'
            } ${c.active ? '' : 'opacity-60'}`}
            title={c.active ? undefined : 'به‌زودی — این دسته هنوز عملیاتی نیست'}
          >
            {c.label}
            {!c.active ? (
              <span aria-hidden className="text-caption">
                (به‌زودی)
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {category !== 'kana' ? (
        <p className="rounded-xl border border-ink-faint/20 bg-card px-4 py-3 text-small text-ink-soft">
          این دسته در مخزن قابل مشاهده و جست‌وجوست، اما تا طراحی معتبر تولید کارت آن وارد مرور عملیاتی نمی‌شود.
        </p>
      ) : (
        <>
          {/* search + filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-44 flex-1">
              <Search aria-hidden className="absolute end-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={fa.library.searchPlaceholder}
                className="h-10 w-full rounded-lg border border-ink/20 bg-paper ps-3 pe-9 text-small text-ink placeholder:text-ink-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
                data-library-search
              />
            </div>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              aria-label="فیلتر وضعیت"
              className="h-10 rounded-lg border border-ink/20 bg-paper px-2 text-small font-bold text-ink-soft"
              data-library-state-filter
            >
              <option value="">همهٔ وضعیت‌ها</option>
              <option value="learning">در حال یادگیری</option>
              <option value="review">تثبیت‌شده</option>
              <option value="relearning">بازآموزی</option>
            </select>
            <button
              type="button"
              onClick={() => setDueFilter((v) => !v)}
              aria-pressed={dueFilter}
              className={`h-10 rounded-lg border px-3 text-small font-bold transition-colors ${
                dueFilter ? 'border-indigo bg-indigo-wash text-indigo-deep' : 'border-ink/20 text-ink-soft'
              }`}
            >
              سررسید امروز
            </button>
            <button
              type="button"
              onClick={() => setFocusFilter((v) => !v)}
              aria-pressed={focusFilter}
              className={`h-10 rounded-lg border px-3 text-small font-bold transition-colors ${
                focusFilter ? 'border-indigo bg-indigo-wash text-indigo-deep' : 'border-ink/20 text-ink-soft'
              }`}
            >
              نیازمند تمرین
            </button>
          </div>

          {/* the list */}
          {items === null ? (
            <p className="px-1 text-small text-ink-faint">در حال خواندن مخزن…</p>
          ) : filtered.length === 0 ? (
            <p className="rounded-xl border border-ink-faint/20 bg-card px-4 py-3 text-small text-ink-soft">
              {fa.library.empty}
            </p>
          ) : (
            <ul className="flex flex-col gap-1.5" data-library-list>
              {filtered.map((item) => (
                <li key={item.kanaId}>
                  <button
                    type="button"
                    onClick={() => openDetail(item)}
                    className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-ink-faint/20 bg-card px-3 py-2 text-start transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
                  >
                    <span className="flex items-center gap-3">
                      <span dir="ltr" lang="ja" className="text-lead font-black text-ink">
                        {item.glyph}
                      </span>
                      <span dir="ltr" className="text-small font-bold text-ink-soft">
                        {item.romaji}
                      </span>
                      <span className="text-caption text-ink-faint">{item.script}</span>
                    </span>
                    <span className="flex items-center gap-2 text-caption text-ink-soft">
                      {item.facets
                        .filter((f) => f.introduced)
                        .map((f) => {
                          const Icon = FACET_ICON[f.dimension] ?? Eye;
                          return (
                            <span
                              key={f.dimension}
                              title={`${FACET_LABEL[f.dimension]} — ${f.stateLabel}`}
                              className={`inline-flex size-6 items-center justify-center rounded-full ${
                                f.isFocus ? 'bg-shu text-paper' : 'bg-indigo-wash text-indigo-deep'
                              }`}
                            >
                              <Icon aria-hidden className="size-3" />
                            </span>
                          );
                        })}
                      {item.nextDueAt ? (
                        <span dir="rtl" className="text-ink-faint">
                          سررسید: {faDateTime(item.nextDueAt)}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* item detail drawer */}
      {selected ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 p-0 sm:items-center sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`جزئیات ${selected.glyph}`}
            className="flex max-h-[92dvh] w-full max-w-xl flex-col gap-3 overflow-y-auto rounded-t-2xl border-2 border-indigo bg-paper p-4 sm:rounded-2xl"
            data-library-detail
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-h3 font-black text-indigo">
                  {selected.glyph}{' '}
                  <span dir="ltr" className="text-lead font-bold text-ink-soft">
                    {selected.romaji}
                  </span>
                </p>
                <p className="text-caption text-ink-faint">
                  {selected.script} · {faNum(selected.reviewCount)} مرور ثبت‌شده
                  {selected.migrated ? ' · از مسیر قدیمی منتقل شد' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="بستن"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 text-ink-soft hover:bg-surface-warm"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            {/* facet states — readable status, never a mastery % */}
            <section className="flex flex-col gap-1.5">
              <p className="text-caption font-bold text-indigo-deep">{fa.library.facetStates}</p>
              {selected.facets
                .slice()
                .sort((a, b) => FACET_ORDER.indexOf(a.dimension) - FACET_ORDER.indexOf(b.dimension))
                .map((f) => (
                  <p key={f.dimension} className="flex flex-wrap items-center gap-x-2 text-small text-ink">
                    <span
                      aria-hidden
                      data-facet-order={FACET_ORDER_LABEL[f.dimension]}
                      className="grid size-5 place-items-center rounded-full bg-indigo-wash text-micro font-black text-indigo-deep"
                    >
                      {FACET_ORDER_LABEL[f.dimension]}
                    </span>
                    <span className="font-bold">{FACET_LABEL[f.dimension]}:</span>
                    {f.introduced ? (
                      <>
                        <span>{f.stateLabel}</span>
                        <span dir="rtl" className="text-caption text-ink-faint">
                          سررسید: {faDateTime(f.dueAt!)}
                        </span>
                        {f.isFocus ? (
                          <span className="rounded-full bg-shu px-2 py-0.5 text-caption font-bold text-paper">
                            تمرکز بعدی
                          </span>
                        ) : null}
                        <span dir="rtl" className="text-caption text-ink-faint">
                          {faNum(f.reps ?? 0)} تکرار · {faNum(f.lapses ?? 0)} فراموشی
                        </span>
                      </>
                    ) : (
                      <span className="text-ink-faint">هنوز وارد مرور نشده</span>
                    )}
                  </p>
                ))}
              {selected.nextFocus ? (
                <p
                  className="rounded-lg border border-indigo/30 bg-indigo-wash/60 px-3 py-2 text-caption leading-relaxed text-indigo-deep"
                  data-focus-reason
                >
                  <span className="font-bold">چرا این تمرکز؟ </span>
                  {FOCUS_REASON[selected.nextFocus] ??
                    'بر اساس سابقهٔ همین جنسه — ضعف‌ها اول می‌آیند، بعد نمرورها، بعد سررسیدشده‌ها.'}
                </p>
              ) : null}
            </section>

            {/* template previews — Front/Back per facet, read-only */}
            <section className="flex flex-col gap-2">
              <p className="text-caption font-bold text-indigo-deep">{fa.library.previewTitle}</p>
              <div className="flex flex-wrap gap-1.5">
                {(['recognition', 'listening', 'writing', 'speaking'] as KanaSrsDimension[]).map((dim) => (
                  <button
                    key={dim}
                    type="button"
                    onClick={() => setPreviewFacet(dim)}
                    className={`h-9 rounded-full border px-3 text-small font-bold transition-colors ${
                      previewFacet === dim
                        ? 'border-indigo bg-indigo text-paper'
                        : 'border-ink/20 text-ink-soft hover:bg-indigo-wash'
                    }`}
                    data-library-preview-tab={dim}
                  >
                    {FACET_LABEL[dim]}
                  </button>
                ))}
              </div>
              {previewFacet && previews[`${selected.kanaId}\u0000${previewFacet}`] !== undefined ? (
                <div data-live-preview className="rounded-2xl bg-surface-warm/60 p-2 sm:p-3">
                  <KanaReviewRunner
                    key={`${selected.kanaId}-${previewFacet}`}
                    cards={[previews[`${selected.kanaId}\u0000${previewFacet}`]!]}
                    dueCount={1}
                    loadFailed={false}
                    preview
                  />
                </div>
              ) : previewFacet ? (
                <p className="rounded-lg border border-ink-faint/20 bg-card px-3 py-2 text-small text-ink-faint">
                  {fa.library.previewNotIntroduced}
                </p>
              ) : null}
            </section>

            {/* history */}
            <section className="flex flex-col gap-1.5">
              <p className="text-caption font-bold text-indigo-deep">{fa.library.historyTitle}</p>
              {history === null ? (
                <p className="text-small text-ink-faint">…</p>
              ) : history.length === 0 ? (
                <p className="text-small text-ink-faint">{fa.library.historyEmpty}</p>
              ) : (
                <ul className="flex max-h-40 flex-col gap-1 overflow-y-auto" data-library-history>
                  {history.map((h, i) => (
                    <li
                      key={`${h.reviewedAt}-${i}`}
                      className="flex flex-wrap items-center gap-x-2 text-caption text-ink-soft"
                    >
                      <span className="font-bold text-ink">{RATING_LABEL[h.rating] ?? h.rating}</span>
                      <span>{FACET_LABEL[h.dimension] ?? h.dimension}</span>
                      <span dir="rtl">{faDateTime(h.reviewedAt)}</span>
                      <span dir="rtl" className="text-ink-faint">
                        سررسید بعدی: {faDateTime(h.dueAfter)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------- Front/Back preview (read-only) */

/**
 * The pure front/back pair for ONE facet template — the runner's own visual
 * language, but with ZERO writes: no rating buttons, no reveal heartbeat, no
 * session pointer. The FRONT asks; the BACK answers; both visible at once.
 */
function KanaTemplatePreview({ card }: { card: KanaSrsReviewCard }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row" data-kana-preview-pair>
      {/* FRONT */}
      <div className="flex-1 rounded-xl border-2 border-indigo bg-card p-3 shadow-sm">
        <p className="text-caption font-bold text-indigo-deep">
          رو {card.dimension === 'listening' ? fa.kanaReview.listenPrompt : card.taskFa}
        </p>
        {card.dimension === 'listening' ? (
          <p className="mt-2 flex items-center gap-1.5 text-small text-ink-soft">
            <Volume2 aria-hidden className="size-4 shrink-0" />
            {fa.kanaReview.listenPrompt}
          </p>
        ) : (
          <div className="mt-2 flex flex-col items-center gap-1">
            <JaBlock className="text-[44px] font-black leading-none sm:text-[56px]">{card.glyph}</JaBlock>
            <span dir="ltr" className="text-small font-bold text-ink-soft">
              {card.romaji}
            </span>
          </div>
        )}
      </div>
      {/* BACK */}
      <div className="flex-1 rounded-xl border-2 border-success bg-card p-3 shadow-sm">
        <p className="text-caption font-bold text-success">پشت کارت</p>
        <div className="mt-1 flex flex-col gap-1 text-small text-ink">
          <p>
            <span dir="ltr" lang="ja" className="font-black">
              {card.glyph}
            </span>{' '}
            —{' '}
            <span dir="ltr" className="font-bold">
              {card.romaji}
            </span>
            {card.pronunciationFa ? ` · ${card.pronunciationFa}` : ''}
          </p>
          {card.hostWords.length > 0 ? (
            <p className="text-caption text-ink-soft">
              {fa.kanaReview.exampleSection}: {card.hostWords.map((w) => w.word).join(' · ')}
            </p>
          ) : null}
          {card.strokes != null ? (
            <p className="text-caption text-ink-soft">
              {fa.kanaReview.strokesSection(card.strokes)} · {fa.kanaReview.dimensionsSection}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
