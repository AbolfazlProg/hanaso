/**
 * CONTENT-STUDIO S2 — extract the REAL chapter content from the bundled source of truth.
 *
 * Mission 2026-12-09 (owner): prepare chapter `first-meeting-01` as an authoring
 * pack for an external Persian rewrite model. This script imports the shipped
 * content modules (ADR-008 content-as-code) — it NEVER re-authors anything.
 * CH01PLUS PASS (2026-12-14): `--chapter kana-expansion-01` extracts the kana
 * expansion chapter the same way (owner mission: publish the revised chapter
 * 01+ teaching content through the OFFICIAL tool — registry, prerequisites
 * and digests stay coherent).
 *
 * Inputs (the only sources of truth):
 *   - src/modules/curriculum/content  → the chapter (stations/blocks/exercises/items)
 *   - src/modules/dialogue/content    → dialogue.<slug>.yaml (via the validating loader)
 *   - src/modules/character/registry  → speaker manifests (nameFa)
 *   - src/modules/curriculum/kanji    → N5 reference facts (when the chapter has kanji)
 *   - public/audio/.../manifest.json  → committed audio registries (structural entries)
 *   - knowledge registry              → deterministic per-station cumulative taught sets
 *
 * Output: ops/content-studio/<studio>/export/chapter-snapshot.json
 *   (ch02 → first-meeting-01 · ch01plus → kana-expansion-01)
 *   (+ sourceDigest = sha256 over the canonical serialization → the pack binds
 *     to this digest; the import validator detects a stale/tampered source.)
 *
 * Run: cd apps/web && npx tsx scripts/content-studio/extract-chapter.ts [--chapter kana-expansion-01]
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { CHAPTERS, CHAPTER_FIRST_MEETING } from '../../src/modules/curriculum/content';
import { CHAPTER_KANA_EXPANSION } from '../../src/modules/curriculum/content/chapter-kana-expansion';
import { buildKnowledgeRegistry } from '../../src/modules/curriculum/knowledge/registry';
import { KANJI_N5_ITEMS } from '../../src/modules/curriculum/kanji/n5-reference';
import { listCharacters } from '../../src/modules/character/registry';
import { loadDialogue } from '../../src/modules/dialogue/content/loader';
import type { Chapter, Exercise, Station, TeachingBlock } from '../../src/modules/curriculum/types';

/* -- the chapter selection: default = the original ch02 pipeline (byte-stable
 * output for first-meeting-01), `--chapter kana-expansion-01` = the CH01PLUS
 * studio dir. Only these two are wired; anything else fails loudly. */
const chapterArg =
  process.argv.find((a) => a.startsWith('--chapter='))?.slice('--chapter='.length) ??
  (process.argv.includes('--chapter') ? process.argv[process.argv.indexOf('--chapter') + 1] : undefined);
const SELECTED: { chapter: Chapter; studioDir: string } =
  chapterArg === 'kana-expansion-01' || chapterArg === 'kxp'
    ? { chapter: CHAPTER_KANA_EXPANSION, studioDir: 'ch01plus' }
    : chapterArg === undefined || chapterArg === 'first-meeting-01'
      ? { chapter: CHAPTER_FIRST_MEETING, studioDir: 'ch02' }
      : (() => {
          throw new Error(`unknown --chapter '${chapterArg}' (supported: first-meeting-01, kana-expansion-01)`);
        })();

const REPO_ROOT = path.resolve(process.cwd(), '..', '..');
const OUT_DIR = path.join(REPO_ROOT, 'ops', 'content-studio', SELECTED.studioDir, 'export');
const OUT_FILE = path.join(OUT_DIR, 'chapter-snapshot.json');

function sha256(s: string): string {
  return createHash('sha256').update(s, 'utf8').digest('hex');
}

/* ------------------------------------------------------------------ audio registries */

function readJson(p: string): unknown {
  return JSON.parse(readFileSync(p, 'utf8'));
}

const wordsAudio = readJson(path.join(process.cwd(), 'public/audio/words/manifest.json')) as {
  generatedBy: string;
  format: string;
  entries: Record<string, unknown>;
};
const hostwordsAudio = readJson(path.join(process.cwd(), 'public/audio/hostwords/manifest.json')) as {
  generatedBy: string;
  format: string;
  entries: Record<string, unknown>;
};
const dialoguesAudio = readJson(path.join(process.cwd(), 'public/audio/dialogues/manifest.json')) as {
  generatedBy: string;
  format: string;
  entries: Record<string, unknown>;
};

