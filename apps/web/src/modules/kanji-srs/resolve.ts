/**
 * HANASO — KANJI-SRS RESOLVE (KANJI-REVIEW 2026-12-18): the review card the
 * unified runner renders for ONE kanji review item, built for the SINGLE
 * facet its due occasion serves (the Facet Selector's choice — meaning /
 * reading / writing).
 *
 * Content source: the static chapter bundle (CHAPTERS kanji declarations —
 * the in-process registry; NO Learning API call per card). The valid facet
 * set is resolved from the AUTHORED DOSSIER at read time (a facet without
 * its content never serves), and the multi-word facets (reading / writing)
 * ROTATE deterministically on the kanji card's reps — never one fixed pair
 * for every review («صرفاً یک مثال ثابت برای هر کانجی کافی نیست»).
 *
 * THE LEAK RULES (§۲):
 *  - meaning front: the GLYPH only — the concept is the answer;
 *  - reading front: the served words ONLY — no readings, no furigana (the
 *    untaught kanji inside the words carry the §۵ educational marker:
 *    dimmed glyph + the «not-yet-learned» badge — never a bare untaught
 *    kanji, never a leaked reading);
 *  - writing front: the clue words' KANA readings + Persian meanings + the
 *    semantic hint — the glyph NEVER appears (the canvas's guide is the
 *    zero-spoiler law the stepper already enforces).
 */
import { CHAPTERS, type Chapter, type KanjiItem } from '@/modules/curriculum';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import { KANJI_SRS_MODE_TASK_FA, type KanjiSrsMode } from './scheduler';

export type { KanjiSrsMode } from './scheduler';

/* --------------------------------------------------- the content registry */

/** Kanji lookup across every SHIPPED chapter with kanji — stable by
 *  KanjiItem.kanjiId. Future chapters join CHAPTERS and light up here with
 *  no engine change (§۷: the content engine is chapter-agnostic). */
const CHAPTER_BY_KANJI_ID = new Map<string, Chapter>();
const ITEM_BY_KANJI_ID = new Map<string, KanjiItem>();
for (const chapter of CHAPTERS) {
  for (const item of chapter.kanji ?? []) {
    if (ITEM_BY_KANJI_ID.has(item.kanjiId)) continue; // first shipped chapter wins
    ITEM_BY_KANJI_ID.set(item.kanjiId, item);
    CHAPTER_BY_KANJI_ID.set(item.kanjiId, chapter);
  }
}

/** The kanji declaration + chapter for one kanji id (null when the content
 *  registry does not know the id — the honest unknown). */
export function kanjiContentById(kanjiId: string): { item: KanjiItem; chapter: Chapter } | null {
  const item = ITEM_BY_KANJI_ID.get(kanjiId);
  if (!item) return null;
  return { item, chapter: CHAPTER_BY_KANJI_ID.get(kanjiId)! };
}

/** Resolve one dossier word id to its registry word — null when the word
 *  does not exist or its surface does not carry the kanji (the honest
 *  unknown; the content gate K9 already failed the build on such rows). */
function dossierWord(
  chapter: Chapter,
  kanjiLiteral: string,
  wordId: string,
): { wordId: string; term: string; readingKana: string; meaningFa: string; termFurigana?: string } | null {
  const w = chapter.words.find((x) => x.id === wordId);
  if (!w || !w.term.includes(kanjiLiteral)) return null;
  return {
    wordId: w.id,
    term: w.term,
    readingKana: w.readingKana,
    meaningFa: w.meaningFa,
    ...(w.termFurigana ? { termFurigana: w.termFurigana } : {}),
  };
}

/** The kanji's VALID facets from its authored dossier — resolved at read
 *  time (a facet is valid only when its content exists; §۷'s validator
 *  already makes all three mandatory on publishable chapters, so a missing
 *  facet here is the honest-absent degradation for draft content). */
export function validKanjiModesForId(kanjiId: string): KanjiSrsMode[] {
  const found = kanjiContentById(kanjiId);
  if (!found) return [];
  return validKanjiModesForContent(found.item, found.chapter);
}

/** Pure over the content — the store/queue resolve it at read time. */
export function validKanjiModesForContent(item: KanjiItem, chapter: Chapter): KanjiSrsMode[] {
  const modes: KanjiSrsMode[] = [];
  const literal = KANJI_ITEMS_BY_ID.get(item.kanjiId)?.literal;
  if (literal === undefined) return modes;
  if (item.conceptFa && item.conceptFa.trim().length > 0) modes.push('meaning');
  const readingPool = (item.readingWordIds ?? item.anchorWordIds)
    .map((wid) => dossierWord(chapter, literal, wid))
    .filter((w): w is NonNullable<typeof w> => w !== null);
  if (readingPool.length >= 2) modes.push('reading');
  const writingPool = (item.writingWordIds ?? item.anchorWordIds)
    .map((wid) => dossierWord(chapter, literal, wid))
    .filter((w): w is NonNullable<typeof w> => w !== null);
  if (writingPool.length >= 2 && item.writingHintFa && item.writingHintFa.trim().length > 0) {
    modes.push('writing');
  }
  return modes;
}

