/**
 * HANASO — REVIEW STATS (owner mission «رفع ریشه‌ای Review» §۵, 2026-12-08):
 * the ONE source of truth for every review counter in the product.
 *
 * The pre-fix code had THREE disagreeing counters: the nav badge read the
 * KANA store only (site-nav.tsx), Home read the LEGACY FSRS store only
 * (modules/home/server.ts), and the hub summed three stores itself — vocab
 * cards were invisible everywhere except /review/vocab, which is precisely
 * why the owner concluded «واژه‌ها وارد Review نشده‌اند» while 8 cards sat in
 * vocab_srs_cards (evidence: docs/missions/REVIEW-ROOT-CAUSES.md R1/R4).
 *
 * Rules this service enforces:
 *  - every surface (nav badge, Home card, hub, session pages, library) reads
 *    ITS numbers here — never from a store directly;
 *  - the units stay distinct and labeled: a dueTurn is ONE facet/dimension
 *    scheduling slot served by the queue; cardsTotal counts logical cards;
 *    todayReviewed counts submitted reviews (revlog rows) — three concepts,
 *    never merged;
 *  - one shared day boundary (REVIEW_DAY_TZ 04:00 — the legacy queue's
 *    documented 4am Asia/Tehran rule) decides «today»/«overdue» everywhere;
 *  - inactive categories (kanji / grammar / expressions) report honestly as
 *    `enabled:false` — no fake zeros dressed as real counts, no fake cards;
 *  - store outages degrade one category to null without poisoning the others.
 */
import {
  getFsrsReviewStore,
  getGrammarSrsStore,
  getIdiomSrsStore,
  getKanaSrsStore,
  getVocabSrsStore,
} from '@/lib/poc/stores';
import { buildKanaSrsQueueWithCount, KANA_SRS_DIMENSIONS, type KanaSrsCard } from '@/modules/kana-srs/scheduler';
import {
  buildUnifiedReviewQueue,
  categoryOfLegacyItem,
  countByCategory,
  type UnifiedReviewEntry,
} from './unified-queue';
import { buildVocabSrsQueueWithCount, VOCAB_SRS_FACETS, type VocabSrsCard } from '@/modules/vocab-srs/scheduler';

/** The product's shared review day boundary: 04:00 Asia/Tehran (the legacy
 *  queue's documented rendering rule, now THE boundary for every counter). */
export const REVIEW_DAY_TZ = 'Asia/Tehran';
export const REVIEW_DAY_START_HOUR = 4;

/** The start of the learner's «review day» containing `now` (04:00 Tehran). */
export function reviewDayStart(now: Date = new Date()): Date {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: REVIEW_DAY_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  let y = get('year');
  let mo = get('month');
  let d = get('day');
  const h = get('hour');
  // before 04:00 local ⇒ the review day started YESTERDAY (local calendar)
  if (h < REVIEW_DAY_START_HOUR) {
    const prev = new Date(Date.UTC(y, mo - 1, d) - 24 * 3600 * 1000);
    y = prev.getUTCFullYear();
    mo = prev.getUTCMonth() + 1;
    d = prev.getUTCDate();
  }
  // 04:00 Tehran = 00:30 UTC (standard time; +03:30) — but DST-era Iran now
  // stays +03:30 year-round, so compute the offset from the zone itself.
  const tzOffsetMin = tehranOffsetMinutes(now);
  const utcMs = Date.UTC(y, mo - 1, d, REVIEW_DAY_START_HOUR, 0, 0) - tzOffsetMin * 60_000;
  return new Date(utcMs);
}

/** Tehran's current offset in minutes (Iran fixed +03:30 since 2022). */
function tehranOffsetMinutes(now: Date): number {
  // explicit components — a bare {timeZone} format is DATE-ONLY in node (no
  // hour part) and silently produced NaN → Invalid Date (CI-caught 2026-12-08)
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: REVIEW_DAY_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const p = dtf.formatToParts(now).reduce<Record<string, string>>((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});
  const asUTC = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour) % 24, Number(p.minute));
  return Math.round((asUTC - now.getTime()) / 60_000);
}

