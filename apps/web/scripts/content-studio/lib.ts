/**
 * CONTENT-STUDIO shared library — pack contract, field contracts, canonicalization.
 *
 * The pack contract (HANASO-CONTENT-PACK/1.0):
 *   - every structured payload lives in ```yaml blocks with a stable header line:
 *       ````yaml ex:<exerciseId>` / `blk:<blockId>` / `station:<slug>` / `item:<id>`
 *   - the importer extracts blocks by that header — never by guessing prose.
 *   - PROTECTED fields are prefixed in the yaml with `# PROTECTED` comments and
 *     byte-compared on import; only the EDITABLE allowlist may differ.
 *   - every exercise carries `op: keep | revise | replace | delete`; `add` items
 *     use `id: new-<proposed-slug>` and receive real system ids at apply time.
 */
import { createHash } from 'node:crypto';
import { stringify as yamlStringify } from 'yaml';
import type { Chapter, Exercise, Station } from '../../src/modules/curriculum/types';

export function sha256(s: string): string {
  return createHash('sha256').update(s, 'utf8').digest('hex');
}

/* ------------------------------------------------------------------ renderer contracts */

/** The 17 Renderer-supported ExerciseType values (src/modules/curriculum/types.ts ExerciseType). */
export const RENDERER_EXERCISE_TYPES = [
  'meaning-select',
  'audio-meaning',
  'cloze',
  'match-in-line',
  'word-order',
  'speaker-identify',
  'response-select',
  'dialogue-order',
  'listen-minimal-pair',
  'listen-who-asked',
  'produce-template',
  'open-production',
  'gist-select',
  'kana-recognition',
  'kana-recall',
  'kana-decode',
  'kana-listening',
  'rule-listening',
] as const;
export type RendererExerciseType = (typeof RENDERER_EXERCISE_TYPES)[number];

export const TARGET_SKILLS = ['vocab', 'grammar', 'listening', 'expression', 'production', 'structure'] as const;
export const ASSESSMENT_ROLES = [
  'practice',
  'mastery_M1',
  'mastery_M2',
  'mastery_M3',
  'mastery_M4',
  'mastery_M5',
] as const;
export const OPS = ['keep', 'revise', 'replace', 'add', 'delete'] as const;
export type PackOp = (typeof OPS)[number];

/** MCQ (3-option select) kinds — QUESTION §۲-۳: exactly 3 options. */
export const MCQ_TYPES: readonly RendererExerciseType[] = [
  'meaning-select',
  'audio-meaning',
  'cloze',
  'match-in-line',
  'speaker-identify',
  'response-select',
  'listen-minimal-pair',
  'listen-who-asked',
  'gist-select',
  'kana-recognition',
  'kana-recall',
  'kana-decode',
  'kana-listening',
  'rule-listening',
];

/** Order kinds (click-to-order chunks). */
export const ORDER_TYPES: readonly RendererExerciseType[] = ['word-order', 'dialogue-order'];
/** Semi-free production (chips). */
export const CHIP_TYPES: readonly RendererExerciseType[] = ['produce-template'];

