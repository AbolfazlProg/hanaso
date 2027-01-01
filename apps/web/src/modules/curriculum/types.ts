/**
 * HANASO — Curriculum module types (TASK-LEARNING-01) — PURE module (client-safe).
 *
 * The data-driven chapter/station model per KB DATA-CONTRACT §۲ (chain 1):
 *   Level → Chapter(≡unit) → Dialogue → Lesson(≡station) → Teaching Block →
 *   Question/Activity → Assessment(unit_gate)
 *
 * Hard rules encoded in this model (island architecture 13-05 + composition 14):
 * - Station ORDER is DATA (order + prerequisites), never frontend-hardcoded.
 * - Multiple stations of the same type are allowed (VOCAB-1 → VOCAB-2 …).
 * - Every knowledge station carries `lineRefs` back to the anchor dialogue (CONTENT-080).
 * - completed (station walk fact) ≠ understood (chapter gate fact — DD-048).
 * - Answer keys live in the SERVER content; client payloads are stripped (SKL-013).
 */

/* ------------------------------------------------------------------ levels */

/** Level band policy — DATA not code (LEVEL_BASED_CONTENT_MATRIX §۲, DD-091). */
export interface LevelPolicy {
  /** 'L1'..'L7'. */
  code: string;
  titleFa: string;
  jlptLabel: string;
  cefrLabel: string;
  canDoFa: string;
  orderInCourse: number;
  /** Caps + thresholds + support policies (all PROVISIONAL DD-091 — owner-tunable data). */
  caps: {
    /** Core vocabulary per chapter (LOAD_SPEC §۱). */
    vocabCore: [number, number];
    /** Grammar pattern clusters per chapter. */
    grammarClusters: [number, number];
    /** Core-path stations: [target, hardMax] (S3 — the hardMax is a registered exception ceiling). */
    stationsCore: [number, number];
    /** Chapter duration incl. A and D, minutes. */
    chapterMinutes: [number, number];
    /** Anchor dialogue line count range. */
    dialogueLines: [number, number];
    /** Default listening speed multiplier (L2: 0.9×). */
    listeningSpeed: number;
    /** Furigana policy on the anchor text: 'all' | 'new-only' | 'off'. */
    furigana: 'all' | 'new-only' | 'off';
    /** Mastery gate thresholds (OQ-016 — weighted + per-measure floor). */
    gate: { weighted: number; minMeasure: number };
    /** Max remediation loops per session before "rest + FSRS". */
    maxRemediationLoops: number;
  };
}

/* ------------------------------------------------------------------ words & grammar & expressions */

/** One core vocabulary item (LOAD_SPEC three layers — only 'core' walks the main path). */
export interface VocabItem {
  id: string;
  /** Japanese surface (kanji form when applicable). */
  term: string;
  /**
   * TASK-LEARNING-02: furigana DSL for the term (FuriganaText children format,
   * e.g. '中国人[ちゅうごくじん]') — rendered as group-ruby on the vocab card.
   * Present whenever the term carries kanji (L2: recognition-only kanji).
   */
  termFurigana?: string;
  /** Kana reading. */
  readingKana: string;
  /** HANASO-standard romaji (double-vowel style: sensee, chuugoku — 13-09 §۴-۲). */
  romaji: string;
  /** Persian meaning (compositional gloss, EV-281). */
  meaningFa: string;
  /** VOCAB-IMAGE (OWN-10): local illustration path (/images/vocab/*.webp) + its Persian alt. */
  image?: string;
  imageAltFa?: string;
  /** Note on the word card (usage/caution). */
  noteFa?: string;
  /** Source dialogue line (first teaching encounter). */
  lineRef: string;
  /** FSRS wave-1 card ids (w- text / s- audio). */
  fsrs: { w: string; s: string };
  /** The word as it appears inside its source line (for in-context highlighting). */
  surfaceInLine: string;
  /**
   * TASK-LEARNING-06 (DD-119 / D-3, Issue #103): stable content-id of this word's
   * INDEPENDENT audio asset (never a card index). The asset itself may not be
   * generated yet — resolution goes through the word-audio registry, and the UI
   * falls back to the source-line audio honestly when the file is absent.
   */
  wordAudio?: string;
  /**
   * CARD-BACK STRUCTURE (owner mission §۳, 2026-12-14) — the OPTIONAL
   * aggregated-detail fields the shared review back renders. Each is
   * authorable per word; absent data renders NO section (the honest-absent
   * law — the shared renderer never fabricates it). Future chapters fill
   * these in and every card displays them without touching the renderer.
   */
  /** Part of speech in Persian («اسم»، «فعل»، «قید»، «حرف اضافه» …). */
  posFa?: string;
  /** Common collocations (Persian, e.g. «大学に行く — رفتن به دانشگاه»). */
  collocationsFa?: string[];
  /** Kanji-component note (the word's kanji parts in Persian). */
  kanjiPartsFa?: string;
  /** How this word differs from similar/confusable words (Persian). */
  similarWordsFa?: string;
  /**
   * L02-QUALITY-REMEDIATION 2026-12: the authored example sentence for a word
   * with no dialogue host line (the standard's one-example-per-word rule).
   * Rendered on the station's vocab card and used by the vocab review card as
   * the example + the contextual-facet host when the dialogue offers none.
   */
  exampleJa?: string;
  exampleReading?: string;
  exampleFa?: string;
}

/** Grammar pattern cluster (S1: one cluster = one station objective). */
export interface GrammarCluster {
  id: string;
  /** Pattern formula shown on the rule card, e.g. 'AはBです'. */
  pattern: string;
  titleFa: string;
  lineRefs: string[];
  fsrs: { gr: string };
  /**
   * THE THREE-FACE REVIEW DOSSIER (GRAMMAR-REVIEW mission 2026-12-16 — the
   * adaptive grammar review: ONE grammar = ONE review item = ONE FSRS card,
   * three assessment faces). The structure follows the VocabItem card-back
   * precedent: every field is authorable per grammar; absent data renders NO
   * section (the honest-absent law — the shared renderer never fabricates
   * it). The three faces are served ONLY when their content exists:
   *   A. Grammar Recall  — `recall.promptFa` is the concept/usage cue; the
   *      PATTERN is the answer (never shown on the front).
   *   B. Sentence Translation — `translation[]`: a Persian sentence → the
   *      Japanese sentence produced from memory (+ valid alternatives).
   *   C. Fill in the Blank — `fillBlank[]`: a Japanese sentence with ONE
   *      preset key element deleted; the deleted element is EXPLICITLY
   *      authored (never randomly chosen).
   */
  conceptFa?: string;
  /** Where/when this pattern naturally appears (Persian usage scenarios). */
  usageFa?: string;
  /** The pattern's structure parts and each part's role. */
  structureParts?: Array<{ marker: string; roleFa: string }>;
  /** The key grammatical elements (particles / endings / forms) the learner
   *  must retrieve — the fill-blank candidates. */
  keyElements?: string[];
  /** Natural example sentences (Japanese + reading + Persian). */
  examples?: Array<{ ja: string; reading?: string; fa: string }>;
  /** Face A — Grammar Recall: the concept/usage cue (Persian only — never
   *  leaks the pattern or its key elements). */
  recall?: { promptFa: string };
  /** Face B — Sentence Translation: Persian cue → Japanese answer. */
  translation?: Array<{ fa: string; ja: string; altJa?: string[] }>;
  /** Face C — Fill in the Blank: the sentence with ONE '＿＿＿' blank and
   *  the exact deleted element as the answer. */
  fillBlank?: Array<{ template: string; answer: string; noteFa?: string }>;
}

