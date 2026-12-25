/**
 * POST-RELEASE CP13 — one-shot local PG setup: create the QA database,
 * apply every committed migration, run the content seed. Mirrors what the
 * integration helpers do (the SAME code paths production uses).
 */
import { Pool } from 'pg';
import { runMigrations } from '../src/db/migrate';
import { runSeed } from '../src/db/seed';

const URL = process.env.QA_DATABASE_URL ?? 'postgresql://z@127.0.0.1:54329/postgres';
const NAME = process.env.QA_DATABASE_NAME ?? 'hanaso_cp13';

async function main() {
  const admin = new Pool({ connectionString: URL });
  await admin.query(`DROP DATABASE IF EXISTS ${NAME};`);
  await admin.query(`CREATE DATABASE ${NAME};`);
  await admin.end();

  const appUrl = URL.replace(/\/[^/]+$/, `/${NAME}`);
  const mig = await runMigrations({ url: appUrl });
  const seed = await runSeed({ url: appUrl });
  console.log(JSON.stringify({ ok: true, db: NAME, migrations: mig.migrationsFolder, seed }));
  process.exit(0);
}

main().catch((err) => {
  console.error('setup failed:', (err as Error).message);
  process.exit(1);
});
