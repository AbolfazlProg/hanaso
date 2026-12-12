/**
 * HANASO — Chapter 02 v3 exercise authoring helpers (HANASO-PEDAGOGICAL-STANDARD v1.0.0).
 *
 * The helpers exist ONLY to keep the authored bank regular: every MCQ has exactly
 * three options, the correct position is declared (EQA-4 balance), the feedback
 * ladder is always complete (f1/f2/f3), and every item declares what it assesses.
 * They add no behaviour beyond the Exercise data contract.
 */
import type { Exercise, ExerciseAudioBinding, ExerciseType, TargetSkill } from '../types';

export type McqType =
  | 'meaning-select'
  | 'audio-meaning'
  | 'response-select'
  | 'gist-select'
  | 'cloze'
  | 'match-in-line'
  | 'speaker-identify'
  | 'listen-minimal-pair'
  | 'listen-who-asked'
  | 'kana-decode';

export interface QSpec {
  id: string;
  type: McqType;
  targetSkill: TargetSkill;
  targetConcept: string;
  promptFa: string;
  correct: string;
  wrong1: string;
  wrong2: string;
  /** 0-based position of the correct option (declared per item — EQA-4 balance). */
  at: 0 | 1 | 2;
  /** f1 (cue), f2 (hint), f3 (explanation + reveal). */
  f: [string, string, string];
  promptJa?: string;
  promptJaReading?: string;
  lineRef?: string;
  audioLineRef?: string;
  audio?: ExerciseAudioBinding;
  assessesConcepts?: string[];
  rationale?: { wrong1?: string; wrong2?: string };
  difficulty?: 1 | 2 | 3;
  referenceBlockId?: string;
  clozeTokens?: (string | null)[];
  /** Optional extra context for the distractor rationale (both keys are authored). */
  distractorRationaleFa?: Record<string, string>;
}

/** Split a Japanese prompt containing `___` into cloze tokens (one blank per item). */
function tokensOf(promptJa: string): (string | null)[] {
  const parts = promptJa.split('___');
  const out: (string | null)[] = [];
  parts.forEach((part, i) => {
    if (part) out.push(part);
    if (i < parts.length - 1) out.push(null);
  });
  return out;
}

/**
 * Build one MCQ-family exercise. Options are always a/b/c; the correct id is
 * derived from `at`, and the distractor rationales are mapped to the actual ids.
 */
export function q(spec: QSpec): Exercise {
  const labels = [spec.wrong1, spec.wrong2];
  labels.splice(spec.at, 0, spec.correct);
  const ids = ['a', 'b', 'c'];
  const correctOptionId = ids[spec.at]!;
  const rationale: Record<string, string> = {};
  const wrongPositions = [0, 1, 2].filter((p) => p !== spec.at);
  if (spec.rationale?.wrong1) rationale[ids[wrongPositions[0]!]!] = spec.rationale.wrong1;
  if (spec.rationale?.wrong2) rationale[ids[wrongPositions[1]!]!] = spec.rationale.wrong2;
  const base: Exercise = {
    id: spec.id,
    type: spec.type as ExerciseType,
    targetSkill: spec.targetSkill,
    targetConcept: spec.targetConcept,
    assessesConcepts: spec.assessesConcepts,
    lineRef: spec.lineRef,
    difficulty: spec.difficulty ?? 1,
    promptFa: spec.promptFa,
    promptJa: spec.promptJa,
    promptJaReading: spec.promptJaReading,
    options: labels.map((label, i) => ({ id: ids[i]!, label })),
    correctOptionId,
    feedback: { f1Fa: spec.f[0]!, f2HintFa: spec.f[1]!, f3ExplainFa: spec.f[2]! },
    assessmentRole: 'practice',
    referenceBlockId: spec.referenceBlockId,
  };
  if (spec.audio) base.audio = spec.audio;
  if (spec.audioLineRef) base.audioLineRef = spec.audioLineRef;
  if (spec.clozeTokens) base.clozeTokens = spec.clozeTokens;
  else if (spec.promptJa?.includes('___')) base.clozeTokens = tokensOf(spec.promptJa);
  if (Object.keys(rationale).length) base.distractorRationaleFa = rationale;
  return base;
}

