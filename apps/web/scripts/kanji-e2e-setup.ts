/**
 * KANJI-ADAPTIVE-SRS e2e setup — migrate + seed the dedicated hanaso_e2e
 * database (the EXACT production code paths: src/db/migrate.ts + seed.ts +
 * seed-curriculum.ts), then no-op. Run with tsx from apps/web.
 */
import { runMigrations } from '../src/db/migrate';
import { runSeed } from '../src/db/seed';
import { runCurriculumSeed } from '../src/db/seed-curriculum';

const url = process.env.DIRECT_DATABASE_URL!;
if (!url) throw new Error('DIRECT_DATABASE_URL required');

await runMigrations({ url });
await runSeed({ url });
await runCurriculumSeed({ url });
console.log('e2e database ready:', url.replace(/:[^:@/]+@/, ':***@'));
