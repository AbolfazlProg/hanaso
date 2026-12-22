/**
 * HANASO — GRAMMAR-SRS RESOLVE (GRAMMAR-REVIEW mission 2026-12-16): the
 * review card the unified runner renders for ONE grammar review item, built
 * for the SINGLE face its due occasion serves (the Face Selector's choice —
 * recall / translation / fill-blank).
 *
 * Content source: the static chapter bundle (CHAPTERS grammar clusters — the
 * in-process registry; NO Learning API call per card). The valid face set is
 * resolved from the AUTHORED DOSSIER at read time (a face without its
 * exercise content never serves), and the multi-entry faces (translation /
 * fill-blank) ROTATE deterministically on the grammar card's reps — the
 * vocab contextual facet's law, never one fixed sentence for every review.
 *
 * THE LEAK RULE (the same law as the vocab fronts): the front of a face
 * carries ONLY its question — the recall cue never shows the pattern or its
 * key elements, the translation front shows only the Persian sentence, the
 * fill-blank front shows the sentence with the element DELETED. The answer
 * (and the shared teaching dossier) lives on the back.
 */
import { CHAPTERS, type Chapter, type GrammarCluster } from '@/modules/curriculum';
import { previewKanaSrsIntervals } from '@/modules/kana-srs/resolve';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import { GRAMMAR_SRS_MODE_TASK_FA, validGrammarModesForContent, type GrammarSrsMode } from './scheduler';

/* --------------------------------------------------- the content registry */

/** Grammar lookup across every SHIPPED chapter with grammar — stable by
 *  GrammarCluster.id. Future chapters join CHAPTERS and light up here with
 *  no engine change (§۶: the content engine is chapter-agnostic). */
const CHAPTER_BY_GRAMMAR_ID = new Map<string, Chapter>();
const CLUSTER_BY_ID = new Map<string, GrammarCluster>();
/** The legacy fsrs itemId (`gr-fm01-desu-identity`) → the cluster id — the
 *  unified queue's legacy dedupe + the migration carry map onto the engine's
 *  primary identity (the cluster id). */
const CLUSTER_ID_BY_LEGACY_ITEM_ID = new Map<string, string>();
for (const chapter of CHAPTERS) {
  for (const g of chapter.grammar) {
    if (CLUSTER_BY_ID.has(g.id)) continue; // first shipped chapter wins
    CLUSTER_BY_ID.set(g.id, g);
    CHAPTER_BY_GRAMMAR_ID.set(g.id, chapter);
    CLUSTER_ID_BY_LEGACY_ITEM_ID.set(g.fsrs.gr, g.id);
  }
}

/** The grammar cluster + chapter for one grammar id (null when the content
 *  registry does not know the id — the honest unknown). */
export function grammarContentById(grammarId: string): { cluster: GrammarCluster; chapter: Chapter } | null {
  const cluster = CLUSTER_BY_ID.get(grammarId);
  if (!cluster) return null;
  return { cluster, chapter: CHAPTER_BY_GRAMMAR_ID.get(grammarId)! };
}

/** The primary grammar id a legacy `gr` fsrs row belongs to (null when the
 *  legacy item maps to no shipped cluster). */
export function grammarIdOfLegacyItem(itemId: string): string | null {
  return CLUSTER_ID_BY_LEGACY_ITEM_ID.get(itemId) ?? null;
}

/** The grammar's VALID faces from its authored dossier — resolved at read
 *  time (a face is valid only when its exercise content exists). */
export function validGrammarModesForId(grammarId: string): GrammarSrsMode[] {
  const found = grammarContentById(grammarId);
  if (!found) return [];
  return validGrammarModesForContent(found.cluster);
}

/** True when the grammar has at least ONE valid face — only then may the
 *  engine own it (the legacy row retires); a grammar with no dossier stays
 *  honestly on the legacy single-method card. */
export function grammarEngineEligible(grammarId: string): boolean {
  return validGrammarModesForId(grammarId).length > 0;
}

/* ------------------------------------------------------------- the card DTO */

/** The review card served to the runner — all display data of the SERVED
 *  face plus the SHARED teaching dossier (the back's fixed reference; the
 *  current face's answer block highlights inside it). */
