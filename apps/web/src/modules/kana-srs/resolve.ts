/**
 * HANASO — KANA-SRS card resolver (2026-12-05).
 *
 * Server-side resolution of a (kanaId, dimension) queue entry into the client
 * DTO. The card BACK carries every dimension's info (mission §1: «اطلاعات
 * سایر ابعاد مرتبط روی پشت همان کارت نمایش داده شوند») — shape, sound, stroke
 * order and a host-word example — while the FRONT carries only the retrieval
 * cue the dimension asks for.
 *
 * Data sources (all shipped, all honest-absent):
 *  - KANA_ITEMS registry (glyph / romaji / confusables / host word / mnemonic)
 *  - kana-audio manifest — one INDEPENDENT file per mora (mission §4: «صوت
 *    شنیداری حتماً فایل مستقل همان مورا باشد» — kanaAudioUrls(kanaId) is
 *    exactly that per-mora asset, never a synthesized or reused file)
 *  - public/writing-data — the stroke-path JSON the writing front already uses
 */
import { KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';
import { kanaAudioUrls } from '@/modules/audio/kana-audio';
import { KANA_SRS_DIMENSION_TASK_FA, type KanaSrsDimension } from './scheduler';

/** The client DTO for one queued kana review (front + back resolved server-side). */
export interface KanaSrsReviewCard {
  kanaId: string;
  dimension: KanaSrsDimension;
  glyph: string;
  romaji: string;
  romajiNoteFa?: string;
  /** The independent mora audio files (absent → the affordance hides honestly). */
  audio: { opus: string; m4a: string } | null;
  /** Documented confusable glyphs (the back's discrimination hint). */
  confusableWith: string[];
  /** A real decodable word this glyph rides in (the back's context example). */
  hostWord?: { word: string; meaningFa: string };
  /** Persian mnemonic story (the back's memory hook, honest draft label kept). */
  mnemonic?: { coreImageFa: string; storyFa: string; honestLabelFa: string };
  /** Stroke count for the writing front (absent → writing hides the trace). */
  strokes: number | null;
  /** The task sentence for THIS dimension (the front instruction). */
  taskFa: string;
  isFocus: boolean;
  dueAt: string;
}

/** Resolve a queue entry — returns null when the kana is not in the registry (honest). */
export function resolveKanaSrsCard(entry: {
  kanaId: string;
  dimension: KanaSrsDimension;
  isFocus: boolean;
  dueAt: string;
}): KanaSrsReviewCard | null {
  const item = KANA_ITEMS_BY_ID[entry.kanaId];
  if (!item) return null;
  return {
    kanaId: entry.kanaId,
    dimension: entry.dimension,
    glyph: item.glyph,
    romaji: item.romaji,
    ...(item.romajiNoteFa ? { romajiNoteFa: item.romajiNoteFa } : {}),
    audio: kanaAudioUrls(`kn-${item.kanaId}`),
    confusableWith: item.confusableWith ?? [],
    ...(item.hostWord ? { hostWord: item.hostWord } : {}),
    ...(item.mnemonic
      ? {
          mnemonic: {
            coreImageFa: item.mnemonic.coreImageFa,
            storyFa: item.mnemonic.storyFa,
            honestLabelFa: item.mnemonic.honestLabelFa,
          },
        }
      : {}),
    strokes: null, // client-side from writing-data index (async fetch — the client island fills it)
    taskFa: KANA_SRS_DIMENSION_TASK_FA[entry.dimension],
    isFocus: entry.isFocus,
    dueAt: entry.dueAt,
  };
}
