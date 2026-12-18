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
import { getFsrsReviewStore, getKanaSrsStore, getKanjiSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import { buildKanaSrsQueueWithCount, KANA_SRS_DIMENSIONS, type KanaSrsCard } from '@/modules/kana-srs/scheduler';
import { buildVocabSrsQueueWithCount, VOCAB_SRS_FACETS, type VocabSrsCard } from '@/modules/vocab-srs/scheduler';
import { buildKanjiSrsQueueWithCount, KANJI_SRS_FACETS, type KanjiSrsCard } from '@/modules/kanji-srs/scheduler';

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

/** The word-level KANJI counter (KANJI-ADAPTIVE-SRS 2026-12-19): ONE due card
 *  per kanji. The queue may carry rotation turns (up to six per fresh kanji);
 *  `dueCards` counts the kanji once, `dueTurns` counts the real turns. */
export function bucketizeKanjiWordCards(
  cards: KanjiSrsCard[],
  now: Date,
  dayStart: Date,
): Pick<ReviewCategoryStats, 'dueCards' | 'dueTurns' | 'overdueTurns' | 'newTurns' | 'learningTurns'> {
  const { entries, dueCount } = buildKanjiSrsQueueWithCount(cards, now, Number.MAX_SAFE_INTEGER);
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

/** Legacy FSRS rows: one row = one card = one turn (no facet split). */
function bucketizeLegacy(cards: Array<{ due: Date; state: number }>, now: Date, dayStart: Date) {
  let dueTurns = 0;
  let overdueTurns = 0;
  let newTurns = 0;
  let learningTurns = 0;
  for (const c of cards) {
    const due = c.due instanceof Date ? c.due : new Date(c.due);
    if (due.getTime() <= now.getTime()) {
      dueTurns += 1;
      if (due.getTime() < dayStart.getTime()) overdueTurns += 1;
      if (Number(c.state) === 0) newTurns += 1;
    }
    if (Number(c.state) === 1 || Number(c.state) === 3) learningTurns += 1;
  }
  return { dueCards: dueTurns, dueTurns, overdueTurns, newTurns, learningTurns };
}

/* ----------------------------------------------------------------- resolve */

/** The ONE stats read every surface calls. Never throws — per-category
 *  failures read as null (that category renders its own honest failure). */
export async function resolveReviewStats(learnerId: string, now: Date = new Date()): Promise<ReviewStats> {
  const dayStart = reviewDayStart(now);

  const kana = emptyCategory(true);
  const vocab = emptyCategory(true);
  const legacy = emptyCategory(true);
  /* KANJI-ADAPTIVE-SRS (2026-12-19): the kanji category goes LIVE. */
  const kanji = emptyCategory(true);
  const grammar = emptyCategory(false);
  const phrases = emptyCategory(false);

  const safe = async <T>(fn: () => Promise<T>): Promise<T | null> => {
    try {
      return await fn();
    } catch {
      return null;
    }
  };

  // ——— every category reads IN PARALLEL (REVIEW-STABILITY R2): the TTFB is
  //  the SLOWEST branch, not the sum of sequential round-trips. The output
  //  is bit-identical to the sequential version (same reads, same buckets). ———
  const [kanaCards, kanaReviewed, vocabCards, vocabReviewed, legacyCards, legacyReviewed, sessionRemaining, kanjiCards, kanjiReviewed] =
    await Promise.all([
      safe(() => getKanaSrsStore().listCards(learnerId)) as Promise<KanaSrsCard[] | null>,
      safe(() => getKanaSrsStore().countReviewsSince(learnerId, dayStart)),
      safe(() => getVocabSrsStore().listCards(learnerId)) as Promise<VocabSrsCard[] | null>,
      safe(() => getVocabSrsStore().countReviewsSince(learnerId, dayStart)),
      safe(() => getFsrsReviewStore().listCards(learnerId)) as Promise<Array<{ due: Date; state: number }> | null>,
      safe(() => getFsrsReviewStore().countReviewsSince(learnerId, dayStart)),
      safe(() => sumSessionRemaining(learnerId)),
      safe(() => getKanjiSrsStore().listCards(learnerId)) as Promise<KanjiSrsCard[] | null>,
      safe(() => getKanjiSrsStore().countReviewsSince(learnerId, dayStart)),
    ]);

  // ——— kana: cards + counts + today's revlogs ———
  if (kanaCards) {
    Object.assign(kana, bucketizeKanaWordCards(kanaCards, now, dayStart), {
      cardsTotal: kanaCards.length,
    });
  } else {
    kana.dueTurns = null;
  }
  kana.todayReviewed = kanaReviewed;

  // ——— vocab: ONE due card per word (the word-level law). The cards arrive
  // from the store with their valid mode set already resolved (prefs + the
  // word's own audio), so a parked mode is honestly absent from the queue and
  // from every counter — the same source the session reads. ———
  if (vocabCards) {
    Object.assign(vocab, bucketizeVocabWordCards(vocabCards, now, dayStart), {
      cardsTotal: vocabCards.length,
    });
  } else {
    vocab.dueTurns = null;
  }
  vocab.todayReviewed = vocabReviewed;

  // ——— legacy FSRS cards ———
  if (legacyCards) {
    Object.assign(legacy, bucketizeLegacy(legacyCards, now, dayStart), { cardsTotal: legacyCards.length });
  } else {
    legacy.dueTurns = null;
  }
  legacy.todayReviewed = legacyReviewed;

  // ——— kanji: ONE due card per kanji (the word-level law) ———
  if (kanjiCards) {
    Object.assign(kanji, bucketizeKanjiWordCards(kanjiCards, now, dayStart), {
      cardsTotal: kanjiCards.length,
    });
  } else {
    kanji.dueTurns = null;
  }
  kanji.todayReviewed = kanjiReviewed;

  const enabledDue = [kana.dueCards, vocab.dueCards, legacy.dueCards, kanji.dueCards];
  const enabledDueTurns = [kana.dueTurns, vocab.dueTurns, legacy.dueTurns, kanji.dueTurns];
  const enabledReviewed = [kana.todayReviewed, vocab.todayReviewed, legacy.todayReviewed, kanji.todayReviewed];
  const totalDue =
    enabledDue.some((v) => v === null) && enabledDue.every((v) => v === null)
      ? null
      : enabledDue.reduce<number>((a, v) => a + (v ?? 0), 0);
  const totalDueTurns =
    enabledDueTurns.some((v) => v === null) && enabledDueTurns.every((v) => v === null)
      ? null
      : enabledDueTurns.reduce<number>((a, v) => a + (v ?? 0), 0);
  const totalTodayReviewed = enabledReviewed.every((v) => v === null)
    ? null
    : enabledReviewed.reduce<number>((a, v) => a + (v ?? 0), 0);

  return {
    kana,
    vocab,
    legacy,
    kanji,
    grammar,
    phrases,
    totalDue,
    totalDueTurns,
    totalTodayReviewed,
    sessionRemaining,
    dayStartISO: dayStart.toISOString(),
  };
}

/** Remaining review items across every live review session — category
 *  sessions AND the Review All session. A vocab word is ONE item even when its
 *  coverage queue carries several assessment turns (mission §۶: counters are
 *  PRIMARY review items, not methods). */
async function sumSessionRemaining(learnerId: string): Promise<number> {
  const { getReviewAllSessionStore } = await import('@/lib/poc/stores');
  const [kanaSession, vocabSession, allSession, kanjiSession] = await Promise.all([
    getKanaSrsStore()
      .getSession(learnerId)
      .catch(() => null),
    getVocabSrsStore()
      .getSession(learnerId)
      .catch(() => null),
    getReviewAllSessionStore()
      .getSession(learnerId)
      .catch(() => null),
    getKanjiSrsStore()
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
  if (kanjiSession && Array.isArray(kanjiSession.queue)) {
    const remainingKanji = new Set(kanjiSession.queue.slice(kanjiSession.position).map((entry) => entry.kanjiId));
    sum += remainingKanji.size;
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
export { KANA_SRS_DIMENSIONS, VOCAB_SRS_FACETS, KANJI_SRS_FACETS };