/* ------------------------------------------------------------- the card DTO */

/** One character of a reading-front word: the §۵ display law per glyph. */
export interface KanjiReadingSegment {
  ch: string;
  /** The TARGET kanji — the question's focus, always highlighted. */
  isTarget: boolean;
  /** A kanji glyph (false = kana). */
  isKanji: boolean;
  /** True when the LEARNER has completed this kanji's station (per-learner
   *  view — an untaught kanji renders dimmed with the educational badge). */
  taught: boolean;
}

/** One word served on the reading front (the answer rides the back only). */
export interface KanjiReadingWord {
  wordId: string;
  term: string;
  segments: KanjiReadingSegment[];
  /** The BACK's per-word answer: the word's own registry reading (§۲B:
   *  independent and precise per word). Never serialized onto the front. */
  readingKana: string;
  meaningFa: string;
}

/** One clue row served on the writing front — kana + Persian meaning, no
 *  kanji anywhere (§۲C). */
export interface KanjiWritingClue {
  wordId: string;
  kana: string;
  meaningFa: string;
}

/** One dossier word for the shared back (readings visible — post-answer). */
export interface KanjiDossierWord {
  wordId: string;
  term: string;
  readingKana: string;
  meaningFa: string;
  termFurigana?: string;
  /** True when this word is part of the CURRENT question (its answer must
   *  be on the back — the reading facet's served pair). */
  isServed: boolean;
}

/** The review card served to the runner — the served facet's display data
 *  plus the SHARED teaching dossier (§۳: the back is the same fixed
 *  reference for every facet; only the current question's answer block
 *  highlights inside it). */
export interface KanjiSrsReviewCard {
  kanjiId: string;
  facet: KanjiSrsMode;
  /** The glyph — the meaning facet's FRONT; the answer of the writing facet. */
  literal: string;
  /** The reference's Persian gloss (the concept's core). */
  meaningFa: string;
  /** The authored concept (meaning + semantic use) — the meaning facet's
   *  answer and the dossier's second row. */
  conceptFa?: string;
  components?: Array<{ part: string; roleFa: string }>;
  mnemonicFa?: string;
  strokeCount: number;
  /** The writing facet's semantic hint (never contains the literal). */
  writingHintFa?: string;
  /** The shared dossier's words (≤3, served words first). */
  dossierWords: KanjiDossierWord[];
  /** Facet B — the served word pair (rotates with reps; no readings on
   *  the front). Present only on the reading facet. */
  readingWords?: KanjiReadingWord[];
  /** True when any served word carries an untaught kanji (the §۵ badge). */
  readingHasUntaught?: boolean;
  /** Facet C — the served clue rows (rotates with reps; kana + meanings
   *  only). Present only on the writing facet. */
  writingClues?: KanjiWritingClue[];
  /** The facet's review count (drives the pair rotation). */
  round: number;
  isFocus: boolean;
  dueAt: string;
  taskFa: string;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The item's ONE FSRS Card state (the offline pack's local preview source). */
  schedule?: import('@/modules/fsrs/card-state').FsrsCardState;
  /** True when the kanji id is not in the content registry (an honest
   *  unrateable card — the kana/vocab unknown-card law). */
  unknown: boolean;
}

/** The deterministic 2-word pick for a multi-word facet — rotates through
 *  the pool on the card's reps (stirred by the id so different kanji do
 *  not sync), alternating the pair order so even a 2-word pool never
 *  freezes into one fixed sequence. */
function servedWordPair<T>(pool: readonly T[], kanjiId: string, round: number): T[] {
  if (pool.length === 0) return [];
  if (pool.length === 1) return [pool[0]!];
  if (pool.length === 2) return round % 2 === 1 ? [pool[1]!, pool[0]!] : [pool[0]!, pool[1]!];
  const stir = [...kanjiId].reduce((a, c) => a + c.charCodeAt(0), 0);
  const i = (round + stir) % pool.length;
  const j = (i + 1 + Math.floor(pool.length / 2)) % pool.length;
  return round % 2 === 1 ? [pool[j]!, pool[i]!] : [pool[i]!, pool[j]!];
}

/** The per-learner kanji-taught view (the §٥ law's input) — structural,
 *  mirrors VocabLearnerKanjiView. */
export interface KanjiLearnerView {
  get(literal: string): { taught: boolean; readings: string[] } | undefined;
}

/**
 * Resolve the review card for ONE kanji queue entry.
 * @param kanjiId the kanji registry id ('kj-4eba')
 * @param facet the Facet Selector's served facet
 * @param ctx the kanji's ONE FSRS card (its `reps` drives the pair
 *        rotation) + the learner's profile + the per-learner kanji view
 *        (the §٥ marker law on the reading front).
 */
