/**
 * HANASO — UNIFIED REVIEW QUEUE (REVIEW-WRITING §3, owner mission 2026-12-13).
 *
 * THE ARCHITECTURAL LAW: Review All, Vocabulary and Kana are NOT three review
 * systems. They are THREE VIEWS of ONE queue. This module is the ONE source
 * of truth every surface reads:
 *
 *   buildUnifiedReviewQueue(learnerId, now)
 *     → the mixed, scheduler-ordered queue across every ACTIVE store
 *       (kana-srs + vocab-srs + the legacy FSRS cards)
 *     → every entry carries its canonical CATEGORY (kana / vocab / kanji /
 *       grammar / phrases) derived from its store and kind
 *     → cross-store duplicates are removed (a legacy `kn` card whose kana
 *       already lives in kana-srs is the SAME primary card; a legacy `w`/`s`
 *       word already in vocab-srs is the SAME word)
 *
 * `Review All` = the whole queue. `Vocabulary` = the queue filtered by
 * `category === 'vocab'`. `Kana` = filtered by `'kana'`. The filters carry NO
 * scheduler, NO session and NO counting logic of their own — they are pure
 * predicates over the same entries.
 *
 * The legacy `kn`/`w`/`s` cards are classified by their real content kind, not
 * by the store they happen to live in — the production 8/14/0 split was exactly
 * this: 8 vocab-srs cards + 6 legacy cards (chrk/gr/kj-*) = 14, while
 * `/review/kana` ignored the legacy kana rows and showed 0. One queue fixes the
 * split and makes every counter agree by construction.
 */
import { buildReviewAllQueue, reviewAllRefKey, type ReviewAllQueueEntry, type ReviewAllQueueRef } from './all-queue';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
import { grammarIdOfLegacyItem } from '@/modules/grammar-srs/resolve';

/** The canonical review categories. `legacy` is the honest bucket for an
 *  unknown kind — never silently merged into a real category. */
export type ReviewCategory = 'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'phrases' | 'legacy';

/** The categories the hub exposes as filter doors (legacy has no door). */
export const REVIEW_CATEGORY_DOORS = ['kana', 'vocab', 'kanji', 'grammar', 'idiom', 'phrases'] as const;
export type ReviewDoorCategory = (typeof REVIEW_CATEGORY_DOORS)[number];

/** The one mixed entry every surface renders. `category` is derived, never
 *  stored twice — the ref stays the persistable {kind,id,slot} shape. */
export interface UnifiedReviewEntry extends ReviewAllQueueEntry {
  category: ReviewCategory;
}

/** Classify one legacy FSRS card kind into its canonical category. NOTE
 *  (CP8, 2026-12-24): `chrk`/`s-line` are NOT classified here — their
 *  learner-visible category is TERM-AWARE (see `categoryOfLegacyItem`):
 *  a single-word expression (はい) is a واژه; a multi-word one
 *  (よろしく おねがいします) is an اصطلاح. */
export function categoryOfLegacyKind(kind: string | null | undefined): ReviewCategory {
  switch (kind) {
    case 'kn':
    case 'kn-disc':
      return 'kana';
    case 'w':
    case 's':
    case 'w-p':
      return 'vocab';
    case 'kj-rec':
    case 'kj-wri':
      return 'kanji';
    case 'gr':
      return 'grammar';
    default:
      return 'legacy';
  }
}

/* ── CP8 (2026-12-24) — THE TWO-LABEL LAW (واژه/اصطلاح) ────────────────────
 * The learner sees ONLY واژه / اصطلاح for the word-like legacy cards:
 *   - a `chrk` whose authored term has NO space → واژه (vocab);
 *   - a multi-word `chrk` or an `s-line` dialogue line → اصطلاح (idiom).
 * Internal kinds (`chrk`, `s-line`) stay internal — the classification is a
 * display/queue-level law; the engines, stores and persisted refs NEVER
 * change. Memoized: the content registry is static content. */
const legacyItemCategory = new Map<string, ReviewCategory>();

