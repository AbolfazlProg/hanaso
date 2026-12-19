'use client';
/**
 * GenericLibraryList (pre-release fix 2026-12-19) — the SHARED browse surface
 * of the Card Repository for every engine that does not carry its own rich
 * list yet (kanji / grammar / idiom / phrases). One component, every engine:
 *
 *  - search over the item's identity + Persian essence + reading;
 *  - the item's single FSRS state (a readable label, never a fake mastery %),
 *    the served facets with the next focus, the true due date and reps;
 *  - the per-facet front/back preview: what the facet's front asks and what
 *    the back answers (resolved server-side from the SAME resolvers the
 *    review session uses — no parallel data);
 *  - read-only by construction: no rating buttons, no reveal heartbeat, no
 *    session pointer move.
 */
import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';

import { fa } from '@/messages/fa';
import type { GenericLibraryItem } from '@/modules/review/library-categories';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

const dueLabel = (iso: string): string => {
  const t = new Intl.RelativeTimeFormat('fa', { numeric: 'auto' });
  const ms = Date.parse(iso) - Date.now();
  const minutes = Math.round(ms / 60_000);
  if (Math.abs(minutes) < 60) return t.format(minutes, 'minute');
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return t.format(hours, 'hour');
  return t.format(Math.round(hours / 24), 'day');
};

type StateFilter = 'all' | 'due' | 'new' | 'learning' | 'review';

export function GenericLibraryList({ items, categoryKey }: { items: GenericLibraryItem[]; categoryKey: string }) {
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState<StateFilter>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [openFacet, setOpenFacet] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim();
    return items.filter((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.reading ?? ''} ${item.chapter}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      const due = Date.parse(item.dueAt) <= Date.now();
      if (stateFilter === 'due') return due;
      if (stateFilter === 'new') return item.state === 0;
      if (stateFilter === 'learning') return item.state === 1 || item.state === 3;
      if (stateFilter === 'review') return item.state === 2 && !due;
      return true;
    });
  }, [items, query, stateFilter]);

  const FILTERS: Array<{ key: StateFilter; label: string }> = [
    { key: 'all', label: 'همه' },
    { key: 'due', label: 'سرِ قرار' },
    { key: 'new', label: 'تازه' },
    { key: 'learning', label: 'در حال یادگیری' },
    { key: 'review', label: 'تثبیت‌شده' },
  ];

  return (
    <div className="flex flex-col gap-3" data-generic-library={categoryKey}>
      {/* the search + state filters */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 rounded-xl border-2 border-ink-faint/50 bg-card px-3">
          <Search aria-hidden className="size-4 shrink-0 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={fa.library.searchPlaceholderVocab}
            className="h-11 w-full bg-transparent text-body text-ink outline-none placeholder:text-ink-faint"
            data-library-search
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="پاک‌کردن جست‌وجو" className="shrink-0">
              <X aria-hidden className="size-4 text-ink-faint" />
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2" data-library-filters>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setStateFilter(f.key)}
              aria-pressed={stateFilter === f.key}
              data-library-filter={f.key}
              className={`rounded-full px-3 py-1 text-caption font-bold transition-colors ${
                stateFilter === f.key
                  ? 'bg-indigo text-paper'
                  : 'border border-ink-faint/50 bg-card text-ink-soft hover:border-indigo'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* the honest empty state */}
      {filtered.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-ink-faint/40 bg-surface-warm p-4 text-center text-small text-ink-soft">
          {items.length === 0 ? fa.library.vocabEmpty : 'موردی با این فیلترها پیدا نشد.'}
        </p>
      ) : null}

      <ul className="flex flex-col gap-2">
        {filtered.map((item) => {
          const open = openId === item.id;
          const activeFacet = openFacet ?? item.facets.find((f) => f.introduced)?.key ?? null;
          const preview = activeFacet ? item.previews[activeFacet] : undefined;
          const due = Date.parse(item.dueAt) <= Date.now();
          return (
            <li key={item.id}>
              <div
                className="flex w-full flex-col gap-1 rounded-xl border-2 border-ink-faint/30 bg-card p-4 text-start"
                data-generic-item={item.id}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenId(open ? null : item.id);
                    setOpenFacet(null);
                  }}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-2 text-start"
                >
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="flex items-baseline gap-2">
                      <span lang="ja" dir="ltr" className="text-body font-black text-ink">
                        {item.title}
                      </span>
                      {item.reading ? (
                        <span lang="ja" dir="ltr" className="text-caption text-ink-faint">
                          {item.reading}
                        </span>
                      ) : null}
                    </span>
                    <span className="truncate text-small text-ink-soft" dir="rtl">
                      {item.subtitle}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-0.5">
                    <span className="text-caption font-bold text-ink-soft">{item.stateLabel}</span>
                    <span className="text-micro text-ink-faint">
                      {due ? 'سرِ قرار' : dueLabel(item.dueAt)} · {faNum(item.reps)} بار
                    </span>
                  </span>
                </button>

                {/* the facet chips — the served methods of the ONE card */}
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {item.facets.map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      disabled={!f.introduced}
                      onClick={() => setOpenFacet(f.key)}
                      aria-pressed={activeFacet === f.key}
                      data-generic-facet={f.key}
                      className={`rounded-full px-2.5 py-0.5 text-micro font-bold transition-colors ${
                        activeFacet === f.key && open
                          ? 'bg-indigo text-paper'
                          : f.introduced
                            ? 'border border-ink-faint/40 text-ink-soft hover:border-indigo'
                            : 'border border-dashed border-ink-faint/30 text-ink-faint line-through'
                      } ${f.isFocus && f.introduced ? 'ring-1 ring-indigo/60' : ''}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* the expanded preview: the facet's front question + back answer */}
                {open && preview ? (
                  <div
                    className="mt-1 flex flex-col gap-1.5 rounded-lg border border-ink-faint/20 bg-paper p-3"
                    data-generic-preview
                  >
                    <div className="flex flex-col gap-0.5">
                      <p className="text-micro font-bold text-indigo-deep">روی کارت می‌پرسد</p>
                      <p className="text-small leading-relaxed text-ink" dir="auto">
                        {preview.front}
                      </p>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-micro font-bold text-indigo-deep">پاسخ پشت کارت</p>
                      <p className="text-small leading-relaxed text-ink" dir="auto">
                        {preview.back}
                      </p>
                    </div>
                    {item.enrolledStation ? (
                      <p className="text-micro text-ink-faint" dir="rtl">
                        ایستگاه آموزش: {item.enrolledStation}
                        {item.chapter ? ` · فصل ${item.chapter}` : ''}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
