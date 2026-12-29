/**
 * HANASO — the STATION RUNNER PAYLOAD composer (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * SERVER-ONLY (node:fs audio resolution rides inside). ONE composer feeds TWO
 * consumers so they can never drift:
 *  1. the RSC page `/learn/[chapter]/journey/[station]` (the online lesson);
 *  2. the OFFLINE LESSON PACK API `GET /api/curriculum/lesson-pack`.
 *
 * The law (SKL-013): the composition is answer-stripped EXACTLY like the page
 * always was — `toClientExercise` / `toClientStation` strip the keys, the
 * prompt-audio surgery keeps the same rules. The pack is the SAME payload the
 * online page renders, never a parallel simplification.
 *
 * Extracted verbatim from the station page (which now calls this composer) —
 * the mission rule: nothing rebuilt, the online behavior byte-identical.
 */
import { loadChapterBundle } from '@/modules/curriculum/server';
import { sectionOfStation } from '@/modules/curriculum/journey';
import { toClientExercise, toClientStation, splitKanjiWritingBlocks, findBlockAnswer } from '@/modules/curriculum';
import type { GradableExercise, OfflineAnswerKey, OfflineBlockKey } from '@/modules/curriculum/grade-key';
import {
  wordAudioUrls,
  kanaAudioUrls,
  hostWordAudioUrls,
  teachingAudioUrls,
  contentIdOfBinding,
} from '@/modules/audio/server';
import { resolveExerciseAudioBinding } from '@/modules/curriculum/audio-contract';
import { isRealAudioUrl } from '@/modules/audio/real-audio';
import { resolveSpeaker } from '@/modules/character';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';
import type { KanjiCardData } from '@/components/curriculum/kanji-card';
import { KANA_ITEMS_BY_ID, KANA_ITEMS } from '@/modules/curriculum/content/kana-items';
import { getChapter, listChapters } from '@/modules/curriculum/content';
import type { ClientExercise } from '@/modules/curriculum/grading';
import type { Chapter, Exercise } from '@/modules/curriculum/types';
import type { ClientStation } from '@/modules/curriculum/client-transport';
import type { Dialogue, CharacterRef } from '@/modules/dialogue';
import type { DialogueAudioManifest } from '@/modules/audio/server';

/** Request-shaped options (the page's ?mode/?restart/?block). */
export interface ComposeStationOptions {
  replay?: boolean;
  restart?: boolean;
  block?: string;
}

/**
 * The complete serializable StationRunner payload (the exact prop set the
 * runner declares) plus the display meta the shells render.
 */
export interface StationRunnerData {
  chapterSlug: string;
  stationSlug: string;
  station: ClientStation;
  chapter: Pick<Chapter, 'words' | 'expressions' | 'idioms'>;
  stationTitleFa: string;
  stationObjectiveFa: string;
  chapterTitleFa: string;
  dialogueFirstListen: boolean;
  clientExercises: Record<string, ClientExercise>;
  dialogueItemLabels: Record<string, string>;
  dialogue: {
    lines: { id: string; tokens: { surface: string }[]; fa: string; speaker: string }[];
    speakers: Record<string, string>;
  };
  dialogueScene: {
    dialogueSlug: string;
    dialogue: Dialogue;
    characters: CharacterRef[];
    audio: DialogueAudioManifest;
  };
  audioByLine: Record<string, string>;
  audioFallbackByLine: Record<string, string>;
  audioAvailable: boolean;
  wordAudioByWord: Record<string, { opus: string; m4a: string } | null>;
  kanjiDataByKanjiId: Record<string, KanjiCardData | undefined>;
  kanaAudioByKanaId: Record<string, { opus: string; m4a: string } | null>;
  hostWordAudioByKanaId: Record<string, { opus: string; m4a: string } | null>;
  exampleAudioByWord: Record<string, { opus: string; m4a: string } | null>;
  nextCoreStation: { slug: string; titleFa: string } | null;
  gateOpen: boolean;
  initialBlockId: string | undefined;
  replayMode: boolean;
  restartRequested: boolean;
  mapHref: string;
  returnToStationHref: Record<string, string>;
  taughtKanaBeforeStation: string[];
}