export function categoryOfLegacyItem(itemId: string, kind: string | null | undefined): ReviewCategory {
  if (kind !== 'chrk' && kind !== 's-line') return categoryOfLegacyKind(kind);
  if (kind === 's-line') return 'idiom'; // a dialogue line — multi-word by nature
  const cached = legacyItemCategory.get(itemId);
  if (cached) return cached;
  let category: ReviewCategory = 'legacy';
  try {
    const resolved = resolveReviewCard(itemId, 'chrk');
    /* the authored spacing IS the authoring law: multi-word expressions
     * carry a space (よろしく おねがいします), single words do not (はい).
     * Unresolvable content (term empty) → the honest `legacy` bucket. */
    const term = resolved?.term ?? '';
    if (!term) category = 'legacy';
    else category = /\s/.test(term) ? 'idiom' : 'vocab';
  } catch {
    category = 'legacy';
  }
  legacyItemCategory.set(itemId, category);
  return category;
}

/** Classify a persistable queue ref (kana-srs / vocab-srs / kanji-srs /
 *  grammar-srs / legacy). */
export function categoryOfRef(ref: ReviewAllQueueRef): ReviewCategory {
  if (ref.kind === 'kana') return 'kana';
  if (ref.kind === 'vocab') return 'vocab';
  if (ref.kind === 'kanji') return 'kanji';
  if (ref.kind === 'grammar') return 'grammar';
  if (ref.kind === 'idiom') return 'idiom';
  return categoryOfLegacyItem(ref.id, ref.slot ?? '');
}

/** The logical primary key — one per kana / word / legacy card. */
export function primaryKeyOfRef(ref: ReviewAllQueueRef): string {
  if (ref.kind === 'legacy') return `legacy\u0000${ref.id}`;
  return `${ref.kind}\u0000${ref.id}`;
}

/** Parse the kana id out of a legacy `kn` item id (kn-rec-hira-a → hira-a). */
function legacyKanaId(itemId: string): string | null {
  const m = itemId.match(/(?:hira|kata)-[a-z]+/);
  return m ? m[0] : null;
}

/** Parse the kanji id out of a legacy `kj` item id (kj-rec-kj-4eba → kj-4eba). */
function legacyKanjiId(itemId: string): string | null {
  const m = itemId.match(/^kj-(?:rec|wri)-(kj-[0-9a-f]+)$/);
  return m ? m[1]! : null;
}

/** The word stem of a legacy `w`/`s` item id (w-fm01-anokata → anokata). */
function legacyWordStem(itemId: string): string | null {
  const parts = itemId.split('-');
  return parts.length > 0 ? parts[parts.length - 1]! : null;
}

/** The grammar cluster id of a legacy `gr` item id — the legacy fsrs row's
 *  itemId IS the cluster's fsrs.gr id (gr-fm01-desu-identity → the engine's
 *  primary id gr-desu-identity via the content registry). */
function legacyGrammarId(itemId: string): string | null {
  return grammarIdOfLegacyItem(itemId);
}

/**
 * Remove cross-store duplicates: one primary card exactly once.
 *  - a legacy `kn` whose kana already has a live kana-srs card → drop the
 *    legacy row (the kana-srs engine owns that card);
 *  - a legacy `w`/`s` whose word already has a live vocab-srs card → drop it;
 *  - a legacy `kj-rec`/`kj-wri` whose kanji already has a live kanji-srs
 *    card → drop BOTH legacy rows (the kanji engine owns the kanji's ONE
 *    card — the two-schedule pair is retired);
 *  - a legacy `gr` whose grammar already has a live grammar-srs card → drop
 *    the legacy row (the grammar engine owns the grammar's ONE card —
 *    GRAMMAR-REVIEW 2026-12-16);
 *  - then the ordinary kind+id dedupe (one primary item never served twice).
 * Order is preserved (the scheduler's order is never re-sorted).
 */
export function dedupeUnifiedEntries(entries: ReviewAllQueueEntry[]): ReviewAllQueueEntry[] {
  const kanaIds = new Set(entries.filter((e) => e.kind === 'kana').map((e) => e.id));
  const wordStems = new Set(entries.filter((e) => e.kind === 'vocab').map((e) => e.id.replace(/^voc-/, '')));
  const kanjiIds = new Set(entries.filter((e) => e.kind === 'kanji').map((e) => e.id));
  const grammarIds = new Set(entries.filter((e) => e.kind === 'grammar').map((e) => e.id));
  const seen = new Set<string>();
  const out: ReviewAllQueueEntry[] = [];
  for (const e of entries) {
    if (e.kind === 'legacy') {
      const category = categoryOfLegacyKind(e.slot ?? '');
      if (category === 'kana') {
        const kanaId = legacyKanaId(e.id);
        if (kanaId && kanaIds.has(kanaId)) continue;
      }
      if (category === 'vocab') {
        const stem = legacyWordStem(e.id);
        if (stem && wordStems.has(stem)) continue;
      }
      if (category === 'kanji') {
        const kanjiId = legacyKanjiId(e.id);
        if (kanjiId && kanjiIds.has(kanjiId)) continue;
      }
      if (category === 'grammar') {
        const grammarId = legacyGrammarId(e.id);
        if (grammarId && grammarIds.has(grammarId)) continue;
      }
    }
    const key = reviewAllRefKey(e);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(e);
  }
  return out;
}

