/**
 * HANASO — VOCAB-SRS WORD-LEVEL STORE (owner mission 2026-12-11 «Word-Level
 * SRS با Coverage و Adaptive Mode Selection»).
 *
 * ONE row per (userId, wordId) in vocab_srs_cards carries ONE ts-fsrs Card
 * (the word's single schedule) plus the per-mode performance bookkeeping.
 * The six review methods are assessment modes of that one card — never
 * independent FSRS schedules. Idempotent submit on clientReviewId; a
 * server-pinned review session (vocab_srs_sessions) so refresh resumes the
 * same card on the same face; per-word history in vocab_srs_revlogs.
 *
 * Differences from the kana twin, on purpose:
 *  - no per-dimension schedules (the word-level law: one card, one due date);
 *  - `writingEnabled(userId)` / `speakingEnabled(userId)` park the optional
 *    modes at queue build (a parked mode is never graded, never counted);
 *  - the per-mode weakness history lives in `facet_stats` and feeds the
 *    Adaptive Mode Selector — it never creates a second schedule.
 */
import { and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import type { Card } from 'ts-fsrs';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import {
  fsrsCards,
  vocabSrsCards,
  vocabSrsRevlogs,
  vocabSrsSessions,
  vocabWritingPrefs,
  stationProgress,
  lessons,
} from '../../../db/schema';
import {
  applyVocabSrsReview,
  buildVocabSrsQueueWithCount,
  createVocabSrsCard,
  derivedPhase,
  ensureCoverageFacets,
  normalizeFacetPerf,
  validVocabSrsFacets,
  vocabSrsPriority,
  VOCAB_SRS_FACETS,
  VOCAB_SRS_READING_FACETS,
  type VocabFacetPerf,
  type VocabSrsCard,
  type VocabSrsFacet,
  type VocabSrsQueueEntry,
} from './scheduler';
import type { FsrsProfile } from '../kana-srs/engine';
import { eligibleVocabCards, VOCAB_WORD_SOURCE } from './eligibility';
import { createEmptyCard } from '@/modules/fsrs';

export type { VocabSrsQueueEntry } from './scheduler';

/* ------------------------------------------------ ROOT-FIX §7: the legacy map */

/** legacy word itemId (w-/s-) → the word's content id — built ONCE per
 *  process from the SAME descriptor list (listChapterCards) the enrollment
 *  path builds. Builder and migrator share one contract, exactly like the
 *  item registry's resolveReviewCard. Async: both modules are server-only
 *  (fs reads) so the import is dynamic (the kana migration's own pattern). */
let LEGACY_WORD_ID_MAP: Map<string, string> | null = null;

async function legacyWordIdMap(): Promise<Map<string, string>> {
  if (LEGACY_WORD_ID_MAP) return LEGACY_WORD_ID_MAP;
  const map = new Map<string, string>();
  try {
    const { listChapters } = await import('@/modules/curriculum/content');
    const { listChapterCards } = await import('@/modules/fsrs/integration');
    for (const chapter of listChapters()) {
      for (const card of listChapterCards(chapter)) {
        if ((card.kind === 'w' || card.kind === 's') && card.contentRef) map.set(card.itemId, card.contentRef);
      }
    }
  } catch {
    // content unavailable — an empty map retires nothing (honest no-op).
  }
  LEGACY_WORD_ID_MAP = map;
  return map;
}

/** Test seam: reset the lazily-built legacy map (content hot-reload). */
export function resetLegacyWordIdMapForTests(): void {
  LEGACY_WORD_ID_MAP = null;
}

/* ------------------------------------------------------------- the contract */

export interface VocabSrsSubmitInput {
  wordId: string;
  facet: VocabSrsFacet;
  rating: 'again' | 'hard' | 'good' | 'easy';
  clientReviewId: string;
  /** writing mode only: the per-character results (mission §2 — structured
   *  locally, sent once with the mode grade; raw strokes NEVER leave the
   *  browser). Stored on the revlog row for the word's history. */
  writingAttempt?: {
    character: string;
    verdict: 'pass' | 'fail' | 'skipped';
    strokesTotal: number;
    strokesFirstTry: number;
    totalMistakes: number;
    durationMs: number;
  }[];
}

export type VocabSrsSubmitOutcome = 'applied' | 'duplicate' | 'unknown_word';

export interface VocabSrsSubmitResult {
  wordId: string;
  facet: VocabSrsFacet;
  clientReviewId: string;
  outcome: VocabSrsSubmitOutcome;
  dueAfter?: string;
  stateAfter?: number;
  phaseAfter?: 'coverage' | 'adaptive';
  /** True when the word's next FSRS due is within the intraday window —
   *  observability only; the session is never pre-served before its due. */
  requeued?: boolean;
}

export interface VocabSrsSession {
  userId: string;
  queue: Array<{ wordId: string; facet: VocabSrsFacet }>;
  position: number;
  revealed: boolean;
}

/** The content-side gate for the OPTIONAL modes' gradual introduction
 *  (REVIEW-UNIFY §۴): speaking enters the cycle ONLY when the word has a
 *  real independent audio (the route resolves it) AND the learner has not
 *  disabled the mode. Absent/false-positive-proof defaults keep the queue
 *  honest — a mode without valid content is never scheduled. */
export interface VocabSrsSubmitOpts {
  /** The route's wordAudioEntry check — false DENIES speaking introduction. */
  speakingAudioAvailable?: boolean;
}

/** REVIEW-STABILITY: ONE scan → the queue + the TRUE (uncapped) due count +
 *  the learner's mode preferences — the page/route pattern that replaced the
 *  quadruple sweep. The count is PRIMARY review items (distinct words), never
 *  assessment turns (mission §۶: «شمارنده‌ها براساس Review Itemهای اصلی»). */
export interface VocabSrsQueueWithCount {
  entries: VocabSrsQueueEntry[];
  dueCount: number;
  writingEnabled: boolean;
  speakingEnabled: boolean;
  /** WRITING-UX §7: the learner's kanji-display choice (display-only —
   *  never parks a mode, never touches a schedule). */
  kanjiDisplayEnabled: boolean;
}

export interface VocabSrsStore {
  listDueQueue(userId: string, now: Date, limit: number): Promise<VocabSrsQueueEntry[]>;
  countDue(userId: string, now: Date): Promise<number>;
  /** REVIEW-STABILITY: the queue + the real due count + prefs in ONE scan. */
  listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<VocabSrsQueueWithCount>;
  enroll(
    userId: string,
    wordIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  /** ROOT-FIX §7 (Issue #247) — the one-time legacy w/s carry: every legacy
   *  word row migrates into vocab-srs (progress preserved when the word has
   *  no vocab card yet) and RETIRES (kind → 'w-migrated'/'s-migrated') so the
   *  old queue stops double-serving words. Idempotent — retired rows never
   *  re-migrate. The kana store's migrateLegacyKanaCards, for words. */
  migrateLegacyWordCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }>;
  /** The incremental coverage migration (mission §۵): ensure every VALID
   *  mode has a performance row + first-served instant. It never touches the
   *  word's FSRS card, never resets a due date, and is idempotent. */
  ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ wordId: string; facets: string[] }> }>;
  submit(
    userId: string,
    input: VocabSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
    opts?: VocabSrsSubmitOpts,
  ): Promise<VocabSrsSubmitResult>;
  listCards(userId: string): Promise<VocabSrsCard[]>;
  listCardHistory(
    userId: string,
    wordId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
  /* the pinned session (V6 §7 / V7 / V8 — the kana contract verbatim) */
  getSession(userId: string): Promise<VocabSrsSession | null>;
  ensureSession(userId: string, buildQueue: () => Promise<VocabSrsQueueEntry[]>, now: Date): Promise<VocabSrsSession>;
  advanceSession(userId: string, now: Date): Promise<VocabSrsSession>;
  backSession(userId: string, now: Date): Promise<VocabSrsSession | null>;
  markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void>;
  extendSession(userId: string, slice: Array<{ wordId: string; facet: string }>): Promise<VocabSrsSession | null>;
  clearSession(userId: string): Promise<void>;
  /* the writing-mode opt-in (mission §2 — never a grade, never a penalty) */
  writingEnabled(userId: string): Promise<boolean>;
  setWritingEnabled(userId: string, enabled: boolean, now: Date): Promise<void>;
  /* the speaking-mode opt-in (REVIEW-UNIFY §۴ — the same contract) */
  speakingEnabled(userId: string): Promise<boolean>;
  setSpeakingEnabled(userId: string, enabled: boolean, now: Date): Promise<void>;
  /* WRITING-UX §7 — the kanji-display choice (recognition/speaking fronts;
   * display-only: OFF shows the word's safe kana form there). */
  kanjiDisplayEnabled(userId: string): Promise<boolean>;
  setKanjiDisplayEnabled(userId: string, enabled: boolean, now: Date): Promise<void>;
  /* ————— ROOT-FIX (owner mission «رفع ریشه‌ای Review» §۴, 2026-12-08) ————— */
  /** Count revlog rows since `since` (todayReviewed for the unified stats). */
  countReviewsSince(userId: string, since: Date): Promise<number>;
  /** Merge the pinned session with the scheduler's LIVE due queue (the kana
   *  reconcile contract verbatim): current card preserved when valid, stale
   *  entries drop, newly-due entries join in REAL scheduler order.
   *  REVIEW-STABILITY: `precomputed` feeds the merge with entries the caller
   *  ALREADY scanned (the page's one-scan pattern) — a pure merge over the
   *  same entries, identical meaning, one table sweep saved. */
  reconcileSession(
    userId: string,
    buildQueue: () => Promise<VocabSrsQueueEntry[]>,
    now: Date,
    precomputed?: VocabSrsQueueEntry[],
  ): Promise<VocabSrsSession>;
}