/** Functional expression (four-column record — station-design §۴). */
export interface ExpressionItem {
  id: string;
  /** The expression itself. */
  ja: string;
  reading: string;
  /** Function in Persian (what it DOES, not literal translation). */
  functionFa: string;
  /** Formality level. */
  formalityFa: string;
  /** Expected mutual reply. */
  replyFa: string;
  /** Taarof/pragmatic note (EV-278/279) when the expression is formula-like. */
  taarofNoteFa?: string;
  lineRef: string;
  fsrs: { chrk: string };
}

/* --------------------------------------------------------------- idioms (2026-12-19) */

/** The three idiom families the Idiom Target covers — distinct categories,
 *  ONE shared review engine (they never substitute for one another). */
export type IdiomCategory = 'kanyoku' | 'kotowaza' | 'yojijukugo';

/** An Idiom Target (IDIOM-REVIEW mission 2026-12-19): ONE idiom = ONE review
 *  item with EXACTLY TWO facets — Japanese → Meaning and Meaning → Japanese —
 *  sharing ONE FSRS card. The dossier is the teaching content the station
 *  card AND both review backs render; every field is authored, never invented
 *  at render time. `review` carries the two facets' authored front prompts:
 *  the Meaning → Japanese cue is Persian-only and must never leak the
 *  expression or its reading (validator-enforced). */
export interface IdiomItem {
  /** Stable content id — the review item's id (`idi-...`). */
  id: string;
  /** The Japanese expression itself. */
  expressionJa: string;
  /** Full kana reading. */
  readingKana: string;
  /** Optional group-ruby DSL over the expression (FuriganaText children
   *  format, e.g. 猫の手も借りたい[ねこのてもかりたい]). */
  termFurigana?: string;
  category: IdiomCategory;
  /** Figurative meaning — what the idiom actually means (Persian). */
  meaningFa: string;
  /** Literal meaning, when it genuinely helps (Persian). */
  literalMeaningFa?: string;
  /** Natural Persian equivalent / closest idiom. */
  persianEquivalentFa?: string;
  /** Teaching explanation of the concept. */
  explanationFa: string;
  /** Where/when the idiom is naturally used. */
  usageContextFa?: string;
  /** Register: 'رسمی' | 'محاوره‌ای' | 'ادبی' | 'خنثی' … */
  registerFa?: string;
  /** Semantic nuance / emotional charge. */
  nuanceFa?: string;
  /** Grammar pattern / how it sits in a sentence. */
  grammarPatternFa?: string;
  /** Natural Japanese examples with reading + Persian translation. */
  examples: Array<{ ja: string; readingFa?: string; fa: string }>;
  /** Common learner mistakes, when useful. */
  commonMistakesFa?: string[];
  /** Source dialogue line (when the idiom genuinely appears there). */
  lineRef?: string;
  /** Provenance (dictionary/reference) — a historical origin is authored
   *  ONLY with a reliable source. */
  sourceRef?: string;
  /** Stable id of the idiom's independent audio asset (absent → no control). */
  wordAudio?: string;
  /** The TWO review facets' authored front content (mandatory on a published
   *  chapter — the validator enforces it; optional only for a mid-authoring
   *  draft). */
  review?: {
    /** Japanese → Meaning: the fixed question or a custom cue. */
    jaToMeaning?: { promptFa?: string };
    /** Meaning → Japanese: the Persian-only production cue (leak-free). */
    meaningToJa: { promptFa: string; alternativesJa?: string[] };
  };
}

/* ------------------------------------------------------------------ exercises */

/** Exercise types v1 (from the Q-catalog QUESTION_ARCH §۱ — the shapes this chapter needs). */
export type ExerciseType =
  | 'meaning-select' // Q1 — jp→fa recognition
  | 'audio-meaning' // Q2 — sound→meaning
  | 'cloze' // Q3 — particle/pattern blank
  | 'match-in-line' // Q4 — which word appears in this line
  | 'word-order' // Q5 — click-to-order chunks
  | 'speaker-identify' // Q6 — who said it (audio)
  | 'response-select' // Q8 — situational reply
  | 'dialogue-order' // Q13 — order a 3-line mini exchange
  | 'listen-minimal-pair' // Q14 — minimal pair (vowel length / intonation)
  | 'listen-who-asked' // Q15 — audio-only: what/whom was asked about
  | 'produce-template' // Q10 semi-free — build from chips (L2 no-IME pattern)
  /** HANASO-PEDAGOGICAL-STANDARD §3.7 — a REAL free-production task: the learner
   *  writes their own answer (text) in a fresh situation, then compares it with
   *  a model answer and self-checks a short checklist. No automatic Japanese
   *  grammar scoring is claimed — the attempt is recorded, not corrected. */
  | 'open-production'
  | 'gist-select' // listening gist (LISTEN station)
  /** TASK-LEARNING-06 (S-K1): kana glyph shown → pick its sound/romaji. Option-based. */
  | 'kana-recognition'
  /** TASK-LEARNING-06 (S-K2): romaji shown → pick the kana glyph. Option-based. */
  | 'kana-recall'
  /** TASK-LEARNING-06 (S-K5): a decodable kana word shown → pick its romaji reading. Option-based. */
  | 'kana-decode'
  /** TASK-LEARNING-08 Addendum-5 §3: the kana SOUND is the question (auto-plays
   *  at question start; replayable) → pick the glyph. Option-based. */
  | 'kana-listening'
  /**
   * TASK-LEARNING-13 (Japanese foundations — exercise type T1, auditory
   * discrimination): a committed WORD recording is the question; the learner
   * picks the written form they heard. `promptJa` carries the word whose
   * PRE-GENERATED asset (hostwords registry — DD-081) plays; the word itself
   * is NEVER rendered before answering (the sound IS the question — same
   * no-leak rule as kana-listening). Used for minimal-pair listening:
   * いえ/いいえ، ここ/ごご، せんせい/せんせ✗، がっこう/がこう✗…
   */
  | 'rule-listening';

export type TargetSkill = 'vocab' | 'grammar' | 'listening' | 'expression' | 'production' | 'structure';

/* ------------------------------------------------------------------ audio units (AUDIO-UNIT 2026-11-23) */

/**
 * The closed catalogue of TEACHING AUDIO UNITS (the owner's mission §۱ —
 * «واحد صوتی باید دقیقاً با واحدی که زبان‌آموز قرار است یاد بگیرد یا تشخیص
 * دهد متناسب باشد»). Every audio-bearing exercise declares WHICH unit it
 * plays; the EQA-13 gate verifies the unit matches the assessed unit:
 *
 *  - `word`      — the target word's OWN standalone pronunciation (the
 *                  wordAudio registry — DD-119: «صدای واژه باید واقعاً همان
 *                  واژه باشد»), for word-meaning / word-pronunciation items;
 *  - `word-form` — a standalone form of the word family (e.g. ちゅうごく for
 *                  the minimal pair inside ちゅうごくじん) — its own committed
 *                  asset, still ONE spoken form, never a dialogue cut;
 *  - `sentence`  — ONE full sentence (grammar taught in sentence form plays
 *                  the sentence carrying that grammar);
 *  - `line`      — the dialogue line (a line-level comprehension/multi-sentence
 *                  stretch; the legacy `audioLineRef` binding);
 *  - `context`  — a word heard INSIDE an example sentence — a separate
 *                  capability from the standalone word asset (declared, never
 *                  a substitute for it).
 */