export interface GrammarSrsReviewCard {
  grammarId: string;
  mode: GrammarSrsMode;
  /** The pattern — THE ANSWER of face A (never on a recall front). */
  pattern: string;
  /** The function description (Persian). */
  titleFa: string;
  conceptFa?: string;
  usageFa?: string;
  structureParts?: Array<{ marker: string; roleFa: string }>;
  keyElements?: string[];
  examples?: Array<{ ja: string; reading?: string; fa: string }>;
  /** Face A — the concept/usage cue (the front's ONLY content). */
  recallPromptFa?: string;
  /** Face B — the served translation exercise (rotates with reps). */
  translation?: { fa: string; ja: string; altJa: string[] };
  /** Face C — the served fill-blank exercise (rotates with reps). */
  fillBlank?: { template: string; answer: string; noteFa?: string };
  /** The face's review count (drives the exercise rotation). */
  round: number;
  isFocus: boolean;
  dueAt: string;
  taskFa: string;
  /** Real per-button FSRS intervals in ms (absent → no sub-labels). */
  previewIntervalsMs?: Record<'again' | 'hard' | 'good' | 'easy', number>;
  /** The item's ONE FSRS Card state (the offline pack's local preview source). */
  schedule?: import('@/modules/fsrs/card-state').FsrsCardState;
  /** True when the grammar id is not in the content registry (an honest
   *  unrateable card — the kana/vocab unknown-card law). */
  unknown: boolean;
}

/** The deterministic exercise pick for a multi-entry face — round-robin on
 *  the grammar card's reps, stirred by the id so different grammars do not
 *  sync (the vocab contextual rotation's law). */
function pickRound<T>(items: readonly T[], grammarId: string, round: number): T | null {
  if (items.length === 0) return null;
  return items[(grammarId.length + round) % items.length]!;
}

/**
 * Resolve the review card for ONE grammar queue entry.
 * @param grammarId the grammar cluster id ('gr-desu-identity')
 * @param mode the Face Selector's served face
 * @param ctx the grammar's ONE FSRS card (its `reps` drives the exercise
 *        rotation) + the learner's profile (the real per-button intervals).
 */
export function resolveGrammarSrsCard(
  grammarId: string,
  mode: GrammarSrsMode,
  ctx: {
    schedule?: CardLike;
    now?: Date;
    profile?: FsrsProfile | null;
  } = {},
): GrammarSrsReviewCard {
  const now = ctx.now ?? new Date();
  const found = grammarContentById(grammarId);
  if (!found) {
    // honest unknown — the runner renders an unrateable card (the kana law)
    return {
      grammarId,
      mode,
      pattern: '',
      titleFa: '',
      round: 0,
      isFocus: false,
      dueAt: now.toISOString(),
      taskFa: GRAMMAR_SRS_MODE_TASK_FA[mode],
      unknown: true,
    };
  }
  const { cluster } = found;
  const round = ctx.schedule?.reps ?? 0;
  const preview = ctx.schedule ? previewKanaSrsIntervals(ctx.schedule, now, ctx.profile ?? null) : null;
  const translation = pickRound(cluster.translation ?? [], grammarId, round);
  const fillBlank = pickRound(cluster.fillBlank ?? [], grammarId, round);
  return {
    grammarId,
    mode,
    pattern: cluster.pattern,
    titleFa: cluster.titleFa,
    ...(cluster.conceptFa ? { conceptFa: cluster.conceptFa } : {}),
    ...(cluster.usageFa ? { usageFa: cluster.usageFa } : {}),
    ...(cluster.structureParts && cluster.structureParts.length > 0 ? { structureParts: cluster.structureParts } : {}),
    ...(cluster.keyElements && cluster.keyElements.length > 0 ? { keyElements: cluster.keyElements } : {}),
    ...(cluster.examples && cluster.examples.length > 0 ? { examples: cluster.examples } : {}),
    ...(cluster.recall ? { recallPromptFa: cluster.recall.promptFa } : {}),
    ...(mode === 'translation' && translation
      ? { translation: { fa: translation.fa, ja: translation.ja, altJa: translation.altJa ?? [] } }
      : {}),
    ...(mode === 'fill-blank' && fillBlank
      ? {
          fillBlank: {
            template: fillBlank.template,
            answer: fillBlank.answer,
            ...(fillBlank.noteFa ? { noteFa: fillBlank.noteFa } : {}),
          },
        }
      : {}),
    round,
    isFocus: false,
    dueAt: now.toISOString(),
    taskFa: GRAMMAR_SRS_MODE_TASK_FA[mode],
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