/* ------------------------------------------------ the valid-mode resolver */

/** The word's OWN independent audio availability (the DD-119 content
 *  registry — a pure in-process lookup, never a network call). Cached per
 *  process like the legacy map; content is static per deploy. */
let WORD_AUDIO_CACHE: Map<string, boolean> | null = null;
async function wordAudioMap(): Promise<Map<string, boolean>> {
  if (WORD_AUDIO_CACHE) return WORD_AUDIO_CACHE;
  const map = new Map<string, boolean>();
  try {
    const { vocabWordAudioAvailable } = await import('./resolve');
    const { CHAPTER_FIRST_MEETING } = await import('@/modules/curriculum');
    for (const word of CHAPTER_FIRST_MEETING.words) {
      map.set(word.id, vocabWordAudioAvailable(word.id) === true);
    }
  } catch {
    // content unavailable — no word is audio-valid (honest: speaking never
    // enters coverage on an assumption)
  }
  WORD_AUDIO_CACHE = map;
  return map;
}

/** Test seam: reset the lazily-built audio map (content hot-reload). */
export function resetWordAudioMapForTests(): void {
  WORD_AUDIO_CACHE = null;
}

/** The per-word VALID mode sets (prefs + per-word audio) — ONE resolver for
 *  enroll, the coverage migration, submit's phase derivation and the queue
 *  build; never a second truth. */
async function validFacetSets(
  userId: string,
  wordIds: readonly string[],
  prefs: { writing: () => Promise<boolean>; speaking: () => Promise<boolean> },
): Promise<Map<string, VocabSrsFacet[]>> {
  const [writing, speaking, audio] = await Promise.all([prefs.writing(), prefs.speaking(), wordAudioMap()]);
  const out = new Map<string, VocabSrsFacet[]>();
  for (const wordId of wordIds) {
    out.set(
      wordId,
      validVocabSrsFacets({
        writingEnabled: writing,
        speakingEnabled: speaking,
        speakingAudioAvailable: audio.get(wordId) ?? false,
      }),
    );
  }
  return out;
}

const GRADE_NUM: Record<'again' | 'hard' | 'good' | 'easy', 1 | 2 | 3 | 4> = {
  again: 1,
  hard: 2,
  good: 3,
  easy: 4,
};

/* ------------------------------------------------------------- CP6 (2026-12-24)
 * THE PREF-ROW DE-DUPE: one Home load read the SAME vocab_writing_prefs row
 * up to 10× (enroll / coverage / queue / forecast each read writing +
 * speaking separately, the queue adds kanji-display). The row is per-LEARNER
 * display state, so a process-local 2-second memo collapses a page load to
 * ONE read; the setters are write-through (they invalidate), so a settings
 * flip is visible immediately on THIS process and within 2s on any other. */