export type AudioUnitKind = 'word' | 'word-form' | 'sentence' | 'line' | 'context';

/** The structured audio binding of an audio-bearing exercise (EQA-13). */
export type ExerciseAudioBinding =
  | { unit: 'word'; wordId: string }
  | { unit: 'word-form'; text: string; /** The word whose family this form belongs to. */ wordId: string }
  | { unit: 'sentence'; text: string }
  | { unit: 'line'; lineRef: string }
  | { unit: 'context'; text: string; wordId: string };

/**
 * One committed teaching-audio asset's STRUCTURAL metadata (AUDIO-UNIT §۱ —
 * the registry record of every generated file: the exact spoken text, the
 * target item, the unit type, the pedagogical role, the voice, the production
 * source, the file paths and the validation state — «برای هر فایل صوتی
 * مشخصات ساختاریافته داشته باش»).
 */
export interface TeachingAudioEntry {
  /** The EXACT text spoken in the file (registry text ↔ content contract). */
  text: string;
  /** The teaching target this asset serves (word id / kanji id / null for sentences). */
  targetId: string | null;
  /** Which unit kind this asset is. */
  audioType: AudioUnitKind;
  /** Persian pedagogical role (نقش آموزشی) — what the learner does with it. */
  roleFa: string;
  /** The speaker of the recording. */
  voice: { speakerId: number; name: string; style: string };
  /** Production provenance (engine + where it ran + the generating script). */
  source: { engine: string; generatedAt: string; script: string };
  /** Committed file paths (under public/audio/words). */
  path: { opus: string; m4a: string };
  bytes: number;
  bytesM4a?: number;
  durationMs?: number;
  /** Content hash (sha256(text|voice), 16 hex chars) — the DD-119 content↔file contract. */
  hash: string;
  /**
   * Validation state — «وضعیت اعتبارسنجی». `asr-verified` = an independent ASR
   * pass on the committed file reproduced the registered text; anything else
   * fails the EQA-13 gate (a registry row whose file does not say the text it
   * claims is a build failure, never a silent mismatch).
   */
  validation:
    | { status: 'asr-verified'; transcript: string; engine: string; checkedAt: string }
    | { status: 'pending-asr' }
    | { status: 'asr-mismatch'; transcript: string; engine: string; checkedAt: string };
}

/** The word-audio manifest shape with the AUDIO-UNIT structural metadata. */
export interface TeachingAudioAssets {
  generatedBy: string;
  format: 'voicevox-opus-m4a';
  /** content-id → structural entry. */
  entries: Record<string, TeachingAudioEntry>;
}

/**
 * One exercise — server record (QUESTION_ARCH §۵ 16-field shape, v1 fields).
 * `correctOptionId`/`correctOrder`/`acceptedChipOrder`/`feedback` NEVER reach the
 * client (stripped in the station payload builder — SKL-013 / backend §۴-۲).
 */
export interface Exercise {
  id: string;
  type: ExerciseType;
  targetSkill: TargetSkill;
  /** Objective / pattern / word this item measures (single-target rule §۲-۱). */
  targetConcept: string;
  /**
   * TASK-LEARNING-04 (EQA-1): EVERY concept the item's prompt requires the learner
   * to handle — including sentence-structure/particles of the prompt (e.g. the の
   * of an audio-meaning line). Declared by the author so gate EQA-1 can verify
   * «assessed ⊆ taught» fully. Absent → the gate verifies targetConcept + the
   * line-anchored structure layer only (semantic remainder = human EQA-9 review).
   */
  assessesConcepts?: string[];
  /** Source dialogue line (CONTENT-085 — exercises are anchored to the dialogue). */
  lineRef?: string;
  difficulty: 1 | 2 | 3;
  /** Persian instruction. */
  promptFa: string;
  /** Japanese prompt surface (cloze sentence, term to recognise…). */
  promptJa?: string;
  /** Reading of promptJa. */
  promptJaReading?: string;
  /**
   * AUDIO-UNIT 2026-11-23 §۱ — the structured audio binding of an audio-bearing
   * exercise. The UNIT must match the unit the learner is being taught or asked
   * to recognise (the owner's mission):
   *   - a question about a WORD's meaning/pronunciation binds the WORD's own
   *     standalone asset (never the whole dialogue line — cognitive-load +
   *     measurement validity);
   *   - a grammar question in sentence form binds the SENTENCE carrying that
   *     grammar;
   *   - sentence/dialogue comprehension keeps the LINE binding.
   * `audioLineRef` stays as the legacy line binding (equivalent to
   * `{ unit: 'line' }`); the two are mutually exclusive when `audio` is present.
   * Enforced by gate EQA-13 (knowledge/audio-unit-contract).
   */
  audio?: ExerciseAudioBinding;
  /** Audio line to play (Q2/Q6/Q14/gist) — legacy line-unit binding. */
  audioLineRef?: string;
  /** Choice options (MCQ — exactly 3 per QUESTION §۲-۳). */
  options?: { id: string; label: string }[];
  /** Correct option id (select kinds). */
  correctOptionId?: string;
  /** Cloze: the sentence tokens with the blank marked null. */
  clozeTokens?: (string | null)[];
  /** Order kinds: chunk list + correct order. */
  chunks?: { id: string; ja: string }[];
  correctOrder?: string[];
  /** Produce-template: chips + the accepted chip order. */
  chips?: { id: string; ja: string }[];
  acceptedChipOrder?: string[];
  /** Documented-error rationale per distractor (QUESTION §۲-۲). */
  distractorRationaleFa?: Record<string, string>;
  /** Feedback ladder copy (F0 auto / F1 statement / F2 hint / F3 explanation). */
  feedback: {
    f1Fa: string;
    f2HintFa: string;
    f3ExplainFa: string;
  };
  /** practice | mastery_M1..M5 (non-overlapping pools — QUESTION §۵-۱). */
  assessmentRole: 'practice' | `mastery_${'M1' | 'M2' | 'M3' | 'M4' | 'M5'}`;
  /**
   * HANASO-PEDAGOGICAL-STANDARD §3.7 — the free-production task's authored
   * material. The model answer and checklist are revealed ONLY after a real
   * attempt (the grading route returns them; `toClientExercise` strips them).
   * Required on `open-production` exercises.
   */
  production?: {
    scenarioFa: string;
    modelAnswerJa: string;
    modelAnswerFa: string;
    /** Self-assessment checklist (message delivered / target structure / intelligibility). */
    checklistFa: string[];
    /** An optional nudge shown before the attempt (never a ready-made answer). */
    hintFa: string;
  };
  /**
   * TASK-LEARNING-06 (Issue #106 — feedback ladder step F4): the teaching block
   * this exercise returns to when the learner exhausts the ladder (wrong at F3).
   * The grade outcome carries it back so the client can offer «بازگشت به آموزش».
   */
  referenceBlockId?: string;
}

/* ------------------------------------------------------------------ teaching blocks */