export type MasteryRole = 'mastery_M1' | 'mastery_M2' | 'mastery_M3' | 'mastery_M4' | 'mastery_M5';

/** The same MCQ shape, in the non-overlapping mastery bank (never in a station block). */
export function mq(spec: QSpec, role: MasteryRole): Exercise {
  return { ...q(spec), assessmentRole: role };
}

export interface ProduceSpec {
  id: string;
  targetSkill: TargetSkill;
  targetConcept: string;
  promptFa: string;
  chips: { id: string; ja: string }[];
  f: [string, string, string];
  assessesConcepts?: string[];
  lineRef?: string;
  difficulty?: 1 | 2 | 3;
  referenceBlockId?: string;
}

/** Guided production (produce-template) — chips + the accepted order. */
export function produce(spec: ProduceSpec): Exercise {
  return {
    id: spec.id,
    type: 'produce-template',
    targetSkill: spec.targetSkill,
    targetConcept: spec.targetConcept,
    assessesConcepts: spec.assessesConcepts,
    lineRef: spec.lineRef,
    difficulty: spec.difficulty ?? 2,
    promptFa: spec.promptFa,
    chips: spec.chips,
    acceptedChipOrder: spec.chips.map((c) => c.id),
    feedback: { f1Fa: spec.f[0]!, f2HintFa: spec.f[1]!, f3ExplainFa: spec.f[2]! },
    assessmentRole: 'practice',
    referenceBlockId: spec.referenceBlockId,
  };
}

export interface OrderSpec {
  id: string;
  targetSkill: TargetSkill;
  targetConcept: string;
  promptFa: string;
  chunks: { id: string; ja: string }[];
  f: [string, string, string];
  assessesConcepts?: string[];
  lineRef?: string;
  difficulty?: 1 | 2 | 3;
  referenceBlockId?: string;
}

/** Controlled word-order construction (word-order). */
export function order(spec: OrderSpec): Exercise {
  return {
    id: spec.id,
    type: 'word-order',
    targetSkill: spec.targetSkill,
    targetConcept: spec.targetConcept,
    assessesConcepts: spec.assessesConcepts,
    lineRef: spec.lineRef,
    difficulty: spec.difficulty ?? 1,
    promptFa: spec.promptFa,
    chunks: spec.chunks,
    correctOrder: spec.chunks.map((c) => c.id),
    feedback: { f1Fa: spec.f[0]!, f2HintFa: spec.f[1]!, f3ExplainFa: spec.f[2]! },
    assessmentRole: 'practice',
    referenceBlockId: spec.referenceBlockId,
  };
}

export interface OpenSpec {
  id: string;
  targetConcept: string;
  assessesConcepts: string[];
  promptFa: string;
  scenarioFa: string;
  modelAnswerJa: string;
  modelAnswerFa: string;
  checklistFa: string[];
  hintFa: string;
  f: [string, string, string];
  referenceBlockId?: string;
}

/** Free production with a post-attempt model answer + self-check (open-production). */
export function open(spec: OpenSpec): Exercise {
  return {
    id: spec.id,
    type: 'open-production',
    targetSkill: 'production',
    targetConcept: spec.targetConcept,
    assessesConcepts: spec.assessesConcepts,
    difficulty: 2,
    promptFa: spec.promptFa,
    production: {
      scenarioFa: spec.scenarioFa,
      modelAnswerJa: spec.modelAnswerJa,
      modelAnswerFa: spec.modelAnswerFa,
      checklistFa: spec.checklistFa,
      hintFa: spec.hintFa,
    },
    feedback: { f1Fa: spec.f[0]!, f2HintFa: spec.f[1]!, f3ExplainFa: spec.f[2]! },
    assessmentRole: 'practice',
    referenceBlockId: spec.referenceBlockId,
  };
}