interface VocabWritingPrefsRead {
  enabled: boolean;
  speakingEnabled: boolean;
  kanjiDisplayEnabled: boolean;
  expiresAt: number;
}

const VOCAB_PREFS_TTL_MS = 2_000;
const vocabPrefsMemo = new Map<string, VocabWritingPrefsRead>();

async function readWritingPrefsRow(userId: string): Promise<VocabWritingPrefsRead> {
  const hit = vocabPrefsMemo.get(userId);
  if (hit && hit.expiresAt > Date.now()) return hit;
  const { db } = getDbClient();
  const [row] = await db
    .select({
      enabled: vocabWritingPrefs.enabled,
      speakingEnabled: vocabWritingPrefs.speakingEnabled,
      kanjiDisplayEnabled: vocabWritingPrefs.kanjiDisplayEnabled,
    })
    .from(vocabWritingPrefs)
    .where(eq(vocabWritingPrefs.userId, userId))
    .limit(1);
  const value: VocabWritingPrefsRead = {
    enabled: row?.enabled ?? true,
    speakingEnabled: row?.speakingEnabled ?? true,
    kanjiDisplayEnabled: row?.kanjiDisplayEnabled ?? true,
    expiresAt: Date.now() + VOCAB_PREFS_TTL_MS,
  };
  if (vocabPrefsMemo.size > 5_000) vocabPrefsMemo.clear();
  vocabPrefsMemo.set(userId, value);
  return value;
}

/** The settings setters invalidate the memo (write-through) — see below. */
function invalidateWritingPrefs(userId: string): void {
  vocabPrefsMemo.delete(userId);
}

async function writingEnabledRow(userId: string): Promise<boolean> {
  return (await readWritingPrefsRow(userId)).enabled;
}

async function speakingEnabledRow(userId: string): Promise<boolean> {
  return (await readWritingPrefsRow(userId)).speakingEnabled;
}

/** WRITING-UX §7 — display-only choice (default ON: the personalized form). */
async function kanjiDisplayEnabledRow(userId: string): Promise<boolean> {
  return (await readWritingPrefsRow(userId)).kanjiDisplayEnabled;
}

/* ------------------------------------------------- in-memory (DEV/TEST) */

interface MemCardRow extends VocabSrsCard {
  lastReviewAt?: Date;
}

