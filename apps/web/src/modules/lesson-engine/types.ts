/**
 * HANASO — Lesson Engine types (owner-pass 2026-11-19, mission «Lesson Engine Foundation»).
 *
 * The AUTHORING layer between the teaching-framework docs and the product runtime.
 * Design contract (D-0011 — «هیچ موتور موازی»): this schema NEVER runs the walk —
 * `compile.ts` lowers EngineChapter → the EXISTING runtime types
 * (modules/curriculum/types.ts Station/TeachingBlock/Exercise) that StationRunner
 * already executes. Everything here is zod-validated, framework-sourced, and
 * carries BOOKLET PROVENANCE (the gap G2: no source/evidence fields existed).
 *
 * Framework references (see docs/lesson-engine/REQUIREMENTS.md for the full list):
 * - station shape: teaching-framework `implementation/station-blueprint.md` §۵ (YAML data spec)
 * - three levels: `implementation/teaching-interaction-model.md` §۱ (D-0010/0012)
 * - domain flows: grammar-interaction/vocabulary-interaction/kanji-interaction/other-domains blueprints
 * - 10 interaction types: `research/micro-interaction-and-feedback.md` §۱
 * - chapter fields: `curriculum/chapter-blueprint.md` §۱–۲ (۱۴ بلوک + درس ۱۱ فیلد)
 */
import { z } from 'zod';

/* ------------------------------------------------------------- provenance */

/** Source ref to the owner booklet (or any framework doc) — the anti-invention contract. */
export const lessonSourceRefSchema = z.object({
  /** Booklet artifact id (e.g. 'n5-booklet' — the uploaded HANASO-OWNER-EDUCATIONAL-NOTES file). */
  artifact: z.string().min(1),
  /** Lesson number in the booklet (1..15 for the N5 course). */
  lesson: z.number().int().min(1).optional(),
  /** Printed page number from the booklet's 〔ص N〕 markers. */
  page: z.number().int().min(1).optional(),
  /** Section inside the lesson (Ⅰ goals / Ⅱ kaiwa / Ⅲ goi / Ⅳ hyoogen / Ⅴ bumpoo…). */
  section: z.enum(['goals', 'kaiwa', 'goi', 'hyoogen', 'bumpoo', 'renshuu', 'other']).optional(),
  /** Free line locator (numbered item, speaker turn…) for byte-precise provenance. */
  locator: z.string().max(120).optional(),
});
export type LessonSourceRef = z.infer<typeof lessonSourceRefSchema>;

/** Review flags — the honest gap markers (the engine never invents: it flags). */
export const draftFlagSchema = z.enum([
  'needs_review', // content present but ambiguous/low-confidence — owner must confirm
  'missing_source', // no booklet page found for this item
  'prereq_unclear', // prerequisite not evident from booklet order
  'audio_pending', // no audio asset registered yet
  'hypothesis', // framework hypothesis label must survive into content (QC #10)
]);
export type DraftFlag = z.infer<typeof draftFlagSchema>;

/* ------------------------------------------------------------- interactions */

/** The framework's 10 interaction types (micro-interaction-and-feedback §۱). */
export const ENGINE_INTERACTION_TYPES = [
  'select',
  'spot',
  'match',
  'complete',
  'order_build',
  'transform',
  'listen_choose',
  'repeat_record',
  'sort',
  'judge',
] as const;
export type EngineInteractionType = (typeof ENGINE_INTERACTION_TYPES)[number];

/** Teaching/Guided/Independent (D-0010) — the step's stage on the three-level model. */
export const ENGINE_STAGES = ['teach', 'guided', 'independent'] as const;
export type EngineStage = (typeof ENGINE_STAGES)[number];

/** Attempt policy per stage (teaching-interaction-model §۱: unlimited / 2 / 1). */
export const ATTEMPT_POLICY_BY_STAGE: Record<EngineStage, 'unlimited' | 'two' | 'one'> = {
  teach: 'unlimited',
  guided: 'two',
  independent: 'one',
};

export const engineOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(80),
  audioRef: z.string().optional(),
  ja: z.string().optional(),
  fa: z.string().optional(),
});
export type EngineOption = z.infer<typeof engineOptionSchema>;

