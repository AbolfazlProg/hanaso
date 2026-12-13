/**
 * KANA REBUILD CP-4 — the honest 0019 integration test.
 *
 * Builds a fresh migrated+seeded DB (the NEW 60-station content), replays a
 * synthetic PRE-REBUILD state (old-slug rows + the full student-state
 * surface), runs 0019, asserts the reset + the untouched controls, re-runs
 * it (idempotency), then runs the rollback and asserts the archive restores.
 */
import { Pool } from 'pg';
import { runMigrations } from '../src/db/migrate';
import { runSeed } from '../src/db/seed';
import { runCurriculumSeed } from '../src/db/seed-curriculum';
import { lessonContentId, unitContentId, dialogueContentId } from '../src/db/ids';

const BASE = 'postgresql://postgres@127.0.0.1:5433/postgres';
const DB = 'hanaso_0019_test';
const URL = `postgresql://postgres@127.0.0.1:5433/${DB}`;

const U = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee'; // the "old-design learner"

let failures = 0;
function check(label: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures += 1;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${label}  (actual=${JSON.stringify(actual)} expected=${JSON.stringify(expected)})`,
  );
}

async function scalar(pool: Pool, sql: string, ...params: unknown[]) {
  const { rows } = await pool.query(sql, params);
  return Number(rows[0]!.c);
}

async function main() {
  const admin = new Pool({ connectionString: BASE, max: 1 });
  await admin.query(`DROP DATABASE IF EXISTS ${DB}`);
  await admin.query(`CREATE DATABASE ${DB}`);
  await admin.end();

  await runMigrations({ url: URL });
  await runSeed({ url: URL });
  await runCurriculumSeed({ url: URL });

  const pool = new Pool({ connectionString: URL, max: 2 });

  // ——— the synthetic PRE-REBUILD state (what production carried) ———
  const oldStationIds = ['stn-kana-h1', 'stn-kana-h5', 'stn-kana-k12-foreign', 'stn-kxp-old-hd1'].map((s) =>
    lessonContentId(s),
  );
  const unitCh01 = unitContentId('kana-foundation-01');
  const unitKxp = unitContentId('kana-expansion-01');
  const dlgWelcome = dialogueContentId('kana-welcome-01');
  const dlgKxp = dialogueContentId('kana-expansion-01');
  const fm01Station = lessonContentId('stn-fm01-02-vocab'); // control (ch02)

  // old lesson rows under the SAME unit ids (as the pre-rebuild seed wrote them)
  for (const [i, id] of oldStationIds.entries()) {
    await pool.query(
      `INSERT INTO content.lessons (id, unit_id, slug, title_fa, type, stage, "order", est_minutes, created_at, updated_at)
       VALUES ($1, $2, $3, $4, 'station', 1, $5, 10, now(), now())`,
      [id, i < 3 ? unitCh01 : unitKxp, `old-slug-${i}`, 'قدیمی', i + 1],
    );
  }

  await pool.query(
    `INSERT INTO app.station_progress (user_id, station_id, status, attempt_count, started_at, last_activity_at, updated_at)
     VALUES ($1, $2, 'completed', 1, now(), now(), now())`,
    [U, oldStationIds[0]],
  );
  await pool.query(
    `INSERT INTO app.chapter_progress (user_id, unit_id, status, started_at, updated_at)
     VALUES ($1, $2, 'stations_complete', now(), now()), ($1, $3, 'started', now(), now())`,
    [U, unitCh01, unitKxp],
  );
  await pool.query(
    `INSERT INTO app.dialogue_mastery_attempts (id, user_id, dialogue_id, attempt_no, scores, outcome, created_at)
     VALUES (gen_random_uuid(), $1, $2, 1, '{}', 'passed', now())`,
    [U, dlgWelcome],
  );
  await pool.query(
    `INSERT INTO app.practice_sessions (id, user_id, skill, kind, scope_key, item_results, started_at, completed_at)
     VALUES (gen_random_uuid(), $1, 'kana', 'focused', 'h1', '[]', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.learning_object_states (user_id, object_id, skill, state, dimension_stats, updated_at)
     VALUES ($1, 'kn-rec-hira-a', 'kana', 'introduced', '{}', now()),
            ($1, 'word-コーヒー', 'kana', 'introduced', '{}', now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.kana_srs_cards (user_id, kana_id, enrolled_station, dimensions, introduced_at, enrolled_at, updated_at, dimension_stats, phase)
     VALUES ($1, 'hiragana-a', 'stn-kana-h1', '{}', '{}', now(), now(), '{}', 'coverage')`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.kana_srs_revlogs (id, user_id, kana_id, dimension, client_review_id, rating, grade, card_before, card_after, due_after, reviewed_at)
     VALUES (gen_random_uuid(), $1, 'hiragana-a', 'recognition', gen_random_uuid(), 'good', 3, '{}', '{}', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.kana_srs_sessions (user_id, queue, position, revealed, created_at, updated_at)
     VALUES ($1, '[{"kanaId":"hiragana-a","dimension":"recognition"}]', 0, false, now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.fsrs_cards (user_id, item_id, kind, wave, enrolled_station, card, due, card_state, enrolled_at, updated_at)
     VALUES ($1, 'kn-rec-hira-a', 'legacy', 1, 'stn-kana-h1', '{}', now(), 0, now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.fsrs_revlogs (id, user_id, item_id, client_review_id, rating, grade, card_before, card_after, due_after, reviewed_at)
     VALUES (gen_random_uuid(), $1, 'kn-rec-hira-a', gen_random_uuid(), 'good', 3, '{}', '{}', now(), now())`,
    [U],
  );
  // a vocab card enrolled from an OLD kana station (loanword hostword)
  await pool.query(
    `INSERT INTO app.vocab_srs_cards (user_id, word_id, enrolled_station, facets, introduced_at, enrolled_at, updated_at)
     VALUES ($1, 'w-oldhost', 'stn-kana-h15', '{}', '{}', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.vocab_srs_revlogs (id, user_id, word_id, facet, client_review_id, rating, grade, card_before, card_after, due_after, reviewed_at)
     VALUES (gen_random_uuid(), $1, 'w-oldhost', 'recognition', gen_random_uuid(), 'good', 3, '{}', '{}', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.vocab_srs_sessions (user_id, queue, position, revealed, created_at, updated_at)
     VALUES ($1, '[{"wordId":"w-oldhost","facet":"recognition"}]', 0, false, now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.review_all_sessions (user_id, queue, position, revealed, created_at, updated_at)
     VALUES ($1, '[{"kind":"kana","id":"hiragana-a","slot":"recognition"},{"kind":"vocab","id":"w-ch02word","slot":"recognition"}]', 0, false, now(), now())`,
    [U],
  );

  // ——— the CONTROLS (must survive the reset untouched) ———
  await pool.query(
    `INSERT INTO app.station_progress (user_id, station_id, status, attempt_count, started_at, last_activity_at, updated_at)
     VALUES ($1, $2, 'completed', 1, now(), now(), now())`,
    [U, fm01Station],
  );
  await pool.query(
    `INSERT INTO app.practice_sessions (id, user_id, skill, kind, scope_key, item_results, started_at, completed_at)
     VALUES (gen_random_uuid(), $1, 'vocab', 'focused', 'fm01', '[]', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.learning_object_states (user_id, object_id, skill, state, dimension_stats, updated_at)
     VALUES ($1, 'w-watashi', 'vocab', 'introduced', '{}', now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.fsrs_cards (user_id, item_id, kind, wave, enrolled_station, card, due, card_state, enrolled_at, updated_at)
     VALUES ($1, 'w-watashi', 'w', 1, 'stn-fm01-02-vocab', '{}', now(), 0, now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.vocab_srs_cards (user_id, word_id, enrolled_station, facets, introduced_at, enrolled_at, updated_at)
     VALUES ($1, 'w-watashi', 'stn-fm01-02-vocab', '{}', '{}', now(), now())`,
    [U],
  );
  await pool.query(
    `INSERT INTO app.chapter_progress (user_id, unit_id, status, started_at, updated_at)
     VALUES ($1, $2, 'stations_complete', now(), now())`,
    [U, unitContentId('first-meeting-01')],
  );

  // baseline sanity: lessons = 91 fresh + 4 synthetic old = 95
  check('baseline lessons total', await scalar(pool, 'SELECT count(*) AS c FROM content.lessons'), 95);

  // ——— run 0019 ———
  const { execFileSync } = await import('node:child_process');
  const sql = '/home/z/my-project/hanaso-repo/ops/sql/0019_kana_rebuild_progress_reset.sql';
  const out = execFileSync(
    '/tmp/pg18/usr/lib/postgresql/18/bin/psql',
    ['-h', '127.0.0.1', '-p', '5433', '-U', 'postgres', '-d', DB, '-v', 'ON_ERROR_STOP=1', '-f', sql],
    { env: { ...process.env, PGPASSWORD: '' }, encoding: 'utf8' },
  );
  console.log(
    out
      .split('\n')
      .filter((l) =>
        /^\s*(station_progress|chapter_progress|kana_srs|fsrs_cards|practice_sessions|learning_objects|lessons)/.test(
          l,
        ),
      )
      .join('\n'),
  );

  // ——— assert the reset ———
  check(
    'kana station_progress rows',
    await scalar(
      pool,
      'SELECT count(*) AS c FROM app.station_progress sp JOIN content.lessons l ON l.id=sp.station_id WHERE l.unit_id IN ($1,$2)',
      unitCh01,
      unitKxp,
    ),
    0,
  );
  check(
    'kana chapter_progress rows',
    await scalar(pool, 'SELECT count(*) AS c FROM app.chapter_progress WHERE unit_id IN ($1,$2)', unitCh01, unitKxp),
    0,
  );
  check(
    'kana mastery attempts',
    await scalar(
      pool,
      'SELECT count(*) AS c FROM app.dialogue_mastery_attempts WHERE dialogue_id IN ($1,$2)',
      dlgWelcome,
      dlgKxp,
    ),
    0,
  );
  check(
    'kana practice sessions',
    await scalar(pool, `SELECT count(*) AS c FROM app.practice_sessions WHERE skill='kana'`),
    0,
  );
  check(
    'kana learning objects',
    await scalar(pool, `SELECT count(*) AS c FROM app.learning_object_states WHERE skill='kana'`),
    0,
  );
  check('kana srs cards', await scalar(pool, 'SELECT count(*) AS c FROM app.kana_srs_cards'), 0);
  check('kana srs revlogs', await scalar(pool, 'SELECT count(*) AS c FROM app.kana_srs_revlogs'), 0);
  check('kana srs sessions', await scalar(pool, 'SELECT count(*) AS c FROM app.kana_srs_sessions'), 0);
  check('fsrs kn- cards', await scalar(pool, `SELECT count(*) AS c FROM app.fsrs_cards WHERE item_id LIKE 'kn-%'`), 0);
  check(
    'fsrs kn- revlogs',
    await scalar(pool, `SELECT count(*) AS c FROM app.fsrs_revlogs WHERE item_id LIKE 'kn-%'`),
    0,
  );
  check(
    'vocab cards from kana stations',
    await scalar(
      pool,
      `SELECT count(*) AS c FROM app.vocab_srs_cards WHERE enrolled_station LIKE 'stn-kana-%' OR enrolled_station LIKE 'stn-kxp-%'`,
    ),
    0,
  );
  check(
    'vocab revlogs of those cards',
    await scalar(pool, 'SELECT count(*) AS c FROM app.kana_rebuild_0019_vocab_revlogs'),
    1,
  );
  check('vocab sessions of those users', await scalar(pool, `SELECT count(*) AS c FROM app.vocab_srs_sessions`), 0);
  check('review_all with kana queue', await scalar(pool, `SELECT count(*) AS c FROM app.review_all_sessions`), 0);
  check(
    'lessons kana units == 60',
    await scalar(pool, 'SELECT count(*) AS c FROM content.lessons WHERE unit_id IN ($1,$2)', unitCh01, unitKxp),
    60,
  );
  check('lessons total == 91', await scalar(pool, 'SELECT count(*) AS c FROM content.lessons'), 91);

  // ——— assert the CONTROLS survived ———
  check(
    'fm01 station_progress kept',
    await scalar(pool, 'SELECT count(*) AS c FROM app.station_progress WHERE station_id = $1', fm01Station),
    1,
  );
  check(
    'fm01 chapter_progress kept',
    await scalar(
      pool,
      'SELECT count(*) AS c FROM app.chapter_progress WHERE unit_id = $1',
      unitContentId('first-meeting-01'),
    ),
    1,
  );
  check(
    'vocab practice session kept',
    await scalar(pool, `SELECT count(*) AS c FROM app.practice_sessions WHERE skill='vocab'`),
    1,
  );
  check(
    'vocab learning object kept',
    await scalar(pool, `SELECT count(*) AS c FROM app.learning_object_states WHERE skill='vocab'`),
    1,
  );
  check(
    'w- fsrs card kept',
    await scalar(pool, `SELECT count(*) AS c FROM app.fsrs_cards WHERE item_id='w-watashi'`),
    1,
  );
  check(
    'fm01 vocab srs card kept',
    await scalar(pool, `SELECT count(*) AS c FROM app.vocab_srs_cards WHERE word_id='w-watashi'`),
    1,
  );
  check(
    'fm01 lessons kept (30 stations)',
    await scalar(
      pool,
      'SELECT count(*) AS c FROM content.lessons WHERE unit_id = $1',
      unitContentId('first-meeting-01'),
    ),
    30,
  );

  // ——— idempotency: re-run must change nothing ———
  execFileSync(
    '/tmp/pg18/usr/lib/postgresql/18/bin/psql',
    ['-h', '127.0.0.1', '-p', '5433', '-U', 'postgres', '-d', DB, '-v', 'ON_ERROR_STOP=1', '-f', sql],
    { encoding: 'utf8' },
  );
  check('re-run: lessons still 91', await scalar(pool, 'SELECT count(*) AS c FROM content.lessons'), 91);
  check(
    're-run: archive station_progress still 1',
    await scalar(pool, 'SELECT count(*) AS c FROM app.kana_rebuild_0019_station_progress'),
    1,
  );
  check(
    're-run: archive stale lessons still 4',
    await scalar(pool, 'SELECT count(*) AS c FROM app.kana_rebuild_0019_stale_lessons'),
    4,
  );
  check(
    're-run: controls still alive',
    await scalar(pool, `SELECT count(*) AS c FROM app.fsrs_cards WHERE item_id='w-watashi'`),
    1,
  );

  // ——— rollback restores ———
  const rb = '/home/z/my-project/hanaso-repo/ops/sql/0019_kana_rebuild_progress_reset_rollback.sql';
  execFileSync(
    '/tmp/pg18/usr/lib/postgresql/18/bin/psql',
    ['-h', '127.0.0.1', '-p', '5433', '-U', 'postgres', '-d', DB, '-v', 'ON_ERROR_STOP=1', '-f', rb],
    { encoding: 'utf8' },
  );
  check(
    'rollback: old station_progress back',
    await scalar(
      pool,
      `SELECT count(*) AS c FROM app.station_progress WHERE user_id=$1 AND station_id=$2`,
      U,
      oldStationIds[0],
    ),
    1,
  );
  check('rollback: kana srs card back', await scalar(pool, 'SELECT count(*) AS c FROM app.kana_srs_cards'), 1);
  check(
    'rollback: kn- fsrs card back',
    await scalar(pool, `SELECT count(*) AS c FROM app.fsrs_cards WHERE item_id LIKE 'kn-%'`),
    1,
  );
  check(
    'rollback: vocab card back',
    await scalar(pool, `SELECT count(*) AS c FROM app.vocab_srs_cards WHERE word_id='w-oldhost'`),
    1,
  );
  check(
    'rollback: review_all session back',
    await scalar(pool, `SELECT count(*) AS c FROM app.review_all_sessions`),
    1,
  );
  check('rollback: stale lessons back (95 again)', await scalar(pool, 'SELECT count(*) AS c FROM content.lessons'), 95);
  check(
    'rollback: kana mastery attempt back',
    await scalar(pool, 'SELECT count(*) AS c FROM app.dialogue_mastery_attempts'),
    1,
  );

  await pool.end();
  const admin2 = new Pool({ connectionString: BASE, max: 1 });
  await admin2.query(`DROP DATABASE ${DB}`);
  await admin2.end();

  console.log(failures === 0 ? '\nALL 0019 TESTS PASSED' : `\n${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