export class InMemoryVocabSrsStore implements VocabSrsStore {
  private readonly cards = new Map<string, MemCardRow>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    wordId: string;
    facet: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
    writingAttempt?: VocabSrsSubmitInput['writingAttempt'];
  }> = [];
  private readonly sessions = new Map<string, VocabSrsSession>();
  private readonly writingPrefs = new Map<string, boolean>();
  private readonly speakingPrefs = new Map<string, boolean>();
  private readonly kanjiDisplayPrefs = new Map<string, boolean>();

  private key(userId: string, wordId: string): string {
    return `${userId}\u0000${wordId}`;
  }

  /** DASHBOARD ACTIVITY (home-dashboard CP-1 + the final-quality CP-5 goal
   *  law): read-only revlog rows — the activity/streak AND daily-goal laws'
   *  in-memory source (never a second bookkeeping). Each row carries the
   *  PRIMARY-item identity (the `vocab\u0000{itemId}` key the review
   *  queues dedupe on — the method/facet is NOT identity) and the item's
   *  post-rating due. */
  reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime())
      .map((r) => ({ at: r.reviewedAt, itemKey: `vocab\u0000${r.wordId}`, dueAfter: r.dueAfter }));
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<VocabSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  /** REVIEW-STABILITY: one pass — the serveable set, the PRIMARY due count
   *  (distinct words) over that same set, and the prefs. */
  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<VocabSrsQueueWithCount> {
    const writing = this.writingPrefs.get(userId) ?? true;
    const speaking = this.speakingPrefs.get(userId) ?? true;
    const kanjiDisplay = this.kanjiDisplayPrefs.get(userId) ?? true;
    const audio = await wordAudioMap();
    const serveable: VocabSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const valid = validVocabSrsFacets({
        writingEnabled: writing,
        speakingEnabled: speaking,
        speakingAudioAvailable: audio.get(row.wordId) ?? false,
      });
      serveable.push({ ...row, validFacets: valid, phase: derivedPhase(row, valid) });
    }
    const { entries, dueCount } = buildVocabSrsQueueWithCount(serveable, now, limit);
    return {
      entries,
      dueCount,
      writingEnabled: writing,
      speakingEnabled: speaking,
      kanjiDisplayEnabled: kanjiDisplay,
    };
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async enroll(
    userId: string,
    wordIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    const valid = await validFacetSets(userId, wordIds, {
      writing: () => this.writingEnabled(userId),
      speaking: () => this.speakingEnabled(userId),
    });
    const enrolled: string[] = [];
    const already: string[] = [];
    for (const wordId of wordIds) {
      const key = this.key(userId, wordId);
      if (this.cards.has(key)) {
        already.push(wordId);
        continue;
      }
      this.cards.set(key, createVocabSrsCard(wordId, station, now, valid.get(wordId) ?? VOCAB_SRS_READING_FACETS));
      enrolled.push(wordId);
    }
    return { enrolled, already };
  }

  async ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ wordId: string; facets: string[] }> }> {
    const materialized: Array<{ wordId: string; facets: string[] }> = [];
    const keys = [...this.cards.keys()].filter((k) => k.startsWith(`${userId}\u0000`));
    if (keys.length === 0) return { materialized };
    const valid = await validFacetSets(
      userId,
      keys.map((k) => k.slice(userId.length + 1)),
      { writing: () => this.writingEnabled(userId), speaking: () => this.speakingEnabled(userId) },
    );
    for (const key of keys) {
      const row = this.cards.get(key)!;
      const facets = valid.get(row.wordId) ?? [];
      const { card, added } = ensureCoverageFacets(row, now, facets);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ wordId: row.wordId, facets: added });
      }
    }
    return { materialized };
  }

  async migrateLegacyWordCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }> {
    const migrated: string[] = [];
    const retiredOnly: string[] = [];
    const skipped: string[] = [];
    const { getFsrsReviewStore } = await import('@/lib/poc/stores');
    const { InMemoryFsrsReviewStore } = await import('@/modules/fsrs/review-store');
    const legacyStore = getFsrsReviewStore();
    const legacyRows =
      legacyStore instanceof InMemoryFsrsReviewStore
        ? (
            legacyStore as unknown as {
              cards: Map<string, { kind: string; card: Card; enrollStationSlug: string }>;
            }
          ).cards
        : null;
    if (!legacyRows) return { migrated, retiredOnly, skipped }; // the Pg twin owns the Pg rows
    const wordOf = await legacyWordIdMap();
    for (const [key, row] of legacyRows) {
      if (!key.startsWith(`${userId}\u0000`)) continue;
      if (row.kind !== 'w' && row.kind !== 's') continue; // retired rows are '*-migrated'
      const itemId = key.slice(userId.length + 1);
      const wordId = wordOf.get(itemId);
      if (!wordId) {
        skipped.push(itemId);
        continue;
      }
      /* R4 scope law: a chapter-01 legacy word never enters the word engine —
       * the row stays retired/untouched, exactly like an unknown item. */
      if (!VOCAB_WORD_SOURCE.has(wordId)) {
        skipped.push(itemId);
        continue;
      }
      const k = this.key(userId, wordId);
      if (this.cards.has(k)) {
        retiredOnly.push(wordId); // the vocab card already serves this word
      } else {
        // The legacy recognition schedule becomes the WORD's single FSRS card
        // — progress preserved, never reset. The remaining valid modes enter
        // coverage through ensureCoverageFacets.
        this.cards.set(k, {
          wordId,
          enrolledStation: row.enrollStationSlug,
          card: row.card,
          facetStats: {
            recognition: {
              covered: true,
              coverageShown: Math.min(2, row.card.reps),
              timesSeen: row.card.reps,
              againCount: 0,
              hardCount: 0,
              hardStreak: 0,
              lastRating: null,
              lastReviewedAt: row.card.last_review ? row.card.last_review.toISOString() : null,
              lastRatings: [],
            },
          },
          introducedAt: { recognition: now.toISOString() },
          phase: 'coverage',
          enrolledAt: now.toISOString(),
          updatedAt: now.toISOString(),
        });
        migrated.push(wordId);
      }
      row.kind = `${row.kind}-migrated`; // retire — history stays, the queue stops serving it
    }
    return { migrated, retiredOnly, skipped };
  }

  async submit(
    userId: string,
    input: VocabSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
    opts: VocabSrsSubmitOpts = {},
  ): Promise<VocabSrsSubmitResult> {
    void opts; // speaking's audio gate rides enroll/coverage resolution now
    if (this.seenReviewIds.has(input.clientReviewId)) {
      return { wordId: input.wordId, facet: input.facet, clientReviewId: input.clientReviewId, outcome: 'duplicate' };
    }
    const row = this.cards.get(this.key(userId, input.wordId));
    if (!row) {
      return {
        wordId: input.wordId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        outcome: 'unknown_word',
      };
    }
    const validOf = await validFacetSets(userId, [input.wordId], {
      writing: () => this.writingEnabled(userId),
      speaking: () => this.speakingEnabled(userId),
    });
    const outcome = applyVocabSrsReview(
      row,
      { wordId: input.wordId, facet: input.facet, rating: input.rating, validFacets: validOf.get(input.wordId) },
      now,
      profile,
    );
    const finalCard = outcome.card;
    const finalSchedule = finalCard.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      wordId: input.wordId,
      facet: input.facet,
      rating: input.rating,
      reviewedAt: now,
      dueAfter: finalSchedule.due,
      writingAttempt: input.writingAttempt,
    });
    const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
    return {
      wordId: input.wordId,
      facet: input.facet,
      clientReviewId: input.clientReviewId,
      outcome: 'applied',
      dueAfter: outcome.dueAfter,
      stateAfter: outcome.stateAfter,
      phaseAfter: finalCard.phase,
      requeued,
    };
  }

  async listCards(userId: string): Promise<VocabSrsCard[]> {
    const writing = this.writingPrefs.get(userId) ?? true;
    const speaking = this.speakingPrefs.get(userId) ?? true;
    const audio = await wordAudioMap();
    const out: VocabSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const valid = validVocabSrsFacets({
        writingEnabled: writing,
        speakingEnabled: speaking,
        speakingAudioAvailable: audio.get(row.wordId) ?? false,
      });
      out.push({ ...row, validFacets: valid, phase: derivedPhase(row, valid) });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    wordId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.wordId === wordId)
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }

  async getSession(userId: string): Promise<VocabSrsSession | null> {
    return this.sessions.get(userId) ?? null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<VocabSrsQueueEntry[]>,
    now: Date,
  ): Promise<VocabSrsSession> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    const existing = this.sessions.get(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const session: VocabSrsSession = {
      userId,
      queue: entries.map((e) => ({ wordId: e.wordId, facet: e.facet })),
      position: 0,
      revealed: false,
    };
    this.sessions.set(userId, session);
    return session;
  }

  async extendSession(
    userId: string,
    slice: Array<{ wordId: string; facet: string }>,
  ): Promise<VocabSrsSession | null> {
    const session = this.sessions.get(userId);
    if (!session || slice.length === 0) return session ?? null;
    const ahead = new Set(session.queue.slice(session.position + 1).map((e) => `${e.wordId}\u0000${e.facet}`));
    for (const e of slice) {
      if (ahead.has(`${e.wordId}\u0000${e.facet}`)) continue;
      session.queue.push({ wordId: e.wordId, facet: e.facet as VocabSrsFacet });
      ahead.add(`${e.wordId}\u0000${e.facet}`);
    }
    return session;
  }

  async advanceSession(userId: string, now: Date): Promise<VocabSrsSession> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    const session = this.sessions.get(userId);
    if (!session) throw new Error('vocab-srs: advance on a session that does not exist');
    session.position = Math.min(session.position + 1, session.queue.length);
    session.revealed = false;
    return session;
  }

  async backSession(userId: string, now: Date): Promise<VocabSrsSession | null> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    const session = this.sessions.get(userId);
    if (!session) return null;
    session.position = Math.max(session.position - 1, 0);
    session.revealed = false;
    return session;
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    const session = this.sessions.get(userId);
    if (session) session.revealed = revealed;
  }

  async clearSession(userId: string): Promise<void> {
    this.sessions.delete(userId);
  }

  /* ROOT-FIX (owner mission §۴): the unified counter + the live-merge. */

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    return this.revlogs.filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime()).length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<VocabSrsQueueEntry[]>,
    now: Date,
    precomputed?: VocabSrsQueueEntry[],
  ): Promise<VocabSrsSession> {
    const existing = this.sessions.get(userId);
    if (!existing || existing.position >= existing.queue.length) {
      return this.ensureSession(userId, buildQueue, now);
    }
    const fresh = precomputed ?? (await buildQueue());
    const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
      await import('@/modules/review/session-reconcile');
    const result = reconcileQueue(
      {
        queue: existing.queue.map((e) => `${e.wordId}\u0000${e.facet}`),
        position: existing.position,
        revealed: existing.revealed,
      },
      fresh.map((e) => ({
        key: `${e.wordId}\u0000${e.facet}`,
        dueAt: e.dueAt,
        isFocus: e.isFocus,
        state: e.state,
        order: vocabSrsPriority(e),
      })),
      (en) => en.order ?? schedulerPriority(en),
    );
    assertReconcileInvariants(result);
    const byKey = new Map<string, { wordId: string; facet: VocabSrsFacet }>(
      existing.queue.map((e) => [`${e.wordId}\u0000${e.facet}`, e] as const),
    );
    for (const e of fresh) byKey.set(`${e.wordId}\u0000${e.facet}`, { wordId: e.wordId, facet: e.facet });
    const merged = result.queue.map((k) => byKey.get(k)!);
    existing.queue = merged;
    existing.position = result.position;
    if (!result.currentPreserved) existing.revealed = false;
    return existing;
  }

  async writingEnabled(userId: string): Promise<boolean> {
    return this.writingPrefs.get(userId) ?? true;
  }

  async setWritingEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    this.writingPrefs.set(userId, enabled);
  }

  async speakingEnabled(userId: string): Promise<boolean> {
    return this.speakingPrefs.get(userId) ?? true;
  }

  async setSpeakingEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    this.speakingPrefs.set(userId, enabled);
  }
  async kanjiDisplayEnabled(userId: string): Promise<boolean> {
    return this.kanjiDisplayPrefs.get(userId) ?? true;
  }

  async setKanjiDisplayEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    void now; // InMemory twin keeps no clock — param kept for interface parity
    this.kanjiDisplayPrefs.set(userId, enabled);
  }

  reset(): void {
    this.cards.clear();
    this.seenReviewIds.clear();
    this.revlogs.length = 0;
    this.sessions.clear();
    this.writingPrefs.clear();
    this.speakingPrefs.clear();
  }
}