/* ------------------------------------------------------------------ shapes */

export interface ReviewCategoryStats {
  /** The category's review engine is live (false = honest «به‌زودی»). */
  enabled: boolean;
  /** Queue-servable scheduling slots due ≤ now (facet/dimension/card turns).
   *  INTERNAL unit — a turn is one method's slot, not a review card. */
  dueTurns: number | null;
  /** PRIMARY review items due ≤ now — ONE per word / kana / legacy card.
   *  THE number every surface shows (the owner's «هر واژه یک Review Item
   *  اصلی است» law, R4 2026-12-10). A word with six due facets is ONE card. */
  dueCards: number | null;
  /** Of those turns, due BEFORE today's 04:00 Tehran boundary (عقب‌افتاده). */
  overdueTurns: number | null;
  /** Turns whose FSRS state is New (first cycle — «کارت‌های جدید»). */
  newTurns: number | null;
  /** Turns in Learning/Relearning state (multi-minute steps). */
  learningTurns: number | null;
  /** Logical cards enrolled (a word / a kana / a legacy item). */
  cardsTotal: number | null;
  /** Reviews submitted since the day boundary (revlog rows). */
  todayReviewed: number | null;
}

function emptyCategory(enabled: boolean): ReviewCategoryStats {
  return {
    enabled,
    dueTurns: enabled ? 0 : null,
    dueCards: enabled ? 0 : null,
    overdueTurns: enabled ? 0 : null,
    newTurns: enabled ? 0 : null,
    learningTurns: enabled ? 0 : null,
    cardsTotal: enabled ? 0 : null,
    todayReviewed: enabled ? 0 : null,
  };
}

export interface ReviewStats {
  kana: ReviewCategoryStats;
  vocab: ReviewCategoryStats;
  /** The retired FSRS-6 in-app cards (w-/s- text/audio) — a real legacy queue. */
  legacy: ReviewCategoryStats;
  kanji: ReviewCategoryStats;
  grammar: ReviewCategoryStats;
  /** IDIOM-SRS (2026-12-19): the idiom engine's own cards. */
  idiom: ReviewCategoryStats;
  phrases: ReviewCategoryStats;
  /** Sum of enabled categories' PRIMARY due cards (one per word/kana/item).
   *  null only if EVERY read failed. This is the nav/Home/Hub/session number. */
  totalDue: number | null;
  /** Sum of enabled categories' due TURNS (facet slots) — internal, never the
   *  display number. Kept for the queue/statistics contract and tests. */
  totalDueTurns: number | null;
  /** Sum of todayReviewed across enabled categories. */
  totalTodayReviewed: number | null;
  /** Remaining turns across ALL live review sessions (category + Review All). */
  sessionRemaining: number | null;
  /** Absolute UTC instant of the day boundary used (traceability). */
  dayStartISO: string;
}

/* -------------------------------------------------------------- bucketizing */

interface FacetLike {
  due: Date;
  state: number;
}

/** The pure counter behind kana/vocab buckets: one turn per facet/dimension
 *  whose FSRS Card exists, and one PRIMARY card per logical item with at least
 *  one due slot (R4: six due facets of one word = 6 turns, 1 card). Mirrors the
 *  stores' queue filter (due ≤ now, the writing opt-out is applied by the
 *  CALLER passing already-filtered cards). */
export function bucketizeFacetCards<
  T extends { facets?: Partial<Record<string, FacetLike>>; dimensions?: Partial<Record<string, FacetLike>> },