/**
 * Compose the runner payload for one station. Returns null when the chapter
 * or station does not exist (the caller decides notFound/404).
 */
export function composeStationRunnerData(
  chapterSlug: string,
  stationSlug: string,
  opts: ComposeStationOptions = {},
): StationRunnerData | null {
  let bundle;
  try {
    bundle = loadChapterBundle(chapterSlug);
  } catch {
    return null;
  }
  const chapter = bundle!.chapter;
  const station = chapter.stations.find((s) => s.slug === stationSlug);
  if (!station) return null;

  /* B2-REBUILD §E1: the «first listen» treatment belongs to the chapter's
   * FIRST anchor station only — server-computed from the real chapter data
   * (order-based, no hardcode); the runner never re-derives identity. */
  const isChapterFirstAnchor =
    station.type === 'anchor' && !chapter.stations.some((s) => s.type === 'anchor' && s.order < station.order);

  /* TASK-LEARNING-10 §6 — the next CORE station on the authored order. */
  const nextCoreStation =
    chapter.stations
      .slice()
      .sort((a, b) => a.order - b.order)
      .find((s) => s.core && s.order > station.order) ?? null;

  /* TASK-HANASO-17: every exit returns to the map SECTION holding this
   * station (?s= deep-link). */
  const sectionSlug = sectionOfStation(chapter, stationSlug);
  const mapHref = sectionSlug ? `/learn/${chapterSlug}/journey?s=${sectionSlug}` : `/learn/${chapterSlug}/journey`;
  const replayMode = opts.replay === true;
  const restartRequested = opts.restart === true;

  /* UX-AUDIT #141 + Issue #146: the kana taught BEFORE this station (walk
   * order, chapter-chain inheritance from the prerequisite chapter). */
  const taughtKanaBeforeStation: string[] = [];
  const prereqGlyphs: string[] = [];
  {
    const prereq = chapter.prerequisiteChapterSlug ? getChapter(chapter.prerequisiteChapterSlug) : null;
    if (prereq) {
      for (const st of [...prereq.stations].sort((a, b) => a.order - b.order)) {
        for (const b of st.blocks) {
          if (b.kind === 'kana-card') {
            const glyph = KANA_ITEMS_BY_ID[b.kanaId]?.glyph;
            if (glyph && !prereqGlyphs.includes(glyph)) prereqGlyphs.push(glyph);
          }
        }
      }
    }
  }
  for (const g of prereqGlyphs) taughtKanaBeforeStation.push(g);
  for (const st of [...chapter.stations].filter((s) => s.order < station.order).sort((a, b) => a.order - b.order)) {
    for (const b of st.blocks) {
      if (b.kind === 'kana-card') {
        const glyph = KANA_ITEMS_BY_ID[b.kanaId]?.glyph;
        if (glyph && !taughtKanaBeforeStation.includes(glyph)) taughtKanaBeforeStation.push(glyph);
      }
    }
  }

  /* Part-2 ط: the ?block= deep link — a validated block id moves the walk
   * POINTER only. KANJI-WRITE-FIX §۱: validated against the WALK view
   * (kanji decks travel one slide per kanji `${deckId}@${literal}`). */
  const walkBlockIds = new Set(splitKanjiWritingBlocks(station).blocks.map((b) => b.id));
  const initialBlockId = opts.block && walkBlockIds.has(opts.block) ? opts.block : undefined;

  /* Part-2 ط (G1): the last core station's completion CTA leads to the gate. */
  const lastCore = [...chapter.stations]
    .sort((a, b) => a.order - b.order)
    .reverse()
    .find((st) => st.core);
  const gateOpen = station.core && lastCore?.slug === station.slug;

  /* TASK-HANASO-27 (F4 cross-station): blockId → owning station href map. */
  const blockIdToStationHref: Record<string, string> = {};
  for (const st of chapter.stations) {
    const href = `/learn/${chapterSlug}/journey/${st.slug}`;
    for (const b of st.blocks) blockIdToStationHref[b.id] = href;
  }

  // client-safe exercise payloads (no answers/feedback) — the page's exact
  // prompt-audio surgery, moved verbatim.
  const clientExercises: Record<string, ClientExercise> = {};
  const dialogueItemLabels: Record<string, string> = {};
  /* LEARNER-QA L3-0015: a dialogue line may teach an item of an EARLIER chapter
   * (Lesson 2 line 3 teaches Lesson 1's こんにちは). Labels are therefore
   * resolved over the whole registry — an id known anywhere never renders raw. */
  for (const ch of listChapters()) {
    for (const w of ch.words) dialogueItemLabels[w.id] = `${w.term} — ${w.meaningFa}`;
    for (const x of ch.expressions) dialogueItemLabels[x.id] = `${x.ja} — ${x.functionFa}`;
    for (const g of ch.grammar) dialogueItemLabels[g.id] = `${g.pattern} — ${g.titleFa}`;
  }
  for (const w of chapter.words) dialogueItemLabels[w.id] = `${w.term} — ${w.meaningFa}`;
  for (const x of chapter.expressions) dialogueItemLabels[x.id] = `${x.ja} — ${x.functionFa}`;
  for (const g of chapter.grammar) dialogueItemLabels[g.id] = `${g.pattern} — ${g.titleFa}`;
  const wordsByIdForChapter = new Map(chapter.words.map((w) => [w.id, w] as const));

  for (const block of station.blocks) {
    if (block.kind !== 'exercise') continue;
    for (const id of block.exerciseIds) {
      const ex = chapter.exercises[id];
      if (!ex) continue;
      const ce = toClientExercise(ex);
      if (ex.type === 'kana-listening' || ex.type === 'kana-recall') {
        const correctLabel = ex.options?.find((o) => o.id === ex.correctOptionId)?.label ?? '';
        ce.promptAudio =
          ex.type === 'kana-listening' && correctLabel.length > 1
            ? hostWordAudioUrls(correctLabel)
            : kanaAudioUrls(`kn-${ex.targetConcept}`);
      }
      if (ex.type === 'rule-listening' && ex.promptJa) {
        ce.promptAudio = hostWordAudioUrls(ex.promptJa);
        ce.promptJa = undefined;
        ce.promptJaReading = undefined;
      }
      const audioBinding = resolveExerciseAudioBinding(ex);
      if (
        audioBinding &&
        (audioBinding.unit === 'word' || audioBinding.unit === 'word-form' || audioBinding.unit === 'sentence')
      ) {
        const contentId = contentIdOfBinding(audioBinding, wordsByIdForChapter);
        ce.promptAudio = contentId ? teachingAudioUrls(contentId) : null;
        ce.audioLineRef = undefined;
      }
      if (ex.type === 'kana-decode') {
        ce.promptJaReading = undefined;
      }
      clientExercises[id] = ce;
    }
  }

  // dialogue transport (lines + speaker names + audio map)
  const dialogue = bundle!.bundle.dialogue;
  const speakers: Record<string, string> = {};
  for (const id of dialogue.characterIds) speakers[id] = resolveSpeaker(id).manifest.nameFa;
  const audioByLine: Record<string, string> = {};
  const audioFallbackByLine: Record<string, string> = {};
  /* LEARNER-QA L3-0017 (honest audio): placeholder entries (/poc-audio/ sine
   * tones) never become line URLs here. The PoC scene already skips them; the
   * lesson walk used to hand them to every line control as if they were the
   * sentence's recording (a tone auto-played on «فقط گوش کن» questions). */
  for (const entry of bundle!.bundle.audio.entries) {
    if (!isRealAudioUrl(entry.files.opus)) continue;
    audioByLine[entry.lineId] = entry.files.opus;
    audioFallbackByLine[entry.lineId] = entry.files.m4a;
  }
  const realLineAudio = Object.keys(audioByLine).length > 0;
  // Issue #103: vocab/idiom cards prefer the word's INDEPENDENT audio.
  const wordAudioByWord: Record<string, { opus: string; m4a: string } | null> = {};
  for (const w of chapter.words) {
    wordAudioByWord[w.id] = w.wordAudio ? wordAudioUrls(w.wordAudio) : null;
  }
  for (const i of chapter.idioms ?? []) {
    wordAudioByWord[i.id] = i.wordAudio ? wordAudioUrls(i.wordAudio) : null;
  }
  // TASK-LEARNING-08: per-glyph kana audio + host words.
  const kanaAudioByKanaId: Record<string, { opus: string; m4a: string } | null> = {};
  const hostWordAudioByKanaId: Record<string, { opus: string; m4a: string } | null> = {};
  for (const block of station.blocks) {
    if (block.kind === 'kana-card') {
      kanaAudioByKanaId[block.kanaId] = kanaAudioUrls(`kn-${block.kanaId}`);
      const hostWord = KANA_ITEMS_BY_ID[block.kanaId]?.hostWord;
      hostWordAudioByKanaId[block.kanaId] = hostWord ? hostWordAudioUrls(hostWord.word) : null;
    }
  }
  // TASK-LEARNING-08 Addendum-4 §7 + TASK-HANASO-20/LESSON-UX: every example /
  // rule / realworld / wall word resolves its own hostwords asset (null = the
  // control hides honestly).
  const exampleAudioByWord: Record<string, { opus: string; m4a: string } | null> = {};
  for (const block of station.blocks) {
    if (block.kind === 'example-set') {
      for (const ex of block.examples) exampleAudioByWord[ex.ja] = hostWordAudioUrls(ex.ja);
    }
    if (block.kind === 'rule-prereq') {
      for (const item of block.items) {
        if (item.word) exampleAudioByWord[item.word] = hostWordAudioUrls(item.word);
      }
    }
    if (block.kind === 'rule-contrast') {
      exampleAudioByWord[block.a.ja] = hostWordAudioUrls(block.a.ja);
      exampleAudioByWord[block.b.ja] = hostWordAudioUrls(block.b.ja);
    }
    if (block.kind === 'rule-step' && block.word) {
      exampleAudioByWord[block.word.ja] = hostWordAudioUrls(block.word.ja);
    }
    if (block.kind === 'rule-card' && block.listenWords) {
      for (const w of block.listenWords) {
        if (w) exampleAudioByWord[w] = hostWordAudioUrls(w);
      }
    }
    if (block.kind === 'realworld-board') {
      for (const panel of block.panels) {
        if (panel.leadJa) exampleAudioByWord[panel.leadJa] = hostWordAudioUrls(panel.leadJa);
        for (const item of panel.items) {
          exampleAudioByWord[item.ja] = hostWordAudioUrls(item.ja);
          if (item.sideJa) exampleAudioByWord[item.sideJa] = hostWordAudioUrls(item.sideJa);
        }
      }
    }
    if (block.kind === 'word-wall') {
      for (const w of block.words) exampleAudioByWord[w.ja] = hostWordAudioUrls(w.ja);
    }
  }

  // AUDIO-UNIT/KANJI §۲: the kanji-card data of THIS station's cards.
  const kanjiDataByKanjiId: Record<string, KanjiCardData | undefined> = {};
  for (const block of station.blocks) {
    if (block.kind !== 'kanji-card') continue;
    const ref = KANJI_ITEMS_BY_ID.get(block.kanjiId);
    if (!ref) continue;
    const dossier = (chapter.kanji ?? []).find((k) => k.kanjiId === block.kanjiId);
    kanjiDataByKanjiId[block.kanjiId] = {
      kanjiId: block.kanjiId,
      literal: ref.literal,
      meaningFa: ref.meaningFa,
      strokeCount: ref.strokeCount,
      ...(dossier?.conceptFa ? { conceptFa: dossier.conceptFa } : {}),
      ...(dossier?.components && dossier.components.length > 0 ? { components: dossier.components } : {}),
      ...(dossier?.mnemonicFa ? { mnemonicFa: dossier.mnemonicFa } : {}),
      anchors: block.anchorWordIds.flatMap((wid) => {
        const w = chapter.words.find((x) => x.id === wid);
        if (!w) return [];
        return [
          {
            wordId: w.id,
            term: w.term,
            termFurigana: w.termFurigana,
            readingKana: w.readingKana,
            meaningFa: w.meaningFa,
            audio: w.wordAudio ? wordAudioUrls(w.wordAudio) : null,
          },
        ];
      }),
    };
  }

  return {
    chapterSlug,
    stationSlug,
    station: toClientStation(station),
    chapter: { words: chapter.words, expressions: chapter.expressions, idioms: chapter.idioms },
    stationTitleFa: station.titleFa,
    stationObjectiveFa: station.objectiveFa,
    chapterTitleFa: chapter.titleFa,
    dialogueFirstListen: isChapterFirstAnchor,
    clientExercises,
    dialogueItemLabels,
    dialogue: {
      lines: dialogue.lines.map((l) => ({
        id: l.id,
        tokens: l.tokens.map((t) => ({ surface: t.surface })),
        fa: l.fa,
        speaker: l.speaker,
      })),
      speakers,
    },
    dialogueScene: {
      dialogueSlug: chapter.dialogueSlug,
      dialogue,
      characters: bundle!.bundle.characters,
      audio: bundle!.bundle.audio,
    },
    audioByLine,
    audioFallbackByLine,
    /* the walk's line controls are enabled only when a REAL line asset exists */
    audioAvailable: realLineAudio,
    wordAudioByWord,
    kanjiDataByKanjiId,
    kanaAudioByKanaId,
    hostWordAudioByKanaId,
    exampleAudioByWord,
    nextCoreStation: nextCoreStation ? { slug: nextCoreStation.slug, titleFa: nextCoreStation.titleFa } : null,
    gateOpen,
    initialBlockId,
    replayMode,
    restartRequested,
    mapHref,
    returnToStationHref: blockIdToStationHref,
    taughtKanaBeforeStation,
  };
}