export function resolveKanjiSrsCard(
  kanjiId: string,
  facet: KanjiSrsMode,
  ctx: {
    schedule?:
      | {
          due: Date;
          state: number;
          stability: number;
          difficulty: number;
          reps: number;
          lapses: number;
          last_review?: Date | null;
        }
      | undefined;
    now?: Date;
    profile?: FsrsProfile | null;
    learnerKanji?: KanjiLearnerView;
  } = {},
): KanjiSrsReviewCard {
  const now = ctx.now ?? new Date();
  const found = kanjiContentById(kanjiId);
  if (!found) {
    // honest unknown — the runner renders an unrateable card (the kana law)
    return {
      kanjiId,
      facet,
      literal: '',
      meaningFa: '',
      strokeCount: 0,
      dossierWords: [],
      round: 0,
      isFocus: false,
      dueAt: now.toISOString(),
      taskFa: KANJI_SRS_MODE_TASK_FA[facet],
      unknown: true,
    };
  }
  const { item, chapter } = found;
  const ref = KANJI_ITEMS_BY_ID.get(kanjiId)!;
  const round = ctx.schedule?.reps ?? 0;
  const preview = ctx.schedule ? previewKanaSrsIntervals(ctx.schedule, now, ctx.profile ?? null) : null;

  /* the dossier word pools (K9-validated vessels; resolved fresh — a
   * dangling id drops out honestly). */
  const readingPool = (item.readingWordIds ?? item.anchorWordIds)
    .map((wid) => dossierWord(chapter, ref.literal, wid))
    .filter((w): w is NonNullable<typeof w> => w !== null);
  const writingPool = (item.writingWordIds ?? item.anchorWordIds)
    .map((wid) => dossierWord(chapter, ref.literal, wid))
    .filter((w): w is NonNullable<typeof w> => w !== null);

  /* the SERVED pair per facet (rotates; leak-free shapes). */
  const servedReading = servedWordPair(readingPool, kanjiId, round);
  const readingWords: KanjiReadingWord[] | undefined =
    facet === 'reading'
      ? servedReading.map((w) => ({
          wordId: w.wordId,
          term: w.term,
          /* the §٥ display law — the ONE shared helper (wordKanjiDisplayLaw):
           * the target kanji is always the highlighted question; other
           * taught kanji render normal; untaught kanji render dimmed with
           * the not-yet-learned badge (never a bare untaught glyph). */
          segments: [...w.term].map((ch) => ({
            ch,
            isTarget: ch === ref.literal,
            isKanji: ch !== ref.literal && /[\u4E00-\u9FFF\u3005]/.test(ch),
            taught:
              ch === ref.literal || ctx.learnerKanji?.get(ch)?.taught === true || !/[\u4E00-\u9FFF\u3005]/.test(ch),
          })),
          readingKana: w.readingKana,
          meaningFa: w.meaningFa,
        }))
      : undefined;
  const readingHasUntaught = readingWords?.some((w) => w.segments.some((s) => s.isKanji && !s.taught)) ?? false;

  const writingClues: KanjiWritingClue[] | undefined =
    facet === 'writing'
      ? servedWordPair(writingPool, kanjiId, round).map((w) => ({
          wordId: w.wordId,
          kana: w.readingKana,
          meaningFa: w.meaningFa,
        }))
      : undefined;

  /* the SHARED dossier words (§۳ row 4): the SERVED words first (their
   * answers must be on the back), then the rest of the pool — capped at 3
   * (the no-scroll law). */
  const servedIds = new Set([
    ...(readingWords?.map((w) => w.wordId) ?? []),
    ...(writingClues?.map((w) => w.wordId) ?? []),
  ]);
  const byServed = (a: { wordId: string }, b: { wordId: string }) =>
    Number(servedIds.has(b.wordId)) - Number(servedIds.has(a.wordId));
  const dossierOrder = [
    ...readingPool,
    ...writingPool.filter((w) => !readingPool.some((r) => r.wordId === w.wordId)),
  ].sort(byServed);
  const seen = new Set<string>();
  const dossierWords: KanjiDossierWord[] = [];
  for (const w of dossierOrder) {
    if (seen.has(w.wordId)) continue;
    seen.add(w.wordId);
    dossierWords.push({ ...w, isServed: servedIds.has(w.wordId) });
    if (dossierWords.length >= 3) break;
  }

  return {
    kanjiId,
    facet,
    literal: ref.literal,
    meaningFa: ref.meaningFa,
    ...(item.conceptFa ? { conceptFa: item.conceptFa } : {}),
    ...(item.components && item.components.length > 0 ? { components: item.components } : {}),
    ...(item.mnemonicFa ? { mnemonicFa: item.mnemonicFa } : {}),
    strokeCount: ref.strokeCount,
    ...(item.writingHintFa ? { writingHintFa: item.writingHintFa } : {}),
    dossierWords,
    ...(readingWords ? { readingWords } : {}),
    ...(readingWords && readingHasUntaught ? { readingHasUntaught: true } : {}),
    ...(writingClues ? { writingClues } : {}),
    round,
    isFocus: false,
    dueAt: now.toISOString(),
    taskFa: KANJI_SRS_MODE_TASK_FA[facet],
    ...(preview ? { previewIntervalsMs: preview } : {}),
    ...(ctx.schedule ? { schedule: ctx.schedule } : {}),
    unknown: false,
  };
}
