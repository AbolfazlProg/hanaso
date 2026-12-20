/**
 * HANASO — THE UPCOMING-REVIEWS FORECAST (HOME-DASHBOARD CP-3, 2026-12-20).
 *
 * Laws (owner order):
 *  - REAL FSRS dues only — every engine's ONE card per Review Item (the
 *    mode-engine law: facets/dimensions/modes are card-internal stats,
 *    never independent schedules), so an item is counted EXACTLY ONCE, at
 *    its card.due instant. Practice facets never add cards.
 *  - The same cross-store dedupe as the unified queue (a legacy row whose
 *    item a modern engine owns never double-counts) via the SAME function.
 *  - Overdue / due-now cards are SEPARATED from the future days (the
 *    forecast never hides today's backlog inside «فردا»).
 *  - The learner's OWN timezone draws the day boundaries (the same day
 *    law as the streak) — a tz change re-derives every bucket instantly
 *    (nothing is stored per-day).
 *  - READ-ONLY: no FSRS schedule is created, moved or written; recomputed
 *    live on every read so it always reflects the latest reviews.
 *  - Honesty: any source store failing → `degraded` (the surfaces hide
 *    the forecast rather than present a silent undercount as fact).
 */
import { localDayKey, shiftDayKey } from './day-law';
import { dedupeUnifiedEntries } from '@/modules/review/unified-queue';
import type { ReviewAllQueueEntry } from '@/modules/review/all-queue';
import type { KanaSrsCard } from '@/modules/kana-srs/scheduler';
import type { VocabSrsCard } from '@/modules/vocab-srs/scheduler';
import type { KanjiSrsCard } from '@/modules/kanji-srs/scheduler';
import type { GrammarSrsCard } from '@/modules/grammar-srs/scheduler';
import type { IdiomSrsCard } from '@/modules/idiom-srs/scheduler';

/** How many learner-local days the per-day chart carries. */
export const FORECAST_DAYS = 7;

/** One item's next due — the ONE card per item law. */
export interface ItemDue {
  kind: 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'legacy';
  id: string;
  slot: string | null;
  dueMs: number;
}

export interface ForecastDay {
  /** Learner-local day key (yyyy-mm-dd). */
  dateKey: string;
  /** Short fa weekday initial (شنبه..جمعه → ش..ج). */
  label: string;
  count: number;
}

export interface ReviewForecast {
  asOfISO: string;
  timezone: string;
  /** Cards due ≤ now — reviewable RIGHT NOW (includes the overdue half). */
  dueNow: number | null;
  /** Of dueNow: due before TODAY's local midnight — «عقب‌افتاده». */
  overdue: number | null;
  /** Cards due AFTER now but still TODAY (local) — tonight's load, kept
   *  OUT of the future-day buckets yet never silently dropped. */
  dueLaterToday: number | null;
  /** The next 7 learner-local days (tomorrow onward — future only). */
  days: ForecastDay[];
  /** days[0] — tomorrow's load. */
  tomorrowTotal: number | null;
  /** days[0..2] — the 3-day load. */
  next3Total: number | null;
  /** All days — the 7-day load. */
  next7Total: number | null;
  /** Every live review card regardless of due (context for the totals). */
  totalCards: number | null;
  /** True → a source failed; totals null; the surface hides the card. */
  degraded: boolean;
}

/* --------------------------------------------------------- day labels (fa) */

const FA_WEEKDAY_INITIALS = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] as const;
const WEEKDAY_INDEX: Record<string, number> = { Sat: 0, Sun: 1, Mon: 2, Tue: 3, Wed: 4, Thu: 5, Fri: 6 };

/** The fa weekday initial of a learner-local day key — Intern-rendered
 *  (the tz database decides; Tehran has no DST since 2022 and every
 *  trusted zone offsets whole hours, so UTC-midnight is safe to probe). */
function dayLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number) as [number, number, number];
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tehran', weekday: 'short' }).format(
    new Date(Date.UTC(y!, m! - 1, d!)),
  );
  return FA_WEEKDAY_INITIALS[WEEKDAY_INDEX[weekday] ?? 0]!;
}

/* ------------------------------------------------------------ the pure core */