/**
 * THE unified queue — one build, one category per entry. Every surface (the
 * Review All session, the Vocabulary/Kana filtered views, the hub counters and
 * the nav badge) reads THIS; no surface may build its own queue.
 */
export async function buildUnifiedReviewQueue(
  learnerId: string,
  now: Date,
  limit = 200,
): Promise<UnifiedReviewEntry[]> {
  const raw = await buildReviewAllQueue(learnerId, now, limit);
  return dedupeUnifiedEntries(raw).map((e) => ({ ...e, category: categoryOfRef(e) }));
}

/** CP7 (2026-12-24) — the drained-deck learning-loop summary: the
 * learning/relearning cards that entered the fresh build through the
 * learn-ahead window (their minute-step is still in the future). READ-ONLY.
 * `null` → nothing remains in the session window → the honest done screen. */
export interface LearningLoopSummary {
  count: number;
  /** The EARLIEST step time among the early entries (ISO). */
  nextDueAt: string;
}

export async function summarizeEarlyQueue(
  learnerId: string,
  now: Date,
): Promise<LearningLoopSummary | null> {
  let raw: ReviewAllQueueEntry[];
  try {
    raw = await buildReviewAllQueue(learnerId, now, 200);
  } catch {
    return null; // the runner falls back to the plain done screen
  }
  const early = dedupeUnifiedEntries(raw).filter((e) => e.early === true);
  if (early.length === 0) return null;
  let nextDueAt = early[0]!.dueAt;
  for (const e of early) if (e.dueAt < nextDueAt) nextDueAt = e.dueAt;
  return { count: early.length, nextDueAt };
}

/** A pure filter — no scheduler, no session, no counting logic. */
export function filterReviewEntries(
  entries: UnifiedReviewEntry[],
  category: ReviewCategory | 'all',
): UnifiedReviewEntry[] {
  return category === 'all' ? entries : entries.filter((e) => e.category === category);
}

export interface CategoryCounts {
  /** PRIMARY review items (one per kana / word / legacy card) — the display number. */
  dueCards: number;
  /** Real assessment turns (a coverage word can carry several). */
  dueTurns: number;
  overdueTurns: number;
  newTurns: number;
  learningTurns: number;
}

/** Count the unified queue per category — the ONE counter definition. */
export function countByCategory(
  entries: UnifiedReviewEntry[],
  now: Date,
  dayStart: Date,
): Record<ReviewCategory, CategoryCounts> & { total: CategoryCounts } {
  const empty = (): CategoryCounts => ({
    dueCards: 0,
    dueTurns: 0,
    overdueTurns: 0,
    newTurns: 0,
    learningTurns: 0,
  });
  const out = {
    kana: empty(),
    vocab: empty(),
    kanji: empty(),
    grammar: empty(),
    idiom: empty(),
    phrases: empty(),
    legacy: empty(),
    total: empty(),
  };
  const primarySeen = new Map<ReviewCategory, Set<string>>();
  for (const c of Object.keys(out) as ReviewCategory[]) primarySeen.set(c, new Set<string>());
  for (const e of entries) {
    const bucket = out[e.category]!;
    bucket.dueTurns += 1;
    out.total.dueTurns += 1;
    if (Date.parse(e.dueAt) < dayStart.getTime()) {
      bucket.overdueTurns += 1;
      out.total.overdueTurns += 1;
    }
    if (Number(e.state) === 0) {
      bucket.newTurns += 1;
      out.total.newTurns += 1;
    }
    if (Number(e.state) === 1 || Number(e.state) === 3) {
      bucket.learningTurns += 1;
      out.total.learningTurns += 1;
    }
    const key = primaryKeyOfRef(e);
    if (!primarySeen.get(e.category)!.has(key)) {
      primarySeen.get(e.category)!.add(key);
      bucket.dueCards += 1;
      out.total.dueCards += 1;
    }
  }
  void now;
  return out;
}

/** Re-exported so callers import the ref key from one module. */
export { reviewAllRefKey };