/**
 * One micro-interaction (framework §۴). Distractors MUST carry reasons sourced
 * from recorded errors (D-0015; micro-interaction §۱); the hint ladder is the
 * product's existing F1→F3 (H1=attention, H2=constrain, H3=approximate answer).
 */
export const engineInteractionSchema = z.object({
  type: z.enum(ENGINE_INTERACTION_TYPES),
  promptFa: z.string().min(1).max(200),
  options: z.array(engineOptionSchema).max(4).optional(),
  /** Option id / order / mapping answer — semantics per interaction type. */
  correct: z.union([z.string(), z.array(z.string())]).optional(),
  /** Per-wrong-option explanation (from common_errors — never invented). */
  distractorReasons: z.record(z.string(), z.string().max(300)).optional(),
  /** Hint ladder — H1..H3 (each must carry instructional content). */
  hints: z.array(z.string().max(200)).max(3).optional(),
  feedbackCorrectFa: z.string().max(300).optional(),
  feedbackWrongFa: z.string().max(300).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — the W-E5 ladder
   *  law): the SECOND wrong-path rung for hint-less interactions. The
   *  compile's f2 falls back to feedbackWrongFa alone, which made f1 === f2
   *  (a duplicated ladder rung) for every exercise authored without the hint
   *  array — including every INDEPENDENT step where hints are banned by the
   *  attempt policy. This field is the authored f2; f1 stays feedbackWrongFa. */
  feedbackWrong2Fa: z.string().max(300).optional(),
  audioRef: z.string().optional(),
  /** Tiles/chunks for order/build/transform. */
  tiles: z.array(z.string().max(40)).max(6).optional(),
  /** Extra distractor tiles beyond the correct answer count. */
  extraTiles: z.array(z.string().max(40)).optional(),
});
export type EngineInteraction = z.infer<typeof engineInteractionSchema>;

/* ------------------------------------------------------------- steps & stations */

/** Domain flow prefixes — the framework's flows G/V/K/P/L/R/W (§۴ REQUIREMENTS). */
export const ENGINE_DOMAINS = [
  'anchor', // chapter conversation station (C-Dialogue opening)
  'grammar',
  'vocab',
  'kanji',
  'idiom',
  'kana',
  'pron',
  'listening',
  'speaking',
  'reading',
  'writing',
  'practice',
  'review',
  'transfer',
] as const;
export type EngineDomain = (typeof ENGINE_DOMAINS)[number];

/** Step transition rules (station-blueprint §۴ + micro-interaction §۴). */
export const ENGINE_TRANSITIONS = ['auto_after_audio', 'on_correct_or_revealed', 'on_view'] as const;
export type EngineTransition = (typeof ENGINE_TRANSITIONS)[number];

