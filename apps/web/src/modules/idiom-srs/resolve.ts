/**
 * HANASO — IDIOM-SRS RESOLVE (IDIOM-REVIEW mission 2026-12-19): the review
 * card the unified runner renders for ONE idiom review item, built for the
 * SINGLE face its due occasion serves (the Face Selector's choice —
 * ja-meaning / meaning-ja).
 *
 * Content source: the static chapter bundle (CHAPTERS idiom targets — the
 * in-process registry; NO Learning API call per card). The valid face set is
 * resolved from the AUTHORED DOSSIER at read time (a face without its content
 * never serves), and the whole dossier rides the card so the SAME teaching
 * back serves both faces.
 *
 * THE LEAK RULE (the same law as the grammar/vocab fronts): the front of a
 * face carries ONLY its question — the ja-meaning front shows the expression
 * and its reading, the meaning-ja front shows ONLY the Persian cue. The
 * expression, its reading and the answer live on the back; the runner renders
 * only the served face's fields before the flip (the DTO is whole because the
 * shared back needs it — the leak is prevented by RENDERING, never by
 * metadata).
 */
import { CHAPTERS, type Chapter, type IdiomCategory, type IdiomItem } from '@/modules/curriculum';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import { wordAudioUrls } from '@/modules/audio/word-audio';
import { IDIOM_SRS_MODE_TASK_FA, validIdiomModesForContent, type IdiomSrsMode } from './scheduler';

/* --------------------------------------------------- the content registry */

/** Idiom lookup across every SHIPPED chapter with idioms — stable by
 *  IdiomItem.id. Future chapters join CHAPTERS and light up here with no
 *  engine change (§۶: the content engine is chapter-agnostic). */
const CHAPTER_BY_IDIOM_ID = new Map<string, Chapter>();
const IDIOM_BY_ID = new Map<string, IdiomItem>();
for (const chapter of CHAPTERS) {
  for (const idiom of chapter.idioms ?? []) {
    if (IDIOM_BY_ID.has(idiom.id)) continue; // first shipped chapter wins
    IDIOM_BY_ID.set(idiom.id, idiom);
    CHAPTER_BY_IDIOM_ID.set(idiom.id, chapter);
  }
}

/** The idiom target + chapter for one idiom id (null when the content registry
 *  does not know the id — the honest unknown). */
export function idiomContentById(idiomId: string): { idiom: IdiomItem; chapter: Chapter } | null {
  const idiom = IDIOM_BY_ID.get(idiomId);
  if (!idiom) return null;
  return { idiom, chapter: CHAPTER_BY_IDIOM_ID.get(idiomId)! };
}

/** The idiom's VALID faces from its authored dossier — resolved at read time
 *  (a face is valid only when its content exists). */
export function validIdiomModesForId(idiomId: string): IdiomSrsMode[] {
  const found = idiomContentById(idiomId);
  if (!found) return [];
  return validIdiomModesForContent(found.idiom);
}

/** True when the idiom has at least ONE valid face — only then may the engine
 *  own it. */
export function idiomEngineEligible(idiomId: string): boolean {
  return validIdiomModesForId(idiomId).length > 0;
}

/* ------------------------------------------------------------- the card DTO */

/** The review card served to the runner — all display data of the SERVED face
 *  plus the SHARED teaching dossier (the back's fixed reference). */
export interface IdiomSrsReviewCard {
  idiomId: string;
  mode: IdiomSrsMode;
  /** The expression — THE ANSWER of face B (never on a meaning-ja front). */
  expressionJa: string;
  readingKana: string;
  termFurigana?: string;
  category: IdiomCategory;
  /** The figurative meaning — THE ANSWER of face A. */
  meaningFa: string;
  literalMeaningFa?: string;
  persianEquivalentFa?: string;
  explanationFa: string;
  usageContextFa?: string;
  registerFa?: string;
  nuanceFa?: string;
  grammarPatternFa?: string;
  examples: Array<{ ja: string; readingFa?: string; fa: string }>;
  commonMistakesFa?: string[];
  /** The idiom's OWN standalone audio (null → no control, honest absence). */
  audio?: { opus: string; m4a: string };
  /** The served face's front content: the Persian production cue (meaning-ja)
   *  or the optional custom ja-meaning prompt. */
  promptFa?: string;
  /** Accepted alternatives for the production face. */
  alternativesJa?: string[];
  /** The face's review count (drives the exercise rotation). */
  round: number;
  isFocus: boolean;
  dueAt: string;
  taskFa: string;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The item's ONE FSRS Card state (the offline pack's local preview source). */
  schedule?: import('@/modules/fsrs/card-state').FsrsCardState;
  /** True when the idiom id is not in the content registry (an honest
   *  unrateable card — the kana/vocab unknown-card law). */
  unknown: boolean;
}