>(
  cards: T[],
  now: Date,
  dayStart: Date,
): Pick<ReviewCategoryStats, 'dueCards' | 'dueTurns' | 'overdueTurns' | 'newTurns' | 'learningTurns'> {
  let dueTurns = 0;
  let dueCards = 0;
  let overdueTurns = 0;
  let newTurns = 0;
  let learningTurns = 0;
  for (const card of cards) {
    const slots = card.facets ?? card.dimensions ?? {};
    let cardIsDue = false;
    for (const key of Object.keys(slots)) {
      const f = slots[key];
      if (!f) continue;
      const due = f.due instanceof Date ? f.due : new Date(f.due);
      if (due.getTime() <= now.getTime()) {
        dueTurns += 1;
        cardIsDue = true;
        if (due.getTime() < dayStart.getTime()) overdueTurns += 1;
        if (Number(f.state) === 0) newTurns += 1;
      }
      if (Number(f.state) === 1 || Number(f.state) === 3) learningTurns += 1;
    }
    if (cardIsDue) dueCards += 1;
  }
  return { dueCards, dueTurns, overdueTurns, newTurns, learningTurns };
}

/** The word-level vocab counter (owner mission 2026-12-11): ONE due card per
 *  word. The queue may carry several assessment turns for a coverage word;
 *  `dueCards` counts the word once, `dueTurns` counts the real turns. */
export function bucketizeVocabWordCards(
  cards: VocabSrsCard[],
  now: Date,
  dayStart: Date,
): Pick<ReviewCategoryStats, 'dueCards' | 'dueTurns' | 'overdueTurns' | 'newTurns' | 'learningTurns'> {
  const { entries, dueCount } = buildVocabSrsQueueWithCount(cards, now, Number.MAX_SAFE_INTEGER);
  let overdueTurns = 0;
  let newTurns = 0;
  let learningTurns = 0;
  for (const entry of entries) {
    if (Date.parse(entry.dueAt) < dayStart.getTime()) overdueTurns += 1;
    if (Number(entry.state) === 0) newTurns += 1;
    if (Number(entry.state) === 1 || Number(entry.state) === 3) learningTurns += 1;
  }
  return { dueCards: dueCount, dueTurns: entries.length, overdueTurns, newTurns, learningTurns };
}

/** The word-level kana counter (owner mission 2026-12-11): ONE due card per
 *  kana. The queue may carry several assessment turns for a coverage kana;
 *  `dueCards` counts the kana once, `dueTurns` counts the real turns. */
export function bucketizeKanaWordCards(
  cards: KanaSrsCard[],
  now: Date,
  dayStart: Date,
): Pick<ReviewCategoryStats, 'dueCards' | 'dueTurns' | 'overdueTurns' | 'newTurns' | 'learningTurns'> {
  const { entries, dueCount } = buildKanaSrsQueueWithCount(cards, now, Number.MAX_SAFE_INTEGER);
  let overdueTurns = 0;
  let newTurns = 0;
  let learningTurns = 0;
  for (const entry of entries) {
    if (Date.parse(entry.dueAt) < dayStart.getTime()) overdueTurns += 1;
    if (Number(entry.state) === 0) newTurns += 1;
    if (Number(entry.state) === 1 || Number(entry.state) === 3) learningTurns += 1;
  }
  return { dueCards: dueCount, dueTurns: entries.length, overdueTurns, newTurns, learningTurns };
}

/* ----------------------------------------------------------------- resolve */

/** The ONE stats read every surface calls. Never throws — per-category
 *  failures read as null (that category renders its own honest failure). */
