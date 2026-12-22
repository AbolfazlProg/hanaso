/**
 * HANASO — KANA-SRS card resolver v4 (KANA-REVIEW-V4, 2026-12-06 owner report).
 *
 * Server-side resolution of a (kanaId, dimension) queue entry into the client
 * DTO. The back-of-card is the COMPLETE teaching dossier of the character:
 * glyph + romaji + Persian pronunciation guide, independent mora audio, the
 * STROKE-ORDER SHEET (static numbered SVG paths — owner: «طریقه نوشتنش اونجا
 * باشه، فقط به صورت یه تصویر»), stroke hint, the script counterpart
 * (hiragana↔katakana) WHEN taught, host words WITH their own word audio
 * (owner: «کلمات پشت کارت هم باید وویس داشته باشه»), and the short practical
 * notes — everything from the TEACHING layer, never fabricated, honest-absent
 * when missing.
 *
 * Data sources (all shipped, all honest-absent):
 *  - KANA_ITEMS registry (glyph / romaji / confusables / host word / mnemonic)
 *  - KANA_TEACHING layer (pronunciationFa / pronunciationNoteFa / strokeHintFa)
 *  - kana-audio manifest — one INDEPENDENT file per mora
 *  - hostwords-audio manifest — one INDEPENDENT file per word (owner report)
 *  - public/writing-data index + per-char JSON (stroke SVG paths — server-side
 *    read so the client renders a static image, no animation, no fetch churn)
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { KANA_ITEMS, KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';
import { KANA_TEACHING_BY_ID } from '@/modules/curriculum/content/kana-teaching';
import { kanaAudioUrls } from '@/modules/audio/kana-audio';
import { hostWordAudioUrls } from '@/modules/audio/hostword-audio';
import { KANA_SRS_DIMENSION_TASK_FA, type KanaSrsDimension } from './scheduler';
import { createEmptyCard, Rating, type Card } from '@/modules/fsrs';
import { engineFor } from './engine';

/** Persian reading of a host word for display (JaBlock renders the word). */
export interface KanaHostWord {
  word: string;
  meaningFa: string;
  /** The word's OWN audio files (owner report) — absent → no play control. */
  audio?: { opus: string; m4a: string };
}

/** The script counterpart shown on the back — only when BOTH sides were taught. */
export interface KanaCounterpart {
  glyph: string;
  kanaId: string;
  script: 'hira' | 'kata';
}

/** The static stroke-order sheet (owner report): the glyph's stroke paths
 *  drawn in ORDER, each numbered ON the glyph itself at the stroke's start
 *  point (from the KanjiVG medians) — the back renders ONE still image with
 *  the order visible on the strokes, never an animation. */
export interface KanaStrokeSheet {
  /** SVG path strings, one per stroke, in the 0..1024 space (y down). */
  paths: string[];
  /** Per-stroke start point (x, y in the same 0..1024 space) — where the
   *  stroke's number badge sits on the glyph. */
  starts: Array<[number, number]>;
}

/** The client DTO for one queued kana review (front + back resolved server-side). */
export interface KanaSrsReviewCard {
  kanaId: string;
  dimension: KanaSrsDimension;
  glyph: string;
  script: 'hira' | 'kata';
  romaji: string;
  romajiNoteFa?: string;
  /** Persian approximation of the sound (e.g. «آ» کوتاه) — the back's guide. */
  pronunciationFa?: string;
  /** Persian-speaker pitfall for this mora (unrounded u, flap r, …). */
  pronunciationNoteFa?: string;
  /** One-line writing hint (stroke order/direction where it matters). */
  strokeHintFa?: string;
  /** The independent mora audio files (absent → the affordance hides honestly). */
  audio: { opus: string; m4a: string } | null;
  /** Documented confusable glyphs (the back's discrimination hint). */
  confusableWith: string[];
  /** Host words this glyph rides in — the back's context examples (1..2). */
  hostWords: KanaHostWord[];
  /** The taught counterpart in the OTHER script (ア↔あ) — absent when untaught. */
  counterpart?: KanaCounterpart;
  /** Persian mnemonic story (the back's memory hook, honest draft label kept). */
  mnemonic?: { coreImageFa: string; storyFa: string; honestLabelFa: string };
  /** Stroke count for the writing front (absent → writing hides the trace). */
  strokes: number | null;
  /** The static stroke-order sheet (SVG paths, numbered) — absent when the
   *  character's writing-data asset was never shipped (honest-absent). */
  strokeSheet?: KanaStrokeSheet;
  /** The task sentence for THIS dimension (the front instruction). */
  taskFa: string;
  isFocus: boolean;
  dueAt: string;
  /** Real per-button FSRS intervals in ms (server-computed) — absent → no sub-labels. */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The item's ONE FSRS Card state (the offline pack's local preview source). */
  schedule?: import('@/modules/fsrs/card-state').FsrsCardState;
}