/* ------------------------------------------------------------------ assets */

/* ------------------------------------------------------------------ offline answer key (CP-3) */

/** Pick ONLY the fields the pure grader reads — the pack key never carries
 * assessment roles, analytics fields or any other server-only material. */
function toGradableExerciseKey(ex: Exercise): GradableExercise {
  return {
    id: ex.id,
    type: ex.type,
    ...(ex.options ? { options: ex.options } : {}),
    ...(ex.correctOptionId ? { correctOptionId: ex.correctOptionId } : {}),
    ...(ex.correctOrder ? { correctOrder: ex.correctOrder } : {}),
    ...(ex.chunks ? { chunks: ex.chunks } : {}),
    ...(ex.chips ? { chips: ex.chips } : {}),
    ...(ex.acceptedChipOrder ? { acceptedChipOrder: ex.acceptedChipOrder } : {}),
    ...(ex.production ? { production: ex.production } : {}),
    feedback: ex.feedback,
    ...(ex.distractorRationaleFa ? { distractorRationaleFa: ex.distractorRationaleFa } : {}),
    ...(ex.referenceBlockId ? { referenceBlockId: ex.referenceBlockId } : {}),
  };
}

/** The route's authored-Persian-reading law, moved verbatim (one home). */
const persianReadingCache = new Map<string, Map<string, string>>();
export function persianReadingByKana(chapter: Chapter): Map<string, string> {
  const cached = persianReadingCache.get(chapter.slug);
  if (cached) return cached;
  const map = new Map<string, string>();
  for (const ex of Object.values(chapter.exercises)) {
    if (ex.type !== 'kana-recognition' || !ex.targetConcept || map.has(ex.targetConcept)) continue;
    const correct = ex.options?.find((o) => o.id === ex.correctOptionId);
    const label = correct?.label?.replace(/[«»]/g, '').trim();
    if (label) map.set(ex.targetConcept, label);
  }
  persianReadingCache.set(chapter.slug, map);
  return map;
}

