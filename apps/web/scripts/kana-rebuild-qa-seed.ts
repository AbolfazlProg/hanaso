/** KANA REBUILD CP-5 — stage a fresh migrated+seeded QA database. */
import { runMigrations } from '../src/db/migrate';
import { runSeed } from '../src/db/seed';
import { runCurriculumSeed } from '../src/db/seed-curriculum';

const url = process.env.QA_URL!;
if (!url) throw new Error('QA_URL required');
(async () => {
  await runMigrations({ url });
  await runSeed({ url });
  await runCurriculumSeed({ url });
  console.log('seed done:', url);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