/** Host-word candidates for the back: the item's own host word plus any other
 * registry entry sharing this mora as its FIRST kana (words the learner can
 * already decode). Bounded to 2 — the back is a dossier, not a dictionary.
 * Each word carries its OWN audio when the hostwords manifest has it. */
function hostWordDossier(kanaId: string): KanaHostWord[] {
  const item = KANA_ITEMS_BY_ID[kanaId];
  if (!item?.hostWord) return [];
  const withAudio = (word: string, meaningFa: string): KanaHostWord => {
    const audio = hostWordAudioUrls(word);
    return { word, meaningFa, ...(audio ? { audio } : {}) };
  };
  const out: KanaHostWord[] = [withAudio(item.hostWord.word, item.hostWord.meaningFa)];
  // one sibling host word that STARTS with this glyph (same script, not itself)
  const sibling = KANA_ITEMS.find(
    (k) => k.kanaId !== kanaId && k.script === item.script && k.hostWord && k.hostWord.word.startsWith(item.glyph),
  );
  if (sibling?.hostWord) out.push(withAudio(sibling.hostWord.word, sibling.hostWord.meaningFa));
  return out;
}

/** The static stroke-order sheet for a glyph — read server-side from the
 * shipped writing-data JSON (no animation: the strokes in order, each with
 * its number ON the glyph at the stroke's start point). Absent when the
 * asset is missing — the back then keeps only the text hint.
 *
 * REVIEW-STABILITY (R3): the kana resolve ran ONE SYNCHRONOUS readFileSync
 * PER CARD per render — the Library sweeps every card × 4 dimensions, i.e.
 * hundreds of blocking disk reads per page. The sheet is immutable content:
 * memoized PER PROCESS (glyph → sheet | null), the ABSENT file cached too,
 * so a glyph costs its disk read exactly once per process. */
const STROKE_SHEET_CACHE = new Map<string, KanaStrokeSheet | null>();

function strokeSheetOf(glyph: string): KanaStrokeSheet | null {
  if (STROKE_SHEET_CACHE.has(glyph)) return STROKE_SHEET_CACHE.get(glyph) ?? null;
  const sheet = readStrokeSheetFromDisk(glyph);
  STROKE_SHEET_CACHE.set(glyph, sheet);
  return sheet;
}

function readStrokeSheetFromDisk(glyph: string): KanaStrokeSheet | null {
  try {
    const candidates = [
      path.join(process.cwd(), 'public', 'writing-data', `${glyph}.json`),
      path.join(process.cwd(), 'apps', 'web', 'public', 'writing-data', `${glyph}.json`),
    ];
    for (const p of candidates) {
      try {
        const data = JSON.parse(readFileSync(p, 'utf-8')) as {
          strokes?: string[];
          medians?: number[][][];
        };
        if (Array.isArray(data.strokes) && data.strokes.length > 0) {
          // KanjiVG medians: one polyline per stroke; [x, y] per point.
          // The first point of each median is the stroke's START.
          const starts = data.medians
            ? data.medians.map((m) => {
                const first = Array.isArray(m?.[0]) ? m[0] : null;
                return [first?.[0] ?? 512, first?.[1] ?? 512] as [number, number];
              })
            : data.strokes.map(() => [512, 512] as [number, number]);
          return { paths: data.strokes, starts };
        }
      } catch {
        // try next candidate
      }
    }
    return null;
  } catch {
    return null;
  }
}

/** The script counterpart (あ↔ア) — returned only when the OTHER script's
 * same-mora kana exists in the registry (= it is taught content). */
function counterpartOf(kanaId: string): KanaCounterpart | null {
  const item = KANA_ITEMS_BY_ID[kanaId];
  if (!item) return null;
  const romaji = item.romaji.replace(/^(.)[a-z]*$/u, '$1'); // row consonant+? — match by romaji equality instead
  void romaji;
  const other = KANA_ITEMS.find((k) => k.script !== item.script && k.romaji === item.romaji && k.row === item.row);
  if (!other) return null;
  return { glyph: other.glyph, kanaId: other.kanaId, script: other.script };
}

/** Per-button FSRS preview intervals (ms) — the runner's button sub-labels.
 *
 * KANA-REVIEW-V3 (owner field report 2026-12-05): the four Anki buttons each
 * show their REAL next interval, taken from the SAME engine the submit path
 * uses (`applyKanaSrsReview`'s `fsrs(FSRS_PARAMETERS).next()`), so what the
 * button promises is exactly what the API lands when pressed. Precomputed
 * SERVER-side — the client never re-derives scheduler math.
 */
