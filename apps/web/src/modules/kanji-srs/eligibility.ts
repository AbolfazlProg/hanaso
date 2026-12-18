/**
 * HANASO — KANJI REVIEW ELIGIBILITY (owner mission 2026-12-19 §۴ — the
 * vocabulary-prerequisite law, enforced at the review gate too).
 *
 * THE SCOPE LAW (mirrors the vocab twin's eligibility.ts):
 *  a kanji card serves ONLY when the SAME learner has COMPLETED a station
 *  that teaches that kanji — i.e. a station whose deck carries the kanji's
 *  `kanji-card` block (the ONE event that makes a kanji «taught» in the
 *  course — the Knowledge Registry's own law, KANJI-TWO-PHASE §۲).
 *  Merely seeing the glyph in a dialogue/example never enrolls a kanji.
 *
 * `KANJI_STATION_SOURCE` is built once per process from the SAME content
 * registry the station route and the backfill read, so the three can never
 * disagree. The Postgres store applies `eligibleKanjiCards` to every read
 * (listCards + queue); the in-memory DEV/TEST twin stays permissive so unit
 * tests can pin the scheduler without seeding a progress table — the law
 * itself is pinned by the pure tests and by the Pg integration test.
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { Station } from '@/modules/curriculum/types';

export interface KanjiStationSource {
  /** Every station (any chapter) carrying this kanji's dedicated kanji-card. */
  stations: string[];
}

/** kanjiId → { stations } — ONE shared source for the store eligibility
 *  filter, the backfill, the live enrollment and any future drill-down. */
export const KANJI_STATION_SOURCE = new Map<string, KanjiStationSource>();
for (const chapter of CHAPTERS) {
  for (const station of chapter.stations as Station[]) {
    for (const block of station.blocks ?? []) {
      if (block.kind !== 'kanji-card' || !block.kanjiId) continue;
      const source = KANJI_STATION_SOURCE.get(block.kanjiId) ?? { stations: [] };
      if (!source.stations.includes(station.slug)) source.stations.push(station.slug);
      KANJI_STATION_SOURCE.set(block.kanjiId, source);
    }
  }
}

/**
 * Keep only the cards the learner is allowed to see: at least one station
 * carrying the kanji's kanji-card (or the station that enrolled it, if
 * content moved since) must be COMPLETED by the SAME learner. History is
 * never deleted — an ineligible row simply stops being served.
 */
export function eligibleKanjiCards<T extends { kanjiId: string; enrolledStation?: string | null }>(
  cards: T[],
  completedStations: ReadonlySet<string>,
): T[] {
  return cards.filter((card) => {
    const source = KANJI_STATION_SOURCE.get(card.kanjiId);
    if (!source) return false; // no dedicated kanji station in the content — never serves
    const taughtByCompletedStation = source.stations.some((slug) => completedStations.has(slug));
    const enrolledByCompletedStation =
      card.enrolledStation !== null && card.enrolledStation !== undefined
        ? completedStations.has(card.enrolledStation)
        : false;
    return taughtByCompletedStation || enrolledByCompletedStation;
  });
}

/** The kanji a completed station teaches (its kanji-card blocks) — the
 *  backfill's and the live enrollment's inventory, from the same map. */
export function kanjiIdsOfStation(stationSlug: string): string[] {
  const out: string[] = [];
  for (const [kanjiId, source] of KANJI_STATION_SOURCE) {
    if (source.stations.includes(stationSlug)) out.push(kanjiId);
  }
  return out.sort();
}