/** Teaching Block catalog (DATA-CONTRACT §۲ TB-* — the closed v1 set this chapter renders). */
export type TeachingBlock =
  | {
      kind: 'scene';
      id: string;
      titleFa: string;
      bodyFa: string;
      /**
       * UX-AUDIT #142 (root B): the lesson-engine drafts' «اتصال به مکالمه»
       * as a STRUCTURED reference — resolved by the station runner against the
       * chapter's own dialogue and rendered as CONTENT (speaker + line +
       * translation). Unresolvable refs render nothing: an internal id never
       * reaches the learner as copy.
       */
      conversationRef?: string;
    }
  | {
      kind: 'dialogue-player';
      id: string;
      /** Lines to focus/highlight first (the anchor station plays all). */
      focusLineRefs: string[];
      /**
       * ENGINE-REFORM §3+§4 (owner order 2026-11-22 «نمایش خطّ منتخب مکالمه»):
       * TRUE = this block's purpose is TEACHING with the SPECIFIC focus lines —
       * the resolver (curriculum/dialogue-focus) extracts ONLY those lines
       * (speaker name+image, tokens with readings, translation, per-line audio)
       * and the full conversation is NOT rendered. Absent/false = the
       * conversation-experience mode (the whole dialogue player; focus lines
       * drive the start position/highlight only). Data-driven for every
       * chapter — never a per-lesson hardcode.
       */
      lineTeaching?: boolean;
      /** Prediction question (stage-2: exactly one — COMPOSITION §۳-۲).
       *
       * SUPERSEDED by the owner order 2026-11-22 («آزمون قبل از آموزش باید
       * کاملاً حذف شود»): a GRADED pre-listening guess on material the learner
       * has neither been taught nor even exposed to yet violates the mandatory
       * teaching order. The engine now gates it (EQA-8 R5/R6): a prediction may
       * stay ONLY where every concept it assesses is already taught strictly
       * before it (a labelled, post-teaching warm-up — never a blind guess).
       * The anchor/reconnect dialogue experience itself is NOT a question. */
      prediction?: {
        questionFa: string;
        options: { id: string; label: string }[];
        correctOptionId: string;
        revealFa: string;
        /** Concepts this graded question presupposes (EQA-8 R5/R6 — declared so
         * the gate can enforce teach-before-assess for graded blocks too). */
        assessesConcepts?: string[];
      };
      /** Less support on the D-side replay (subtitle hidden until tap). */
      reducedSupport?: boolean;
    }
  | { kind: 'vocab-card'; id: string; wordId: string }
  | { kind: 'expression-card'; id: string; expressionId: string }
  | {
      /** IDIOM-REVIEW (2026-12-19): the DEDICATED idiom teaching card — the
       *  station teaches the idiom as a whole chunk (expression + reading +
       *  meaning + explanation + examples). Registering this block is the ONE
       *  event that makes the idiom «taught»; completing the station enrolls
       *  its ONE review item (two facets, one FSRS card). */
      kind: 'idiom-card';
      id: string;
      /** IdiomItem.id ('idi-...'). */
      idiomId: string;
      /** Persian teaching note shown on the card (optional authoring layer). */
      noteFa?: string;
    }
  | {
      /**
       * KANJI-TWO-PHASE §۲ — the DEDICATED kanji teaching card.
       *
       * Contract (enforced by EQA-12 + the Knowledge Registry):
       * - lives ONLY in a station of type 'kanji' (a kanji-card in a vocab
       *   station is a build failure — introducing a kanji inside a word card
       *   is NOT teaching the kanji);
       * - the kanji's anchor words (ids) must be REGISTERED WORDS TAUGHT at an
       *   earlier walk position (readings ride inside anchor words — D-0006);
       * - registering this block is the ONE event that makes the kanji
       *   «taught» in the course (registry kind 'kanji').
       *
       * Facts (readings/strokes/meaning) resolve from the N5 reference by
       * kanjiId; only teaching policy lives here.
       */
      kind: 'kanji-card';
      id: string;
      /** N5 reference registry key ('kj-65e5', …). */
      kanjiId: string;
      /** Word ids whose surfaces carry this kanji — the anchor words the card
       *  shows (must be taught strictly before this station; validated). */
      anchorWordIds: string[];
      /** Persian teaching note shown on the card (optional authoring layer). */
      noteFa?: string;
    }
  | {
      /** DIA-loop step I — guided discovery (grammar stations).
       *
       * ENGINE-REFORM 2026-11-22 §۴: this block is a GRADED question — for the
       * prerequisite engine it is an ASSESSMENT and MUST declare
       * `assessesConcepts` (every concept the option set presupposes). The gate
       * then enforces that each of those concepts is TAUGHT strictly before
       * this block (EQA-8 R5) — an induction quiz placed before the rule
       * teaching is a build failure, never a shipped lesson. */
      kind: 'guided-discovery';
      id: string;
      displayLineRef: string;
      /** Token surfaces to highlight in the display line. */
      highlightSurfaces: string[];
      compareLineRef?: string;
      questionFa: string;
      options: { id: string; label: string }[];
      correctOptionId: string;
      explainFa: string;
      /** Concepts this graded question presupposes (EQA-8 R5/R6). */
      assessesConcepts?: string[];
    }
  | {
      /** DIA-loop step A — the Persian rule card. */
      kind: 'rule-card';
      id: string;
      patternJa: string;
      titleFa: string;
      bodyFa: string;
      /*
       * B1-REBUILD 2026-11-26 §۳ (batch-1 QC — the word-order table reads in
       * JAPANESE order): a structure table whose columns are the SLOTS of a
       * Japanese pattern (A は B です) must lay out left-to-right — the
       * sentence is a Japanese utterance and the table's whole point is its
       * order. Comparison tables with Persian headers (خط ۳ vs خط ۴) stay RTL.
       * Authored per table; default keeps the page direction (rtl).
       */
      structureTable?: { headers: string[]; rows: string[][]; dir?: 'ltr' | 'rtl' };
      /*
       * TASK-HANASO-20 (BUG-008): per-row audible representative for the
       * listening column — a word (usually the compact side of the pair) whose
       * committed hostword asset plays for that row. Index-aligned with
       * structureTable.rows; null = no audio for that row yet (the control
       * hides honestly, never a dead button, never another word's sound).
       */
      listenWords?: (string | null)[];
      /** TASK-HANASO-20 (BUG-008): the honest note when parts of the pair set
       * have no committed audio yet (e.g. the separate-form clips pending a
       * VOICEVOX run). */
      listenNoteFa?: string;
      persianBridgeFa?: string;
      /** Honesty label — the SOV-bridge is our prediction, not proven (station-design §۳). */
      honestyLabelFa?: string;
    }
  | {
      /** Fading example ladder (anchor → near → varied → faded — example standard). */
      kind: 'example-set';
      id: string;
      examples: {
        id: string;
        /**
         * TASK-LEARNING-06 (05A §۴): 'reading' = a reading-moment item — a REAL
         * newly-unlocked word (meaning + reading accompany it; kana words are
         * reading vessels, never L1 vocabulary — DD-119). Rendered with its own
         * label, not as a fading-ladder rung.
         */
        role: 'anchor' | 'near' | 'varied' | 'faded' | 'reading';
        ja: string;
        reading: string;
        fa: string;
        /**
         * UX-AUDIT #141 (root A — the readable claim is COMPUTED, not authored):
         * the «خواندنی است» sentence is generated by content/readability.ts
         * from the word's required kana vs the kana actually taught by the
         * walk's current position — a static string here could claim reading
         * ability for kana the learner hasn't met yet (the audited bug).
         * `whyFa` remains for genuinely hand-written notes ONLY; readability
         * claims in this field are a content-contract violation (CI-gated).
         */
        whyFa?: string;
        lineRef?: string;
        selfExplainFa?: string;
        /**
         * TASK-LEARNING-08 Addendum-5 §6 — a SHORT, genuinely-useful
         * pronunciation guide (mouth / lips / tongue / airflow / voicing /
         * how the Japanese sound differs from the nearest Persian sound).
         * Authored ONLY where a real pronunciation point exists — never a
         * mechanical template for every word. Persian leads; Latin complements.
         */
        pronFa?: string;
      }[];
    }
  | {
      /** Structured input before production (EV-241/242). A GRADED question —
       * declare `assessesConcepts` (EQA-8 R5/R6, same contract as
       * guided-discovery: taught strictly before this block). */
      kind: 'structured-input';
      id: string;
      questionFa: string;
      lineRef?: string;
      options: { id: string; label: string }[];
      correctOptionId: string;
      explainFa: string;
      /** Concepts this graded question presupposes (EQA-8 R5/R6). */
      assessesConcepts?: string[];
    }
  | {
      /**
       * TASK-LEARNING-06 (DD-122 / TB-KanaCard — Issue #94, add-only): one kana
       * glyph presentation card. Purely receptive — the micro-retrieval that
       * follows a 2–3 card packet is a normal `exercise` block (packet rule,
       * LEARNING_SEQUENCE_POLICY §۱-۲), so this block carries NO answer material.
       *
       * Fields come from the KanaItem registry by `kanaId`; only display policy
       * lives here (romaji fading is unit-scoped data — CONTENT-107).
       */
      kind: 'kana-card';
      id: string;
      /** Registry key (kana-items registry: 'hira-a', 'kata-a', …). */
      kanaId: string;
      /** Show the romaji on the card (H1–H6 full · H7–H15 after-answer is exercised via packets · K off). */
      showRomaji: boolean;
      /** Explicitly confusable pair(s) surfaced on the card (discrimination aid — S-K4). */
      confusableNoteFa?: string;
    }
  | { kind: 'exercise'; id: string; exerciseIds: string[] }
  | {
      /**
       * TASK-LEARNING-14 (slide-by-slide teaching — prerequisites slide):
       * reactivates required prior knowledge (retrieval, not re-teaching) and/or
       * gives a FIRST LOOK at glyphs this lesson needs visually (e.g. the big
       * やゆよ forms before the small-kana rule). Purely receptive + playable;
       * never scored, never a walk gate. Glyphs first SEEN here must be declared
       * on Station.introducesGlyphs so the GLYPH-BUDGET gate stays honest.
       */
      kind: 'rule-prereq';
      id: string;
      titleFa: string;
      items: {
        /** A single glyph (registry kana) OR a real word (reading vessel). */
        glyph?: string;
        word?: string;
        readingFa: string;
        noteFa?: string;
        /** True when this item is a FIRST LOOK (not previously taught) — honest badge. */
        firstLook?: boolean;
      }[];
    }
  | {
      /**
       * TASK-LEARNING-14 (slide-by-slide teaching — contrast slide): the minimal
       * pair (or mark pair) side by side, each playable, with mora beat dots and
       * the rule-bearing part highlighted. "Incorrect" forms carry an honest
       * non-word label in `fa`. Optional unscored micro-question.
       */
      kind: 'rule-contrast';
      id: string;
      titleFa?: string;
      a: ContrastWord;
      b: ContrastWord;
      ask?: MicroAsk;
    }
  | {
      /**
       * TASK-LEARNING-14 (slide-by-slide teaching — ONE-concept slide): the
       * decomposed rule-card. `notice` shows the rule at work in a word (worked
       * example); `explain` names the concept in Persian. bodyFa ≤ ~3 sentences;
       * optional mini table (≤3 rows) and optional predict micro-question
       * (guess BEFORE the full explanation — pretesting effect, unscored).
       */
      kind: 'rule-step';
      id: string;
      role: 'notice' | 'explain';
      titleFa?: string;
      bodyFa: string;
      word?: { ja: string; readingFa: string; fa: string; highlight: string[]; beats?: number };
      miniTable?: { headers: string[]; rows: string[][]; dir?: 'ltr' | 'rtl' };
      ask?: MicroAsk;
    }
  | {
      /**
       * TASK-LEARNING-07 (DD-111 / TB-WriteCanvas — owner-ordered capability):
       * handwriting practice block — REAL drawing with correctness evaluation
       * (modes: guided stroke animation / trace over the guide / free recall).
       * Practice-layer only: NEVER a mastery gate (DD-106 «هرگز گیت پیشرفت»).
       * Char-agnostic: kana glyphs today, kanji for future chapters — the engine
       * reports `data_missing` honestly when a character has no stroke data.
       */
      kind: 'writing-practice';
      id: string;
      /** Characters to practice, in order (curated per station — small sets). */
      characters: string[];
      /** First mode the panel opens in (guided for new glyphs, free for review). */
      initialMode: 'guided' | 'trace' | 'free';
      /** Similar-pair discrimination focus (e.g. さ/き, シ/ツ) — rendered as a compare panel. */
      focusPairs?: [string, string][];
      /** Persian instructions shown above the canvas. */
      instructionsFa?: string;
    }
  | {
      /** Character scene — INTEGRATE communicative task (C5) and light reactions (C6). */
      kind: 'character-scene';
      id: string;
      steps: { speaker: string; ja: string; reading: string; fa: string; userReply?: UserReplySpec }[];
    }
  | {
      /** Three-listener listening task (station-design §۵). */
      kind: 'listening-task';
      id: string;
      taskId: string;
      /** B2 §D1 — optional authored intro copy (station-honest). Falls back
       * to the global listeningTask strings when absent. */
      titleFa?: string;
      bodyFa?: string;
    }
  | {
      /**
       * Part-2 د/ط — a REAL-WORLD reading artifact (the café menu, the
       * signboard, the friend's postcard) rendered as ONE board: panels of
       * Japanese items with optional Persian glosses. Purely receptive — the
       * exercises after it read FROM it. `showGloss` decides the honest
       * treatment: glossed (the bilingual-tourist-menu clue — m2) or bare
       * (the decode challenge of taught words — m1).
       *
       * LESSON-UX P2 #200 — the reading sheet's ONE goal is «بتوانی بخوانی»:
       * every item carries its Persian transliteration (`readingFa`) revealed
       * ON TAP (the decode-then-verify loop), its own committed audio, and —
       * where showGloss — the bilingual gloss from the start. Nothing written
       * on the board is silent or unverifiable any more.
       */
      kind: 'realworld-board';
      id: string;
      titleFa: string;
      captionFa?: string;
      showGloss: boolean;
      panels: {
        titleFa: string;
        /** Japanese line under the panel title (a menu heading, a postcard line). */
        leadJa?: string;
        items: {
          ja: string;
          /** Persian transliteration per the ONE standard (translit-standard.ts)
           * — hidden until the learner taps the word, then shown beside it. */
          readingFa?: string;
          /** Persian gloss (bilingual-menu style) — only rendered when showGloss. */
          glossFa?: string;
          /** The small right-hand detail of a real board (price, 〜あります). */
          sideJa?: string;
        }[];
      }[];
    }
  | {
      /**
       * LESSON-UX P2 #200 — «کارت‌های واژهٔ تو»: the closing word wall of the
       * reading-sheet stations. Every decodable word the learner just read
       * becomes a WORD they own: shape + Persian reading + meaning + its own
       * committed audio (the AUDIO-UNIT per-word contract — never a dialogue
       * cut). Purely receptive display; the words were already decoded and
       * exercised on the board/blocks before it.
       */
      kind: 'word-wall';
      id: string;
      titleFa: string;
      bodyFa: string;
      /** One line under the wall explaining the card anatomy (reading/meaning/audio). */
      hintFa?: string;
      words: {
        ja: string;
        /** Persian transliteration per the ONE standard (translit-standard.ts). */
        readingFa: string;
        meaningFa: string;
      }[];
    }
  | {
      /**
       * Part-2 ز — the OPTIONAL drill's mode picker. The learner CHOOSES the
       * drill face (hiragana / katakana / two-script / difficult pairs) and the
       * walk POINTER jumps to that pool's exercise block — the same pointer-only
       * semantics as the F4 return (no progress granted, no completion skipped:
       * finishing still walks the wrap-up and ≥1 graded answer is required).
       * «پایان تمرین» jumps to the wrap-up so ONE chosen pool can honestly
       * finish the optional station; every unchosen pool stays available.
       */
      kind: 'drill-menu';
      id: string;
      titleFa: string;
      bodyFa: string;
      options: {
        id: string;
        labelFa: string;
        bodyFa: string;
        /** The exercise block (pool) this mode jumps the walk to. */
        targetBlockId: string;
      }[];
      finishLabelFa: string;
      /** The wrap-up block the finish action jumps to. */
      finishTargetBlockId: string;
    }
  | {
      /**
       * Part-2 و — the k13 NAME-KATAKANA experience. The ACCEPTED answer is
       * computed at RUNTIME from the learner's own input by the pure local
       * engine (kana-name.ts) — no stored key exists, nothing to strip (the
       * transport passes the block whole). The block gates the walk forward
       * like writing-practice (a required interaction, practice-layer only —
       * NEVER a mastery gate, DD-106).
       */
      kind: 'name-katakana';
      id: string;
      titleFa: string;
      /** Why the Latin/Finglish input gives the better suggestion (the honest pedagogy). */
      bodyFa: string;
      /** Extra distractor cards in the tray (on top of the required morae). */
      extrasCount: number;
    }
  | { kind: 'wrap-up'; id: string; titleFa: string; itemsFa: string[]; fsrsNoteFa?: string };

