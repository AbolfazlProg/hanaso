/**
 * HANASO — the OFFLINE ANSWER KEY (UX/OFFLINE/PERF/REVIEW CP-3, 2026-12-24).
 *
 * The same-pack exception (the mission law): the OFFLINE lesson pack is a
 * personal, auth-gated, no-store snapshot — exactly like the offline review
 * deck's resolved cards, it MAY carry its own answer key so the pack's
 * exercises can be graded OFFLINE. SKL-013 keeps governing the ONLINE pages
 * untouched: `composeStationRunnerData` never emits this material and the
 * station page payload stays answer-stripped byte-for-byte.
 *
 * ONE grading law, two surfaces: the offline grader IS the server grader —
 * `gradeExerciseAnswer` runs over the SAME field subset (GradableExercise)
 * the server's full Exercise satisfies, so an offline verdict is byte-equal
 * to what the server would answer. The server still re-grades
 * authoritatively on replay (the client verdict is provisional) and the
 * dedupe table (app.station_client_events) makes a replayed grade event
 * count exactly once.
 */
import type { Exercise } from './types';

/**
 * The field subset `gradeExerciseAnswer` actually reads. The full server
 * `Exercise` satisfies it; the offline pack's key entries satisfy it without
 * carrying anything else (no mastery roles, no analytics fields).
 */
export type GradableExercise = Pick<
  Exercise,
  | 'id'
  | 'type'
  | 'options'
  | 'correctOptionId'
  | 'correctOrder'
  | 'chunks'
  | 'chips'
  | 'acceptedChipOrder'
  | 'production'
  | 'feedback'
  | 'distractorRationaleFa'
  | 'referenceBlockId'
>;

/** The offline twin of the route's `findBlockAnswer` finding. */
export interface OfflineBlockKey {
  /** 'userReply' | 'prediction' | 'rule-slide-ask' | 'guided-discovery' | 'structured-input' */
  blockKind: string;
  correctOptionId?: string;
  explainFa?: string;
  acceptedOrders?: string[][];
  nameSlotChipId?: string;
}

/** The reveal-time material the online grade route attaches (audio + reading). */
export interface ExerciseRevealMaterial {
  correctAudio?: { what: string; opus: string; m4a: string };
  correctReading?: { glyph: string; fa: string; latin: string };
}

/**
 * ONE station's offline answer key — rides only inside the lesson pack
 * (`lesson-pack` route attaches it; never the RSC page payload).
 */
export interface OfflineAnswerKey {
  /** exerciseId → the gradable key fields (the pure grader's whole input). */
  exerciseKey: Record<string, GradableExercise>;
  /**
   * blockId → the block answer key. Character-scene steps (per-step
   * userReply) are keyed `${blockId}@${stepIndex}`; plain blocks by their
   * own blockId.
   */
  blockKey: Record<string, OfflineBlockKey>;
  /** exerciseId → reveal material (correctAudio/correctReading), when any. */
  reveal: Record<string, ExerciseRevealMaterial>;
}

/**
 * Offline block grading — the route's grade-block comparator, extracted
 * VERBATIM so the offline verdict equals the server's. Pure; shared by the
 * offline runner and the unit laws.
 */
export function gradeOfflineBlock(
  key: OfflineBlockKey,
  answer: { kind: string; optionId?: string; chipOrder?: string[]; nameValue?: string },
): { correct: boolean; feedbackFa: string } {
  let correct = false;
  if (key.blockKind === 'userReply') {
    if (answer.kind === 'option' && key.correctOptionId) correct = answer.optionId === key.correctOptionId;
    if (answer.kind === 'build') {
      const chipOrder = answer.chipOrder ?? [];
      const orderOk =
        key.acceptedOrders?.some((o) => o.length === chipOrder.length && o.every((id, i) => chipOrder[i] === id)) ??
        true;
      const nameOk = key.nameSlotChipId ? (answer.nameValue ?? '').trim().length > 0 : true;
      correct = orderOk && nameOk;
    }
  } else {
    correct = answer.kind === 'option' && !!key.correctOptionId && answer.optionId === key.correctOptionId;
  }
  /* Predictions / rule-slide asks are unscored warm-ups: the reveal teaches
   * in BOTH outcomes (route semantics, kept identical). */
  const feedbackFa =
    key.blockKind === 'userReply'
      ? ''
      : key.blockKind === 'prediction' || key.blockKind === 'rule-slide-ask'
        ? (key.explainFa ?? '')
        : correct
          ? ''
          : (key.explainFa ?? '');
  return { correct, feedbackFa };
}