/**
 * Resolve the review card for ONE idiom queue entry.
 * @param idiomId the idiom target id ('idi-neko-no-te')
 * @param mode the Face Selector's served face
 * @param ctx the idiom's ONE FSRS card + the learner's profile (the real
 *        per-button intervals).
 */
export function resolveIdiomSrsCard(
  idiomId: string,
  mode: IdiomSrsMode,
  ctx: {
    schedule?: CardLike;
    now?: Date;
    profile?: FsrsProfile | null;
  } = {},
): IdiomSrsReviewCard {
  const now = ctx.now ?? new Date();
  const found = idiomContentById(idiomId);
  if (!found) {
    // honest unknown — the runner renders an unrateable card (the kana law)
    return {
      idiomId,
      mode,
      expressionJa: '',
      readingKana: '',
      category: 'kanyoku',
      meaningFa: '',
      explanationFa: '',
      examples: [],
      round: 0,
      isFocus: false,
      dueAt: now.toISOString(),
      taskFa: IDIOM_SRS_MODE_TASK_FA[mode],
      unknown: true,
    };
  }
  const { idiom } = found;
  const round = ctx.schedule?.reps ?? 0;
  const preview = ctx.schedule ? previewKanaSrsIntervals(ctx.schedule, now, ctx.profile ?? null) : null;
  const audio = idiom.wordAudio ? wordAudioUrls(idiom.wordAudio) : null;
  const promptFa = mode === 'meaning-ja' ? idiom.review?.meaningToJa?.promptFa : idiom.review?.jaToMeaning?.promptFa;
  return {
    idiomId,
    mode,
    expressionJa: idiom.expressionJa,
    readingKana: idiom.readingKana,
    ...(idiom.termFurigana ? { termFurigana: idiom.termFurigana } : {}),
    category: idiom.category,
    meaningFa: idiom.meaningFa,
    ...(idiom.literalMeaningFa ? { literalMeaningFa: idiom.literalMeaningFa } : {}),
    ...(idiom.persianEquivalentFa ? { persianEquivalentFa: idiom.persianEquivalentFa } : {}),
    explanationFa: idiom.explanationFa,
    ...(idiom.usageContextFa ? { usageContextFa: idiom.usageContextFa } : {}),
    ...(idiom.registerFa ? { registerFa: idiom.registerFa } : {}),
    ...(idiom.nuanceFa ? { nuanceFa: idiom.nuanceFa } : {}),
    ...(idiom.grammarPatternFa ? { grammarPatternFa: idiom.grammarPatternFa } : {}),
    examples: idiom.examples.map((ex) => ({ ...ex })),
    ...(idiom.commonMistakesFa && idiom.commonMistakesFa.length > 0
      ? { commonMistakesFa: [...idiom.commonMistakesFa] }
      : {}),
    ...(audio ? { audio } : {}),
    ...(promptFa ? { promptFa } : {}),
    ...(mode === 'meaning-ja' && idiom.review?.meaningToJa?.alternativesJa?.length
      ? { alternativesJa: [...idiom.review.meaningToJa.alternativesJa] }
      : {}),
    round,
    isFocus: false,
    dueAt: now.toISOString(),
    taskFa: IDIOM_SRS_MODE_TASK_FA[mode],
    ...(preview ? { previewIntervalsMs: preview } : {}),
    ...(ctx.schedule ? { schedule: ctx.schedule } : {}),
    unknown: false,
  };
}

/** The ts-fsrs Card shape the preview helper reads (structural only). */
interface CardLike {
  due: Date;
  state: number;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  last_review?: Date | null;
}
