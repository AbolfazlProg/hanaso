/**
 * HANASO — the n5-lesson-02 PUBLISHED-module generator (MISSION-6 redesign, 2027-01-01; booklet lesson 2 in full).
 *
 * The PUBLISH step the Lesson Engine's production guide defines: "publish = register
 * a generated module". This script compiles the validated draft YAML through the
 * SAME compileEngineChapter path the runtime preview uses, applies the documented
 * publish-time post-processing, and emits the real content module
 * (src/modules/curriculum/content/chapter-l02.ts); the registry update is manual
 * (content/index.ts — one import + one array entry, reviewed in the PR).
 *
 * Documented post-processing (each item has a written reason — the run report):
 *  1. pedagogicalStandard { id, version } — the HANASO-PEDAGOGICAL-STANDARD v1.0.0
 *     record every L2+ published chapter must carry (validation.ts RULES.standardVersion).
 *  2. summaryFa / sceneFa — the authored Persian scene copy (the compile's generic
 *     draft-summary strings are authoring-layer placeholders).
 *  3. mastery.weights — the authored domain emphasis (M1 .15, M2 .25, M3 .3, M4 .1,
 *     M5 .2 — listening has REAL VOICEVOX audio for all 17 booklet lines).
 *  4. The compile output is otherwise VERBATIM (ids, steps, blocks, exercises,
 *     fsrs cards, lineRefs — no hand-editing of the walk).
 *
 * Source of truth: content/lesson-engine/n5-lesson-02.yaml — the lesson-2 redesign the owner's
 * 2026-12-31 review ordered (booklet lesson 2 in full: 17 turns, the booklet cast ラジ / あんどう,
 * read-only dialogue anchor, topic-specialised stations, kanji 母, images for concrete nouns, strict
 * prerequisites), authored with the hanaso-chapter-authoring Skill 2.0.0 and its owner-law checker.
 * The runtime dialogue asset (src/modules/dialogue/content/dialogue.n5-lesson-02.yaml) and its audio
 * (public/audio/dialogues/s-n5-lesson-02-l*, scripts/gen-n5l02r-dialogue-audio.mjs) ship with it.
 *
 * Run: corepack pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 * Then format the generated module (the repo's format:check gate is Prettier):
 *   corepack pnpm --filter web exec prettier --write src/modules/curriculum/content/chapter-l02.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parse as parseYaml } from 'yaml';
import { engineChapterSchema, compileEngineChapter } from '@/modules/lesson-engine';
import type { Chapter } from '@/modules/curriculum/types';

const DRAFT = 'content/lesson-engine/n5-lesson-02.yaml';
const OUT = 'src/modules/curriculum/content/chapter-l02.ts';

const parsed = engineChapterSchema.parse(parseYaml(readFileSync(DRAFT, 'utf8')));
const { chapter, findings } = compileEngineChapter(parsed);
const hard = findings.filter((f) => f.severity === 'hard');
if (hard.length > 0) {
  console.error(
    `draft compile has HARD findings — refusing to publish:\n${hard.map((f) => `[${f.rule}] ${f.location}: ${f.message}`).join('\n')}`,
  );
  process.exit(1);
}

const published: Chapter = {
  ...chapter,
  /* 2. the authored scene copy (the compile carries draft placeholders). */
  summaryFa:
    'راج — همکارِ آندو — شب با مدارکِ کارِ فردا به خانهٔ او می‌آید: در را می‌زند، خودش را معرفی می‌کند، آندو او را به داخل دعوت می‌کند و چای تعارف می‌کند؛ راج عکسِ خانواده را می‌بیند، دربارهٔ اعضای آن می‌پرسد و تعدادشان را می‌شمارد.',
  sceneFa:
    'خانهٔ آندو، شب — راج (همکارِ آندو از همان شرکت) با مدارکِ کارِ فردا به دیدنش آمده؛ آندو در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند؛ راج عکسِ خانواده را می‌بیند و دربارهٔ آن می‌پرسد.',
  /* 1. the standard record (validation.ts — every L2+ chapter). */
  pedagogicalStandard: { id: 'HANASO-PEDAGOGICAL-STANDARD', version: '1.0.0' },
  /* 3. the authored mastery emphasis over the compile's flat weights. */
  mastery: {
    ...chapter.mastery,
    weights: { M1: 0.15, M2: 0.25, M3: 0.3, M4: 0.1, M5: 0.2 },
  },
} as Chapter;

const body = JSON.stringify(published, null, 1).replace(/"([a-zA-Z0-9_-]+)":/g, '"$1":'); // keep quoted keys (Persian values must stay strings)

const file = `/**
 * HANASO — Chapter: n5-lesson-02 «このひとは だれですか» — booklet lesson 2 in full
 * (MISSION-6 redesign, 2027-01-01 — replaces chapter 2A «پیش در خانهٔ یامادا: اشاره‌گرها»).
 *
 * GENERATED MODULE — do not hand-edit: the source of truth is
 * content/lesson-engine/n5-lesson-02.yaml (authored with the hanaso-chapter-authoring Skill 2.0.0
 * from the owner's booklet lesson 2: all 17 dialogue turns with the booklet cast ラジ / あんどう)
 * compiled through compileEngineChapter, with the documented publish-time post-processing recorded in
 * scripts/lesson-engine/publish-n5l02.ts (pedagogicalStandard, scene copy, mastery weights).
 * Regenerate with: pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 *
 * The chapter: a read-only dialogue anchor, topic-specialised vocabulary / expression / grammar
 * stations (pointers, family, numbers, counting people), one kanji station (母), practice, transfer,
 * an optional review and a 12-item mastery bank (M4 = real listening on the 17 booklet lines),
 * prerequisite first-meeting-01.
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = ${body} as Chapter;
`;

writeFileSync(OUT, file, 'utf8');
console.log(
  `written ${OUT}: stations=${published.stations.length} exercises=${Object.keys(published.exercises).length} words=${published.words.length} est=${published.estMinutes}`,
);
console.log('register it: content/index.ts — import + CHAPTERS array entry.');