export const engineStepSchema = z.object({
  id: z.string().min(1).max(40),
  /** Flow goal — for domain flows this must follow the flow order (validator). */
  goal: z.string().min(1).max(40),
  stage: z.enum(ENGINE_STAGES).default('teach'),
  /** Display card — highlight = the signaling rule (staged-principles F2). */
  card: z
    .object({
      textFa: z.string().max(600).optional(),
      textJa: z.string().max(300).optional(),
      reading: z.string().max(300).optional(),
      /** Dialogue line ref (g0/g7 FonF loop) or audio registry ref. */
      lineRef: z.string().max(80).optional(),
      /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive): the multi-line
       *  focus set for a dialogue-player step (the anchor encounter showing a
       *  whole scene). Absent → the single lineRef (the historical behavior);
       *  the compile lowers it verbatim onto the block's focusLineRefs. */
      focusLineRefs: z.array(z.string().max(80)).max(30).optional(),
      audioRef: z.string().max(80).optional(),
      highlight: z.string().max(80).optional(),
      imageHint: z.string().max(80).optional(),
      /*
       * L02-QUALITY-REMEDIATION 2026-12 (documented additive — the Lesson-01
       * grammar shape lowered from the draft): a display card may carry its own
       * short title, a slot table for the pattern, a fading example ladder and
       * the station's wrap-up. Each lowers onto the runtime block Lesson 01
       * already renders (rule-card.structureTable / example-set / wrap-up);
       * a card without these keeps the historical lowering unchanged.
       */
      titleFa: z.string().max(80).optional(),
      structure: z
        .object({
          headers: z.array(z.string().max(40)).min(2).max(6),
          rows: z
            .array(z.array(z.string().max(40)).min(2).max(6))
            .min(1)
            .max(6),
          dir: z.enum(['ltr', 'rtl']).optional(),
        })
        .optional(),
      examples: z
        .array(
          z.object({
            role: z.enum(['anchor', 'near', 'varied', 'faded']).default('near'),
            ja: z.string().min(1).max(120),
            reading: z.string().max(120).optional(),
            fa: z.string().min(1).max(160),
          }),
        )
        .max(4)
        .optional(),
      wrapUp: z
        .object({
          titleFa: z.string().min(1).max(80),
          itemsFa: z.array(z.string().min(1).max(200)).min(1).max(4),
        })
        .optional(),
      /* LEARNER-QA L3-0037 (documented additive): a display step may declare an
       * in-app writing practice for its characters; the compile lowers it onto
       * the runtime writing-practice block (the shared writing engine) and the
       * card's Persian text becomes the instruction line. */
      writingPractice: z.array(z.string().min(1).max(4)).min(1).max(4).optional(),
    })
    .optional(),
  interaction: engineInteractionSchema.nullable().default(null),
  transition: z.enum(ENGINE_TRANSITIONS).default('on_correct_or_revealed'),
  /** Skip only for reference/optional steps (station-blueprint §۳). */
  skippable: z.boolean().default(false),
  /** Transcript reveal gate for listening steps (D-0007: only after ≥2 listenings). */
  listeningsBeforeTranscript: z.number().int().min(0).max(4).optional(),
  sourceRef: lessonSourceRefSchema.optional(),
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineStep = z.infer<typeof engineStepSchema>;

/** SRS horizons — per-domain config values (vocab 7/30, kanji 14/60; configurable). */
export const engineSrsHorizonSchema = z.object({
  days: z.array(z.number().int()).min(1).max(4),
});
export type EngineSrsHorizon = z.infer<typeof engineSrsHorizonSchema>;

export const engineStationSchema = z.object({
  id: z.string().regex(/^stn-[a-z0-9-]+$/, 'station id must be stn-*'),
  domain: z.enum(ENGINE_DOMAINS),
  type: z.enum(['teaching', 'practice', 'review']),
  /** ONE measurable sentence (station-blueprint §۱ QC1). */
  objectiveFa: z.string().min(4).max(200),
  /** LEARNER-QA L3-0008: the short learner-facing heading shown on the station
   * page, the journey and the gate's remediation list. Absent → the intro's
   * first 60 chars (the historical fallback), never the objective sentence. */
  titleFa: z.string().min(2).max(60).optional(),
  prerequisites: z.array(z.string()).default([]),
  intro: z
    .object({
      textFa: z.string().max(400),
      conversationRef: z.string().max(80).optional(),
    })
    .optional(),
  steps: z.array(engineStepSchema).min(1),
  /** Guided Application = the LAST 2–3 teaching steps (D-0011). */
  guidedStepIds: z.array(z.string()).max(3).default([]),
  completion: z
    .object({
      kind: z.enum(['task_completed', 'exercise_threshold', 'viewed']),
      threshold: z.number().min(0).max(1).optional(),
    })
    .default({ kind: 'task_completed' }),
  connections: z
    .object({
      next: z.string().optional(),
      practiceStationIds: z.array(z.string()).default([]),
      srs: engineSrsHorizonSchema.optional(),
      /** conversation loop: source line / return line / transfer situation. */
      conversation: z
        .object({
          sourceLineRef: z.string().max(80).optional(),
          returnLineRef: z.string().max(80).optional(),
          transferNoteFa: z.string().max(200).optional(),
        })
        .optional(),
    })
    .default({ practiceStationIds: [] }),
  fsrsItems: z.array(z.string()).default([]),
  /** KANJI-REVIEW 2026-12-18 §٧ (K12): a domain-'kanji' station names its ONE
   *  kanji target (the draft kanji item's id). The compile lowers it into the
   *  dedicated kanji-card block + the station's objectiveCode — future
   *  chapters need no hand-built card per kanji. Max 1 = one kanji per
   *  objective (the owner law «هر کانجی یک هدف آموزشی مستقل»). */
  kanjiTargetIds: z.array(z.string().min(1).max(40)).max(1).default([]),
  /** §٧ (same law for words): a domain-'vocab' station names the vocabulary
   *  items it teaches (the draft vocab item ids). The compile lowers each
   *  into the vocab-card block — the registry's teaching truth (K3/K9 depend
   *  on it; without these the draft's words never become prerequisites).
   *  N5-LESSON-02-INTEGRATION 2026-12: max 8→14 — the two acknowledged packets
   *  of the fuller booklet lessons: the NUMBER system (11 items, an ordered
   *  system not a free list — plan note) and the optional family-tree
   *  REFERENCE station (14 items, the booklet's two tables pp. 12-13). */
  vocabTargetIds: z.array(z.string().min(1).max(60)).max(14).default([]),
  /** IDIOM-REVIEW (2026-12-19 §۷): a domain-'idiom' station names the idiom
   *  targets it teaches (the draft idiom item ids). The compile lowers each
   *  into the dedicated idiom-card block — the registry's teaching truth and
   *  the station-completion enrollment's inventory. Max 4 = one focused
   *  teaching station, never an idiom dump. */
  idiomTargetIds: z.array(z.string().min(1).max(60)).max(4).default([]),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — the expression
   *  counterpart of §٧'s vocab law): a station names the formulaic expressions
   *  it teaches (the draft expressions' ids). The compile lowers each into the
   *  expression-card block — the registry's teaching truth and the chrk-*
   *  enrollment's home (fsrs/integration `expressionCardStationOf`). Before this,
   *  expressions could only ride display steps: a draft's chrk-* cards enrolled
   *  NOWHERE (the KANJI-TWO-PHASE §۳ honest-admission hole, expression flavor). */
  expressionTargetIds: z.array(z.string().min(1).max(60)).max(8).default([]),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — the optional-station
   *  contract, station-blueprint §۷-۱): an authoring-layer station declares its
   *  off-path/optional nature EXPLICITLY. The compile lowers it onto the runtime
   *  Station's `core: false` (the island law — an optional station never gates
   *  the main path). The legacy `stn-opt` id prefix still works (the 13-stage
   *  draft generator's convention); this field makes the declaration intentional
   *  for authored ids like fm01's published `stn-fm01-opt-*` / this chapter's
   *  `stn-l02-opt-*`. */
  optional: z.boolean().default(false),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — the cross-chapter
   *  reinforcement declaration): authored concepts this station teaches BEYOND
   *  its own step goals — e.g. station 15 deepens fm01's gr-desune (ね), so the
   *  chapter's exit-check item referencing gr-desune resolves against a TAUGHT
   *  concept (EQA-1: «یا مفهوم باید با teachesConcepts در ایستگاه مربوع ثبت
   *  شود»). The registry's anti-duplication keeps fm01's first-taught home. */
  teachesConcepts: z.array(z.string().min(1).max(60)).max(8).default([]),
  sourceRef: lessonSourceRefSchema.optional(),
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineStation = z.infer<typeof engineStationSchema>;

/* ------------------------------------------------------------- lesson & chapter */

/** Framework's Lesson (chapter-blueprint §۲ — the 11 fields, engine-draft form). */
export const engineLessonSchema = z.object({
  id: z.string().min(1).max(60),
  microObjectiveFa: z.string().min(4).max(300),
  /** 13-stage mapping (conversation-centered §۳) — stage numbers 1..13 covered here. */
  stages: z.array(z.number().int().min(1).max(13)).default([]),
  newKnowledgeRefs: z.array(z.string()).default([]),
  skillLinkFa: z.string().max(200).optional(),
  stationIds: z.array(z.string()).default([]),
  nextLessonId: z.string().optional(),
  sourceRef: lessonSourceRefSchema.optional(),
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineLesson = z.infer<typeof engineLessonSchema>;

/** A dialogue line draft — with the THREE-ORIGIN declaration (conversation-centered §۲.۳). */
export const engineDialogueLineSchema = z.object({
  speaker: z.string().min(1).max(40),
  textJa: z.string().min(1).max(300),
  romaji: z.string().max(300).optional(),
  fa: z.string().max(300).optional(),
  /** Three-origin rule — the validator rejects undeclared lines. */
  origin: z.enum(['prior', 'target', 'guessable', 'transfer_keyword']),
  originNoteFa: z.string().max(160).optional(),
  sourceRef: lessonSourceRefSchema.optional(),
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineDialogueLine = z.infer<typeof engineDialogueLineSchema>;

/** Vocabulary target draft (tier rule: T1 ≤1–2 per station — everyday-vocabulary-use §۵). */
export const engineVocabItemSchema = z.object({
  id: z.string().min(1).max(60),
  surface: z.string().min(1).max(40),
  reading: z.string().min(1).max(60),
  romaji: z.string().max(60).optional(),
  meaningFa: z.string().min(1).max(120),
  pos: z.string().max(40).optional(),
  tier: z.enum(['T1', 'T2', 'T3']).default('T2'),
  dialogueLineIndex: z.number().int().min(0).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — EQA-6's one-line
   *  usage note at the AUTHORING layer): the card's «نکتهٔ کاربرد». The compile
   *  lowers it onto the runtime VocabItem.noteFa (the flags-based note was a
   *  draft-only hack; a publishable word carries its real usage note here). */
  noteFa: z.string().max(240).optional(),
  /** VOCAB-IMAGE (owner review 2026-12-31, OWN-10): a local illustration under
   *  /images/vocab/ shown on the word card and the review card. Absent = honest
   *  absence (never a hotlink, never a placeholder). */
  image: z
    .string()
    .min(1)
    .max(200)
    .regex(/^\/images\/vocab\/[a-z0-9._-]+\.webp$/)
    .optional(),
  imageAltFa: z.string().max(120).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive): the word's REAL
   *  in-line surface when it differs from the dictionary surface (e.g. かぞく
   *  appears in the dialogue as ごかぞく; はいる as the て-form はいって). The
   *  vocab-srs contextual facet matches on this string — absent → the surface. */
  surfaceInLine: z.string().min(1).max(40).optional(),
  /* L02-QUALITY-REMEDIATION 2026-12: the word's AUTHORED example sentence —
   * the standard's «یک مثال کوتاه با واژگان آموخته‌شده» for a word that has
   * no dialogue host line (64% of a booklet lesson's words are taught outside
   * the conversation: objects, numbers, the family tree). Taught-only
   * vocabulary; the station card + the vocab review card both read it. */
  example: z
    .object({
      ja: z.string().min(1).max(120),
      reading: z.string().max(120).optional(),
      fa: z.string().min(1).max(160),
    })
    .optional(),
  collocations: z.array(z.string().max(80)).max(4).default([]),
  everydayUsage: z
    .object({
      situationFa: z.string().max(200).optional(),
      expectedResponseJa: z.string().max(160).optional(),
      formulaicAlt: z.string().max(160).optional(),
    })
    .optional(),
  sourceRef: lessonSourceRefSchema,
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineVocabItem = z.infer<typeof engineVocabItemSchema>;

/** Grammar target draft (grammar budget ≤2/chapter — prerequisite-and-sequencing §۳). */
export const engineGrammarItemSchema = z.object({
  id: z.string().min(1).max(60),
  patternJa: z.string().min(1).max(120),
  functionFa: z.string().min(1).max(200),
  formulaFa: z.string().max(160).optional(),
  persianEquivalentFa: z.string().max(200).optional(),
  commonErrors: z.array(z.string().max(200)).max(4).default([]),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive): the cluster's OWN
   *  anchor lines — the compile lowers them onto the runtime GrammarCluster's
   *  lineRefs (the grammar-host law: the grammar/structure station carrying
   *  ALL of a cluster's lines is the teaching home that enrolls its gr card).
   *  Absent → the historical default [line 1] (pre-existing drafts unchanged). */
  lineRefs: z.array(z.string().min(1).max(80)).max(4).optional(),
  examples: z
    .array(
      z.object({
        ja: z.string().max(200),
        reading: z.string().max(200).optional(),
        fa: z.string().max(200).optional(),
        kind: z.enum(['anchor', 'simple', 'varied', 'wrong_correct', 'comparison']).default('simple'),
      }),
    )
    .max(6)
    .default([]),
  /**
   * GRAMMAR-REVIEW (2026-12-16): the three-face review dossier — the
   * structured content the adaptive grammar review serves (recall / sentence
   * translation / fill-in-the-blank). Optional here (a mid-authoring draft
   * may lack it), but the content-contract suite REQUIRES it on every
   * grammar cluster the corpus compiles — a publishable chapter authors it.
   */
  review: z
    .object({
      conceptFa: z.string().min(1).max(300),
      usageFa: z.string().min(1).max(300),
      structureParts: z
        .array(z.object({ marker: z.string().min(1).max(40), roleFa: z.string().min(1).max(160) }))
        .min(1)
        .max(6),
      keyElements: z.array(z.string().min(1).max(40)).min(1).max(6),
      recallPromptFa: z.string().min(1).max(300),
      translation: z
        .array(
          z.object({
            fa: z.string().min(1).max(200),
            ja: z.string().min(1).max(200),
            altJa: z.array(z.string().min(1).max(200)).max(4).default([]),
          }),
        )
        .min(1)
        .max(4),
      fillBlank: z
        .array(
          z.object({
            template: z.string().min(1).max(200),
            answer: z.string().min(1).max(40),
            noteFa: z.string().max(160).optional(),
          }),
        )
        .min(1)
        .max(4),
    })
    .optional(),
  sourceRef: lessonSourceRefSchema,
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineGrammarItem = z.infer<typeof engineGrammarItemSchema>;

/** Idiom target draft (IDIOM-REVIEW mission 2026-12-19 — «یک اصطلاح، یک
 *  Review Item، دو وجه، یک FSRS»). The two facets' front content is authored
 *  in `review`: the Japanese → Meaning question (optional override of the
 *  default) and the Meaning → Japanese Persian-only cue (mandatory, leak-free —
 *  the draft gate rejects any cue that contains the expression or its
 *  reading). Optional at AUTHORING time, mandatory before publish. */
export const engineIdiomSchema = z.object({
  id: z.string().min(1).max(60),
  expressionJa: z.string().min(1).max(120),
  readingKana: z.string().min(1).max(160),
  termFurigana: z.string().max(200).optional(),
  category: z.enum(['kanyoku', 'kotowaza', 'yojijukugo']),
  meaningFa: z.string().min(1).max(240),
  literalMeaningFa: z.string().max(240).optional(),
  persianEquivalentFa: z.string().max(240).optional(),
  explanationFa: z.string().min(1).max(600),
  usageContextFa: z.string().max(400).optional(),
  registerFa: z.string().max(80).optional(),
  nuanceFa: z.string().max(400).optional(),
  grammarPatternFa: z.string().max(240).optional(),
  examples: z
    .array(
      z.object({
        ja: z.string().min(1).max(200),
        readingFa: z.string().max(200).optional(),
        fa: z.string().min(1).max(240),
      }),
    )
    .min(1)
    .max(6),
  commonMistakesFa: z.array(z.string().max(240)).max(4).default([]),
  lineRef: z.string().max(80).optional(),
  sourceRef: z.string().max(240).optional(),
  wordAudio: z.string().max(80).optional(),
  review: z
    .object({
      jaToMeaning: z.object({ promptFa: z.string().max(240).optional() }).optional(),
      meaningToJa: z.object({
        promptFa: z.string().min(1).max(300),
        alternativesJa: z.array(z.string().min(1).max(120)).max(3).default([]),
      }),
    })
    .optional(),
  flags: z.array(draftFlagSchema).default([]),
});
export type EngineIdiom = z.infer<typeof engineIdiomSchema>;

/** Kanji target draft (D-0006: readings only inside ≥2 anchor words).
 *  KANJI-REVIEW (2026-12-18 §٧): the three-facet dossier rides the draft —
 *  `review` is optional at AUTHORING time (a mid-draft may lack it) but the
 *  draft gates make it mandatory before publish (concept, writing hint, ≥2
 *  anchors), and the compile lowers it onto the runtime KanjiItem so the
 *  station teaching AND the three review facets serve from the same
 *  authored content — future chapters need no engine change per kanji. */
export const engineKanjiItemSchema = z.object({
  id: z.string().min(1).max(40),
  character: z.string().length(1),
  meaningFa: z.string().max(80),
  anchorWords: z
    .array(
      z.object({
        word: z.string().max(40),
        reading: z.string().max(40),
        meaningFa: z.string().max(80),
      }),
    )
    .min(1),
  sourceRef: lessonSourceRefSchema,
  flags: z.array(draftFlagSchema).default([]),
  /** The three-facet dossier (concept / components / mnemonic / the writing
   *  hint). readingWordIds/writingWordIds default to the anchor words. */
  review: z
    .object({
      /** The concept: main meaning + simple semantic explanation (K8). */
      conceptFa: z.string().min(1).max(400),
      /** Visual components / radicals, when they genuinely help the shape. */
      components: z
        .array(z.object({ part: z.string().min(1).max(4), roleFa: z.string().min(1).max(120) }))
        .max(4)
        .default([]),
      /** A short shape-memory hook. */
      mnemonicFa: z.string().max(200).optional(),
      /** The writing facet's semantic hint — must never contain the kanji
       *  character itself (K11's leak rule, draft-gated). */
      writingHintFa: z.string().min(1).max(200),
    })
    .optional(),
});
export type EngineKanjiItem = z.infer<typeof engineKanjiItemSchema>;

/* ---- REBUILD-02 additive schemas (documented in CHAPTER-02-REBUILD-MAP §۷) ---- */

/** Formulaic expression (whole-chunk-first — grammar-interaction §۵; booklet Ⅳ). */
export const engineExpressionSchema = z.object({
  id: z.string().min(1).max(60),
  ja: z.string().min(1).max(120),
  reading: z.string().max(120),
  functionFa: z.string().min(1).max(160),
  formalityFa: z.string().max(60),
  replyFa: z.string().max(160),
  lineRef: z.string().max(80).optional(),
  sourceRef: lessonSourceRefSchema.optional(),
});
export type EngineExpression = z.infer<typeof engineExpressionSchema>;

/** Chapter mastery-bank item (blueprint §۱ assessment layer; product rule
 *  MASTERY-SWITCHES needs ≥2 items per M1..M5; compiled OUTSIDE walk blocks). */
export const engineMasteryItemSchema = z.object({
  id: z.string().min(1).max(60),
  measure: z.enum(['M1', 'M2', 'M3', 'M4', 'M5']),
  measureLabelFa: z.string().max(120),
  /** Weakness return path (DD-048 point-return). */
  returnStationId: z.string().max(60).optional(),
  type: z.enum(['select', 'listen_choose', 'judge']).default('select'),
  targetSkill: z.enum(['vocab', 'grammar', 'listening', 'expression', 'production', 'structure']).default('listening'),
  promptFa: z.string().min(1).max(200),
  promptJa: z.string().max(200).optional(),
  lineRef: z.string().max(80).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — the concept
   *  contract): the item's REAL assessed concept (a registered vocab/grammar/
   *  expression/kanji id), the fm01 convention the gate's exercise references
   *  resolve against. The compile's synthetic «id:mastery:measure» key was
   *  never a registered concept (EQA-8 R5: unregistered concept references). */
  targetConcept: z.string().min(1).max(60).optional(),
  options: z.array(engineOptionSchema).max(4),
  correctOptionId: z.string().min(1),
  hints: z.array(z.string().max(200)).max(3).default([]),
  feedbackWrongFa: z.string().max(300).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — W-E3): every
   *  distractor option of a gate item carries its own rationale; before this
   *  the compile hardcoded distractorRationaleFa to undefined, so ANY engine
   *  authored mastery bank shipped options without reasons (the W-E3 gap —
   *  the published fm01 items hand-authored theirs). */
  distractorReasonsFa: z.record(z.string(), z.string().max(300)).optional(),
  /** N5-LESSON-02-INTEGRATION 2026-12 (documented additive — W-E5): the second
   *  wrong-path rung (see engineInteractionSchema.feedbackWrong2Fa). */
  feedbackWrong2Fa: z.string().max(300).optional(),
});
export type EngineMasteryItem = z.infer<typeof engineMasteryItemSchema>;

/** The chapter-level draft — everything an agent fills from a booklet lesson. */
export const engineChapterSchema = z.object({
  engineVersion: z.literal(1),
  /** Draft chapters are NEVER published; compile gate requires published:false. */
  published: z.literal(false).default(false),
  id: z.string().regex(/^[a-z0-9-]+$/, 'chapter id slug'),
  bookletLesson: z.number().int().min(1),
  bookletSourceFile: z.string().min(1),
  titleJa: z.string().min(1).max(120),
  titleFa: z.string().min(1).max(160),
  canDoFa: z.string().min(8).max(300),
  level: z.enum(['H0', 'H1', 'H2', 'H3', 'H4']),
  archetype: z.enum(['C-Dialogue', 'C-Kanji', 'C-Review']).default('C-Dialogue'),
  characters: z.array(z.object({ name: z.string().max(40), roleFa: z.string().max(120) })).max(6),
  dialogue: z.array(engineDialogueLineSchema).max(30),
  vocabulary: z.array(engineVocabItemSchema).max(80),
  grammar: z.array(engineGrammarItemSchema).max(2),
  kanji: z.array(engineKanjiItemSchema).max(20),
  lessons: z.array(engineLessonSchema).max(20),
  stations: z.array(engineStationSchema).max(40),
  finalTask: z.object({ descriptionFa: z.string().max(400), sourceRef: lessonSourceRefSchema.optional() }).optional(),
  culturalNote: z.array(z.object({ textFa: z.string().max(300), sourceRef: lessonSourceRefSchema.optional() })).max(2),
  /** REBUILD-02 (documented additive): reuse an EXISTING runtime dialogue asset
   *  (its YAML + audio manifest) instead of generating a new dialogue — the
   *  chapter's dialogueSlug and line ids resolve to that asset. Absent →
   *  compile expects a new dialogue YAML (publish task builds it). */
  runtimeDialogueSlug: z.string().optional(),
  /** REBUILD-02 (documented additive): publish-intent prerequisite; the DRAFT
   *  stays walkable without access gating — the publish task re-checks it. */
  prerequisiteChapterSlug: z.string().optional(),
  /** REBUILD-02 (documented additive — blueprint §۱ assessment layer). */
  masteryBank: z.array(engineMasteryItemSchema).max(24).default([]),
  /** REBUILD-02 (documented additive — blueprint §۱ expressions domain). */
  expressions: z.array(engineExpressionSchema).max(12).default([]),
  /** IDIOM-REVIEW (2026-12-19): the chapter's idiom targets — the compile
   *  lowers them verbatim and the idiom station's cards enroll them. */
  idioms: z.array(engineIdiomSchema).max(12).default([]),
  productionAudit: z
    .object({
      coveragePercent: z.number().min(0).max(100).optional(),
      interleavingNewOld: z.string().max(40).optional(),
      auditedBy: z.string().max(80).optional(),
    })
    .optional(),
});
export type EngineChapter = z.infer<typeof engineChapterSchema>;

/* ------------------------------------------------------------- validation report */

export type ValidatorSeverity = 'hard' | 'soft';
export interface ValidatorFinding {
  rule: string;
  severity: ValidatorSeverity;
  message: string;
  location: string;
}
export interface ValidatorReport {
  chapterId: string;
  passed: boolean;
  hardCount: number;
  softCount: number;
  findings: ValidatorFinding[];
  checkedRules: number;
}