export async function resolveReviewStats(learnerId: string, now: Date = new Date()): Promise<ReviewStats> {
  const dayStart = reviewDayStart(now);

  const kana = emptyCategory(true);
  const vocab = emptyCategory(true);
  const legacy = emptyCategory(false);
  const kanji = emptyCategory(true);
  const grammar = emptyCategory(true);
  const idiom = emptyCategory(true);
  const phrases = emptyCategory(true);

  const safe = async <T>(fn: () => Promise<T>): Promise<T | null> => {
    try {
      return await fn();
    } catch {
      return null;
    }
  };

  // ——— every store read + THE unified queue build run IN PARALLEL. The queue
  // is the ONE source of truth for due counts: Review All, the Vocabulary/Kana
  // filters, the hub and the nav badge all read the same entries (REVIEW-
  // WRITING §3). The store reads below only supply totals/today's revlogs. ———
  const [
    kanaCards,
    kanaReviewed,
    vocabCards,
    vocabReviewed,
    legacyCards,
    legacyReviewed,
    grammarCards,
    idiomCards,
    sessionRemaining,
    unified,
  ] = (await Promise.all([
    safe(() => getKanaSrsStore().listCards(learnerId)),
    safe(() => getKanaSrsStore().countReviewsSince(learnerId, dayStart)),
    safe(() => getVocabSrsStore().listCards(learnerId)),
    safe(() => getVocabSrsStore().countReviewsSince(learnerId, dayStart)),
    safe(() => getFsrsReviewStore().listCards(learnerId)),
    safe(() => getFsrsReviewStore().countReviewsSince(learnerId, dayStart)),
    /* GRAMMAR-REVIEW (2026-12-16): the grammar engine's OWN cards — the
     * category total is the engine count + the still-live legacy gr rows
     * (retired rows leave the grammar bucket by their kind). */
    safe(() => getGrammarSrsStore().listCards(learnerId)),
    /* IDIOM-SRS (2026-12-19): the idiom engine's OWN cards — no legacy twin. */
    safe(() => getIdiomSrsStore().listCards(learnerId)),
    safe(() => sumSessionRemaining(learnerId)),
    safe(() => buildUnifiedReviewQueue(learnerId, now, 200)),
  ])) as [
    KanaSrsCard[] | null,
    number | null,
    VocabSrsCard[] | null,
    number | null,
    Array<{ itemId: string; kind: string; due: Date; state: number }> | null,
    number | null,
    Array<{ grammarId: string }> | null,
    Array<{ idiomId: string }> | null,
    number | null,
    UnifiedReviewEntry[] | null,
  ];

  const counts = unified ? countByCategory(unified, now, dayStart) : null;
  const buckets: Record<'kana' | 'vocab' | 'kanji' | 'grammar' | 'idiom' | 'phrases' | 'legacy', ReviewCategoryStats> =
    {
      kana,
      vocab,
      kanji,
      grammar,
      idiom,
      phrases,
      legacy,
    };
  for (const cat of ['kana', 'vocab', 'kanji', 'grammar', 'idiom', 'phrases', 'legacy'] as const) {
    const c = counts?.[cat];
    if (!c) {
      buckets[cat]!.dueTurns = null;
      continue;
    }
    Object.assign(buckets[cat]!, c);
  }

  // ——— logical card totals (the queue counts DUE cards; the library totals
  // come from the stores). Legacy rows are attributed to their real category. ———
  if (kanaCards) kana.cardsTotal = kanaCards.length;
  if (vocabCards) vocab.cardsTotal = vocabCards.length;
  if (legacyCards) {
    let kanaLegacy = 0;
    let vocabLegacy = 0;
    let kanjiLegacy = 0;
    let grammarLegacy = 0;
    let idiomLegacy = 0; // CP8: multi-word chrk + s-line lines
    let otherLegacy = 0;
    for (const c of legacyCards) {
      switch (categoryOfLegacyItem(c.itemId, c.kind)) {
        case 'kana':
          kanaLegacy += 1;
          break;
        case 'vocab':
          vocabLegacy += 1;
          break;
        case 'kanji':
          kanjiLegacy += 1;
          break;
        case 'grammar':
          grammarLegacy += 1;
          break;
        case 'idiom':
          idiomLegacy += 1;
          break;
        default:
          otherLegacy += 1;
      }
    }
    kana.cardsTotal = (kana.cardsTotal ?? 0) + kanaLegacy;
    vocab.cardsTotal = (vocab.cardsTotal ?? 0) + vocabLegacy;
    kanji.cardsTotal = kanjiLegacy;
    grammar.cardsTotal = grammarLegacy + (grammarCards?.length ?? 0);
    phrases.cardsTotal = 0; // the two-label law: no card classifies as «عبارت» any more
    legacy.cardsTotal = otherLegacy;
    idiom.cardsTotal = (idiom.cardsTotal ?? 0) + idiomLegacy;
  }
  if (idiomCards) idiom.cardsTotal = (idiom.cardsTotal ?? 0) + idiomCards.length;

  // ——— today's submitted reviews (revlog rows) ———
  kana.todayReviewed = kanaReviewed;
  vocab.todayReviewed = vocabReviewed;
  // the legacy store holds kanji/grammar/phrase reviews too; its count stays on
  // the legacy bucket (no fake per-category split without a revlog kind scan)
  legacy.todayReviewed = legacyReviewed;

  const categoryList: ReviewCategoryStats[] = [kana, vocab, kanji, grammar, idiom, phrases, legacy];
  const dueValues = categoryList.map((c) => c.dueCards);
  const turnValues = categoryList.map((c) => c.dueTurns);
  const totalDue = dueValues.every((v) => v === null) ? null : dueValues.reduce<number>((a, v) => a + (v ?? 0), 0);
  const totalDueTurns = turnValues.every((v) => v === null)
    ? null
    : turnValues.reduce<number>((a, v) => a + (v ?? 0), 0);
  const totalTodayReviewed =
    kana.todayReviewed === null && vocab.todayReviewed === null && legacy.todayReviewed === null
      ? null
      : (kana.todayReviewed ?? 0) + (vocab.todayReviewed ?? 0) + (legacy.todayReviewed ?? 0);

  return {
    kana,
    vocab,
    legacy,
    kanji,
    grammar,
    idiom,
    phrases,
    totalDue,
    totalDueTurns,
    totalTodayReviewed,
    sessionRemaining,
    dayStartISO: dayStart.toISOString(),
  };
}

