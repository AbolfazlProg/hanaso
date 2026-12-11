/**
 * HANASO — WORD-LEVEL SRS DATA MIGRATION (owner mission 2026-12-11 §۵).
 *
 * The pre-word-level rows carry ONE FSRS schedule per facet. The new model
 * carries ONE FSRS card per word. This module is the documented, deterministic
 * mapping from the old per-facet state to the new word-level state — pure, so
 * it can be dry-run and unit-tested without a database.
 *
 * THE MAPPING (mission §۵ — «وضعیت جدید FSRS اصلی واژه باید براساس یک نگاشت
 * مشخص و مستند ایجاد شود»):
 *
 *  1. **Replay the real review history** (preferred). Every vocab revlog of the
 *     word, in chronological order, is replayed through the SAME FSRS engine as
 *     a retrieval of THE WORD. The result is the word's single card: a real
 *     state derived from real reviews, never a reset and never a synthetic
 *     interval. The first revlog's `card_before` seeds the replay when present;
 *     otherwise an empty card at the first review instant.
 *  2. **Primary facet fallback** (rows with schedules but no revlogs — e.g. a
 *     legacy carry): the most mature facet card (highest reps, then stability,
 *     then earliest due) becomes the word card. Its due is preserved exactly.
 *  3. **Empty** (a row with neither): a New card at the migration instant.
 *
 * The old per-facet map is archived verbatim in `legacy_facets` for audit. The
 * per-mode performance history is rebuilt from the revlogs (counts, last
 * rating, last-reviewed instant, hard streak, last five ratings). No revlog row
 * is modified or deleted.
 */
import { createEmptyCard, Rating, type Card, type Grade } from 'ts-fsrs';
import type { FsrsRating } from '../fsrs/integration';
import { engineFor, type FsrsProfile } from '../kana-srs/engine';
import {
  derivedPhase,
  normalizeFacetPerf,
  VOCAB_SRS_FACETS,
  type VocabFacetPerf,
  type VocabSrsFacet,
} from './scheduler';

export interface MigrationRevlogInput {
  facet: string;
  rating: FsrsRating;
  reviewedAt: Date;
  cardBefore?: Card | null;
}

export interface WordLevelMigrationInput {
  wordId: string;
  facets: Partial<Record<VocabSrsFacet, Card>>;
  revlogs: readonly MigrationRevlogInput[];
  introducedAt?: Record<string, string>;
  now: Date;
  profile?: FsrsProfile | null;
  /** The valid mode set; defaults to all six for the denormalized phase (the
   *  store re-derives it from prefs/audio on every read). */
  validFacets?: readonly VocabSrsFacet[];
}

export type WordLevelMigrationStrategy = 'replay-revlogs' | 'primary-facet' | 'empty';

export interface WordLevelMigrationResult {
  card: Card;
  facetStats: Partial<Record<VocabSrsFacet, VocabFacetPerf>>;
  introducedAt: Record<string, string>;
  phase: 'coverage' | 'adaptive';
  strategy: WordLevelMigrationStrategy;
  sourceFacets: VocabSrsFacet[];
  revlogCount: number;
}

const GRADE_BY_RATING: Record<FsrsRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

