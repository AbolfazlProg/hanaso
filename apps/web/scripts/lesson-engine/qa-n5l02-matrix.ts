/**
 * N5-LESSON-02 independent QA matrix (replacement-agent mission, phase 3).
 * Loads the REAL published module (the exact object production serves) and
 * prints the structural QA: station order/slugs/core, vocab hosts for the
 * mission's two sensitive sentences' words, teachesConcepts, kanji ids,
 * exercise counts, duplicate slugs, fsrs items.
 * Run: npx tsx scripts/lesson-engine/qa-n5l02-matrix.ts
 */
import { CHAPTER_N5_LESSON_02 } from '@/modules/curriculum/content/chapter-l02';
import type { Chapter } from '@/modules/curriculum/types';

const ch = CHAPTER_N5_LESSON_02 as Chapter;
const stations = ch.stations as any[];
const words = (ch as any).words ?? [];
const exercises = (ch as any).exercises ?? {};

const lines: string[] = [];
const p = (s = '') => lines.push(s);

p(
  `chapter=${ch.slug} stations=${stations.length} words=${words.length} grammar=${(ch as any).grammar?.length ?? 0} exercises=${Object.keys(exercises).length} est=${(ch as any).estMinutes}`,
);
p('');

// --- vocab hosts for the sensitive words -----------------------------------
const widx = new Map<string, any>(words.map((w: any) => [w.surface, w]));
for (const t of ['その', 'あの', 'かばん', 'きれい', 'ちち', 'はは']) {
  const hosts: string[] = [];
  for (const s of stations) {
    for (const b of s.blocks ?? []) {
      if ((b.kind === 'vocab-card' || b.kind === 'card') && (b.wordId === t || b.word === t || b.surface === t))
        hosts.push(s.slug);
    }
    if ((s.vocabTargetIds ?? []).includes(t)) hosts.push(s.slug + '(vt)');
  }
  const w = widx.get(t);
  p(
    `${t}: inWords=${!!w} teachHosts=${[...new Set(hosts)].join(',') || '-'} lineRefs=${JSON.stringify(w?.lineRefs ?? null)}`,
  );
}
p('');

// --- grammar / teachesConcepts ----------------------------------------------
p(`grammarIds=${((ch as any).grammar ?? []).map((g: any) => g.id).join(', ')}`);
for (const s of stations) {
  if (s.teachesConcepts?.length) {
    const derived = s.teachesConcepts.filter((c: string) => !String(c).startsWith(`${ch.slug}:${s.slug}:`));
    if (derived.length) p(`EXTRA teachesConcepts ${s.slug} -> ${derived.join(', ')}`);
  }
}
p('');

// --- full station table -------------------------------------------------------
let totEx = 0;
let totBlocks = 0;
const slugs: string[] = [];
p(`${'#'.padStart(2)} ${'station slug'.padEnd(31)} core blocks exer prereq`);
for (let i = 0; i < stations.length; i++) {
  const s = stations[i];
  slugs.push(s.slug);
  const exb = (s.blocks ?? []).filter((b: any) => b.kind === 'exercise');
  totEx += exb.length;
  totBlocks += (s.blocks ?? []).length;
  p(
    `${String(i + 1).padStart(2)} ${String(s.slug).padEnd(31)} ${String(!!s.core).padEnd(5)} ${String((s.blocks ?? []).length).padStart(6)} ${String(exb.length).padStart(4)} ${JSON.stringify(s.prerequisites ?? [])}`,
  );
}
p('');
p(`totalBlocks=${totBlocks} totalExerciseBlocks=${totEx}`);
p(`allSlugsUnique=${new Set(slugs).size === slugs.length}`);
p(`core27AllCore=${stations.slice(0, 27).every((s) => !!s.core)}`);
p(`last3AllIslands=${stations.slice(-3).every((s) => !s.core)}`);

// --- kanji refs in kanji stations ---------------------------------------------
for (const s of stations.filter((s) => s.slug.includes('kanji'))) {
  const kj: string[] = [];
  for (const b of s.blocks ?? []) {
    const blob = JSON.stringify(b);
    const m = blob.match(/kj-[0-9a-f]{4}/g);
    if (m) kj.push(...m);
  }
  p(`kanjiStation ${s.slug}: ${[...new Set(kj)].join(',')}`);
}
p('');

// --- fsrs identity uniqueness ---------------------------------------------------
const fsrs: string[] = [];
for (const s of stations) fsrs.push(...(s.fsrsItems ?? []));
const dup = fsrs.filter((x, i) => fsrs.indexOf(x) !== i);
p(`fsrsItemsTotal=${fsrs.length} unique=${new Set(fsrs).size} duplicated=${dup.length ? dup.join(',') : 'none'}`);

// --- the two sensitive sentences -----------------------------------------------
for (const needle of ['そのひとは わたしの ちちです', 'あの かばんは きれいです', 'あのかばんは きれいです']) {
  const hits: string[] = [];
  stations.forEach((s, idx) => {
    for (const b of s.blocks ?? []) {
      if (JSON.stringify(b).includes(needle)) {
        hits.push(`${s.slug}(#${idx + 1})`);
        break;
      }
    }
  });
  p(`sentence "${needle}" appears in: ${hits.join(', ') || 'NOWHERE'}`);
}
p(`dialogueSlug=${(ch as any).dialogueSlug}`);
p(`pedagogicalStandard=${JSON.stringify((ch as any).pedagogicalStandard)}`);

console.log(lines.join('\n'));
