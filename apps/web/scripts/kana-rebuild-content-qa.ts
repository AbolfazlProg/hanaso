/**
 * KANA REBUILD CP-5 — the content-validator + registry-validator + access QA
 * proof over the REAL bundled chapters (the same modules CI uses, run in one
 * place for the mission record).
 */
import { validateChapter, validateChapterAgainstDialogue } from '../src/modules/curriculum/validation';
import { listChapters, getChapter } from '../src/modules/curriculum/content';
import { LEVELS_BY_CODE } from '../src/modules/curriculum/content/levels';
import { loadDialogue } from '../src/modules/dialogue/server';
import { KANA_EXERCISES } from '../src/modules/curriculum/content/chapter-kana01.exercises';
import { KXP_EXERCISES } from '../src/modules/curriculum/content/chapter-kana-expansion.exercises';
import { execFileSync } from 'node:child_process';

let failures = 0;
function check(label: string, ok: boolean, detail = '') {
  if (!ok) failures += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);
}

// ——— 1) Content Validator over every bundled chapter ———
const chapters = listChapters();
console.log(`bundled chapters: ${chapters.map((c) => c.slug).join(', ')}\n`);
for (const ch of chapters) {
  const level = LEVELS_BY_CODE[ch.levelCode]!;
  const lineIds = loadDialogue(ch.dialogueSlug).lines.map((l) => l.id);
  const violations = [...validateChapter(ch, level), ...validateChapterAgainstDialogue(ch, level, lineIds)];
  check(
    `validateChapter(${ch.slug}) = 0 violations`,
    violations.length === 0,
    violations.length ? JSON.stringify(violations.slice(0, 3)) : '',
  );
}

// ——— 2) the two rebuilt chapters: structure facts ———
const ch01 = getChapter('kana-foundation-01')!;
const kxp = getChapter('kana-expansion-01')!;
check('ch01 has 32 stations', ch01.stations.length === 32, `got ${ch01.stations.length}`);
check('kxp has 28 stations', kxp.stations.length === 28, `got ${kxp.stations.length}`);
check('kxp prerequisiteChapterSlug === kana-foundation-01', kxp.prerequisiteChapterSlug === 'kana-foundation-01');
const coreCh01 = ch01.stations.filter((s) => s.core);
const coreKxp = kxp.stations.filter((s) => s.core);
check('ch01 core stations = 30', coreCh01.length === 30, `got ${coreCh01.length}`);
check('kxp core stations = 26', coreKxp.length === 26, `got ${coreKxp.length}`);

// exercise counts (the chapter banks)
console.log(`ch01: ${ch01.stations.length} stations · exercise bank ${KANA_EXERCISES.length}`);
console.log(`kxp:  ${kxp.stations.length} stations · exercise bank ${KXP_EXERCISES.length}`);
check('ch01 exercise bank non-empty', KANA_EXERCISES.length > 500, `bank ${KANA_EXERCISES.length}`);
check('kxp exercise bank non-empty', KXP_EXERCISES.length > 200, `bank ${KXP_EXERCISES.length}`);

// ——— 3) Knowledge Registry validator (unit test entry) ———
console.log('\n— knowledge-registry unit suite —');
const out = execFileSync('npx', ['vitest', 'run', 'tests/unit/knowledge-registry.test.ts'], {
  encoding: 'utf8',
  cwd: process.cwd(),
});
const m = out.match(/Tests\s+(\d+ passed)/);
check('knowledge-registry.test.ts all pass', !!m, m?.[1] ?? 'no match');
if (!m) console.log(out.split('\n').slice(-20).join('\n'));

// ——— 4) kana content-integrity + visual-confusable guards ———
console.log('\n— kana integrity guards —');
for (const f of [
  'tests/unit/kana-content-integrity-remediation.test.ts',
  'tests/unit/kana-visual-confusable-guard.test.ts',
]) {
  const o = execFileSync('npx', ['vitest', 'run', f], { encoding: 'utf8', cwd: process.cwd() });
  const mm = o.match(/Tests\s+\d+ passed/);
  check(`${f} all pass`, !!mm, mm?.[1] ?? '');
}

console.log(failures === 0 ? '\nALL CONTENT/REGISTRY QA PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