async function sumSessionRemaining(learnerId: string): Promise<number> {
  const { getReviewAllSessionStore } = await import('@/lib/poc/stores');
  const [kanaSession, vocabSession, allSession] = await Promise.all([
    getKanaSrsStore()
      .getSession(learnerId)
      .catch(() => null),
    getVocabSrsStore()
      .getSession(learnerId)
      .catch(() => null),
    getReviewAllSessionStore()
      .getSession(learnerId)
      .catch(() => null),
  ]);
  let sum = 0;
  if (kanaSession && Array.isArray(kanaSession.queue)) {
    sum += Math.max(kanaSession.queue.length - kanaSession.position, 0);
  }
  if (vocabSession && Array.isArray(vocabSession.queue)) {
    const remainingWords = new Set(vocabSession.queue.slice(vocabSession.position).map((entry) => entry.wordId));
    sum += remainingWords.size;
  }
  if (allSession && Array.isArray(allSession.queue)) {
    const remaining = allSession.queue.slice(allSession.position) as Array<{
      kind: string;
      id: string;
      slot?: string | null;
    }>;
    const keys = new Set(
      remaining.map((entry) =>
        entry.kind === 'vocab' ? `vocab:${entry.id}` : `${entry.kind}:${entry.id}:${entry.slot ?? ''}`,
      ),
    );
    sum += keys.size;
  }
  return sum;
}

/* ------------------------------------------------------------- the nav badge */

/** The ONE badge number: totalDue of the enabled categories. null → the
 *  badge-less nav (store outage / no identity) — never a fake number. */
export async function resolveReviewBadgeCount(): Promise<number | null> {
  try {
    const { resolveLearnerId } = await import('@/lib/learner/server');
    const learnerId = await resolveLearnerId();
    const stats = await resolveReviewStats(learnerId, new Date());
    return stats.totalDue;
  } catch {
    return null;
  }
}

/* re-exports so callers import dimension lists from one module */
export { KANA_SRS_DIMENSIONS, VOCAB_SRS_FACETS };