/**
 * Compose ONE station's OFFLINE ANSWER KEY (CP-3 — the same-pack exception;
 * the ONLINE page payload NEVER includes this). Auth-gated, learner-scoped,
 * no-store — the lesson-pack route attaches it to the pack entry only.
 */
export function composeOfflineAnswerKey(chapterSlug: string, stationSlug: string): OfflineAnswerKey | null {
  let bundle;
  try {
    bundle = loadChapterBundle(chapterSlug);
  } catch {
    return null;
  }
  const chapter = bundle!.chapter;
  const station = chapter.stations.find((s) => s.slug === stationSlug);
  if (!station) return null;

  const exerciseKey: Record<string, GradableExercise> = {};
  const reveal: OfflineAnswerKey['reveal'] = {};
  for (const block of station.blocks) {
    if (block.kind !== 'exercise') continue;
    for (const id of block.exerciseIds) {
      const ex = chapter.exercises[id];
      if (!ex) continue;
      exerciseKey[id] = toGradableExerciseKey(ex);
      /* The reveal material — the same attachments the online grade route
       * adds at reveal time (correct or ladder-exhausted). The client applies
       * the SAME gating rule; nothing here leaks pre-answer because the key
       * rides only inside the offline pack. */
      if (ex.type === 'kana-recognition' || ex.type === 'kana-recall' || ex.type === 'kana-listening') {
        const item = KANA_ITEMS.find((k) => k.kanaId === ex.targetConcept);
        const urls = item ? kanaAudioUrls(`kn-${item.kanaId}`) : null;
        if (item && urls) {
          reveal[id] = {
            correctAudio: { what: item.glyph, ...urls },
            correctReading: {
              glyph: item.glyph,
              fa: persianReadingByKana(chapter).get(item.kanaId) ?? '',
              latin: item.romaji,
            },
          };
        }
      } else if ((ex.type === 'kana-decode' || ex.type === 'rule-listening') && ex.promptJa) {
        const urls = hostWordAudioUrls(ex.promptJa);
        if (urls) {
          reveal[id] = {
            correctAudio: { what: ex.promptJa, ...urls },
            correctReading: { glyph: ex.promptJa, fa: ex.promptJaReading ?? '', latin: '' },
          };
        }
      }
    }
  }

  const blockKey: Record<string, OfflineBlockKey> = {};
  for (const block of station.blocks) {
    if (block.kind === 'character-scene') {
      /* Per-step userReply — keyed `${blockId}@${stepIndex}` (the offline
       * runner's composite key). */
      block.steps.forEach((step, i) => {
        if (!step.userReply) return;
        blockKey[`${block.id}@${i}`] = {
          blockKind: 'userReply',
          ...(step.userReply.correctOptionId ? { correctOptionId: step.userReply!.correctOptionId } : {}),
          ...(step.userReply.acceptedOrders ? { acceptedOrders: step.userReply!.acceptedOrders } : {}),
          ...(step.userReply.nameSlotChipId ? { nameSlotChipId: step.userReply!.nameSlotChipId } : {}),
        };
      });
      continue;
    }
    const found = findBlockAnswer(station, block.id);
    if (!found) continue;
    /* Normalize the union — the OfflineBlockKey carries every field optional
     * except blockKind (gradeOfflineBlock switches on it, exactly like the
     * route's grade-block action did over the raw finding). */
    blockKey[block.id] =
      found.blockKind === 'userReply'
        ? {
            blockKind: 'userReply',
            ...(found.correctOptionId ? { correctOptionId: found.correctOptionId } : {}),
            ...(found.acceptedOrders ? { acceptedOrders: found.acceptedOrders } : {}),
            ...(found.nameSlotChipId ? { nameSlotChipId: found.nameSlotChipId } : {}),
          }
        : {
            blockKind: found.blockKind,
            ...(found.correctOptionId ? { correctOptionId: found.correctOptionId } : {}),
            ...(found.explainFa ? { explainFa: found.explainFa } : {}),
          };
  }

  return { exerciseKey, blockKey, reveal };
}