/** The pure mapping. Deterministic for the same input; never mutates input. */
export function migrateWordToWordLevel(input: WordLevelMigrationInput): WordLevelMigrationResult {
  const { facets, revlogs, now } = input;
  const logs = [...revlogs].sort((a, b) => a.reviewedAt.getTime() - b.reviewedAt.getTime());
  const engine = engineFor(input.profile ?? null);
  let card: Card;
  let strategy: WordLevelMigrationStrategy;

  if (logs.length > 0) {
    const seed = logs[0]!.cardBefore ? deserializeCard(logs[0]!.cardBefore!) : createEmptyCard(logs[0]!.reviewedAt);
    card = seed;
    for (const log of logs) {
      card = engine.next(card, log.reviewedAt, GRADE_BY_RATING[log.rating]).card;
    }
    strategy = 'replay-revlogs';
  } else {
    const present = VOCAB_SRS_FACETS.map((facet) => ({ facet, card: facets[facet] })).filter(
      (entry): entry is { facet: VocabSrsFacet; card: Card } => Boolean(entry.card),
    );
    if (present.length === 0) {
      card = createEmptyCard(now);
      strategy = 'empty';
    } else {
      present.sort((a, b) => {
        const ac = deserializeCard(a.card);
        const bc = deserializeCard(b.card);
        if (ac.reps !== bc.reps) return bc.reps - ac.reps;
        if (ac.stability !== bc.stability) return bc.stability - ac.stability;
        return ac.due.getTime() - bc.due.getTime();
      });
      card = deserializeCard(present[0]!.card);
      strategy = 'primary-facet';
    }
  }

  /* ——— rebuild the per-mode performance history from the REAL logs ——— */
  const facetStats: Partial<Record<VocabSrsFacet, VocabFacetPerf>> = {};
  const facetSet = new Set<VocabSrsFacet>([
    ...VOCAB_SRS_FACETS.filter((facet) => facets[facet] !== undefined),
    ...logs.map((log) => log.facet as VocabSrsFacet).filter((f) => VOCAB_SRS_FACETS.includes(f)),
  ]);
  for (const facet of facetSet) {
    const facetLogs = logs.filter((log) => log.facet === facet);
    const legacyCard = facets[facet] ? deserializeCard(facets[facet]!) : null;
    const timesSeen = facetLogs.length || legacyCard?.reps || 0;
    const lastLog = facetLogs[facetLogs.length - 1];
    let againCount = 0;
    let hardCount = 0;
    for (const log of facetLogs) {
      const ageDays = Math.max(0, (now.getTime() - log.reviewedAt.getTime()) / 86_400_000);
      const decay = Math.pow(2, -ageDays / 14);
      if (log.rating === 'again') againCount += decay;
      if (log.rating === 'hard') hardCount += decay;
    }
    let hardStreak = 0;
    for (let i = facetLogs.length - 1; i >= 0 && facetLogs[i]!.rating === 'hard'; i -= 1) hardStreak += 1;
    facetStats[facet] = normalizeFacetPerf({
      covered: timesSeen > 0,
      coverageShown: Math.min(2, timesSeen),
      timesSeen,
      againCount,
      hardCount,
      hardStreak,
      lastRating: lastLog?.rating ?? null,
      lastReviewedAt:
        lastLog?.reviewedAt.toISOString() ?? (legacyCard?.last_review ? legacyCard.last_review.toISOString() : null),
      lastRatings: facetLogs.slice(-5).map((log) => log.rating),
    });
  }

  const introducedAt: Record<string, string> = { ...(input.introducedAt ?? {}) };
  for (const facet of facetSet) {
    if (introducedAt[facet]) continue;
    const first = logs.find((log) => log.facet === facet);
    if (first) introducedAt[facet] = first.reviewedAt.toISOString();
    else if (facets[facet]) introducedAt[facet] = now.toISOString();
  }

  const validFacets = input.validFacets ?? VOCAB_SRS_FACETS;
  return {
    card,
    facetStats,
    introducedAt,
    phase: derivedPhase({ facetStats }, validFacets),
    strategy,
    sourceFacets: VOCAB_SRS_FACETS.filter((facet) => facets[facet] !== undefined),
    revlogCount: logs.length,
  };
}

/** Convenience for the dry-run report: the derived due/state as plain values. */
export function migrationSummary(result: WordLevelMigrationResult): {
  strategy: WordLevelMigrationStrategy;
  revlogCount: number;
  sourceFacets: VocabSrsFacet[];
  dueAt: string;
  state: number;
  reps: number;
  phase: 'coverage' | 'adaptive';
} {
  return {
    strategy: result.strategy,
    revlogCount: result.revlogCount,
    sourceFacets: result.sourceFacets,
    dueAt: result.card.due.toISOString(),
    state: Number(result.card.state),
    reps: result.card.reps,
    phase: result.phase,
  };
}
