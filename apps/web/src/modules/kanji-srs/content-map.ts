/**
 * HANASO — KANJI-SRS content map (owner mission 2026-12-19 §۷).
 *
 * Everything the resolver needs for one taught kanji, derived ONCE per
 * process from the SAME content registry the enrollment paths read (the
 * stations' kanji-card blocks + the N5 reference + the chapters' word
 * inventories). No parallel source of truth: the kanji-card block is the ONE
 * event that declares teaching (EQA-12), the anchors' word data joins by
 * id from the same chapters, and the FACTS (readings/strokes/meaning) come
 * from the N5 reference — never re-authored here.
 *
 * Future chapters join automatically: any station carrying a kanji-card
 * block contributes (the lesson-engine pipeline lowers draft.kanji → the
 * station type 'kanji' + the block; P1-KANJI + EQA-12 already enforce the
 * anchors-taught-before rule at CONTENT time — no engine code changes).
 */
import { CHAPTERS } from '@/modules/curriculum';
import type { Station, VocabItem } from '@/modules/curriculum/types';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import type { KanjiReferenceEntry } from '@/modules/curriculum/types';
import type { KanjiTeachingData } from './resolve';

/** type guard over the block union (kanji-card carries the teaching). */
function isKanjiStationCard(
  block: unknown,
): block is { kind: 'kanji-card'; kanjiId: string; anchorWordIds: string[]; noteFa?: string; componentsFa?: string[]; radicalFa?: string } {
  return (
    typeof block === 'object' &&
    block !== null &&
    (block as { kind?: unknown }).kind === 'kanji-card' &&
    typeof (block as { kanjiId?: unknown }).kanjiId === 'string'
  );
}

/* The word inventories of every chapter — the anchor words join by id. */
const WORDS_BY_ID = new Map<string, VocabItem>();
for (const chapter of CHAPTERS) {
  for (const word of chapter.words) WORDS_BY_ID.set(word.id, word);
}

/** kanjiId → the teaching data — built once per process. A kanji with NO
 *  dedicated kanji-card block simply never resolves (never enrolled). */
const KANJI_TEACHING = new Map<string, KanjiTeachingData>();
for (const chapter of CHAPTERS) {
  for (const station of chapter.stations as Station[]) {
    for (const block of station.blocks ?? []) {
      if (!isKanjiStationCard(block)) continue;
      const ref: KanjiReferenceEntry | undefined = KANJI_ITEMS_BY_ID.get(block.kanjiId);
      if (!ref) continue; // a non-reference kanji never reaches runtime (compile hard finding)
      const existing = KANJI_TEACHING.get(block.kanjiId);
      const anchorWords = block.anchorWordIds
        .map((id) => WORDS_BY_ID.get(id))
        .filter((w): w is VocabItem => Boolean(w));
      if (existing) {
        // a later station re-teaching the same kanji: union the anchors, keep
        // the FIRST teaching home's note (the registry's own ordering law)
        const merged = [...existing.anchorWords];
        for (const w of anchorWords) if (!merged.some((x) => x.id === w.id)) merged.push(w);
        KANJI_TEACHING.set(block.kanjiId, {
          ...existing,
          anchorWords: merged,
          noteFa: existing.noteFa ?? block.noteFa ?? null,
          componentsFa: existing.componentsFa.length > 0 ? existing.componentsFa : (block.componentsFa ?? []),
          radicalFa: existing.radicalFa ?? block.radicalFa ?? null,
          stations: existing.stations.includes(station.slug) ? existing.stations : [...existing.stations, station.slug],
        });
        continue;
      }
      KANJI_TEACHING.set(block.kanjiId, {
        kanjiId: block.kanjiId,
        ref,
        anchorWords,
        noteFa: block.noteFa ?? null,
        componentsFa: block.componentsFa ?? [],
        radicalFa: block.radicalFa ?? null,
        stations: [station.slug],
      });
    }
  }
}

/** The teaching data for one kanji (undefined → the resolver degrades). */
export function kanjiTeachingData(kanjiId: string): KanjiTeachingData | undefined {
  return KANJI_TEACHING.get(kanjiId);
}

/** Every taught kanji id (the resolver's + the tests' inventory). */
export function taughtKanjiIds(): string[] {
  return [...KANJI_TEACHING.keys()].sort();
}

/** Test seam: the raw map's size (content hot-reload assertions). */
export function kanjiTeachingDataSizeForTests(): number {
  return KANJI_TEACHING.size;
}