/* ------------------------------------------------------------------ Postgres */

function advisoryKey(userId: string): string {
  return `126300:${userId}`;
}

/** Deserialize a persisted ts-fsrs Card (jsonb dates are strings). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

/** Pre-migration safety net: a row that still carries the old per-facet
 *  schedules but no word-level card gets ONE card from its most mature facet
 *  (highest reps, then stability, then earliest due). The data migration
 *  replaces this with a real replay; this fallback only keeps reads honest
 *  during the transition. */
function deriveWordCardFromLegacyFacets(facets: Partial<Record<VocabSrsFacet, Card>>, now: Date): Card {
  const present = VOCAB_SRS_FACETS.map((facet) => ({ facet, card: facets[facet] })).filter(
    (entry): entry is { facet: VocabSrsFacet; card: Card } => Boolean(entry.card),
  );
  if (present.length === 0) return createEmptyCard(now);
  present.sort((a, b) => {
    const aCard = { ...a.card!, due: new Date(a.card!.due) };
    const bCard = { ...b.card!, due: new Date(b.card!.due) };
    if (aCard.reps !== bCard.reps) return bCard.reps - aCard.reps;
    if (aCard.stability !== bCard.stability) return bCard.stability - aCard.stability;
    return aCard.due.getTime() - bCard.due.getTime();
  });
  const chosen = present[0]!.card!;
  return deserializeCard(chosen);
}

