/**
 * HANASO — Lesson Engine compiler (owner-pass 2026-11-19, mission phase 3).
 *
 * Lowers an EngineChapter DRAFT into the EXISTING runtime types
 * (modules/curriculum/types.ts: Chapter/Station/TeachingBlock/Exercise) —
 * the D-0011 contract: no parallel engine, StationRunner stays the only walk
 * runtime. Draft chapters compile as a VALIDATION STEP (proving compilability
 * and shape-compatibility with the shipped runtime); publishing remains an
 * explicit owner action that flips `published` and checks the chapter in.
 *
 * Interaction → runtime mapping (from the gap analysis §۵ mapping table):
 *   select→meaning-select · listen_choose→audio-meaning · complete→cloze ·
 *   order→word-order · build→produce-template · match→match-in-line ·
 *   judge→response-select · spot→gist-select · transform/sort→word-order.
 */
import type {
  Chapter,
  ChapterUnit,
  CompletionCriteria,
  Exercise,
  KanjiItem,
  Station,
  TeachingBlock,
  VocabItem,
  GrammarCluster,
  ExpressionItem,
  IdiomItem,
} from '@/modules/curriculum/types';
import { displayBlank } from '@/modules/curriculum/blank';
import { KANJI_ITEMS_BY_LITERAL, kanjiFsrsCardIds } from '@/modules/curriculum/kanji';
import { ENGINE_CONFIG } from './engine-config';
/* N5-LESSON-02-INTEGRATION 2026-12: the S-3 packet interleaver reuses the EQA's
 * own block classifier — one shared truth for «receptive». */
import { blockIsInteractive } from '../curriculum/eqa/policy';
import type { EngineChapter, EngineStation, EngineStep, ValidatorFinding } from './types';

const INTERACTION_TO_EXERCISE: Record<string, Exercise['type']> = {
  select: 'meaning-select',
  spot: 'gist-select',
  match: 'match-in-line',
  complete: 'cloze',
  // Order/Build: tiles-only = click-to-order (word-order); with extraTiles =
  // distractor chips → produce-template (chips) — QUESTION §۲ semantics.
  order_build: 'word-order',
  transform: 'word-order',
  listen_choose: 'audio-meaning',
  repeat_record: 'audio-meaning',
  sort: 'word-order',
  judge: 'response-select',
};

const DIFFICULTY_BY_STAGE: Record<string, 1 | 2 | 3> = { teach: 1, guided: 2, independent: 3 };

export interface CompileResult {
  chapter: Chapter;
  findings: ValidatorFinding[];
}

/** LEARNER-QA L3-0021: the learner-facing heading of a key-sentence slide. */
const LEARNER_TITLE_FALLBACK = 'جملهٔ کلیدی';