/* ------------------------------------------------------------------ rule slides (TASK-LEARNING-14) */

/** One side of a rule-contrast slide (TL-14 — the live minimal-pair comparison). */
export interface ContrastWord {
  ja: string;
  readingFa: string;
  fa: string;
  /** Substrings of `ja` to visually emphasize (the rule-bearing part). */
  highlight: string[];
  /** Mora count for the beat-dot visualization (the visual analog of duration). */
  beats: number;
}

/**
 * Unscored micro-question on a rule slide (TL-14 — pretesting / noticing).
 * Graded server-side exactly like dialogue-player.prediction: the reveal is
 * educational in BOTH outcomes and NEVER reaches the client up front (SKL-013).
 */
export interface MicroAsk {
  questionFa: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  revealFa: string;
}

/* ------------------------------------------------------------------ rule slides (TASK-LEARNING-14) */

/** One side of a rule-contrast slide (TL-14 — the live minimal-pair comparison). */
export interface ContrastWord {
  ja: string;
  readingFa: string;
  fa: string;
  /** Substrings of `ja` to visually emphasize (the rule-bearing part). */
  highlight: string[];
  /** Mora count for the beat-dot visualization (the visual analog of duration). */
  beats: number;
}

/**
 * Unscored micro-question on a rule slide (TL-14 — pretesting / noticing).
 * Graded server-side exactly like dialogue-player.prediction: the reveal is
 * educational in BOTH outcomes and NEVER reaches the client up front (SKL-013).
 */