function rowToCard(
  r: {
    wordId: string;
    enrolledStation: string | null;
    card: Card | null;
    facets: Partial<Record<VocabSrsFacet, Card>> | null;
    introducedAt: Record<string, string>;
    facetStats: Partial<Record<string, VocabFacetPerf>> | null;
    phase: string | null;
    enrolledAt: Date;
    updatedAt: Date;
  },
  now: Date = new Date(),
): VocabSrsCard {
  const legacy = (r.facets ?? {}) as Partial<Record<VocabSrsFacet, Card>>;
  const wordCard = r.card ? deserializeCard(r.card) : deriveWordCardFromLegacyFacets(legacy, now);
  const facetStats: VocabSrsCard['facetStats'] = {};
  for (const facet of VOCAB_SRS_FACETS) {
    const perf = r.facetStats?.[facet];
    if (perf) {
      facetStats[facet] = normalizeFacetPerf(perf);
      continue;
    }
    const legacyCard = legacy[facet];
    if (legacyCard) {
      // A pre-migration row: carry the facet's real review count into the
      // performance bookkeeping. No rating is invented; a single encounter
      // stays coverage-incomplete (one honest second encounter).
      facetStats[facet] = normalizeFacetPerf({
        covered: legacyCard.reps >= 1,
        coverageShown: Math.min(2, legacyCard.reps),
        timesSeen: legacyCard.reps,
        lastRating: null,
      });
    }
  }
  return {
    wordId: r.wordId,
    enrolledStation: r.enrolledStation,
    card: wordCard,
    facetStats,
    introducedAt: { ...r.introducedAt },
    phase: derivedPhase({ facetStats }, VOCAB_SRS_FACETS),
    enrolledAt: r.enrolledAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

/** R4 SCOPE/COMPLETION GATE (owner mission 2026-12-10 §۲): the learner's
 *  COMPLETED station slugs in one indexed read — the same progress table the
 *  station route and the backfill write. A failed read degrades to an empty
 *  set: an unverifiable card is NOT eligible (honest exclusion, never a guess). */
async function completedStationSlugsPg(userId: string): Promise<Set<string>> {
  const { db } = getDbClient();
  const rows = await db
    .select({ slug: lessons.slug })
    .from(stationProgress)
    .innerJoin(lessons, eq(lessons.id, stationProgress.stationId))
    .where(and(eq(stationProgress.userId, userId), eq(stationProgress.status, 'completed')));
  return new Set(rows.map((r) => r.slug));
}

interface EligibleCardsRead {
  cards: VocabSrsCard[];
  writingEnabled: boolean;
  speakingEnabled: boolean;
}

/** The learner's ELIGIBLE vocab cards — chapter scope + station completion +
 *  the resolved valid-mode set. Every read path (listCards, the queue, stats,
 *  library, preview, Review All) starts here, so an ineligible row can never
 *  leak into a surface. History is untouched: the row stays in the table; it
 *  simply stops being served. */
async function pgEligibleCardsWithPrefs(userId: string): Promise<EligibleCardsRead> {
  const { db } = getDbClient();
  const [rows, completed, writing, speaking, audio] = await Promise.all([
    db.select().from(vocabSrsCards).where(eq(vocabSrsCards.userId, userId)),
    completedStationSlugsPg(userId).catch(() => new Set<string>()),
    writingEnabledRow(userId),
    speakingEnabledRow(userId),
    wordAudioMap(),
  ]);
  const cards = rows.map((row) => {
    const base = rowToCard(row);
    const valid = validVocabSrsFacets({
      writingEnabled: writing,
      speakingEnabled: speaking,
      speakingAudioAvailable: audio.get(base.wordId) ?? false,
    });
    return { ...base, validFacets: valid, phase: derivedPhase(base, valid) };
  });
  return { cards: eligibleVocabCards(cards, completed), writingEnabled: writing, speakingEnabled: speaking };
}

async function pgEligibleCards(userId: string): Promise<VocabSrsCard[]> {
  return (await pgEligibleCardsWithPrefs(userId)).cards;
}

export class PgVocabSrsStore implements VocabSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<VocabSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  /** REVIEW-STABILITY: ONE cards scan + the two pref rows (parallel) + the
   *  per-word audio map → queue + PRIMARY due count (distinct words) + prefs.
   *  The speaking mode parks per-word when the word has no own audio — the
   *  same gate that kept it honest at introduction. */
  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<VocabSrsQueueWithCount> {
    const [{ cards, writingEnabled: writing, speakingEnabled: speaking }, kanjiDisplay] = await Promise.all([
      pgEligibleCardsWithPrefs(userId), // R4: chapter scope + completed-station gate
      kanjiDisplayEnabledRow(userId),
    ]);
    const { entries, dueCount } = buildVocabSrsQueueWithCount(cards, now, limit);
    return {
      entries,
      dueCount,
      writingEnabled: writing,
      speakingEnabled: speaking,
      kanjiDisplayEnabled: kanjiDisplay,
    };
  }

  async enroll(
    userId: string,
    wordIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (wordIds.length === 0) return { enrolled: [], already: [] };
    const valid = await validFacetSets(userId, wordIds, {
      writing: () => writingEnabledRow(userId),
      speaking: () => speakingEnabledRow(userId),
    });
    return runInTx(async (tx) => {
      const rows = wordIds.map((wordId) => {
        const fresh = createVocabSrsCard(wordId, station, now, valid.get(wordId) ?? VOCAB_SRS_READING_FACETS);
        return {
          userId,
          wordId,
          enrolledStation: station,
          card: fresh.card,
          facets: {},
          legacyFacets: null,
          introducedAt: fresh.introducedAt,
          facetStats: fresh.facetStats,
          phase: fresh.phase,
          enrolledAt: now,
          updatedAt: now,
        };
      });
      const inserted = await tx.db
        .insert(vocabSrsCards)
        .values(rows)
        .onConflictDoNothing()
        .returning({ wordId: vocabSrsCards.wordId });
      const insertedSet = new Set(inserted.map((r) => r.wordId));
      return {
        enrolled: wordIds.filter((id) => insertedSet.has(id)),
        already: wordIds.filter((id) => !insertedSet.has(id)),
      };
    });
  }

  async migrateLegacyWordCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }> {
    /* the cheap probe OUTSIDE the tx (the kana migration's R4 pattern): in
     * the steady state — no unretired w/s rows left — this is ONE select. */
    const { db } = getDbClient();
    const [probe] = await db
      .select({ itemId: fsrsCards.itemId })
      .from(fsrsCards)
      .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.kind, ['w', 's'])))
      .limit(1);
    if (!probe) return { migrated: [], retiredOnly: [], skipped: [] };
    return runInTx(async (tx) => {
      const legacy = await tx.db
        .select({
          itemId: fsrsCards.itemId,
          kind: fsrsCards.kind,
          enrolledStation: fsrsCards.enrolledStation,
          card: fsrsCards.card,
        })
        .from(fsrsCards)
        .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.kind, ['w', 's'])));
      const wordOf = await legacyWordIdMap();
      const migrated: string[] = [];
      const retiredOnly: string[] = [];
      const skipped: string[] = [];
      for (const leg of legacy) {
        const wordId = wordOf.get(leg.itemId);
        if (!wordId) {
          skipped.push(leg.itemId); // no content mapping — leave the row untouched
          continue;
        }
        const [existing] = await tx.db
          .select({ wordId: vocabSrsCards.wordId })
          .from(vocabSrsCards)
          .where(and(eq(vocabSrsCards.userId, userId), eq(vocabSrsCards.wordId, wordId)))
          .limit(1);
        if (existing) {
          retiredOnly.push(wordId); // the vocab card already serves this word
        } else {
          // The legacy recognition schedule becomes the WORD's single FSRS
          // card — progress preserved, never reset. The remaining valid modes
          // enter coverage through ensureCoverageFacets.
          await tx.db
            .insert(vocabSrsCards)
            .values({
              userId,
              wordId,
              enrolledStation: leg.enrolledStation,
              card: leg.card,
              facets: {},
              legacyFacets: null,
              introducedAt: { recognition: now.toISOString() },
              facetStats: {
                recognition: {
                  covered: true,
                  coverageShown: Math.min(2, leg.card.reps),
                  timesSeen: leg.card.reps,
                  againCount: 0,
                  hardCount: 0,
                  hardStreak: 0,
                  lastRating: null,
                  lastReviewedAt: leg.card.last_review ? leg.card.last_review.toISOString() : null,
                  lastRatings: [],
                },
              },
              phase: 'coverage',
              enrolledAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing();
          migrated.push(wordId);
        }
        // retire the legacy row (history + revlogs stay; queue stops serving)
        await tx.db
          .update(fsrsCards)
          .set({ kind: `${leg.kind}-migrated`, updatedAt: now })
          .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.itemId, leg.itemId)));
      }
      return { migrated, retiredOnly, skipped };
    });
  }

  /** The incremental coverage migration: ensure every VALID mode has a
   *  performance row + first-served instant. Never touches the word's FSRS
   *  card, dues or history; idempotent. */
  async ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ wordId: string; facets: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(vocabSrsCards).where(eq(vocabSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const valid = await validFacetSets(
      userId,
      rows.map((r) => r.wordId),
      { writing: () => writingEnabledRow(userId), speaking: () => speakingEnabledRow(userId) },
    );
    const materialized: Array<{ wordId: string; facets: string[] }> = [];
    const updates: Array<{
      wordId: string;
      facetStats: VocabSrsCard['facetStats'];
      introducedAt: Record<string, string>;
      phase: string;
    }> = [];
    for (const row of rows) {
      const card = rowToCard(row);
      const { card: ensured, added } = ensureCoverageFacets(card, now, valid.get(card.wordId) ?? []);
      if (added.length > 0) {
        updates.push({
          wordId: card.wordId,
          facetStats: ensured.facetStats,
          introducedAt: ensured.introducedAt,
          phase: ensured.phase,
        });
        materialized.push({ wordId: card.wordId, facets: added });
      }
    }
    if (updates.length === 0) return { materialized };
    await runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      for (const u of updates) {
        await tx.db
          .update(vocabSrsCards)
          .set({ facetStats: u.facetStats, introducedAt: u.introducedAt, phase: u.phase, updatedAt: now })
          .where(and(eq(vocabSrsCards.userId, userId), eq(vocabSrsCards.wordId, u.wordId)));
      }
    });
    return { materialized };
  }

  async submit(
    userId: string,
    input: VocabSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
    opts: VocabSrsSubmitOpts = {},
  ): Promise<VocabSrsSubmitResult> {
    void opts; // the speaking audio gate rides enroll/coverage resolution now
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          wordId: vocabSrsRevlogs.wordId,
          facet: vocabSrsRevlogs.facet,
          dueAfter: vocabSrsRevlogs.dueAfter,
          cardAfter: vocabSrsRevlogs.cardAfter,
        })
        .from(vocabSrsRevlogs)
        .where(eq(vocabSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          wordId: prior.wordId,
          facet: prior.facet as VocabSrsFacet,
          clientReviewId: input.clientReviewId,
          outcome: 'duplicate' as const,
          dueAfter: prior.dueAfter.toISOString(),
          stateAfter: Number((prior.cardAfter as { state?: number }).state ?? 2),
        };
      }

      const [row] = await tx.db
        .select()
        .from(vocabSrsCards)
        .where(and(eq(vocabSrsCards.userId, userId), eq(vocabSrsCards.wordId, input.wordId)))
        .limit(1);
      if (!row) {
        return {
          wordId: input.wordId,
          facet: input.facet,
          clientReviewId: input.clientReviewId,
          outcome: 'unknown_word' as const,
        };
      }
      const card = rowToCard(row, now);
      const cardBefore = card.card;

      /* the word's VALID mode set (prefs + its own audio) — ONE resolver
       * shared with enroll/coverage/queue; the phase derives from the same
       * truth the queue reads. */
      const validOf = await validFacetSets(userId, [input.wordId], {
        writing: () => writingEnabledRow(userId),
        speaking: () => speakingEnabledRow(userId),
      });
      const outcome = applyVocabSrsReview(
        card,
        { wordId: input.wordId, facet: input.facet, rating: input.rating, validFacets: validOf.get(input.wordId) },
        now,
        profile,
      );
      const finalCard = outcome.card;
      const finalSchedule = finalCard.card;

      await tx.db.insert(vocabSrsRevlogs).values({
        userId,
        wordId: input.wordId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        rating: input.rating,
        grade: GRADE_NUM[input.rating],
        cardBefore,
        cardAfter: finalSchedule,
        dueAfter: finalSchedule.due,
        writingAttempt: input.writingAttempt ?? null,
        reviewedAt: now,
      });

      await tx.db
        .update(vocabSrsCards)
        .set({
          card: finalSchedule,
          facetStats: finalCard.facetStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          updatedAt: now,
          lastReviewAt: now,
        })
        .where(and(eq(vocabSrsCards.userId, userId), eq(vocabSrsCards.wordId, input.wordId)));

      const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
      return {
        wordId: input.wordId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        outcome: 'applied' as const,
        dueAfter: outcome.dueAfter,
        stateAfter: outcome.stateAfter,
        phaseAfter: finalCard.phase,
        requeued,
      };
    });
  }

  async listCards(userId: string): Promise<VocabSrsCard[]> {
    return pgEligibleCards(userId); // R4: scope + completion gate on every read
  }

  async listCardHistory(
    userId: string,
    wordId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select({
        facet: vocabSrsRevlogs.facet,
        rating: vocabSrsRevlogs.rating,
        reviewedAt: vocabSrsRevlogs.reviewedAt,
        dueAfter: vocabSrsRevlogs.dueAfter,
      })
      .from(vocabSrsRevlogs)
      .where(and(eq(vocabSrsRevlogs.userId, userId), eq(vocabSrsRevlogs.wordId, wordId)))
      .orderBy(desc(vocabSrsRevlogs.reviewedAt))
      .limit(100);
    return rows;
  }

  /* ————— the pinned session (Pg — the kana contract verbatim) ————— */

  private rowToSession(r: {
    userId: string;
    queue: Array<{ wordId: string; facet: string }>;
    position: number;
    revealed: boolean;
  }): VocabSrsSession {
    return {
      userId: r.userId,
      queue: r.queue.map((e) => ({ wordId: e.wordId, facet: e.facet as VocabSrsFacet })),
      position: r.position,
      revealed: r.revealed,
    };
  }

  async getSession(userId: string): Promise<VocabSrsSession | null> {
    const { db } = getDbClient();
    const [row] = await db.select().from(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId)).limit(1);
    return row ? this.rowToSession(row) : null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<VocabSrsQueueEntry[]>,
    now: Date,
  ): Promise<VocabSrsSession> {
    const existing = await this.getSession(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const snapshot = entries.map((e) => ({ wordId: e.wordId, facet: e.facet }));
    const { db } = getDbClient();
    const [row] = await db
      .insert(vocabSrsSessions)
      .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: vocabSrsSessions.userId, set: { updatedAt: now } })
      .returning();
    return this.rowToSession(row!);
  }

  async advanceSession(userId: string, now: Date): Promise<VocabSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId)).limit(1);
      if (!row) throw new Error('vocab-srs: advance on a session that does not exist');
      const nextPosition = Math.min(row.position + 1, row.queue.length);
      const [updated] = await tx.db
        .update(vocabSrsSessions)
        .set({ position: nextPosition, revealed: false, updatedAt: now })
        .where(eq(vocabSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async backSession(userId: string, now: Date): Promise<VocabSrsSession | null> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      if (row.position === 0) return this.rowToSession(row);
      const [updated] = await tx.db
        .update(vocabSrsSessions)
        .set({ position: row.position - 1, revealed: false, updatedAt: now })
        .where(eq(vocabSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db.update(vocabSrsSessions).set({ revealed, updatedAt: now }).where(eq(vocabSrsSessions.userId, userId));
  }

  async extendSession(
    userId: string,
    slice: Array<{ wordId: string; facet: string }>,
  ): Promise<VocabSrsSession | null> {
    if (slice.length === 0) return this.getSession(userId);
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      const ahead = new Set(
        (row.queue as Array<{ wordId: string; facet: string }>)
          .slice(row.position + 1)
          .map((e) => `${e.wordId}\u0000${e.facet}`),
      );
      const queue = [...(row.queue as Array<{ wordId: string; facet: string }>)];
      for (const e of slice) {
        if (ahead.has(`${e.wordId}\u0000${e.facet}`)) continue;
        queue.push({ wordId: e.wordId, facet: e.facet });
        ahead.add(`${e.wordId}\u0000${e.facet}`);
      }
      const [updated] = await tx.db
        .update(vocabSrsSessions)
        .set({ queue, updatedAt: new Date() })
        .where(eq(vocabSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async clearSession(userId: string): Promise<void> {
    const { db } = getDbClient();
    await db.delete(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId));
  }

  /* ROOT-FIX (owner mission §۴): the unified counter + the live-merge (Pg). */

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    const { db } = getDbClient();
    const rows = await db
      .select({ one: sql<number>`1` })
      .from(vocabSrsRevlogs)
      .where(and(eq(vocabSrsRevlogs.userId, userId), gte(vocabSrsRevlogs.reviewedAt, since)));
    return rows.length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<VocabSrsQueueEntry[]>,
    now: Date,
    precomputed?: VocabSrsQueueEntry[],
  ): Promise<VocabSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(vocabSrsSessions).where(eq(vocabSrsSessions.userId, userId)).limit(1);
      if (!row || row.position >= row.queue.length) {
        const entries = precomputed ?? (await buildQueue());
        const snapshot = entries.map((e) => ({ wordId: e.wordId, facet: e.facet }));
        /* E3 (mission §۶ / #262): the conflict path MUST re-pin the queue —
         * a session row left with queue=[] (built while nothing was due)
         * would otherwise stay empty forever while the queue API keeps
         * returning due turns; the page rendered «مروری نداری» indefinitely. */
        const [inserted] = await tx.db
          .insert(vocabSrsSessions)
          .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
          .onConflictDoUpdate({
            target: vocabSrsSessions.userId,
            set: { queue: snapshot, position: 0, revealed: false, updatedAt: now },
          })
          .returning();
        return this.rowToSession(inserted!);
      }
      const fresh = precomputed ?? (await buildQueue());
      const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
        await import('@/modules/review/session-reconcile');
      const pinnedQueue = row.queue as Array<{ wordId: string; facet: string }>;
      const result = reconcileQueue(
        {
          queue: pinnedQueue.map((e) => `${e.wordId}\u0000${e.facet}`),
          position: row.position,
          revealed: row.revealed,
        },
        fresh.map((e) => ({
          key: `${e.wordId}\u0000${e.facet}`,
          dueAt: e.dueAt,
          isFocus: e.isFocus,
          state: e.state,
          order: vocabSrsPriority(e),
        })),
        (en) => en.order ?? schedulerPriority(en),
      );
      assertReconcileInvariants(result);
      const byKey = new Map<string, { wordId: string; facet: string }>(
        pinnedQueue.map((e) => [`${e.wordId}\u0000${e.facet}`, e] as const),
      );
      for (const e of fresh) byKey.set(`${e.wordId}\u0000${e.facet}`, { wordId: e.wordId, facet: e.facet });
      const merged = result.queue.map((k) => byKey.get(k)!);
      const [updated] = await tx.db
        .update(vocabSrsSessions)
        .set({
          queue: merged,
          position: result.position,
          revealed: result.currentPreserved ? row.revealed : false,
          updatedAt: now,
        })
        .where(eq(vocabSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async writingEnabled(userId: string): Promise<boolean> {
    return writingEnabledRow(userId);
  }

  async setWritingEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db
      .insert(vocabWritingPrefs)
      .values({ userId, enabled, updatedAt: now })
      .onConflictDoUpdate({ target: vocabWritingPrefs.userId, set: { enabled, updatedAt: now } });
    invalidateWritingPrefs(userId); // CP6 — write-through
  }

  async speakingEnabled(userId: string): Promise<boolean> {
    return speakingEnabledRow(userId);
  }

  async setSpeakingEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db
      .insert(vocabWritingPrefs)
      .values({ userId, speakingEnabled: enabled, updatedAt: now })
      .onConflictDoUpdate({ target: vocabWritingPrefs.userId, set: { speakingEnabled: enabled, updatedAt: now } });
    invalidateWritingPrefs(userId); // CP6 — write-through
  }

  async kanjiDisplayEnabled(userId: string): Promise<boolean> {
    return kanjiDisplayEnabledRow(userId);
  }

  async setKanjiDisplayEnabled(userId: string, enabled: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db
      .insert(vocabWritingPrefs)
      .values({ userId, kanjiDisplayEnabled: enabled, updatedAt: now })
      .onConflictDoUpdate({ target: vocabWritingPrefs.userId, set: { kanjiDisplayEnabled: enabled, updatedAt: now } });
    invalidateWritingPrefs(userId); // CP6 — write-through
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createVocabSrsStore(): VocabSrsStore {
  return usingDbTransactions() ? new PgVocabSrsStore() : new InMemoryVocabSrsStore();
}