/** Field contract per exercise type — what the Renderer actually reads. */
export const TYPE_FIELD_CONTRACT: Record<RendererExerciseType, { required: string[]; optional: string[] }> = {
  'meaning-select': {
    required: ['promptFa', 'options', 'correctOptionId'],
    optional: ['promptJa', 'promptJaReading', 'audio'],
  },
  'audio-meaning': { required: ['audio', 'promptFa', 'options', 'correctOptionId'], optional: ['promptJa'] },
  cloze: { required: ['promptFa', 'options', 'correctOptionId'], optional: ['promptJa', 'clozeTokens', 'audio'] },
  'match-in-line': { required: ['promptFa', 'options', 'correctOptionId'], optional: ['lineRef', 'promptJa'] },
  'word-order': { required: ['promptFa', 'chunks', 'correctOrder'], optional: ['promptJa'] },
  'speaker-identify': { required: ['audio', 'promptFa', 'options', 'correctOptionId'], optional: ['promptJa'] },
  'response-select': { required: ['promptFa', 'options', 'correctOptionId'], optional: ['promptJa', 'audio'] },
  'dialogue-order': { required: ['promptFa', 'chunks', 'correctOrder'], optional: ['promptJa'] },
  'listen-minimal-pair': { required: ['audio', 'promptFa', 'options', 'correctOptionId'], optional: ['promptJa'] },
  'listen-who-asked': { required: ['audio', 'promptFa', 'options', 'correctOptionId'], optional: ['promptJa'] },
  'produce-template': { required: ['promptFa', 'chips', 'acceptedChipOrder'], optional: ['promptJa'] },
  'open-production': {
    required: ['promptFa', 'production'],
    optional: [],
  },
  'gist-select': { required: ['promptFa', 'options', 'correctOptionId'], optional: ['promptJa', 'audio'] },
  'kana-recognition': { required: ['promptJa', 'promptFa', 'options', 'correctOptionId'], optional: [] },
  'kana-recall': { required: ['promptFa', 'options', 'correctOptionId'], optional: ['promptJa'] },
  /* CH01PLUS (kana chapters): the kana-type audio contracts mirror what the app
   * REALLY plays — no `audio` field is involved for these three types:
   *  - kana-decode: `promptJa` is the decode target ONLY when present (the
   *    station route guards `type === 'kana-decode' && promptJa` for the
   *    reveal audio); the kana material may equally live in the option labels
   *    (meaning-select-style decode, e.g. ex-kana-h15-asm-2) → optional.
   *  - kana-listening: the sound IS the question — resolved server-side from
   *    the kana glyph asset of `targetConcept` (kn-* registry), or the correct
   *    option's committed hostword when the options are multi-glyph words
   *    (station page, LESSON-UX P2 #203/#200) → `targetConcept` (already
   *    enforced via EXERCISE_COMMON_REQUIRED) is the binding, not `audio`.
   *  - rule-listening: the WORD's own committed hostword recording is the
   *    question (TL-13 / DD-081) → `promptJa` is the audio binding, so it is
   *    REQUIRED (stronger and truer than the old generic `audio` requirement).
   * The ch02 pack is unaffected: it has zero kana-listening/rule-listening items
   * and its single kana-decode (ex-fm01-v15-reading) carries promptJa anyway. */
  'kana-decode': { required: ['promptFa', 'options', 'correctOptionId'], optional: ['promptJa', 'promptJaReading'] },
  'kana-listening': { required: ['promptFa', 'options', 'correctOptionId'], optional: [] },
  'rule-listening': { required: ['promptJa', 'promptFa', 'options', 'correctOptionId'], optional: [] },
};

/** Feedback ladder + bookkeeping — required on EVERY exercise. */
export const EXERCISE_COMMON_REQUIRED = [
  'id',
  'type',
  'targetSkill',
  'targetConcept',
  'difficulty',
  'promptFa',
  'feedback',
  'assessmentRole',
  'op',
] as const;

/** EDITABLE allowlist on an exercise (everything else is byte-protected). */
export const EXERCISE_EDITABLE_FIELDS = [
  'op',
  'promptFa',
  'promptJa',
  'promptJaReading',
  'options', // labels editable; ids protected
  'correctOptionId',
  'clozeTokens',
  'chunks', // ja editable; ids protected
  'correctOrder',
  'chips',
  'acceptedChipOrder',
  'distractorRationaleFa',
  'feedback',
  'difficulty',
] as const;

/** PROTECTED per exercise — must be byte-identical on the returned pack. */
export const EXERCISE_PROTECTED_FIELDS = [
  'id',
  'type',
  'targetSkill',
  'targetConcept',
  'assessesConcepts',
  'lineRef',
  'audio',
  'audioLineRef',
  'production',
  'assessmentRole',
  'referenceBlockId',
] as const;

