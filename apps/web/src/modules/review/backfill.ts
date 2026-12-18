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
import { getKanaSrsStore, getKanjiSrsStore, getStationProgressStore, getVocabSrsStore } from '@/lib/poc/stores';
import { isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';

/** content station slug → what its cards teach (computed once per process). */
interface StationInventory {
  chapterId: string;
  vocabWordIds: string[];
  kanaIds: string[];
  kanjiIds: string[];
}
const INVENTORY_BY_SLUG = new Map<string, StationInventory>();
for (const chapter of CHAPTERS) {
  for (const station of chapter.stations as Station[]) {
    const vocabWordIds: string[] = [];
    const kanaIds: string[] = [];
    const kanjiIds: string[] = [];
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
    }
    if (vocabWordIds.length > 0 || kanaIds.length > 0 || kanjiIds.length > 0) {
      INVENTORY_BY_SLUG.set(station.slug, { chapterId: chapter.slug, vocabWordIds, kanaIds, kanjiIds });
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
  const skippedUnknownStations: string[] = [];
  const contributions: Array<{ chapterId: string; stationId: string; vocab: string[]; kana: string[]; kanji: string[] }> = [];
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
    if (!isVocabReviewChapter(inv.chapterId)) continue;
    if (inv.vocabWordIds.length === 0 && inv.kanaIds.length === 0 && inv.kanjiIds.length === 0) continue;
    completedWithCards += 1;
    for (const w of inv.vocabWordIds) vocabWordIds.add(w);
    for (const k of inv.kanaIds) kanaIds.add(k);
    for (const kj of inv.kanjiIds) kanjiIds.add(kj);
    contributions.push({ chapterId: inv.chapterId, stationId: slug, vocab: inv.vocabWordIds, kana: inv.kanaIds, kanji: inv.kanjiIds });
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
  /* KANJI-ADAPTIVE-SRS (2026-12-19 §۶): the kanji-card blocks of completed
   * stations enroll the kanji's ONE word-level review card — the same
   * idempotent path the live station completion uses. A kanji station
   * completed before this engine shipped enters here (the R1.2 root cause,
   * for kanji). */
  if (kanjiIds.size > 0) {
    const res = await getKanjiSrsStore().enroll(userId, [...kanjiIds], null, now);
    outcome.kanjiEnrolled = res.enrolled;
    outcome.kanjiAlready = res.already.length;
  }
  /* KANA word-level coverage (owner mission 2026-12-11): every valid mode gets
   * a performance row so the library/queue see the full mode set. It never
   * touches the kana's FSRS card; idempotent. */
  try {
    await getKanaSrsStore().ensureCoverageDimensions(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }
  /* KANJI facet rows (the same incremental coverage migration, for kanji):
   * every facet gets a performance row; never touches the kanji's FSRS card. */
  try {
    await getKanjiSrsStore().ensureCoverageFacets(userId, now);
  } catch {
    // best-effort — a failure never blocks the hub
  }

  /* KANJI-ADAPTIVE-SRS — the one-time legacy kj-rec/kj-wri carry: the
   * TWO-card legacy rows merge into the ONE word-level kanji card (the
   * more-reviewed schedule survives; facet history seeds from each card's
   * reps) and BOTH legacy rows retire so the old queue stops serving the
   * kanji twice. Idempotent — retired rows never re-migrate. */
  try {
    const legacyKanji = await getKanjiSrsStore().migrateLegacyKanjiCards(userId, now);
    if (legacyKanji.migrated.length > 0 || legacyKanji.retiredOnly.length > 0) {
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: 'legacy-kanji-carry',
          station_id: 'legacy-kanji-carry',
          items: legacyKanji.migrated,
          engine: 'KANJI-SRS',
          enrolled_count: legacyKanji.migrated.length,
          source: 'legacy-kanji-migration',
          retired: legacyKanji.retiredOnly.length,
        },
        userId,
      );
    }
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

  if (outcome.vocabEnrolled.length > 0 || outcome.kanaEnrolled.length > 0 || outcome.kanjiEnrolled.length > 0) {
    // one HONEST event per contributing station (the payload contract is
    // per-station) — only the items THIS run actually enrolled, stamped
    // source=backfill so the event log replays the backfill exactly.
    for (const c of contributions) {
      const newVocab = c.vocab.filter((id) => outcome.vocabEnrolled.includes(id));
      const newKana = c.kana.filter((id) => outcome.kanaEnrolled.includes(id));
      const newKanji = c.kanji.filter((id) => outcome.kanjiEnrolled.includes(id));
      const enrolled = newVocab.length + newKana.length + newKanji.length;
      if (enrolled === 0) continue;
      recordLearningEvent(
        'fsrs_cards_enrolled',
        {
          chapter_id: c.chapterId,
          station_id: c.stationId,
          items: [...newVocab, ...newKana, ...newKanji],
          engine: newVocab.length > 0 ? 'VOCAB-SRS' : newKana.length > 0 ? 'KANA-SRS' : 'KANJI-SRS',
          enrolled_count: enrolled,
          source: 'backfill',
        },
        userId,
      );
    }
  }
  return outcome;
}