/* ------------------------------------------------------------------ chapter + dialogue */

const chapter: Chapter = SELECTED.chapter;
const dialogue = loadDialogue(chapter.dialogueSlug);

/* ------------------------------------------------------------------ kanji facts */

const kanjiFacts = (chapter.kanji ?? []).map((k) => {
  const ref = KANJI_N5_ITEMS.find((r) => r.kanjiId === k.kanjiId);
  if (!ref) throw new Error(`kanji ${k.kanjiId} missing from N5 reference`);
  return { ...k, reference: ref };
});

/* ------------------------------------------------------------------ knowledge registry */

const registry = buildKnowledgeRegistry(CHAPTERS);

function isTaughtBefore(
  e: { id: string; firstTaught: { chapterSlug: string; stationSlug: string; stationOrder: number } },
  target: Station,
): boolean {
  if (e.firstTaught.chapterSlug !== chapter.slug) return true; // inherited from prerequisite chain
  if (e.firstTaught.stationSlug === target.slug) return false;
  return e.firstTaught.stationOrder < target.order;
}
function isTaughtThrough(
  e: { id: string; firstTaught: { chapterSlug: string; stationSlug: string } },
  target: Station,
): boolean {
  if (e.firstTaught.chapterSlug !== chapter.slug) return true;
  return e.firstTaught.stationSlug === target.slug;
}

const perStationKnowledge: Record<string, { cumulativeBefore: string[]; cumulative: string[]; taughtHere: string[] }> =
  {};
for (const st of chapter.stations) {
  const before = new Set<string>();
  const after = new Set<string>();
  for (const e of Object.values(registry.entries)) {
    if (isTaughtBefore(e, st)) before.add(e.id);
    if (isTaughtThrough(e, st)) after.add(e.id);
  }
  perStationKnowledge[st.slug] = {
    cumulativeBefore: [...before].sort(),
    cumulative: [...after].sort(),
    taughtHere: [...after].filter((id) => !before.has(id)).sort(),
  };
}

/* ------------------------------------------------------------------ exercise expansion */

type BlockWithExercises = { kind: 'exercise'; id: string; exerciseIds: string[] };

function expandStation(st: Station) {
  const blocks = st.blocks.map((b: TeachingBlock) => {
    if (b.kind === 'exercise') {
      const exBlock = b as BlockWithExercises;
      const items: Exercise[] = exBlock.exerciseIds.map((id) => {
        const ex = chapter.exercises[id];
        if (!ex) throw new Error(`exercise ${id} referenced by block ${exBlock.id} not found`);
        return ex;
      });
      return { ...exBlock, exercises: items };
    }
    return b;
  });
  return { ...st, blocks };
}

/* ------------------------------------------------------------------ characters */

const characters = Object.fromEntries(
  listCharacters().map((c) => [
    c.id,
    { id: c.id, nameJa: c.nameJa, nameFa: c.nameFa, role: c.role, voiceId: c.voiceId },
  ]),
);

/* ------------------------------------------------------------------ assemble snapshot */

const dialogueAudioEntries = Object.fromEntries(
  Object.entries(dialoguesAudio.entries).filter(([k]) => k.includes(chapter.dialogueSlug)),
);

