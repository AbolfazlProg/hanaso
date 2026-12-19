/**
 * HANASO — REVIEW BACKFILL (owner mission §۲, 2026-12-08): the controlled,
 * idempotent enrollment of review cards for content the learner has ALREADY
 * completed.
 *
 * Root cause this closes (docs/missions/REVIEW-ROOT-CAUSES.md R1.2): vocab
 * enrollment only fired at station completion — a station completed before
 * the VOCAB-SRS build shipped kept its words out of review forever. The
 * backfill walks the learner's COMPLETED stations, extracts exactly what
 * those stations really taught (vocab-card blocks → word ids, kana-card
 * blocks → kana ids), and enrolls what is missing through the SAME idempotent
 * store paths the live completion uses (onConflictDoNothing — re-running can
 * never duplicate a card or touch an existing FSRS schedule).
 *
 * Honesty rules (the mission's §۵ admission rule, verbatim):
 *  - ONLY stations with status='completed' count — an in-progress station
 *    has not taught its words yet;
 *  - ONLY words carried by a vocab-card block in THAT station enroll — a
 *    word merely seen in dialogue/examples never enters review;
 *  - unknown stations (content changed since completion) are skipped;
 *  - the outcome is recorded as a learning event with source=backfill so the
 *    enrollment is auditable against the completion-time event.
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { Station } from '@/modules/curriculum/types';
import { recordLearningEvent } from '@/modules/curriculum/events';
import {
  getGrammarSrsStore,
  getIdiomSrsStore,
  getKanaSrsStore,
  getKanjiSrsStore,
  getStationProgressStore,
  getVocabSrsStore,
} from '@/lib/poc/stores';
import { grammarClustersOfStation } from '@/modules/fsrs/integration';
import { isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';

/** content station slug → what its cards teach (computed once per process). */
interface StationInventory {
  chapterId: string;
  vocabWordIds: string[];
  kanaIds: string[];
  kanjiIds: string[];
  grammarIds: string[];
  idiomIds: string[];
}
const INVENTORY_BY_SLUG = new Map<string, StationInventory>();
for (const chapter of CHAPTERS) {
  for (const station of chapter.stations as Station[]) {
    const vocabWordIds: string[] = [];
    const kanaIds: string[] = [];
    const kanjiIds: string[] = [];
    const idiomIds: string[] = [];
    for (const block of station.blocks ?? []) {
      if (block.kind === 'vocab-card' && block.wordId && !vocabWordIds.includes(block.wordId)) {
        vocabWordIds.push(block.wordId);
      }
      if (block.kind === 'kana-card' && block.kanaId && !kanaIds.includes(block.kanaId)) {
        kanaIds.push(block.kanaId);
      }
      if (block.kind === 'kanji-card' && block.kanjiId && !kanjiIds.includes(block.kanjiId)) {
        kanjiIds.push(block.kanjiId);
      }
      if (block.kind === 'idiom-card' && block.idiomId && !idiomIds.includes(block.idiomId)) {
        idiomIds.push(block.idiomId);
      }
    }
    /* GRAMMAR-REVIEW (2026-12-16): the grammar clusters a station REALLY
     * teaches — the same host law the live completion enrolls by. */
    const grammarIds = grammarClustersOfStation(chapter, station.slug);
    if (
      vocabWordIds.length > 0 ||
      kanaIds.length > 0 ||
      kanjiIds.length > 0 ||
      grammarIds.length > 0 ||
      idiomIds.length > 0
    ) {
      INVENTORY_BY_SLUG.set(station.slug, {
        chapterId: chapter.slug,
        vocabWordIds,
        kanaIds,
        kanjiIds,
        grammarIds,
        idiomIds,
      });
    }
  }
}

/** Test seam: the inventory for one station (empty for stations that teach
 *  no reviewable cards — most exercise/grammar stations). */
export function stationInventoryForTests(slug: string): StationInventory | null {
  return INVENTORY_BY_SLUG.get(slug) ?? null;
}

export interface BackfillOutcome {
  scannedStations: number;
  completedWithCards: number;
  vocabEnrolled: string[];
  vocabAlready: number;
  kanaEnrolled: string[];
  kanaAlready: number;
  kanjiEnrolled: string[];
  kanjiAlready: number;
  grammarEnrolled: string[];
  grammarAlready: number;
  idiomEnrolled: string[];
  idiomAlready: number;
  skippedUnknownStations: string[];
}

/**
 * Enroll the review cards the learner's completed stations should have
 * created. Idempotent end-to-end: run it twice (or from two surfaces at
 * once) and the second run reports everything as `already`.
 */