/** Every static asset the answer key can request offline (reveal audio). */
export function collectAnswerKeyAssetUrls(key: OfflineAnswerKey | null): string[] {
  if (!key) return [];
  const urls = new Set<string>();
  for (const material of Object.values(key.reveal)) {
    if (material.correctAudio) {
      urls.add(material.correctAudio.opus);
      urls.add(material.correctAudio.m4a);
    }
  }
  return [...urls];
}

/**
 * Every static asset URL the composed payload may request while offline
 * (audio pairs + writing-data) — the preloader prefetches EXACTLY this list
 * (nothing speculative), and the pack's size estimate is its byte budget.
 */
export function collectStationAssetUrls(data: StationRunnerData): string[] {
  /* PROD-REMAINING CP23 — the FULL run-package law: the completion seal's
   * SFX pair (SEAL_SFX_SOURCES in station-runner.tsx) is part of REALLY
   * running the lesson offline — the fresh-completion stamp must sound. */
  const urls = new Set<string>([
    '/writing-data/index.json',
    '/audio/sfx/aizen-stamp.opus',
    '/audio/sfx/aizen-stamp.m4a',
  ]);
  const chars = new Set<string>();

  for (const block of data.station.blocks) {
    if (block.kind === 'kana-card') {
      const glyph = KANA_ITEMS_BY_ID[block.kanaId]?.glyph;
      if (glyph) chars.add(glyph);
    }
    if (block.kind === 'kanji-card') {
      const literal = KANJI_ITEMS_BY_ID.get(block.kanjiId)?.literal;
      if (literal) chars.add(literal);
    }
  }
  for (const w of data.chapter.words) {
    if (typeof w.readingKana === 'string' && w.readingKana.length > 0) {
      /* The vocab cards' writing surface = the term's kana reading when the
       * writing canvas is exercised on a word card. Collected from the SAME
       * transport the runner renders — nothing speculative. */
      for (const ch of w.readingKana) {
        if (/[\u3040-\u30ff]/.test(ch)) chars.add(ch);
      }
    }
  }

  const addPair = (pair: { opus: string; m4a: string } | null | undefined) => {
    if (!pair) return;
    urls.add(pair.opus);
    urls.add(pair.m4a);
  };
  for (const url of Object.values(data.audioByLine)) urls.add(url);
  for (const url of Object.values(data.audioFallbackByLine)) urls.add(url);
  for (const pair of Object.values(data.wordAudioByWord)) addPair(pair);
  for (const pair of Object.values(data.kanaAudioByKanaId)) addPair(pair);
  for (const pair of Object.values(data.hostWordAudioByKanaId)) addPair(pair);
  for (const pair of Object.values(data.exampleAudioByWord)) addPair(pair);
  for (const card of Object.values(data.kanjiDataByKanjiId)) {
    for (const anchor of card?.anchors ?? []) addPair(anchor.audio);
  }
  for (const ex of Object.values(data.clientExercises)) {
    addPair(ex.promptAudio ?? null);
  }
  for (const char of chars) urls.add(`/writing-data/${encodeURIComponent(char)}.json`);
  return [...urls];
}