export interface MicroAsk {
  questionFa: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  revealFa: string;
}

/** The INTEGRATE user reply spec (semi-free: template build / choice — L2 no-IME pattern). */
export interface UserReplySpec {
  kind: 'template-build' | 'choice';
  promptFa: string;
  /** template-build: chips + accepted orders (name slot is free text). */
  chips?: { id: string; ja: string }[];
  acceptedOrders?: string[][];
  /** Name slot: one chip marked as the free-text name position. */
  nameSlotChipId?: string;
  /** choice: options + correct id. */
  options?: { id: string; label: string }[];
  correctOptionId?: string;
}

/* ------------------------------------------------------------------ stations & chapter */

export const STATION_TYPES = [
  'anchor',
  'vocab',
  'grammar',
  'structure',
  'expression',
  'listen',
  'practice',
  'integrate',
  'mastery',
  'review',
  'deepdive',
  /** TASK-LEARNING-06 (DD-117/122 — Issue #94): kana-teaching station (row/rule unit of chapter 01). */
  'kana',
  /** KANJI-TWO-PHASE §۲ (2026-11-22): the DEDICATED kanji-teaching station —
   *  the only station type whose deck may carry kanji-card blocks. One or more
   *  per chapter as content needs (no fixed artificial count). */
  'kanji',
  /** IDIOM-REVIEW (2026-12-19): the DEDICATED idiom-teaching station — the
   *  only station type whose deck may carry idiom-card blocks. */
  'idiom',
] as const;
export type StationType = (typeof STATION_TYPES)[number];

/** Completion criterion (station 15-field spec #12). */
export type CompletionCriteria =
  { kind: 'viewed' } | { kind: 'task_completed' } | { kind: 'exercise_threshold'; threshold: number };

/** One station (≡ lesson) of a chapter's island journey. */
export interface Station {
  /** Stable slug: stn-<unit>-<nn>-<type>. */
  slug: string;
  type: StationType;
  titleFa: string;
  /** One-line objective shown on the island map node. */
  objectiveFa: string;
  /** Main path (core) or optional off-path branch (island §۷). */
  core: boolean;
  /** Walk order inside the chapter (topological per O1..O5 — authored data, validated). */
  order: number;
  /** Prerequisite station slugs (empty = entry). */
  prerequisites: string[];
  /** Source dialogue lines (CONTENT-080 — empty only for pure-new-context stations). */
  lineRefs: string[];
  objectiveCode: string;
  /**
   * TASK-LEARNING-04 (EQA-1/EQA-5): concepts taught here BEYOND the machine-derivable
   * ones (vocab-card→wordId, expression-card→expressionId, grammar clusters anchored
   * by lineRefs). Use it to register e.g. listening sub-skills
   * (「listen-final-intonation」) so exercise references resolve.
   */
  teachesConcepts?: string[];
  estMinutes: number;
  estLoad: 'light' | 'medium' | 'heavy';
  completion: CompletionCriteria;
  /** Optional station mastery criterion (feeds FSRS/Test-Out — data for M2). */
  mastery?: { threshold: number };
  /**
   * TASK-LEARNING-14 (GLYPH-BUDGET gate): glyphs this station shows for the
   * FIRST time (e.g. H6's first look at the big やゆよ forms inside its rule
   * deck). They are legal inside THIS station's blocks from this point on —
   * everything else must come from previously taught glyphs. Required (even
   * as []) on stations that carry rule-* blocks.
   */
  introducesGlyphs?: string[];
  /** The teaching blocks rendered in order — the lesson engine walks this array. */
  blocks: TeachingBlock[];
  /** FSRS wave-1 cards enrolled by completing this station (engine = M2). */
  fsrsItems: string[];
}