export function previewKanaSrsIntervals(
  schedule:
    | {
        state: number;
        stability: number;
        difficulty: number;
        due: Date;
        last_review?: Date | null;
        reps: number;
        lapses: number;
      }
    | undefined,
  now: Date = new Date(),
  profile: import('./engine').FsrsProfile | null = null,
): Record<'again' | 'hard' | 'good' | 'easy', number> | null {
  if (!schedule) return null;
  try {
    // V9: the preview engine is the learner's OWN (desired retention /
    // optimized weights) — the button promise and the submit math agree.
    const engineInstance = engineFor(profile);
    // ts-fsrs v6 Card carries extra bookkeeping (scheduled_days/learning_steps)
    // absent from our stored rows — rebuild the full card from the engine's
    // own creator so the preview math is identical to the submit path.
    const base = createEmptyCard(new Date(schedule.due));
    const card: Card = {
      ...base,
      due: new Date(schedule.due),
      stability: schedule.stability,
      difficulty: schedule.difficulty,
      ...(schedule.state === 1 || schedule.state === 2 || schedule.state === 3
        ? { state: schedule.state as 1 | 2 | 3 }
        : {}),
      ...(schedule.last_review ? { last_review: new Date(schedule.last_review) } : {}),
      reps: schedule.reps,
      lapses: schedule.lapses,
    };
    const toMs = (grade: 1 | 2 | 3 | 4) => {
      const { card: next } = engineInstance.next(card, now, grade);
      return Math.max(0, next.due.getTime() - now.getTime());
    };
    return {
      again: toMs(Rating.Again),
      hard: toMs(Rating.Hard),
      good: toMs(Rating.Good),
      easy: toMs(Rating.Easy),
    };
  } catch {
    return null; // honest-absent — the buttons then show no interval line
  }
}

/** Resolve a queue entry — returns null when the kana is not in the registry (honest). */
export function resolveKanaSrsCard(
  entry: {
    kanaId: string;
    dimension: KanaSrsDimension;
    isFocus: boolean;
    dueAt: string;
    /** The dimension's live FSRS Card (from the queue row) — powers the button previews. */
    schedule?: {
      state: number;
      stability: number;
      difficulty: number;
      due: Date;
      last_review?: Date | null;
      reps: number;
      lapses: number;
    };
  },
  now: Date = new Date(),
  profile: import('./engine').FsrsProfile | null = null,
): KanaSrsReviewCard | null {
  const item = KANA_ITEMS_BY_ID[entry.kanaId];
  if (!item) return null;
  const teaching = KANA_TEACHING_BY_ID[entry.kanaId];
  const counterpart = counterpartOf(entry.kanaId);
  const preview = previewKanaSrsIntervals(entry.schedule, now, profile);
  const strokeSheet = strokeSheetOf(item.glyph);
  const strokeCount = strokeSheet ? strokeSheet.paths.length : null;
  return {
    kanaId: entry.kanaId,
    dimension: entry.dimension,
    glyph: item.glyph,
    script: item.script,
    romaji: item.romaji,
    ...(item.romajiNoteFa ? { romajiNoteFa: item.romajiNoteFa } : {}),
    ...(teaching?.pronunciationFa ? { pronunciationFa: teaching.pronunciationFa } : {}),
    ...(teaching?.pronunciationNoteFa ? { pronunciationNoteFa: teaching.pronunciationNoteFa } : {}),
    ...(teaching?.strokeHintFa ? { strokeHintFa: teaching.strokeHintFa } : {}),
    audio: kanaAudioUrls(`kn-${item.kanaId}`),
    confusableWith: item.confusableWith ?? [],
    hostWords: hostWordDossier(entry.kanaId),
    ...(counterpart ? { counterpart } : {}),
    ...(item.mnemonic
      ? {
          mnemonic: {
            coreImageFa: item.mnemonic.coreImageFa,
            storyFa: item.mnemonic.storyFa,
            honestLabelFa: item.mnemonic.honestLabelFa,
          },
        }
      : {}),
    ...(preview ? { previewIntervalsMs: preview } : {}),
    ...(entry.schedule ? { schedule: entry.schedule } : {}),
    ...(strokeSheet ? { strokeSheet } : {}),
    strokes: strokeCount, // from the SAME writing-data asset the sheet came from
    taskFa: KANA_SRS_DIMENSION_TASK_FA[entry.dimension],
    isFocus: entry.isFocus,
    dueAt: entry.dueAt,
  };
}