/** PURE: bucket item dues into the forecast shape (every law testable). */
export function buildForecast(
  items: readonly ItemDue[],
  now: Date,
  timezone: string,
  degraded: boolean,
): ReviewForecast {
  const todayKey = localDayKey(now, timezone);
  const dayKeys = Array.from({ length: FORECAST_DAYS }, (_, i) => shiftDayKey(todayKey, i + 1));

  let dueNow = 0;
  let overdue = 0;
  let dueLaterToday = 0;
  const byDay = new Map<string, number>(dayKeys.map((k) => [k, 0]));

  for (const item of items) {
    const itemDay = localDayKey(new Date(item.dueMs), timezone);
    if (item.dueMs <= now.getTime()) {
      dueNow += 1;
      if (itemDay < todayKey) overdue += 1;
      continue;
    }
    if (itemDay === todayKey) {
      dueLaterToday += 1; // later tonight — neither backlog nor «فردا»
      continue;
    }
    const slot = byDay.get(itemDay);
    if (slot !== undefined) byDay.set(itemDay, slot + 1);
  }

  const days: ForecastDay[] = dayKeys.map((dateKey) => ({
    dateKey,
    label: dayLabel(dateKey),
    count: byDay.get(dateKey) ?? 0,
  }));

  if (degraded) {
    return {
      asOfISO: now.toISOString(),
      timezone,
      dueNow: null,
      overdue: null,
      dueLaterToday: null,
      days,
      tomorrowTotal: null,
      next3Total: null,
      next7Total: null,
      totalCards: null,
      degraded: true,
    };
  }

  return {
    asOfISO: now.toISOString(),
    timezone,
    dueNow,
    overdue,
    dueLaterToday,
    days,
    tomorrowTotal: days[0]!.count,
    next3Total: days.slice(0, 3).reduce((a, d) => a + d.count, 0),
    next7Total: days.reduce((a, d) => a + d.count, 0),
    totalCards: items.length,
    degraded: false,
  };
}

/** Dedupe by the queue's own primary-key law (one card per item) — a thin
 *  adapter over dedupeUnifiedEntries so the dedupe law lives in ONE file. */
export function dedupeItemDues(items: readonly ItemDue[]): ItemDue[] {
  const queueShaped: ReviewAllQueueEntry[] = items.map((i) => ({
    kind: i.kind,
    id: i.id,
    slot: i.slot,
    dueAt: new Date(i.dueMs).toISOString(),
    isFocus: false,
    state: 0,
  }));
  const deduped = dedupeUnifiedEntries(queueShaped);
  const byKey = new Map(items.map((i) => [`${i.kind}\u0000${i.id}\u0000${i.slot ?? ''}`, i]));
  return deduped.map((e) => byKey.get(`${e.kind}\u0000${e.id}\u0000${e.slot ?? ''}`)!);
}

/* ------------------------------------------------------------- the resolver */

/** A store-resolved validity set is `undefined` = every mode valid, or the
 *  explicit list (empty = no servable content — the item never counts). */
function hasAnyValid(valid: readonly string[] | undefined): boolean {
  return valid === undefined || valid.length > 0;
}

/** Read every engine's cards (PARALLEL; any failure → degraded) and build
 *  the forecast. READ-ONLY — no writes to any store, ever. */
export async function resolveReviewForecast(
  learnerId: string,
  timezone: string,
  now: Date = new Date(),
): Promise<ReviewForecast> {
  const {
    getKanaSrsStore,
    getVocabSrsStore,
    getKanjiSrsStore,
    getGrammarSrsStore,
    getIdiomSrsStore,
    getFsrsReviewStore,
  } = await import('@/lib/poc/stores');

  const [kanaCards, vocabCards, kanjiCards, grammarCards, idiomCards, legacyCards] = await Promise.all([
    getKanaSrsStore()
      .listCards(learnerId)
      .catch(() => null),
    getVocabSrsStore()
      .listCards(learnerId)
      .catch(() => null),
    getKanjiSrsStore()
      .listCards(learnerId)
      .catch(() => null),
    getGrammarSrsStore()
      .listCards(learnerId)
      .catch(() => null),
    getIdiomSrsStore()
      .listCards(learnerId)
      .catch(() => null),
    getFsrsReviewStore()
      .listCards(learnerId)
      .catch(() => null),
  ] as const);

  if (!kanaCards || !vocabCards || !kanjiCards || !grammarCards || !idiomCards || !legacyCards) {
    return buildForecast([], now, timezone, true);
  }

  const items: ItemDue[] = [];
  const push = (kind: ItemDue['kind'], id: string, slot: string | null, due: Date) => {
    items.push({ kind, id, slot, dueMs: due.getTime() });
  };

  for (const c of kanaCards as KanaSrsCard[]) {
    if (!hasAnyValid(c.validDimensions)) continue;
    push('kana', c.kanaId, null, new Date(c.card.due));
  }
  for (const c of vocabCards as VocabSrsCard[]) {
    if (!hasAnyValid(c.validFacets)) continue;
    push('vocab', c.wordId, null, new Date(c.card.due));
  }
  for (const c of kanjiCards as KanjiSrsCard[]) {
    if (!hasAnyValid(c.validModes)) continue;
    push('kanji', c.kanjiId, null, new Date(c.card.due));
  }
  for (const c of grammarCards as GrammarSrsCard[]) {
    if (!hasAnyValid(c.validModes)) continue;
    push('grammar', c.grammarId, null, new Date(c.card.due));
  }
  for (const c of idiomCards as IdiomSrsCard[]) {
    if (!hasAnyValid(c.validModes)) continue;
    push('idiom', c.idiomId, null, new Date(c.card.due));
  }
  for (const c of legacyCards as Array<{ itemId: string; kind: string; due: Date; state: number }>) {
    push('legacy', c.itemId, c.kind, new Date(c.due));
  }

  /* the ONE cross-store dedupe — the same law as the unified queue */
  return buildForecast(dedupeItemDues(items), now, timezone, false);
}
