/**
 * HANASO — the OFFLINE LESSON PACK types + store (OFFLINE-FIRST CP-1,
 * 2026-12-23).
 *
 * ONE law (the review pack's twin): an offline lesson is NOT a second lesson
 * engine. The pack carries the EXACT StationRunner payload the online page
 * renders — composed by the ONE shared `composeStationRunnerData`, the same
 * answer-stripping, the same audio maps — so the offline runner renders the
 * same lesson the online page would. Grading/completion stay SERVER-side
 * (SKL-013); offline the runner degrades honestly and nothing registers
 * until the learner is back online (the queue-and-replay design is CP-3's
 * to build on this store).
 */
import { idbGetAllByScope, idbDelete, idbClear, idbPut, idbGet, LESSON_STORE, scopedKey } from './idb';
import type { StationRunnerData } from '@/modules/curriculum/station-payload';
import type { OfflineAnswerKey } from '@/modules/curriculum/grade-key';

import { fallbackScope } from './learner-scope';

/** A saved offline lesson — keyed by the owning learner. */
export interface LessonPackRecord {
  key: string;
  learnerId: string;
  chapterSlug: string;
  stationSlug: string;
  /** The composed runner payload (answer-stripped, audio URLs resolved). */
  data: StationRunnerData;
  /**
   * CP-3: the pack's own ANSWER KEY (same-pack exception — auth-gated,
   * learner-scoped, no-store). Optional: packs saved BEFORE CP-3 lack it and
   * degrade honestly (no offline grading, the v48 behavior — never a fake
   * verdict); re-downloading the pack fills it in.
   */
  answerKey?: OfflineAnswerKey;
  /** Every static asset the lesson needs offline (audio + writing-data). */
  assetUrls: string[];
  /** The pack's byte budget (the payload + assets the server measured). */
  sizeEstimateBytes: number;
  savedAt: string;
  expiresAt: string;
}

export const LESSON_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function lessonKey(learnerId: string, chapterSlug: string, stationSlug: string): string {
  return scopedKey(learnerId, `${chapterSlug}/${stationSlug}`);
}

export function isLessonPackFresh(pack: LessonPackRecord, now = Date.now()): boolean {
  return new Date(pack.expiresAt).getTime() > now;
}

/* ------------------------------------------------------------- the store */

export async function saveLessonPack(
  learnerId: string,
  pack: Omit<LessonPackRecord, 'key' | 'learnerId' | 'savedAt' | 'expiresAt'>,
): Promise<LessonPackRecord> {
  const savedAt = new Date();
  const record: LessonPackRecord = {
    ...pack,
    key: lessonKey(learnerId, pack.chapterSlug, pack.stationSlug),
    learnerId,
    savedAt: savedAt.toISOString(),
    expiresAt: new Date(savedAt.getTime() + LESSON_TTL_MS).toISOString(),
  };
  await idbPut(LESSON_STORE, record);
  return record;
}

/** All the learner's saved lessons (fresh first, then honestly-stale). */
export async function listLessonPacks(learnerId: string | null = null): Promise<LessonPackRecord[]> {
  const scope = learnerId ?? fallbackScope();
  const packs = await idbGetAllByScope<LessonPackRecord>(LESSON_STORE, scope);
  return packs.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
}

export async function readLessonPack(
  chapterSlug: string,
  stationSlug: string,
  learnerId: string | null = null,
): Promise<LessonPackRecord | null> {
  const scope = learnerId ?? fallbackScope();
  return idbGet<LessonPackRecord>(LESSON_STORE, lessonKey(scope, chapterSlug, stationSlug));
}

export async function deleteLessonPack(
  chapterSlug: string,
  stationSlug: string,
  learnerId: string | null = null,
): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  await idbDelete(LESSON_STORE, lessonKey(scope, chapterSlug, stationSlug));
}

export async function deleteAllLessonPacks(learnerId: string | null = null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  if (scope === 'legacy') {
    await idbClear(LESSON_STORE);
    return;
  }
  const packs = await idbGetAllByScope<LessonPackRecord>(LESSON_STORE, scope);
  for (const p of packs) await idbDelete(LESSON_STORE, p.key);
}

export async function lessonPackCount(learnerId: string | null = null): Promise<number> {
  return (await listLessonPacks(learnerId)).length;
}