/** One display step → a `scene` block (title/body only — audio rides on the exercise). */
function displayBlock(step: EngineStep, chapter: EngineChapter): TeachingBlock {
  void chapter;
  const card = step.card;
  /* L02-QUALITY-REMEDIATION 2026-12 (the Lesson-01 scene shape): an authored
   * short caption (titleFa) heads the card and the Persian text moves into the
   * body next to its Japanese line — one slide, one job, ≤ 45 words. A card
   * without a title keeps the historical shape (text as the heading). */
  const titled = !!card?.titleFa;
  return {
    kind: 'scene',
    id: `sc-${step.id}`,
    /* LEARNER-QA L3-0021: the goal id (form/build/meaning…) is an AUTHORING code —
     * it must never reach the learner as a slide title. A card with neither a
     * title nor Persian text is the exercise's key sentence shown after the
     * answer; it gets a learner-facing heading. */
    titleFa: titled ? card!.titleFa! : (card?.textFa ?? LEARNER_TITLE_FALLBACK),
    /* LEARNER-QA L3-0041: the authored blank (`__` / `＿`) reaches the learner
     * as the one blank glyph; the raw card text still feeds clozeTokens above. */
    bodyFa: [
      titled ? card!.textFa : null,
      card?.textJa ? displayBlank(card.textJa) : null,
      card?.reading,
      /* LEARNER-QA L3-0022: the authoring meta word is gone; the learner reads
       * the highlighted run as the scene's key phrase. */
      card?.highlight ? `عبارت کلیدی: ${card.highlight}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  } as TeachingBlock;
}

/** One interaction step → an `exercise` block + its runtime Exercise record. */
function compileInteraction(
  chapter: EngineChapter,
  station: EngineStation,
  step: EngineStep,
  orderIndex: number,
  findings: ValidatorFinding[],
): { block: TeachingBlock; exercise: Exercise } {
  const it = step.interaction;
  if (!it) throw new Error(`step ${step.id} has no interaction`);
  const exType = INTERACTION_TO_EXERCISE[it.type] ?? 'meaning-select';
  const exerciseId = `ex-${station.id}-${step.id}`;
  const options = (it.options ?? []).map((o) => ({ id: o.id, label: o.ja ?? o.label }));
  // REBUILD-02: the runtime rule MCQ-THREE is a HARD content gate (validation.ts)
  // — surface it at compile time with the same severity.
  if ((it.type === 'select' || it.type === 'listen_choose' || it.type === 'judge') && options.length !== 3) {
    findings.push({
      rule: 'C-MCQ-THREE',
      severity: 'hard',
      message: `تعامل MCQ دقیقاً ۳ گزینه لازم دارد (قاعدهٔ محصول MCQ-THREE) — الان ${options.length}.`,
      location: `station[${station.id}].${step.id}`,
    });
  }
  /*
   * UX-AUDIT #142 (root B — unanswerable placeholders never compile): an
   * order/transform/sort interaction with NO tiles (the TODO skeleton class —
   * e.g. the raw n5-lesson-02 draft) would compile into an exercise with an
   * empty answer key and an EMPTY F3 reveal — unanswerable content. Hard
   * finding: the draft stays out of the registry, the index and the walk.
   */
  if ((it.type === 'order_build' || it.type === 'transform' || it.type === 'sort') && (it.tiles ?? []).length < 2) {
    findings.push({
      rule: 'C-ORDER-TILES',
      severity: 'hard',
      message: `تعامل چینش دست‌کم ۲ تایل لازم دارد — الان ${(it.tiles ?? []).length} (محتوای پاسخ‌ناپذیر/placeholder).`,
      location: `station[${station.id}].${step.id}`,
    });
  }

  if (it.type === 'order_build' && (it.extraTiles?.length ?? 0) > 0) {
    findings.push({
      rule: 'C-ORDER-EXTRA-TILES',
      severity: 'soft',
      message: `تایل‌های اضافه (${(it.extraTiles ?? []).join('، ')}) برای چینش واژه نادیده گرفته شدند — سینی چینش جایی برای گزینهٔ انحرافی ندارد.`,
      location: `station[${station.id}].${step.id}`,
    });
  }

  const exercise: Exercise = {
    id: exerciseId,
    type: exType,
    targetSkill:
      station.domain === 'vocab'
        ? 'vocab'
        : station.domain === 'grammar'
          ? 'grammar'
          : station.domain === 'kana'
            ? 'structure'
            : station.domain === 'idiom'
              ? 'expression'
              : 'listening',
    targetConcept: `${chapter.id}:${station.id}:${step.goal}`,
    assessesConcepts: [],
    lineRef: step.card?.lineRef,
    difficulty: DIFFICULTY_BY_STAGE[step.stage] ?? 1,
    promptFa: it.promptFa,
    promptJa: step.card?.textJa,
    promptJaReading: step.card?.reading,
    audioLineRef: step.card?.audioRef ?? step.card?.lineRef,
    options: options.length > 0 ? options : undefined,
    correctOptionId: typeof it.correct === 'string' ? it.correct : undefined,
    clozeTokens:
      it.type === 'complete' && step.card?.textJa
        ? /* LEARNER-QA L3-0041: a token carrying `__` (historical law) or made only
             of `＿` is the blank; the display layer draws it as one glyph. */
          step.card.textJa.split(/\s+/).map((t) => (t.includes('__') || /^[＿_]+$/.test(t) ? null : t))
        : undefined,
    chunks:
      it.type === 'order_build' || it.type === 'transform' || it.type === 'sort'
        ? (it.tiles ?? []).map((t, i) => ({ id: `t${i}`, ja: t }))
        : undefined,
    correctOrder:
      it.type === 'order_build' || it.type === 'transform' || it.type === 'sort'
        ? (it.tiles ?? []).map((_t, i) => `t${i}`)
        : undefined,
    /* LEARNER-QA L3-0028: an order_build lowers onto ONE interaction — the
     * word-order tray (chunks + correctOrder). The extra tiles used to be
     * lowered a second time as produce-template chips, and the session rendered
     * BOTH trays for one exercise (two answer areas, only one graded). The
     * word-order tray has no distractor slot yet, so the extra tiles are
     * reported (soft finding below) instead of becoming a dead second tray. */
    chips: undefined,
    acceptedChipOrder: undefined,
    distractorRationaleFa: it.distractorReasons,
    feedback: {
      /*
       * UX-AUDIT #139 (root D — the ladder is the WRONG-path ladder): f1/f2
       * are the pre-reveal beats — they take the HINTS/wrong-path copy. The
       * SUCCESS message (feedbackCorrectFa — which naturally contains the
       * answer) may only surface at F3, the reveal level. Previously f1Fa
       * carried feedbackCorrectFa verbatim: every draft exercise leaked its
       * answer on the FIRST wrong attempt.
       */
      f1Fa: it.hints?.[0] ?? it.feedbackWrongFa ?? 'با یادآور محتوایی یک بار دیگر تلاش کن.',
      /* N5-LESSON-02-INTEGRATION 2026-12 (the W-E5 ladder law): the authored
       * feedbackWrong2Fa is f2's fallback — feedbackWrongFa alone duplicated
       * the f1 rung verbatim on every hint-less exercise (independent steps
       * cannot carry hints at all, so they need the second authored rung). */
      f2HintFa: it.hints?.[1] ?? it.feedbackWrong2Fa ?? it.feedbackWrongFa ?? 'یک بار دیگر با یادآور محتوایی تلاش کن.',
      f3ExplainFa: it.hints?.[2] ?? it.feedbackCorrectFa ?? it.feedbackWrongFa ?? 'پاسخ با مثال حل‌شده نمایش می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: undefined,
  };
  return { block: { kind: 'exercise', id: `blk-ex-${step.id}`, exerciseIds: [exerciseId] } as TeachingBlock, exercise };
}

/** Compile one station (steps → blocks + exercises). */
function compileStation(
  chapter: EngineChapter,
  dialogueSlug: string,
  station: EngineStation,
  order: number,
  findings: ValidatorFinding[],
): { station: Station; exercises: Exercise[] } {
  const blocks: TeachingBlock[] = [];
  const exercises: Exercise[] = [];
  const lineRefs = new Set<string>();

  if (station.intro) {
    /*
     * UX-AUDIT #142 (root B — the internal-id leak): the conversation link is
     * a STRUCTURED field, never baked into learner-facing copy. The station
     * runner resolves it against the chapter's own dialogue and renders the
     * linked line as CONTENT (speaker + text + translation + audio); an
     * unresolvable ref renders nothing. The old bodyFa literally printed
     * «اتصال به مکالمه: s-first-meeting-01-l1» — a registry id, to a beginner.
     */
    /* N5-LESSON-02-INTEGRATION 2026-12 (the anchor-intro-law slot): the intro's
     * authored copy lowers to the scene BODY — the LESSON-UX PART1 law reads the
     * first slide's bodyFa («کاملاً طبیعی است که… پایان این فصل…»), and the body is
     * the learner-facing copy slot (the heading stays empty — the body is the
     * whole slide, the fm01 hand-authored anchor pattern). */
    blocks.push({
      kind: 'scene',
      id: `sc-intro-${station.id}`,
      titleFa: '',
      bodyFa: station.intro.textFa,
      conversationRef: station.intro.conversationRef,
    } as TeachingBlock);
  }

  /*
   * N5-LESSON-02-INTEGRATION 2026-12 (the §٧ card order — EQA-8): the declared
   * target cards (vocab / expression / kanji) lower at the FRONT of the deck,
   * right after the intro — the fm01 proven order: teaching cards first, then
   * the step interactions. Riding them at the deck's end made every exercise
   * that quoted its own station's words an EQA-8 «used before taught» finding
   * (the registry dates firstTaught at the vocab-card block's position).
   */
  const targetCards: TeachingBlock[] = [];
  station.steps.forEach((step) => {
    if (step.card?.lineRef) lineRefs.add(step.card.lineRef);
    // REBUILD-02: the listening flow's predict/verify steps lower to the
    // EXISTING dialogue-player block (its prediction spec + transcript reveal)
    // instead of a passive scene — keeps PASSIVE-RUN honest on anchor decks.
    if (step.interaction && step.goal === 'predict') {
      const it = step.interaction;
      blocks.push({
        kind: 'dialogue-player',
        id: `dp-${step.id}`,
        focusLineRefs: step.card?.focusLineRefs ?? (step.card?.lineRef ? [step.card.lineRef] : []),
        prediction: {
          questionFa: it.promptFa,
          options: (it.options ?? []).map((o) => ({ id: o.id, label: o.ja ?? o.label })),
          correctOptionId: typeof it.correct === 'string' ? it.correct : undefined,
          revealFa: it.feedbackWrongFa ?? 'پس از شنیدن مقایسه کن.',
        },
      } as TeachingBlock);
      return;
    }
    if (!step.interaction && step.goal === 'verify') {
      blocks.push({
        kind: 'dialogue-player',
        id: `dp-${step.id}`,
        /* N5-LESSON-02-INTEGRATION 2026-12: the authored multi-line focus set
         *  lowers verbatim (an anchor scene encounter); a single lineRef keeps
         * the historical one-line behavior. */
        focusLineRefs: step.card?.focusLineRefs ?? (step.card?.lineRef ? [step.card.lineRef] : []),
        lineTeaching: (step.card?.focusLineRefs ?? []).length > 0 || !!step.card?.lineRef,
      } as TeachingBlock);
      return;
    }
    if (step.interaction) {
      const { block, exercise } = compileInteraction(chapter, station, step, order, findings);
      blocks.push(block);
      exercises.push(exercise);
      if (step.card?.textFa || step.card?.textJa) blocks.push(displayBlock(step, chapter));
      /* L02-QUALITY-REMEDIATION 2026-12: a graded step may close the station —
       * its wrap-up (and a ladder attached to it) lowers AFTER the exercise. */
      if (step.card?.examples?.length)
        blocks.push({
          kind: 'example-set',
          id: `ex-${step.id}`,
          examples: step.card.examples.map((e, i) => ({
            id: `${step.id}-e${i}`,
            role: e.role,
            ja: e.ja,
            reading: e.reading ?? e.ja,
            fa: e.fa,
          })),
        } as TeachingBlock);
      if (step.card?.wrapUp)
        blocks.push({ kind: 'wrap-up', id: `wrap-${step.id}`, ...step.card.wrapUp } as TeachingBlock);
    } else if (step.card?.writingPractice?.length) {
      /* LEARNER-QA L3-0037: an authored writing step lowers onto the runtime's
       * shared writing-practice block (the Lesson-01 kanji experience: guided
       * strokes → writing from memory) instead of a text-only slide. */
      blocks.push({
        kind: 'writing-practice',
        id: `wp-${step.id}`,
        characters: step.card.writingPractice,
        initialMode: 'guided',
        instructionsFa: step.card.textFa,
      } as TeachingBlock);
    } else if (step.card?.wrapUp && !step.card?.textFa && !step.card?.textJa && !step.card?.examples) {
      /* L02-QUALITY-REMEDIATION 2026-12: a station-closing display step that
       * carries only a wrap-up lowers onto the runtime wrap-up block (the
       * Lesson-01 ending) — never as a scene whose title is a paragraph. */
      blocks.push({ kind: 'wrap-up', id: `wrap-${step.id}`, ...step.card.wrapUp } as TeachingBlock);
    } else {
      /* N5-LESSON-02-INTEGRATION 2026-12 (the C-type-structure contract): a
       * teaching display of a GRAMMAR/READING-domain station lowers onto the
       * runtime's rule-card block (the type's required teaching shape); vocab
       * and anchor displays stay plain scene blocks. TRANSFER-domain displays
       * carrying a real pattern line (textJa — the booklet's worked model)
       * lower the same way: the transfer station type compiles to 'structure',
       * whose required block IS the rule-card; a pattern-less transfer display
       * (a plain situational framing) stays a scene. */
      if (
        station.domain === 'grammar' ||
        station.domain === 'reading' ||
        (station.domain === 'transfer' && step.card?.textJa)
      ) {
        const card = step.card;
        /* a card that carries ONLY the example ladder / the wrap-up lowers no
         * rule-card (nothing to state as a rule — the goal id would otherwise
         * leak into patternJa). */
        if (card?.textJa || card?.textFa || card?.reading || card?.structure) {
          blocks.push({
            kind: 'rule-card',
            id: `rc-${step.id}`,
            /* LEARNER-QA L3-0045: the goal id is an AUTHORING code — it must never
               reach the learner as the pattern line («words» headed two Lesson-2
               prose cards on production). A card without a pattern is prose. */
            patternJa: displayBlank(card?.textJa ?? card?.reading ?? ''),
            /* L02-QUALITY-REMEDIATION 2026-12: an authored short title wins; the
             * historical fallback (the body's first 80 chars) stays for cards
             * authored before the fm01 shape. */
            titleFa: card?.titleFa ?? card?.textFa?.slice(0, 80) ?? LEARNER_TITLE_FALLBACK,
            /* The fm01-shaped card (structure table present) keeps the Persian
             * body clean — the pattern is the patternJa line and the slots are
             * the table; only a real reading is appended. Legacy cards keep the
             * historical text+pattern+reading body. */
            bodyFa: card?.structure
              ? [card.textFa, card.reading && card.reading !== card.textJa ? card.reading : null]
                  .filter(Boolean)
                  .join('\n')
              : [card?.textFa, card?.textJa, card?.reading].filter(Boolean).join('\n'),
            ...(card?.structure ? { structureTable: card.structure } : {}),
          } as TeachingBlock);
        }
        /* the fading example ladder (anchor → near → varied → faded), lowered
         * onto the runtime block Lesson 01 renders — never a second copy of
         * the rule text. */
        if (card?.examples?.length)
          blocks.push({
            kind: 'example-set',
            id: `ex-${step.id}`,
            examples: card.examples.map((e, i) => ({
              id: `${step.id}-e${i}`,
              role: e.role,
              ja: e.ja,
              reading: e.reading ?? e.ja,
              fa: e.fa,
            })),
          } as TeachingBlock);
        /* the station's honest wrap-up (one pattern, the load-bearing notes) */
        if (card?.wrapUp) blocks.push({ kind: 'wrap-up', id: `wrap-${step.id}`, ...card.wrapUp } as TeachingBlock);
      } else {
        blocks.push(displayBlock(step, chapter));
      }
    }
  });

  /*
   * §٧ (the same law for words): a domain-'vocab' station lowers its declared
   * vocabulary into the vocab-card blocks — the registry's teaching truth.
   */
  if (station.domain === 'vocab') {
    for (const wid of station.vocabTargetIds ?? []) {
      const word = chapter.vocabulary.find((v) => v.id === wid);
      if (!word) {
        findings.push({
          rule: 'C-VOCAB-TARGET',
          severity: 'hard',
          message: `ایستگاه ${station.id} واژهٔ «${wid}» را اعلام کرده اما چنین واژه‌ای در واژگان درفت ${chapter.id} نیست (§٧).`,
          location: `stations[${station.id}].vocabTargetIds`,
        });
        continue;
      }
      targetCards.push({ kind: 'vocab-card', id: `wcard-${word.id}`, wordId: word.id } as TeachingBlock);
    }
  }

  /*
   * N5-LESSON-02-INTEGRATION 2026-12 (the expression counterpart of §٧): the
   * station's declared expressions lower into the expression-card blocks —
   * the registry's teaching truth + the chrk-* enrollment home. Mirrors the
   * vocab-target law exactly (a declared id that is not in the draft's
   * expressions list is a HARD finding, never a silent skip).
   */
  for (const eid of station.expressionTargetIds ?? []) {
    const expression = chapter.expressions.find((e) => e.id === eid);
    if (!expression) {
      findings.push({
        rule: 'C-EXPRESSION-TARGET',
        severity: 'hard',
        message: `ایستگاه ${station.id} عبارت «${eid}» را اعلام کرده اما چنین عبارتی در expressions درفت ${chapter.id} نیست.`,
        location: `stations[${station.id}].expressionTargetIds`,
      });
      continue;
    }
    targetCards.push({
      kind: 'expression-card',
      id: `ecard-${expression.id}`,
      expressionId: expression.id,
    } as TeachingBlock);
  }

  /*
   * KANJI-REVIEW 2026-12-18 §٧: the kanji station's OWN target lowers into
   * the dedicated kanji-card block — GENERATED by the engine (the anchor
   * vessels resolve from the draft's declared vocabulary), never hand-built
   * per chapter. K12: one kanji per station; the station's objectiveCode IS
   * the kanji id (the independent, assessable objective).
   */
  let kanjiObjectiveCode: string | null = null;
  let idiomObjectiveCode: string | null = null;
  if (station.domain === 'idiom') {
    for (const targetId of station.idiomTargetIds ?? []) {
      const i = chapter.idioms.find((x) => x.id === targetId);
      if (!i) {
        findings.push({
          rule: 'C-IDIOM-TARGET',
          severity: 'hard',
          message: `ایستگاه ${station.id} اصطلاح «${targetId}» را اعلام کرده اما چنین اصطلاحی در درفت ${chapter.id} نیست (§٧).`,
          location: `stations[${station.id}].idiomTargetIds`,
        });
        continue;
      }
      targetCards.push({ kind: 'idiom-card', id: `icard-${i.id}`, idiomId: i.id } as TeachingBlock);
      idiomObjectiveCode = i.id;
    }
  }
  if (station.domain === 'kanji') {
    for (const targetId of station.kanjiTargetIds ?? []) {
      const k = chapter.kanji.find((x) => x.id === targetId);
      if (!k) {
        findings.push({
          rule: 'C-KANJI-TARGET',
          severity: 'hard',
          message: `ایستگاه ${station.id} هدف کانجی «${targetId}» را اعلام کرده اما چنین کانجی‌ای در درفت ${chapter.id} نیست (§٧).`,
          location: `stations[${station.id}].kanjiTargetIds`,
        });
        continue;
      }
      const ref = KANJI_ITEMS_BY_LITERAL.get(k.character);
      if (!ref) {
        findings.push({
          rule: 'C-KANJI-REFERENCE',
          severity: 'hard',
          message: `کانجی ${k.character} (${k.id}) در مرجع N5 موجود نیست — تدریس کانجی خارج از مرجع ممکن نیست (منبع: KANJIDIC2/KanjiVG — docs/domain/KANJI-N5-REFERENCE.md).`,
          location: `chapter.kanji[${k.id}]`,
        });
        continue;
      }
      const anchorWordIds: string[] = [];
      for (const a of k.anchorWords) {
        const word = chapter.vocabulary.find((v) => v.surface === a.word);
        if (word && !anchorWordIds.includes(word.id)) anchorWordIds.push(word.id);
      }
      targetCards.push({
        kind: 'kanji-card',
        id: `kcard-${k.id}`,
        kanjiId: ref.kanjiId,
        anchorWordIds,
        /* the authored teaching note rides the card verbatim (the concept
         * itself lives on the chapter-level dossier the review serves from) */
        noteFa: k.review?.conceptFa,
      } as TeachingBlock);
      kanjiObjectiveCode = ref.kanjiId;
    }
  }

  /*
   * N5-LESSON-02-INTEGRATION 2026-12 (the S-3 packet law, the kana-chapter
   * pattern + C-first-engage): the target cards ride in PACKETS filled
   * GREEDILY at each d1-exercise anchor — as many cards as fit (≤3 per
   * packet, receptive run capped at 4, expression-card runs capped at 2
   * alongside the explanation cap), so every packet is immediately followed
   * by its simple engagement and the words an exercise's options quote are
   * visible by then. Never «all cards then all quizzes».
   */
  if (targetCards.length > 0) {
    const difficultyById = new Map(exercises.map((e) => [e.id, e.difficulty]));
    const isReceptive = (b: TeachingBlock): boolean => !blockIsInteractive(b);
    const isExplanation = (b: TeachingBlock): boolean =>
      isReceptive(b) && b.kind !== 'vocab-card' && b.kind !== 'kanji-card';
    const out: TeachingBlock[] = [];
    let queue = [...targetCards];
    let run = 0;
    let expRun = 0;
    for (const b of blocks) {
      if (
        b.kind === 'exercise' &&
        (b as { exerciseIds?: string[] }).exerciseIds?.some((id) => (difficultyById.get(id) ?? 0) === 1) &&
        queue.length > 0
      ) {
        /* fill greedily: ≤3 cards per packet, receptive run ≤4, and the
         * expression-card tail of a packet respects the explanation cap 2
         * (vocab/kanji cards are NOT explanation-kind — scenes and
         * expression-cards are). */
        let room = Math.min(3, queue.length, 4 - run);
        while (room > 0) {
          const exprInPacket = queue
            .slice(0, room)
            .filter((c) => c.kind === 'expression-card' || c.kind === 'example-set' || c.kind === 'rule-card').length;
          if (expRun + exprInPacket <= 2) break;
          room -= 1;
        }
        if (room > 0) {
          out.push(...queue.slice(0, room));
          run += room;
          const exprPlaced = queue
            .slice(0, room)
            .filter((c) => c.kind === 'expression-card' || c.kind === 'example-set' || c.kind === 'rule-card').length;
          expRun += exprPlaced;
          queue = queue.slice(room);
        }
      }
      out.push(b);
      run = isReceptive(b) ? run + 1 : 0;
      expRun = isReceptive(b) ? (isExplanation(b) ? expRun + 1 : 0) : 0;
    }
    /* leftovers: never dumped as one wall — spread after the LAST exercises
     * (the EQA gates report any C-first-engage gap honestly). */
    while (queue.length > 0) {
      const room = Math.min(2, queue.length);
      out.push(...queue.slice(0, room));
      queue = queue.slice(room);
    }
    blocks.length = 0;
    blocks.push(...out);
  }

  /* LEARNER-QA L3-0021 (guard): no learner-facing block title may be an
   * authoring code — a title without a Persian letter is a goal id leak. */
  for (const b of blocks) {
    const title = (b as { titleFa?: unknown }).titleFa;
    /* (an empty title is the intro block's title-less shape, not a leak) */
    if (typeof title === 'string' && title.length > 0 && !/[\u0600-\u06FF]/.test(title)) {
      findings.push({
        rule: 'C-TITLE-LEAK',
        severity: 'hard',
        message: `عنوان بلوک «${title}» فارسی نیست (کد هدف نویسنده به عنوان عنوان اسلاید نشت کرده است).`,
        location: `station[${station.id}].block[${b.id}]`,
      });
    }
  }

  const minutes = Math.max(3, Math.min(15, Math.round(station.steps.length * 0.75)));
  const compiled: Station = {
    slug: station.id,
    type:
      station.type === 'review'
        ? 'review'
        : station.type === 'practice'
          ? 'practice'
          : /* N5-LESSON-02-INTEGRATION 2026-12: an expression-teaching station
             * (declared expressionTargetIds, no vocab) compiles to the runtime's
             * dedicated expression type — the C-type contract's expression shape. */
            (station.expressionTargetIds ?? []).length > 0 && (station.vocabTargetIds ?? []).length === 0
            ? 'expression'
            : mapDomainToStationType(station.domain),
    /* LEARNER-QA L3-0008: an authored short learner-facing title wins; the
     * objective sentence is the author's measurable goal, not a heading. */
    titleFa: station.titleFa ?? station.intro?.textFa?.slice(0, 60) ?? station.objectiveFa.slice(0, 60),
    objectiveFa: station.objectiveFa,
    /* N5-LESSON-02-INTEGRATION 2026-12: the optional-station contract now honors
     * the authoring layer's EXPLICIT `optional: true` declaration (types.ts §۷-۱)
     * and the published-convention `-opt-` id segment (fm01's stn-fm01-opt-*),
     * not just the 13-stage generator's `stn-opt` prefix — an optional station
     * lowers onto core:false (island §۷: never a gate of the main path). */
    core: !(station.optional || station.id.startsWith('stn-opt') || station.id.includes('-opt-')),
    order,
    prerequisites: station.prerequisites,
    lineRefs: [...lineRefs],
    objectiveCode: kanjiObjectiveCode ?? idiomObjectiveCode ?? `OBJ-${chapter.id.toUpperCase()}-${order}`,
    /* N5-LESSON-02-INTEGRATION 2026-12: the draft's EXPLICIT teachesConcepts ride
     * first (the documented additive — station 15 declares fm01's gr-desune as
     * the concept it deepens, so the exit-check's ね item references a taught
     * concept instead of an unregistered cross-chapter reference). The step-goal
     * concepts stay the automatic tail. */
    teachesConcepts: [
      ...(station.teachesConcepts ?? []),
      ...station.steps.map((s) => `${chapter.id}:${station.id}:${s.goal}`),
    ],
    estMinutes: minutes,
    estLoad: minutes > 10 ? 'heavy' : minutes > 6 ? 'medium' : 'light',
    completion: (station.completion.kind === 'exercise_threshold'
      ? { kind: 'exercise_threshold', threshold: station.completion.threshold ?? 0.7 }
      : station.completion) as CompletionCriteria,
    mastery: { threshold: 0.7 },
    blocks,
    fsrsItems: station.fsrsItems,
  };
  return { station: compiled, exercises };
}

function mapDomainToStationType(domain: EngineStation['domain']): Station['type'] {
  switch (domain) {
    case 'anchor':
      return 'anchor';
    case 'vocab':
      return 'vocab';
    case 'grammar':
      return 'grammar';
    case 'kana':
      return 'kana';
    /* KANJI-TWO-PHASE §۲: the draft's kanji domain lowers to the runtime's
     * DEDICATED kanji station type — the only type whose deck may carry
     * kanji-card blocks (EQA-12 K1 enforces it on the compiled output). */
    case 'kanji':
      return 'kanji';
    /* IDIOM-REVIEW (2026-12-19): the idiom domain lowers to the runtime's
     * DEDICATED idiom station type — the only type whose deck may carry
     * idiom-card blocks. */
    case 'idiom':
      return 'idiom';
    case 'listening':
      return 'listen';
    case 'practice':
      return 'practice';
    case 'review':
      return 'review';
    case 'writing':
      return 'integrate';
    default:
      return 'structure';
  }
}

/** LEARNER-QA L3-0032: the gate-safe Japanese prompt of one mastery item. */
function gatePromptJa(m: {
  promptFa: string;
  promptJa?: string;
  options: { id: string; label: string; ja?: string }[];
  correctOptionId: string;
}): { promptJa?: string; clozeTokens?: (string | null)[] } {
  const promptJa = m.promptJa?.trim();
  if (!promptJa) return {};
  const correct = m.options.find((o) => o.id === m.correctOptionId);
  const answer = (correct?.ja ?? correct?.label ?? '').trim();
  if (!answer || !promptJa.includes(answer)) return { promptJa };
  const isCloze = /__|＿/.test(m.promptFa);
  if (isCloze && promptJa !== answer) {
    /* keep the sentence, blank the answer run */
    const tokens = promptJa.split(answer).flatMap((part, i, all) => (i < all.length - 1 ? [part, '\u0000'] : [part]));
    return {
      clozeTokens: tokens.map((t) => (t === '\u0000' ? null : t.trim())).filter((t) => t === null || t.length > 0),
    };
  }
  return {};
}

/**
 * Compile the whole draft chapter into the runtime Chapter shape. Findings
 * include compile-level notes (soft) — a draft that produces ANY compile throw
 * is not compilable and must be fixed before publish.
 */
export function compileEngineChapter(draft: EngineChapter): CompileResult {
  const findings: ValidatorFinding[] = [];

  // REBUILD-02: the draft may REUSE an existing runtime dialogue asset — line
  // ids then live under that slug (s-<dialogueSlug>-lN), not the chapter slug.
  const dialogueSlug = draft.runtimeDialogueSlug ?? draft.id;
  const lineId = (n: number) => `s-${dialogueSlug}-l${n}`;

  const words: VocabItem[] = draft.vocabulary.map((v) => ({
    id: v.id,
    term: v.surface,
    readingKana: v.reading,
    romaji: v.romaji ?? v.reading.toLowerCase(),
    meaningFa: v.meaningFa,
    // N5-LESSON-02-INTEGRATION 2026-12: the authored in-line surface (かぞく →
    // ごかぞく in the dialogue; はいる → the て-form はいって) defaults to the
    // dictionary surface — the vocab-srs contextual facet matches on this.
    surfaceInLine: v.surfaceInLine ?? v.surface,
    /* N5-LESSON-02-INTEGRATION 2026-12: the furigana DSL (term[reading]) is
     * DERIVED for kanji-bearing surfaces (EQA-6: L2 requires full furigana) —
     * the authored reading rides verbatim. */
    termFurigana: /[\u4e00-\u9fff]/.test(v.surface) ? `${v.surface}[${v.reading}]` : undefined,
    /* VOCAB-IMAGE (OWN-10): the authored local illustration rides onto the runtime word. */
    ...(v.image ? { image: v.image, imageAltFa: v.imageAltFa } : {}),
    noteFa: v.noteFa ?? (v.flags.length > 0 ? `پرچم‌ها: ${v.flags.join(', ')}` : undefined),
    ...(v.example ? { exampleJa: v.example.ja, exampleReading: v.example.reading, exampleFa: v.example.fa } : {}),
    lineRef:
      v.dialogueLineIndex !== undefined && draft.dialogue[v.dialogueLineIndex] ? lineId(v.dialogueLineIndex + 1) : '',
    fsrs: { w: `w-${v.id}`, s: `s-${v.id}` },
  }));

  /* GRAMMAR-REVIEW (2026-12-16): the draft's three-face review dossier lowers
   * VERBATIM into the runtime GrammarCluster — concept/usage/structure/key
   * elements + the three faces (recall cue, sentence translations WITH
   * alternative answers, fill-blank items with the PRESET deleted element).
   * Future chapters author the dossier in the draft; the engine and the
   * review renderer consume it with NO hand-editing. */
  const grammar: GrammarCluster[] = draft.grammar.map((g) => ({
    id: g.id,
    pattern: g.patternJa,
    titleFa: g.functionFa,
    /* N5-LESSON-02-INTEGRATION 2026-12: authored cluster lineRefs (the grammar-host
     *  law) — absent → the historical [line 1] default. */
    lineRefs: g.lineRefs ?? [lineId(1)],
    /* N5-LESSON-02-INTEGRATION 2026-12: no double prefix — an id that already
     *  carries the gr- convention (gr-l02-kono-n) lowers verbatim; a bare id
     *  (the legacy 'desu' shape) keeps the historical gr- prefix. */
    fsrs: { gr: g.id.startsWith('gr-') ? g.id : `gr-${g.id}` },
    ...(g.review
      ? {
          conceptFa: g.review.conceptFa,
          usageFa: g.review.usageFa,
          structureParts: g.review.structureParts.map((p) => ({ marker: p.marker, roleFa: p.roleFa })),
          keyElements: [...g.review.keyElements],
          examples: g.examples
            .filter((ex) => !!ex.ja && !!ex.fa)
            .slice(0, 3)
            .map((ex) => ({ ja: ex.ja, ...(ex.reading ? { reading: ex.reading } : {}), fa: ex.fa! })),
          recall: { promptFa: g.review.recallPromptFa },
          translation: g.review.translation.map((t) => ({
            fa: t.fa,
            ja: t.ja,
            ...(t.altJa.length > 0 ? { altJa: [...t.altJa] } : {}),
          })),
          fillBlank: g.review.fillBlank.map((f) => ({
            template: f.template,
            answer: f.answer,
            ...(f.noteFa ? { noteFa: f.noteFa } : {}),
          })),
        }
      : {}),
  }));

  // REBUILD-02: formulaic expressions → the runtime six-column ExpressionItem.
  const expressions: ExpressionItem[] = draft.expressions.map((e) => ({
    id: e.id,
    ja: e.ja,
    reading: e.reading,
    functionFa: e.functionFa,
    formalityFa: e.formalityFa,
    replyFa: e.replyFa,
    lineRef: e.lineRef ?? lineId(1),
    fsrs: { chrk: `chrk-${e.id}` },
  }));

  /* IDIOM-REVIEW (2026-12-19): the draft's idiom targets lower VERBATIM into
   * the runtime IdiomItem — expression/reading/furigana, the full teaching
   * dossier (meaning/literal/equivalent/explanation/usage/register/nuance/
   * grammar/examples/mistakes) and the TWO facets' authored fronts. The engine
   * consumes it with no hand-editing; future chapters author the draft. */
  const idioms: IdiomItem[] = draft.idioms.map((i) => ({
    id: i.id,
    expressionJa: i.expressionJa,
    readingKana: i.readingKana,
    ...(i.termFurigana ? { termFurigana: i.termFurigana } : {}),
    category: i.category,
    meaningFa: i.meaningFa,
    ...(i.literalMeaningFa ? { literalMeaningFa: i.literalMeaningFa } : {}),
    ...(i.persianEquivalentFa ? { persianEquivalentFa: i.persianEquivalentFa } : {}),
    explanationFa: i.explanationFa,
    ...(i.usageContextFa ? { usageContextFa: i.usageContextFa } : {}),
    ...(i.registerFa ? { registerFa: i.registerFa } : {}),
    ...(i.nuanceFa ? { nuanceFa: i.nuanceFa } : {}),
    ...(i.grammarPatternFa ? { grammarPatternFa: i.grammarPatternFa } : {}),
    examples: i.examples.map((ex) => ({ ...ex })),
    commonMistakesFa: [...(i.commonMistakesFa ?? [])],
    ...(i.lineRef ? { lineRef: i.lineRef } : {}),
    ...(i.sourceRef ? { sourceRef: i.sourceRef } : {}),
    ...(i.wordAudio ? { wordAudio: i.wordAudio } : {}),
    ...(i.review
      ? {
          review: {
            jaToMeaning: { ...(i.review.jaToMeaning ?? {}) },
            meaningToJa: {
              promptFa: i.review.meaningToJa.promptFa,
              alternativesJa: [...(i.review.meaningToJa.alternativesJa ?? [])],
            },
          },
        }
      : {}),
  }));

  /*
   * KANJI-TWO-PHASE §۲: the draft's kanji targets lower to the runtime
   * KanjiItem — the reference id resolves by LITERAL (a kanji outside the N5
   * reference is a HARD finding: the reference is the only source of kanji
   * facts), and each anchor word must be a DECLARED chapter vocabulary surface
   * (the vessel rule — D-0006). Card ids come from the ONE convention helper.
   */
  const kanjiItems: KanjiItem[] = [];
  draft.kanji.forEach((k) => {
    const ref = KANJI_ITEMS_BY_LITERAL.get(k.character);
    if (!ref) {
      findings.push({
        rule: 'C-KANJI-REFERENCE',
        severity: 'hard',
        message: `کانجی ${k.character} (${k.id}) در مرجع N5 موجود نیست — تدریس کانجی خارج از مرجع ممکن نیست (منبع: KANJIDIC2/KanjiVG — docs/domain/KANJI-N5-REFERENCE.md).`,
        location: `chapter.kanji[${k.id}]`,
      });
      return;
    }
    const anchorWordIds: string[] = [];
    for (const a of k.anchorWords) {
      const word = draft.vocabulary.find((v) => v.surface === a.word);
      if (!word) {
        findings.push({
          rule: 'C-KANJI-ANCHOR',
          severity: 'hard',
          message: `کانجی ${k.character}: واژهٔ anchor «${a.word}» در واژگان درفت ${draft.id} نیست — anchor باید واژهٔ اعلام‌شدهٔ همین فصل باشد (D-0006).`,
          location: `chapter.kanji[${k.id}].anchorWords`,
        });
        continue;
      }
      if (!anchorWordIds.includes(word.id)) anchorWordIds.push(word.id);
    }
    /* KANJI-REVIEW 2026-12-18 §٧: the three-facet dossier lowers onto the
     * runtime KanjiItem — the reading/writing pools default to the anchors
     * (K9: every facet word is a taught-before vessel). A draft kanji
     * WITHOUT its dossier is a hard finding: «تولید فصل جدید نباید نیازمند
     * اصلاح دستی کد موتور برای هر کانجی باشد» — the dossier IS the chapter
     * authoring contract. */
    if (!k.review || k.review.conceptFa.trim().length === 0) {
      findings.push({
        rule: 'C-KANJI-DOSSIER',
        severity: 'hard',
        message: `کانجی ${k.character} (${k.id}): پروندهٔ سه‌وجه (review.conceptFa) ندارد — تدریس واقعی مفهوم کانجی الزامی است؛ نمایش شکل و خوانش‌ها به‌تنهایی آموزش نیست (K8/§۱).`,
        location: `chapter.kanji[${k.id}].review`,
      });
    } else if (k.review.writingHintFa.includes(k.character)) {
      findings.push({
        rule: 'C-KANJI-HINT-LEAK',
        severity: 'hard',
        message: `کانجی ${k.character} (${k.id}): سرنخ وجه نوشتن خودِ «${k.character}» را لو می‌دهد — پاسخ نباید در هیچ‌یک از سرنخ‌ها دیده شود (K11/§۲C).`,
        location: `chapter.kanji[${k.id}].review.writingHintFa`,
      });
    }
    kanjiItems.push({
      kanjiId: ref.kanjiId,
      fsrs: kanjiFsrsCardIds(ref.kanjiId),
      anchorWordIds,
      /* the facet pools: the anchors are the vessel set; the dossier rides
       * verbatim (honest-absent fields stay absent on the runtime item). */
      readingWordIds: anchorWordIds,
      writingWordIds: anchorWordIds,
      ...(k.review
        ? {
            ...(k.review.conceptFa ? { conceptFa: k.review.conceptFa } : {}),
            ...(k.review.components && k.review.components.length > 0 ? { components: k.review.components } : {}),
            ...(k.review.mnemonicFa ? { mnemonicFa: k.review.mnemonicFa } : {}),
            ...(k.review.writingHintFa ? { writingHintFa: k.review.writingHintFa } : {}),
          }
        : {}),
    });
  });

  /* MISSION-5 2026-12-31 (Gate P2 on a real engine-compiled chapter): the walk
   * order is 1-BASED — the contract every other layer already speaks: the plan
   * schema (`order: z.number().int().min(1)`, plan-types.ts), the one published
   * chapter that passes Gate P2 (fm01: 1, 2, 3 …) and the lifecycle gate, which
   * compares `station.order === planStation.order` verbatim (lifecycle.ts
   * G2-PLAN). The compile used to start at 0, so EVERY engine-compiled chapter
   * failed Gate P2 on every station by exactly one («… در فصل 0 است اما در نقشه 1»)
   * and could never earn publish permission. */
  let order = 1;
  const stations: Station[] = [];
  const allExercises: Record<string, Exercise> = {};
  draft.stations.forEach((station) => {
    const { station: compiled, exercises } = compileStation(draft, dialogueSlug, station, order, findings);
    order += 1;
    stations.push(compiled);
    exercises.forEach((e) => {
      allExercises[e.id] = e;
    });
  });

  // REBUILD-02: the mastery bank compiles to mastery_* exercises OUTSIDE walk
  // blocks (product rule MASTERY-POOL) — the assessment page consumes them via
  // the chapter mastery bank (weights/weakPointMap/labels).
  const weakPointMap: Record<string, string[]> = {};
  const measureLabels: Partial<Record<'M1' | 'M2' | 'M3' | 'M4' | 'M5', string>> = {};
  draft.masteryBank.forEach((m) => {
    const exercise: Exercise = {
      id: m.id,
      type: m.type === 'listen_choose' ? 'audio-meaning' : m.type === 'judge' ? 'response-select' : 'meaning-select',
      targetSkill: m.targetSkill,
      targetConcept: m.targetConcept ?? `${draft.id}:mastery:${m.measure}`,
      assessesConcepts: [],
      lineRef: m.lineRef,
      difficulty: 2,
      promptFa: m.promptFa,
      /* LEARNER-QA L3-0032 (answer-leak law for the gate): the authored
       * promptJa of an exit item is the SOLVED sentence. It may reach the
       * client only with the answer blanked: a cloze item keeps its sentence
       * with the correct run as the blank (clozeTokens); an item whose whole
       * prompt is the answer (a situation question) ships no Japanese prompt —
       * the Persian situation is the question. */
      promptJa: gatePromptJa(m).promptJa,
      clozeTokens: gatePromptJa(m).clozeTokens,
      audioLineRef: m.lineRef,
      options: m.options.map((o) => ({ id: o.id, label: o.ja ?? o.label })),
      correctOptionId: m.correctOptionId,
      /* N5-LESSON-02-INTEGRATION 2026-12 (W-E3): the authored per-distractor
       * rationales lower verbatim (the historical undefined hardcode shipped
       * gate options without reasons — the W-E3 gap). */
      distractorRationaleFa: m.distractorReasonsFa,
      feedback: {
        f1Fa: m.hints?.[0] ?? m.feedbackWrongFa ?? 'با یادآور محتوایی یک بار دیگر تلاش کن.',
        /* W-E5: the authored second rung (see engineInteractionSchema). */
        f2HintFa: m.hints?.[1] ?? m.feedbackWrong2Fa ?? m.feedbackWrongFa ?? 'با یادآور محتوایی دوباره تلاش کن.',
        f3ExplainFa: m.hints?.[2] ?? m.feedbackWrongFa ?? 'توضیح با مثال حل‌شده در ایستگاه بازگشت.',
      },
      assessmentRole: `mastery_${m.measure}`,
    };
    allExercises[m.id] = exercise;
    measureLabels[m.measure] = m.measureLabelFa;
    if (m.returnStationId) {
      const acc = weakPointMap[m.measure] ?? [];
      if (!acc.includes(m.returnStationId)) acc.push(m.returnStationId);
      weakPointMap[m.measure] = acc;
    }
  });

  const units: ChapterUnit[] = draft.lessons.map((l) => ({
    slug: l.id,
    titleFa: l.microObjectiveFa.slice(0, 80),
    summaryFa: l.skillLinkFa,
    stationSlugs: l.stationIds,
  }));

  // EST-MINUTES honesty (HANASO-21): the declared chapter total equals the
  // station sum — never an independent number.
  const estMinutes = stations.reduce((acc, st) => acc + st.estMinutes, 0);

  const chapter: Chapter = {
    slug: draft.id,
    levelCode:
      draft.level === 'H0'
        ? 'L1'
        : draft.level === 'H1'
          ? 'L2'
          : draft.level === 'H2'
            ? 'L3'
            : draft.level === 'H3'
              ? 'L4'
              : 'L5',
    titleFa: draft.titleFa,
    canDoFa: draft.canDoFa,
    summaryFa: `draft از جزوهٔ N5 درس ${draft.bookletLesson} — ${draft.bookletSourceFile}`,
    dialogueSlug,
    orderInLevel: draft.bookletLesson,
    estMinutes,
    estLoad: estMinutes > 60 ? 'heavy' : estMinutes > 45 ? 'medium' : 'light',
    sceneFa: draft.dialogue[0]?.fa ?? '',
    words,
    grammar,
    expressions,
    idioms: idioms.length > 0 ? idioms : undefined,
    kanji: kanjiItems.length > 0 ? kanjiItems : undefined,
    stations,
    exercises: allExercises,
    mastery: {
      weights: { M1: 0.2, M2: 0.2, M3: 0.2, M4: 0.2, M5: 0.2 },
      weakPointMap,
      measureLabelsFa: measureLabels,
    } as Chapter['mastery'],
    units,
    prerequisiteChapterSlug: draft.prerequisiteChapterSlug,
  };

  findings.push({
    rule: 'C-DIALOGUE',
    severity: 'soft',
    message: draft.runtimeDialogueSlug
      ? `مکالمهٔ runtime بازاستفاده شد: ${draft.runtimeDialogueSlug} (صوت و cast همان دارایی موجود).`
      : 'مکالمهٔ draft به YAML مکالمهٔ runtime منتقل نشده — انتشار نیازمند ساخت dialogue YAML + صوت است (ماژول dialogue دست‌نخورده).',
    location: 'chapter.dialogue',
  });
  return { chapter, findings };
}

/** The practice-station item budget the compiler enforces for practice stations (info). */
export const PRACTICE_BUDGET = ENGINE_CONFIG.practiceItems;