const snapshot = {
  meta: {
    tool: 'content-studio/extract-chapter.mts',
    packContract: 'HANASO-CONTENT-PACK/1.0',
    exportedAt: new Date().toISOString(),
    chapterSlug: chapter.slug,
    sourceFiles: [
      'apps/web/src/modules/curriculum/content/index.ts',
      ...(SELECTED.studioDir === 'ch01plus'
        ? [
            'apps/web/src/modules/curriculum/content/chapter-kana-expansion.ts',
            'apps/web/src/modules/curriculum/content/chapter-kana-expansion.stations.ts',
            'apps/web/src/modules/curriculum/content/chapter-kana-expansion.exercises.ts',
            `apps/web/src/modules/dialogue/content/dialogue.${chapter.dialogueSlug}.yaml`,
          ]
        : [
            'apps/web/src/modules/curriculum/content/chapter-fm01.items.ts',
            'apps/web/src/modules/curriculum/content/chapter-fm01.stations.ts',
            'apps/web/src/modules/curriculum/content/chapter-fm01.exercises.ts',
            'apps/web/src/modules/dialogue/content/dialogue.first-meeting-01.yaml',
          ]),
      'apps/web/public/audio/words/manifest.json',
      'apps/web/public/audio/hostwords/manifest.json',
      'apps/web/public/audio/dialogues/manifest.json',
      'apps/web/src/modules/curriculum/kanji/n5-reference.ts',
    ],
  },
  chapter: {
    slug: chapter.slug,
    levelCode: chapter.levelCode,
    titleFa: chapter.titleFa,
    canDoFa: chapter.canDoFa,
    summaryFa: chapter.summaryFa,
    sceneFa: chapter.sceneFa,
    bandArc: chapter.bandArc,
    orderInLevel: chapter.orderInLevel,
    estMinutes: chapter.estMinutes,
    estLoad: chapter.estLoad,
    dialogueSlug: chapter.dialogueSlug,
    prerequisiteChapterSlug: chapter.prerequisiteChapterSlug,
    mastery: chapter.mastery,
    units: chapter.units,
  },
  dialogue: {
    slug: chapter.dialogueSlug,
    scene: dialogue.scene,
    lines: dialogue.lines.map((l) => ({
      id: l.id,
      speaker: l.speaker,
      coSpeaker: l.coSpeaker ?? null,
      frame: l.frame,
      tokens: l.tokens.map((t) => ({ surface: t.surface, reading: t.reading, pos: t.pos, chunk: t.chunk ?? null })),
      text: l.tokens.map((t) => t.surface).join(''),
      fa: l.fa,
      teaches: l.teaches ?? [],
      emotion: (l as unknown as { emotion?: string }).emotion ?? null,
    })),
  },
  characters,
  words: chapter.words,
  grammar: chapter.grammar,
  expressions: chapter.expressions,
  idioms: chapter.idioms ?? [],
  kanji: kanjiFacts,
  stations: chapter.stations.map(expandStation),
  exercises: chapter.exercises,
  audio: {
    words: wordsAudio.entries,
    hostwords: hostwordsAudio.entries,
    dialogueLines: dialogueAudioEntries,
  },
  registry: {
    schemaVersion: 1,
    digest: registry.digest,
    perStationKnowledge,
  },
};

/* source digest — canonical over everything the pack depends on */
const sourceDigest = sha256(
  JSON.stringify({
    chapter: snapshot.chapter,
    dialogue: snapshot.dialogue,
    words: snapshot.words,
    grammar: snapshot.grammar,
    expressions: snapshot.expressions,
    idioms: snapshot.idioms.map((i) => ({
      id: i.id,
      expressionJa: i.expressionJa,
      readingKana: i.readingKana,
      category: i.category,
      meaningFa: i.meaningFa,
      explanationFa: i.explanationFa,
      review: i.review ?? null,
    })),
    kanji: snapshot.kanji.map((k) => ({
      kanjiId: k.kanjiId,
      anchorWordIds: k.anchorWordIds,
      /* KANJI-REVIEW 2026-12-18 §٧: the dossier is pack-visible content —
       * a change to it changes the source digest (stale-pack detection). */
      conceptFa: k.conceptFa ?? null,
      components: k.components ?? null,
      mnemonicFa: k.mnemonicFa ?? null,
      readingWordIds: k.readingWordIds ?? null,
      writingWordIds: k.writingWordIds ?? null,
      writingHintFa: k.writingHintFa ?? null,
    })),
    stations: snapshot.stations,
    exercises: snapshot.exercises,
    audioWords: Object.keys(snapshot.audio.words).sort(),
    audioDialogue: Object.keys(snapshot.audio.dialogueLines).sort(),
  }),
);
(snapshot.meta as Record<string, unknown>).sourceDigest = sourceDigest;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JSON.stringify(snapshot, null, 2), 'utf8');

/* ------------------------------------------------------------------ report */

const exCount = Object.keys(snapshot.exercises).length;
const byType: Record<string, number> = {};
for (const e of Object.values(snapshot.exercises)) byType[e.type] = (byType[e.type] ?? 0) + 1;
console.log('EXTRACT OK →', path.relative(REPO_ROOT, OUT_FILE));
console.log('chapter:', chapter.slug, '| stations:', chapter.stations.length, '| exercises:', exCount);
console.log('exercise types:', JSON.stringify(byType, null, 0));
console.log(
  'words:',
  chapter.words.length,
  '| grammar:',
  chapter.grammar.length,
  '| expressions:',
  chapter.expressions.length,
  '| idioms:',
  (chapter.idioms ?? []).length,
  '| kanji:',
  kanjiFacts.length,
);
console.log('dialogue lines:', dialogue.lines.length);
console.log('registry digest:', registry.digest);
console.log('sourceDigest:', sourceDigest);
