#!/usr/bin/env tsx
/** Print the real EQA findings for the current bundled chapters (errors only). */
import { runEqa } from '../src/modules/curriculum/eqa/run';
import { CHAPTERS, LEVELS_BY_CODE, LEVEL_POLICIES } from '../src/modules/curriculum/content';
import { EQA_WAIVERS } from '../src/modules/curriculum/content/eqa-waivers';

const result = runEqa(CHAPTERS, LEVELS_BY_CODE, LEVEL_POLICIES, EQA_WAIVERS);
console.log('PASS:', result.pass);
for (const c of result.chapters) {
  if (c.chapter.slug !== 'first-meeting-01') continue;
  console.log(
    `\n== ${c.chapter.slug}: errors=${c.unwaivedErrors.length} waived=${c.waived.length} review=${c.review.length}`,
  );
  for (const f of c.unwaivedErrors) console.log(`[ERR] ${f.gate} ${f.subject} ${f.rule}: ${f.messageFa}`);
  for (const f of c.waived)
    console.log(`[WV] ${f.finding.gate} ${f.finding.subject} ${f.finding.rule}: ${f.finding.messageFa}`);
}
console.log('\nCOURSE findings:', result.courseFindings.length);
for (const f of result.courseFindings) console.log(`[${f.severity}] ${f.gate} ${f.subject} ${f.rule}: ${f.messageFa}`);
console.log('stale waivers:', result.staleWaivers.length, 'duplicates:', result.duplicateWaivers.length);