/** The mastery gate bank (M1..M5, ≥2 switches per measure — QUESTION §۵-۲). */
export interface MasteryBank {
  /** Measures with their weight (sum = 1 — dialogue-mastery-model §۱). */
  weights: Record<'M1' | 'M2' | 'M3' | 'M4' | 'M5', number>;
  /** Weakness-measure → station slugs (DD-048 point-return — arrays so a measure
   *  probing two stations (e.g. M3: は + ですか) can return to both). */
  weakPointMap: Record<string, string[]>;
  /**
   * TASK-LEARNING-06 (DD-120): chapter-specific Persian labels for the M1..M5
   * slots — e.g. the kana gate maps M1..M5 onto M-K1..M-K5 (recognition/recall/
   * decoding/discrimination/typing) on the SAME shared scoring engine (a parallel
   * gate system is forbidden — DD-117). Absent → the default measure labels are used.
   */
  measureLabelsFa?: Partial<Record<'M1' | 'M2' | 'M3' | 'M4' | 'M5', string>>;
}

/** One chapter (≡ unit) — the complete vertical-slice unit. */
export interface Chapter {
  slug: string;
  levelCode: string;
  titleFa: string;
  canDoFa: string;
  summaryFa: string;
  /** Anchor dialogue slug (1:1 — double anchor forbidden, DD-090). */
  dialogueSlug: string;
  orderInLevel: number;
  estMinutes: number;
  estLoad: 'light' | 'medium' | 'heavy';
  bandArc?: string;
  /** Scene card copy shown before the anchor dialogue. */
  sceneFa: string;
  words: VocabItem[];
  grammar: GrammarCluster[];
  expressions: ExpressionItem[];
  /** IDIOM-REVIEW (2026-12-19): the chapter's idiom targets — absent/empty =
   *  a chapter that teaches no idioms (all existing chapters). */
  idioms?: IdiomItem[];
  /**
   * KANJI-TWO-PHASE §۲ (2026-11-22, add-only): the chapter's kanji TEACHING
   *  targets — the kanji whose dedicated kanji stations exist in this
   *  chapter. Absent/empty = a chapter that teaches no kanji (all existing
   *  chapters — recognition rides inside taught words under R4 word-coverage).
   *  Entries reference the N5 reference registry; they never duplicate its facts.
   */
  kanji?: KanjiItem[];
  stations: Station[];
  /** All exercises (practice + mastery pools) keyed by id. */
  exercises: Record<string, Exercise>;
  mastery: MasteryBank;
  /**
   * TASK-LEARNING-06 (T-79 — DD-123, add-only): story/island sub-units inside the
   * chapter (Ch02 = two story units; Ch01 = four kana islands). Purely a grouping
   * of station slugs for the two-level journey map and per-unit checkpoints —
   * walk order and prereqs stay station-scoped data (unchanged engine).
   * Absent → the chapter renders as a single flat journey (all existing chapters).
   */
  units?: ChapterUnit[];
  /**
   * TASK-LEARNING-06 (DD-117/120 — OQ-053): a chapter that stays LOCKED until the
   * prerequisite chapter reaches `understood` (the kana gate G1 unlocks Ch02).
   * Soft lock: enforced at the journey/page layer, never destroys stored progress.
   */
  prerequisiteChapterSlug?: string;
  /**
   * HANASO-PEDAGOGICAL-STANDARD v1.0.0 — the version of the pedagogical standard
   * this chapter was designed and validated against. Required for every L2+
   * chapter (the L1 kana chapters predate the standard and are exempt).
   */
  pedagogicalStandard?: { id: string; version: string };
}

/** A story/island sub-unit of a chapter (T-79 — grouping only, never a walk gate). */
export interface ChapterUnit {
  slug: string;
  titleFa: string;
  /** Short Persian subtitle (e.g. «نوبت‌های ۱–۸» / island promise). */
  summaryFa?: string;
  /** Station slugs belonging to this unit, in walk order (subset of chapter.stations). */
  stationSlugs: string[];
}

/* ------------------------------------------------------------------ kana (TASK-LEARNING-06 — DD-122) */

/** Persian mnemonic for one kana glyph — HONEST review status is part of the data. */
export interface KanaMnemonic {
  /** The shape/sound hook in a few words (e.g. «A لاتین با یک پیچ»). */
  coreImageFa: string;
  /** The full Persian memory story (≤ ~220 chars — rubric R1). */
  storyFa: string;
  /** Honesty label rendered with the story («داستانِ یادسپار» — never presented as fact). */
  honestLabelFa: string;
  /** Glyph(s) this story explicitly contrasts with (discrimination aid). */
  pairGlyphs?: string[];
  /** Katakana mirror: the hiragana glyph this katakana card mirrors (transfer schema). */
  mirrorOf?: string;
  /**
   * Review status (OQ-051): 'draft' = pilot_draft, human review PENDING — the UI
   * must surface the pending-review badge; 'approved' only after human review.
   */
  status: 'draft' | 'approved';
}

/** One kana glyph of the L1 kana foundation (registry mirror of KanjiItem — DD-122). */
export interface KanaItem {
  /** Registry key: 'hira-a' | 'kata-a' | … (stable content id). */
  kanaId: string;
  glyph: string;
  script: 'hira' | 'kata';
  /** Gojūon row ('a-row', 'ka-row', …) — packet schema data. */
  row: string;
  /** HANASO-standard romaji (double-vowel style — R1-03). */
  romaji: string;
  /** Persian note on the romaji where the mapping is not 1:1 (e.g. を/he-row exceptions). */
  romajiNoteFa?: string;
  /** A real decodable word this glyph unlocks first (reading vessel — DD-119: words are NOT L1 cards). */
  hostWord?: { word: string; meaningFa: string };
  /** Documented confusable glyph(s) (S-K4 discrimination data — CONTENT-104). */
  confusableWith?: string[];
  /** Persian mnemonic (may be absent — the card renders without it; status preserved). */
  mnemonic?: KanaMnemonic;
  /** DD-119 kn- card id (data-only; FSRS engine = future task, not integrated). */
  fsrsCardId?: string;
  /** Unit that introduces this glyph (e.g. 'H1'). */
  introducedInUnit: string;
}

/* ------------------------------------------------------------------ kanji (KANJI-TWO-PHASE §۱/§۲ — 2026-11-22) */

/**
 * One N5 reference kanji — the STRUCTURAL FACT record (readings, strokes,
 * grade, frequency) of the single canonical home `curriculum/kanji/n5-reference`
 * (generated from KANJIDIC2 + KanjiVG; see KANJI_N5_SOURCE there). This type is
 * the public shape of that data for the rest of the engine.
 */
export interface KanjiReferenceEntry {
  /** Registry key: 'kj-65e5' (stable ASCII content id = 'kj-' + lowercase UCS hex). */
  kanjiId: string;
  /** The standard character. */
  literal: string;
  /** Unicode codepoint, lowercase hex (matches KanjiVG file naming). */
  ucs: string;
  /** ON readings (katakana) — source verbatim (KANJIDIC2). */
  on: string[];
  /** KUN readings (hiragana, source punctuation preserved). */
  kun: string[];
  /** English meanings — source verbatim (trimmed). */
  meaningsEn: string[];
  /** Persian gloss — HANASO-original composition (reviewable, never «official»). */
  meaningFa: string;
  /** Stroke count (validated: KANJIDIC2 == KanjiVG stroke files). */
  strokeCount: number;
  /** Kyōiku grade (school grade; null = not in the education set). */
  grade: number | null;
  /** Newspaper frequency rank (0 = unranked). */
  freq: number;
}