export async function backfillReviewEnrollments(userId: string, now: Date = new Date()): Promise<BackfillOutcome> {
  const progressStore = getStationProgressStore();
  const rows = await progressStore.listForUser(userId);
  const completed = rows.filter((r) => r.status === 'completed').map((r) => r.stationSlug);

  const vocabWordIds = new Set<string>();
  const kanaIds = new Set<string>();
  const kanjiIds = new Set<string>();
  const grammarIds = new Set<string>();
  const idiomIds = new Set<string>();
  const skippedUnknownStations: string[] = [];
  const contributions: Array<{ chapterId: string; stationId: string; vocab: string[]; kana: string[] }> = [];
  let completedWithCards = 0;
  for (const slug of completed) {
    const inv = INVENTORY_BY_SLUG.get(slug);
    if (!inv) {
      // a station the current content no longer knows (renamed/rebuilt) — its
      // live completion already enrolled what it taught; nothing to infer.
      if (rows.find((r) => r.stationSlug === slug)) skippedUnknownStations.push(slug);
      continue;
    }
    /* R4 SCOPE LAW (owner mission 2026-12-10 §۲): the word-review scope starts
     * at first-meeting-01. A completed kana-chapter station teaches characters,
     * not words — its (currently empty) vocab-card inventory must never enroll
     * into the word engine. */
    /* KANJI rides its own scope law (no vocab-chapter gate): a completed
     * kanji station enrolls its kanji review items regardless of chapter. */
    /* GRAMMAR rides its own scope law too (the teaching-home law): a
     * completed grammar/structure station enrolls its grammar clusters. */
    for (const kj of inv.kanjiIds) kanjiIds.add(kj);
    for (const g of inv.grammarIds) grammarIds.add(g);
    /* IDIOM rides its own scope law (no vocab-chapter gate): a completed idiom
     * station enrolls its idiom targets regardless of chapter. */
    for (const idiomId of inv.idiomIds) idiomIds.add(idiomId);
    if (!isVocabReviewChapter(inv.chapterId)) continue;
    if (
      inv.vocabWordIds.length === 0 &&
      inv.kanaIds.length === 0 &&
      inv.kanjiIds.length === 0 &&
      inv.grammarIds.length === 0 &&
      inv.idiomIds.length === 0
    )
      continue;
    completedWithCards += 1;
    for (const w of inv.vocabWordIds) vocabWordIds.add(w);
    for (const k of inv.kanaIds) kanaIds.add(k);
    contributions.push({
      chapterId: inv.chapterId,
      stationId: slug,
      vocab: inv.vocabWordIds,
      kana: inv.kanaIds,
      ...(inv.kanjiIds.length > 0 ? { kanji: inv.kanjiIds } : {}),
    });
  }

  const outcome: BackfillOutcome = {
    scannedStations: completed.length,
    completedWithCards,
    vocabEnrolled: [],
    vocabAlready: 0,
    kanaEnrolled: [],
    kanaAlready: 0,
    kanjiEnrolled: [],
    kanjiAlready: 0,
    grammarEnrolled: [],
    grammarAlready: 0,
    idiomEnrolled: [],
    idiomAlready: 0,
    skippedUnknownStations,
  };

  if (vocabWordIds.size > 0) {
    const res = await getVocabSrsStore().enroll(userId, [...vocabWordIds], null, now);
    outcome.vocabEnrolled = res.enrolled;
    outcome.vocabAlready = res.already.length;
  }
  if (kanaIds.size > 0) {
    const res = await getKanaSrsStore().enroll(userId, [...kanaIds], null, now);
    outcome.kanaEnrolled = res.enrolled;
    outcome.kanaAlready = res.already.length;
  }
  /* KANJI-SRS (2026-12-14): the kanji's ONE review card — recognition first,
   * writing joins as a mode after recognition is graded. */
  if (kanjiIds.size > 0) {
    const res = await getKanjiSrsStore().enroll(userId, [...kanjiIds], null, now);
    outcome.kanjiEnrolled = res.enrolled;
    outcome.kanjiAlready = res.already.length;
  }
  try {
    await getKanjiSrsStore().ensureCoverageKanjiModes(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }
  /* The one-time legacy kj-rec/kj-wri retirement: the two-schedule pair
   * becomes the kanji's ONE card (the recognition row's schedule carries;
   * the writing mode seeds from the wri row's real reps). Idempotent. */
  try {
    const legacyKanji = await getKanjiSrsStore().migrateLegacyKanjiCards(userId, now);
    if (legacyKanji.migrated.length > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'legacy-kanji-carry',
          station_id: 'legacy-kanji-carry',
          items: legacyKanji.migrated,
          engine: 'KANJI-SRS',
          enrolled_count: legacyKanji.migrated.length,
        },
        userId,
      );
    }
  } catch {
    // best-effort — a failure never blocks the hub
  }
  /* GRAMMAR-SRS (GRAMMAR-REVIEW mission 2026-12-16): the grammar's ONE review
   * card with its three faces. ORDER MATTERS: the legacy `gr` carry runs
   * FIRST (the legacy schedule becomes the engine card's schedule — progress
   * preserved, the legacy row retires), then the missing cards enroll
   * (onConflictDoNothing — a migrated card counts as existing, so a learner
   * with legacy progress is NEVER reset to New), then the coverage rows
   * materialize. Idempotent end-to-end. */
  /* The one-time legacy gr retirement: the single-method row becomes the
   * grammar's ONE card (the legacy schedule carries; the first canonical
   * face's perf seeds from the legacy row's real reps — never a guessed
   * rating). Only grammars whose authored dossier exists migrate. */
  try {
    const legacyGrammar = await getGrammarSrsStore().migrateLegacyGrammarCards(userId, now);
    if (legacyGrammar.migrated.length > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'legacy-grammar-carry',
          station_id: 'legacy-grammar-carry',
          items: legacyGrammar.migrated,
          engine: 'GRAMMAR-SRS',
          enrolled_count: legacyGrammar.migrated.length,
          source: 'legacy-grammar-migration',
        },
        userId,
      );
    }
  } catch {
    // best-effort — a failure never blocks the hub
  }
  if (grammarIds.size > 0) {
    const res = await getGrammarSrsStore().enroll(userId, [...grammarIds], null, now);
    outcome.grammarEnrolled = res.enrolled;
    outcome.grammarAlready = res.already.length;
  }
  try {
    await getGrammarSrsStore().ensureCoverageGrammarModes(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }
  /* IDIOM-SRS (2026-12-19): the idiom's ONE review card with its two faces.
   * Idempotent (onConflictDoNothing); the coverage rows materialize after. */
  if (idiomIds.size > 0) {
    const res = await getIdiomSrsStore().enroll(userId, [...idiomIds], null, now);
    outcome.idiomEnrolled = res.enrolled;
    outcome.idiomAlready = res.already.length;
    if (res.enrolled.length > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'idiom-backfill',
          station_id: 'idiom-backfill',
          items: res.enrolled,
          engine: 'IDIOM-SRS',
          enrolled_count: res.enrolled.length,
          source: 'backfill',
        },
        userId,
      );
    }
  }
  try {
    await getIdiomSrsStore().ensureCoverageIdiomModes(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }
  /* KANA word-level coverage (owner mission 2026-12-11): every valid mode gets
   * a performance row so the library/queue see the full mode set. It never
   * touches the kana's FSRS card; idempotent. */
  try {
    await getKanaSrsStore().ensureCoverageDimensions(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }

  /* ROOT-FIX §7 (Issue #247) — the one-time legacy w/s retirement. Completing
   * a station used to enroll the SAME words into vocab-srs AND the legacy
   * w/s deck (16 legacy + 8 vocab for one 8-word station = the «۲۴ نوبت»),
   * and both queues served the word forever. New completions stopped the
   * double-enrollment (station route); the rows a learner already carries
   * migrate here: progress carries into vocab-srs when the word has no vocab
   * card yet, and the legacy row retires (kind → 'w-migrated'/'s-migrated')
   * so the old queue stops serving and every counter stops double-counting.
   * Idempotent: retired rows never re-migrate. */
  try {
    const legacyOutcome = await getVocabSrsStore().migrateLegacyWordCards(userId, now);
    if (legacyOutcome.migrated.length > 0 || legacyOutcome.retiredOnly.length > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'legacy-word-carry',
          station_id: 'legacy-word-carry',
          items: legacyOutcome.migrated,
          engine: 'VOCAB-SRS',
          enrolled_count: legacyOutcome.migrated.length,
          source: 'legacy-word-migration',
          retired: legacyOutcome.retiredOnly.length,
        },
        userId,
      );
    }
  } catch {
    // the migration is best-effort here — a failure never blocks the hub
  }

  /* ADAPTIVE-SCHEDULER (Issue #251 §۵) — the incremental coverage
   * migration: every existing card gets a performance row for each missing
   * VALID mode (prefs + the word's own audio gate) so the REMAINING coverage
   * cycle is servable. Covered modes never re-enter coverage; the WORD's
   * schedule/due and history are never touched; idempotent. */
  try {
    const coverage = await getVocabSrsStore().ensureCoverageFacets(userId, now);
    const added = coverage.materialized.reduce((a, m) => a + m.facets.length, 0);
    if (added > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'coverage-backfill',
          station_id: 'coverage-backfill',
          items: coverage.materialized.map((m) => m.wordId),
          engine: 'VOCAB-SRS',
          enrolled_count: added,
          source: 'coverage-backfill',
        },
        userId,
      );
    }
  } catch {
    // best-effort — a failure never blocks the hub
  }

  if (outcome.vocabEnrolled.length > 0 || outcome.kanaEnrolled.length > 0) {
    // one HONEST event per contributing station (the payload contract is
    // per-station) — only the items THIS run actually enrolled, stamped
    // source=backfill so the event log replays the backfill exactly.
    for (const c of contributions) {
      const newVocab = c.vocab.filter((id) => outcome.vocabEnrolled.includes(id));
      const newKana = c.kana.filter((id) => outcome.kanaEnrolled.includes(id));
      const enrolled = newVocab.length + newKana.length;
      if (enrolled === 0) continue;
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: c.chapterId,
          station_id: c.stationId,
          items: [...newVocab, ...newKana],
          engine: newVocab.length > 0 ? 'VOCAB-SRS' : 'KANA-SRS',
          enrolled_count: enrolled,
          source: 'backfill',
        },
        userId,
      );
    }
  }
  return outcome;
}
