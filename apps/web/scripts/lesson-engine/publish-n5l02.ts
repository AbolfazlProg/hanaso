/**
 * HANASO — the n5-lesson-02 PUBLISHED-module generator (N5-LESSON-02-INTEGRATION 2026-12).
 *
 * The PUBLISH step the Lesson Engine's production guide defines: "publish = register
 * a generated module". This script compiles the validated draft YAML through the
 * SAME compileEngineChapter path the runtime preview uses, applies the documented
 * publish-time post-processing, and emits the real content module
 * (src/modules/curriculum/content/chapter-l02.ts) + this registry update is manual
 * (content/index.ts — one import + one array entry, reviewed in the PR).
 *
 * Documented post-processing (each item has a written reason — the run report):
 *  1. pedagogicalStandard { id, version } — the HANASO-PEDAGOGICAL-STANDARD v1.0.0
 *     record every L2+ published chapter must carry (validation.ts RULES.standardVersion).
 *  2. summaryFa / sceneFa — the authored Persian scene copy (the compile's generic
 *     draft-summary strings are authoring-layer placeholders).
 *  3. mastery.weights — the authored domain emphasis (M1 .15, M2 .25, M3 .15, M4 .3,
 *     M5 .15 — the pointing system + the family/counting domain carry the chapter)
 *     instead of the compile's flat default.
 *  4. The compile output is otherwise VERBATIM (ids, steps, blocks, exercises,
 *     fsrs cards, lineRefs — no hand-editing of the walk).
 *
 * Run: corepack pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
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
    'راج — همکارِ یامادا — با مدارک کاریِ فردا به خانهٔ او می‌آید: در می‌زند، دعوت به داخل می‌شود و چای تعارف می‌شود؛ بعد دو نفر کنار عکس خانواده، اعضای خانواده و تعدادشان را برای هم توضیح می‌دهند. یک مکالمه در دو صحنه، و در پایان مأموریت معرفی خانوادهٔ تازه.',
  sceneFa:
    'خانهٔ یامادا، بعدازظهر — راج (همکارِ یامادا از همان شرکت) با مدارک کاریِ فردا به دیدنش آمده؛ یامادا در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند. در اتاق، عکس قاب‌گرفته‌ای از خانوادهٔ یامادا دیده می‌شود و گفت‌وگو به معرفی خانواده و شمارش اعضا می‌رسد.',
  /* 1. the standard record (validation.ts — every L2+ chapter). */
  pedagogicalStandard: { id: 'HANASO-PEDAGOGICAL-STANDARD', version: '1.0.0' },
  /* 3. the authored mastery emphasis over the compile's flat weights. */
  mastery: {
    ...chapter.mastery,
    weights: { M1: 0.15, M2: 0.25, M3: 0.15, M4: 0.3, M5: 0.15 },
  },
} as Chapter;

const body = JSON.stringify(published, null, 1).replace(/"([a-zA-Z0-9_-]+)":/g, '"$1":'); // keep quoted keys (Persian values must stay strings)

const file = `/**
 * HANASO — Chapter: n5-lesson-02 «この人は誰ですか」 (N5-LESSON-02-INTEGRATION 2026-12).
 *
 * GENERATED MODULE — do not hand-edit: the source of truth is
 * content/lesson-engine/n5-lesson-02.yaml (built by scripts/lesson-engine/build-n5l02-yaml.py
 * from the owner-authored content package + the Gate-P1 CurriculumPlan) compiled through
 * compileEngineChapter, with the documented publish-time post-processing recorded in
 * scripts/lesson-engine/publish-n5l02.ts (pedagogicalStandard, scene copy, mastery
 * weights). Regenerate with: pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 *
 * The chapter: 30 stations (27 core + 3 optional islands), 17-turn booklet-verbatim
 * dialogue, 73 vocab identities, 2 grammar clusters (gr-l02-kono-n,
 * gr-l02-kore-sore-are — ね deepens fm01's gr-desune, no new identity), 6 expressions,
 * kanji 母/父 (kj-6bcd/kj-7236), the 24-item exit-check mastery bank (forms A+B),
 * prerequisite first-meeting-01. Honest limitations recorded in the draft's flags:
 * stations 7/19 are text/written-awareness activities (no audio asset exists yet).
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = ${body} as Chapter;
`;

writeFileSync(OUT, file, 'utf8');
console.log(
  `written ${OUT}: stations=${published.stations.length} exercises=${Object.keys(published.exercises).length} words=${published.words.length} est=${published.estMinutes}`,
);
console.log('register it: content/index.ts — import + CHAPTERS array entry.');