/**
 * The CHAPTER-LEVEL kanji teaching target — the authoring link between the N5
 * reference and this chapter's dedicated kanji stations. Mirrors VocabItem's
 * role for words: it DECLARES that this chapter teaches this kanji (in a
 * kanji-type station), and names the anchor words the kanji rides inside.
 * Facts live in the reference; teaching position lives in the registry.
 */
export interface KanjiItem {
  /** N5 reference registry key ('kj-65e5' — joins KanjiReferenceEntry 1:1). */
  kanjiId: string;
  /** FSRS wave-1 card ids: kj-rec-<kanjiId> (recognition) and kj-wri-<kanjiId>
   *  (writing/recall — kanji review is NOT vocab review; distinct cards). The
   *  kanji ENGINE (kanji-srs) owns the kanji's ONE review card keyed by
   *  kanjiId itself; these legacy ids remain the carry/dedupe keys for the
   *  retired legacy pair (the grammar `gr` precedent). */
  fsrs: { rec: string; wri: string };
  /** Word ids of this chapter carrying the kanji — the anchor words (D-0006:
   *  readings taught only inside anchor words; each must be a REGISTERED word
   *  TAUGHT before the kanji station — EQA-12). */
  anchorWordIds: string[];
  /**
   * THE THREE-FACET TEACHING + REVIEW DOSSIER (KANJI-REVIEW 2026-12-18 —
   * «سیستم آموزش و مرور تطبیقی کانجی»). The structured content BOTH the
   * dedicated teaching station AND the three review facets serve from —
   * the GrammarCluster dossier precedent: every field is authorable per
   * kanji, and `conceptFa` is MANDATORY on every shipped chapter kanji
   * (EQA-12 K8 — «نبود آموزش مفهوم کانجی، خطای اعتبارسنجی باشد»).
   */
  /** The kanji's concept: the main meaning + a simple, level-appropriate
   *  explanation of what it MEANS and how it is used semantically. THE
   *  teaching payload of the station and the answer of the meaning facet. */
  conceptFa?: string;
  /** The visual components / important radicals, when they genuinely help
   *  see and remember the shape (e.g. 国 = 囗 the border + 玉 inside). */
  components?: Array<{ part: string; roleFa: string }>;
  /** A short shape-memory hook (mnemonic), when one genuinely helps. */
  mnemonicFa?: string;
  /** The word ids the READING facet serves (EQA-12 K9/K10: registered
   *  taught-before vessel words, ≥2). Defaults to `anchorWordIds`. */
  readingWordIds?: string[];
  /** The word ids the WRITING facet takes its clues from (EQA-12 K9: ≥2
   *  registered taught-before vessel words). Defaults to `anchorWordIds`. */
  writingWordIds?: string[];
  /** The writing facet's semantic hint — identifies the TARGET kanji
   *  without showing it (EQA-12 K11: must never contain the kanji literal
   *  nor its readings' kanji form). */
  writingHintFa?: string;
}

/**
 * TASK-LEARNING-08 (WP-2/WP-3 — owner feedback A+B): the per-glyph TEACHING layer
 * joined to KanaItem by kanaId (content/kana-teaching.ts). Separately editable per
 * character (mission §4.2); the base registry stays the structural truth (DD-122).
 */
export interface KanaTeaching {
  /** Registry key — joins KanaItem.kanaId 1:1. */
  kanaId: string;
  /** Content id for the pre-generated audio pair public/audio/kana/<ref>.{opus,m4a}. */
  audioRef: string;
  /** Persian approximation of the sound (the card TEACHES the sound — owner feedback A). */
  pronunciationFa: string;
  /** Persian-speaker pitfall/simile (unrounded u, flap r, wo→o, …). */
  pronunciationNoteFa?: string;
  /** One-line writing hint where stroke order/direction genuinely matters. */
  strokeHintFa?: string;
  /** Rewritten mnemonic (owner quality standard — mission §4.1). */
  mnemonic: {
    /** The shape/sound hook in a few words. */
    coreImageFa: string;
    /** The memory story / shape rule (≤ ~220 chars). */
    storyFa: string;
    /** story = mental image; pattern = shape-recognition rule (beats a weak story). */
    style: 'story' | 'pattern';
    /** Honest label rendered with the story (never presented as fact). */
    honestLabelFa: string;
    /** Glyph(s) this story explicitly contrasts with (discrimination aid). */
    pairGlyphs?: string[];
    /** HOW to tell the pair apart (the concrete cue — owner feedback A). */
    pairHintFa?: string;
    /** Katakana mirror: the hiragana glyph this katakana card transfers from. */
    mirrorOf?: string;
    /** Review status (OQ-051): draft = human review PENDING (honest badge in UI). */
    status: 'draft' | 'approved';
  };
}

/* ------------------------------------------------------------------ journey (runtime view) */

/** Derived (never stored) availability — island architecture §۹. */
export type StationAvailability = 'locked' | 'available' | 'in_progress' | 'completed' | 'needs_retry' | 'skipped';

/** Stored station walk state (app.station_progress mirror). */
export interface StationState {
  stationSlug: string;
  status: 'in_progress' | 'completed' | 'needs_retry' | 'skipped';
  bestScore: number | null;
  attemptCount: number;
  /**
   * Resume anchor: last teaching-block id the user reached.
   * HANASO-17 write semantics (both repository twins): `string` → set ·
   * `null` → CLEAR · absent/undefined → PRESERVE the stored value (a plain
   * re-enter must not drop the anchor; only an explicit null or the walk
   * finishing clears it).
   */
  currentBlock?: string | null;
  /**
   * TASK-HANASO-17 (§۸): ISO time of the last MEANINGFUL activity at this
   * station (block advanced / exercise answered / completed / writing practice
   * / first entry) — the clock of the 7-day resume-expiration policy. Absent
   * in a write payload → PRESERVED (a re-enter/refresh must not extend the
   * deadline); absent on a legacy read → treated as `unknown` (fresh — see
   * resume-policy.ts).
   */
  lastActivityAt?: string;
}

/** Stored chapter A→D state (app.chapter_progress mirror). */
export interface ChapterState {
  status: 'started' | 'stations_complete' | 'mastery_attempted' | 'understood' | 'remediate';
  bestWeighted: number | null;
  bestMeasures: Record<string, number | null> | null;
  remediationCount: number;
}

/** One node of the resolved journey (what the island map renders). */
export interface JourneyNode {
  station: Station;
  availability: StationAvailability;
  /** Prereq slugs not yet satisfied (empty when available). */
  blockedBy: string[];
}

/** One resolved sub-unit group (T-79) — a lane/isle of the two-level map. */
export interface JourneyUnitGroup {
  unit: ChapterUnit;
  nodes: JourneyNode[];
  coreCompleted: number;
  coreTotal: number;
}

/** The resolved chapter journey — ORDER COMES FROM DATA (never hardcoded in UI). */
export interface Journey {
  chapter: Chapter;
  level: LevelPolicy;
  nodes: JourneyNode[];
  coreCompleted: number;
  coreTotal: number;
  chapterState: ChapterState | null;
  /** Present only when the chapter declares units[] (T-79) — same nodes, grouped. */
  unitGroups?: JourneyUnitGroup[];
}