/** Persian-copy allowlist on teaching blocks (kind + id + structural refs stay protected). */
export const BLOCK_EDITABLE_BY_KIND: Record<string, string[]> = {
  scene: ['titleFa', 'bodyFa'],
  'dialogue-player': [], // focusLineRefs/lineTeaching protected (teaching policy)
  'vocab-card': [],
  'expression-card': [],
  'kanji-card': ['noteFa'],
  'idiom-card': ['noteFa'],
  'rule-card': ['titleFa', 'bodyFa', 'persianBridgeFa', 'honestyLabelFa', 'listenNoteFa'],
  'example-set': ['examples'], // per-example: fa/whyFa/selfExplainFa/pronFa editable; ja/reading/role/lineRef validated
  'structured-input': ['questionFa', 'explainFa', 'options', 'correctOptionId'],
  'guided-discovery': ['questionFa', 'explainFa', 'options', 'correctOptionId'],
  'rule-prereq': ['titleFa', 'items'], // items' readingFa/noteFa editable; glyph/word/firstLook protected
  'rule-contrast': ['titleFa', 'a', 'b', 'ask'], // fa/readingFa editable; ja/beats/highlight validated
  'rule-step': ['titleFa', 'bodyFa', 'word', 'miniTable', 'ask'],
  'writing-practice': ['instructionsFa'],
  'character-scene': ['steps'], // fa editable; ja/reading validated; userReply structure protected
  'listening-task': ['titleFa', 'bodyFa'],
  'realworld-board': ['titleFa', 'captionFa', 'panels'], // glossFa/readingFa editable; ja protected
  'word-wall': ['titleFa', 'bodyFa', 'hintFa', 'words'],
  'drill-menu': ['titleFa', 'bodyFa', 'options', 'finishLabelFa'],
  'name-katakana': ['titleFa', 'bodyFa'],
  'wrap-up': ['titleFa', 'itemsFa', 'fsrsNoteFa'],
};

/* ------------------------------------------------------------------ canonical yaml payload */

/** Deterministic YAML dump (sorted keys off — field order is meaningful documentation; sortMaps false). */
export function toYaml(data: unknown): string {
  return yamlStringify(data, { lineWidth: 0, singleQuote: true });
}

export function canonicalJson(data: unknown): string {
  return JSON.stringify(data, (_k, v) => (v === undefined ? null : v));
}

export function payloadDigest(data: unknown): string {
  return sha256(canonicalJson(data));
}

/* ------------------------------------------------------------------ diff engine */

export interface FieldDiff {
  path: string;
  before: unknown;
  after: unknown;
  kind: 'changed' | 'added' | 'removed';
  editable: boolean;
}

/** Deep-diff two JSON values; `editableCheck(path)` decides the editable flag. */
export function deepDiff(
  before: unknown,
  after: unknown,
  editableCheck: (path: string) => boolean,
  path = '',
  out: FieldDiff[] = [],
): FieldDiff[] {
  const pathIsEditable = editableCheck(path);
  if (JSON.stringify(before) === JSON.stringify(after)) return out;
  if (
    typeof before !== 'object' ||
    typeof after !== 'object' ||
    before === null ||
    after === null ||
    Array.isArray(before) !== Array.isArray(after)
  ) {
    out.push({ path: path || '(root)', before, after, kind: 'changed', editable: pathIsEditable });
    return out;
  }
  const keys = new Set([...Object.keys(before as object), ...Object.keys(after as object)]);
  for (const k of [...keys].sort()) {
    const b = (before as Record<string, unknown>)[k];
    const a = (after as Record<string, unknown>)[k];
    const p = path ? `${path}.${k}` : k;
    if (b === undefined && a !== undefined)
      out.push({ path: p, before: null, after: a, kind: 'added', editable: pathIsEditable });
    else if (b !== undefined && a === undefined)
      out.push({ path: p, before: b, after: null, kind: 'removed', editable: pathIsEditable });
    else deepDiff(b, a, editableCheck, p, out);
  }
  return out;
}

/* ------------------------------------------------------------------ exercise payload shaping */

