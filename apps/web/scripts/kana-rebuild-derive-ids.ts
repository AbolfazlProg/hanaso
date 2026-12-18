/**
 * KANA REBUILD CP-4 — derive the REAL deterministic ids for the 0019 reset SQL
 * straight from the shipped code (db/ids.ts + listChapters()), so the SQL
 * carries verified ids, not hand-copied guesses.
 */
import { writeFileSync } from 'node:fs';
import { dialogueContentId, lessonContentId, unitContentId } from '../src/db/ids';
import { listChapters } from '../src/modules/curriculum/content';

const TARGETS = new Set(['kana-foundation-01', 'kana-expansion-01']);

interface Out {
  chapters: Array<{
    slug: string;
    unitId: string;
    dialogueSlug: string;
    dialogueId: string;
    stations: Array<{ slug: string; id: string; title: string; order: number }>;
  }>;
}

const out: Out = { chapters: [] };

for (const ch of listChapters()) {
  if (!TARGETS.has(ch.slug)) continue;
  out.chapters.push({
    slug: ch.slug,
    unitId: unitContentId(ch.slug),
    dialogueSlug: ch.dialogueSlug,
    dialogueId: dialogueContentId(ch.dialogueSlug),
    stations: ch.stations.map((s) => ({
      slug: s.slug,
      id: lessonContentId(s.slug),
      title: s.titleFa,
      order: s.order,
    })),
  });
}

if (out.chapters.length !== 2) throw new Error(`expected exactly 2 target chapters, got ${out.chapters.length}`);

writeFileSync('/tmp/kana-rebuild-ids.json', JSON.stringify(out, null, 2));

for (const ch of out.chapters) {
  console.log(`\n## ${ch.slug} — unit ${ch.unitId} — dialogue ${ch.dialogueSlug} (${ch.dialogueId})`);
  console.log(`   stations: ${ch.stations.length}`);
  for (const s of ch.stations) console.log(`   ${String(s.order).padStart(2, '0')} ${s.slug} → ${s.id}`);
}
console.log(
  '\nTOTAL stations:',
  out.chapters.reduce((n, c) => n + c.stations.length, 0),
);
