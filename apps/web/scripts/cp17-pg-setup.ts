/**
 * POST-RELEASE CP17 — one-shot local PG setup: create the QA database with
 * the FULL curriculum seed (every chapter's station lessons rows — the
 * station_progress FK the lesson-walk QA needs). The same migrate/seed code
 * paths production uses; QA-isolated only.
 */
import { Pool } from 'pg';
import { runMigrations } from '../src/db/migrate';
import { runCurriculumSeed } from '../src/db/seed-curriculum';

const URL = process.env.QA_DATABASE_URL ?? 'postgresql://z@127.0.0.1:54329/postgres';
const NAME = process.env.QA_DATABASE_NAME ?? 'hanaso_cp17';

async function main() {
  const admin = new Pool({ connectionString: URL });
  await admin.query(`DROP DATABASE IF EXISTS ${NAME};`);
  await admin.query(`CREATE DATABASE ${NAME};`);
  await admin.end();

  const appUrl = URL.replace(/\/[^/]+$/, `/${NAME}`);
  const mig = await runMigrations({ url: appUrl });
  const seed = await runCurriculumSeed({ url: appUrl });
  console.log(JSON.stringify({ ok: true, db: NAME, migrations: mig.migrationsFolder, seed }));
  process.exit(0);
}

main().catch((err) => {
  console.error('setup failed:', (err as Error).message);
  process.exit(1);
});