/** The exact exercise fields the pack carries (full fidelity — the Renderer needs every one). */
export function exercisePayload(ex: Exercise, op: PackOp = 'keep'): Record<string, unknown> {
  const base: Record<string, unknown> = {
    op,
    id: ex.id,
    type: ex.type,
    targetSkill: ex.targetSkill,
    targetConcept: ex.targetConcept,
    assessesConcepts: ex.assessesConcepts ?? null,
    lineRef: ex.lineRef ?? null,
    difficulty: ex.difficulty,
    promptFa: ex.promptFa,
    promptJa: ex.promptJa ?? null,
    promptJaReading: ex.promptJaReading ?? null,
    audio: ex.audio ?? null,
    audioLineRef: ex.audioLineRef ?? null,
    options: ex.options ?? null,
    correctOptionId: ex.correctOptionId ?? null,
    clozeTokens: ex.clozeTokens ?? null,
    chunks: ex.chunks ?? null,
    correctOrder: ex.correctOrder ?? null,
    chips: ex.chips ?? null,
    acceptedChipOrder: ex.acceptedChipOrder ?? null,
    distractorRationaleFa: ex.distractorRationaleFa ?? null,
    production: ex.production ?? null,
    feedback: ex.feedback,
    assessmentRole: ex.assessmentRole,
    referenceBlockId: ex.referenceBlockId ?? null,
  };
  return base;
}

/* ------------------------------------------------------------------ chapter payload (shared by generator + validator) */

/**
 * The canonical machine payload of the whole chapter — ONE code path for the
 * generator (export) and the validator (round-trip proof): if the payload
 * rebuilt from a returned pack equals this, applying it back changes nothing.
 */
export function buildChapterPayload(
  chapter: Chapter & { stations: Station[]; exercises: Record<string, Exercise> },
  unitOfStation: Map<string, string>,
): Record<string, unknown> {
  const stationPayloads = chapter.stations.map((st) => ({
    station: {
      slug: st.slug,
      type: st.type,
      order: st.order,
      core: st.core,
      prerequisites: st.prerequisites,
      lineRefs: st.lineRefs,
      objectiveCode: st.objectiveCode,
      teachesConcepts: st.teachesConcepts ?? null,
      estMinutes: st.estMinutes,
      estLoad: st.estLoad,
      completion: st.completion,
      mastery: st.mastery ?? null,
      introducesGlyphs: st.introducesGlyphs ?? null,
      fsrsItems: st.fsrsItems,
    },
    unit: unitOfStation.get(st.slug) ?? null,
    titleFa: st.titleFa,
    objectiveFa: st.objectiveFa,
    blocks: st.blocks.map((b) => {
      if (b.kind === 'exercise') {
        return {
          kind: b.kind,
          id: b.id,
          exerciseIds: b.exerciseIds,
          exercises: b.exerciseIds.map((id) => {
            const ex = chapter.exercises[id];
            if (!ex) throw new Error(`exercise ${id} missing for block ${b.id}`);
            return exercisePayload(ex, 'keep');
          }),
        };
      }
      return b;
    }),
  }));

  const allExercises: Record<string, Record<string, unknown>> = {};
  for (const sp of stationPayloads) {
    for (const b of sp.blocks as Record<string, unknown>[]) {
      if (b.kind === 'exercise')
        for (const ex of b.exercises as Record<string, unknown>[]) allExercises[ex.id as string] = ex;
    }
  }

  return {
    contract: 'HANASO-CONTENT-PACK/1.0',
    chapterSlug: chapter.slug,
    stations: stationPayloads,
    exercises: allExercises,
    masteryBank: {
      weights: chapter.mastery.weights,
      weakPointMap: chapter.mastery.weakPointMap,
      measureLabelsFa: chapter.mastery.measureLabelsFa ?? null,
      exercises: Object.values(chapter.exercises)
        .filter((e) => e.assessmentRole !== 'practice')
        .map((e) => exercisePayload(e, 'keep')),
    },
  };
}

/** Unit map from the chapter's units (grouping only — never a walk gate). */
export function unitMapOf(chapter: Chapter): Map<string, string> {
  const m = new Map<string, string>();
  for (const u of chapter.units ?? []) for (const s of u.stationSlugs) m.set(s, u.slug);
  return m;
}
