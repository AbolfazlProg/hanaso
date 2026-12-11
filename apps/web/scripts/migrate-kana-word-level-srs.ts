/**
 * HANASO — KANA WORD-LEVEL SRS DATA MIGRATION RUNNER (owner mission 2026-12-11).
 *
 * Usage (from apps/web):
 *   DATABASE_URL=... corepack pnpm exec tsx scripts/migrate-kana-word-level-srs.ts --dry-run
 *   DATABASE_URL=... corepack pnpm exec tsx scripts/migrate-kana-word-level-srs.ts --apply
 *   corepack pnpm exec tsx scripts/migrate-kana-word-level-srs.ts --fixture --dry-run
 *
 * Same contract as the vocab runner: additive migration 0017, DRY RUN default,
 * `--apply` creates a full backup table then updates each row in ONE
 * transaction; idempotent (rows with a word-level `card` are skipped unless
 * `--force`); no revlog is ever modified or deleted.
 */
import { Pool } from 'pg';
import type { Card } from 'ts-fsrs';

import {
  kanaMigrationSummary,
  migrateKanaToWordLevel,
  type KanaMigrationRevlogInput,
} from '../src/modules/vocab-srs/word-level-migration';
import type { KanaDimensionPerf, KanaSrsDimension } from '../src/modules/kana-srs/scheduler';

interface KanaCardRow {
  user_id: string;
  kana_id: string;
  dimensions: Partial<Record<KanaSrsDimension, Card>> | null;
  card: Card | null;
  introduced_at: Record<string, string> | null;
  dimension_stats: Partial<Record<string, KanaDimensionPerf>> | null;
}

interface KanaRevlogRow {
  user_id: string;
  kana_id: string;
  dimension: string;
  rating: 'again' | 'hard' | 'good' | 'easy';
  reviewed_at: Date;
  card_before: Card | null;
}

async function main(): Promise<void> {
  if (process.argv.includes('--fixture')) {
    runFixture();
    return;
  }
  const apply = process.argv.includes('--apply');
  const force = process.argv.includes('--force');
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is required (the migration reads the real kana tables).');

  const pool = new Pool({ connectionString: url, max: 2 });
  try {
    const { rows: cardRows } = await pool.query<KanaCardRow>(
      `select user_id, kana_id, dimensions, card, introduced_at, dimension_stats
         from app.kana_srs_cards
        order by user_id, kana_id`,
    );
    const { rows: revlogRows } = await pool.query<KanaRevlogRow>(
      `select user_id, kana_id, dimension, rating, reviewed_at, card_before
         from app.kana_srs_revlogs
        order by user_id, kana_id, reviewed_at asc`,
    );

    const revlogsByKana = new Map<string, KanaMigrationRevlogInput[]>();
    for (const row of revlogRows) {
      const key = `${row.user_id}\u0000${row.kana_id}`;
      const list = revlogsByKana.get(key) ?? [];
      list.push({
        dimension: row.dimension,
        rating: row.rating,
        reviewedAt: new Date(row.reviewed_at),
        cardBefore: row.card_before,
      });
      revlogsByKana.set(key, list);
    }

    const updates: Array<{
      userId: string;
      kanaId: string;
      card: Card;
      legacyDimensions: Partial<Record<KanaSrsDimension, Card>>;
      dimensionStats: Partial<Record<KanaSrsDimension, KanaDimensionPerf>>;
      introducedAt: Record<string, string>;
      phase: 'coverage' | 'adaptive';
    }> = [];
    let skipped = 0;
    const now = new Date();

    for (const row of cardRows) {
      if (row.card && !force) {
        skipped += 1;
        continue;
      }
      const dimensions = row.dimensions ?? {};
      const result = migrateKanaToWordLevel({
        kanaId: row.kana_id,
        dimensions,
        revlogs: revlogsByKana.get(`${row.user_id}\u0000${row.kana_id}`) ?? [],
        introducedAt: row.introduced_at ?? {},
        now,
      });
      const summary = kanaMigrationSummary(result);
      console.log(
        `${row.user_id.slice(0, 8)}… ${row.kana_id}: ${summary.strategy} | revlogs=${summary.revlogCount} | dims=${summary.sourceDimensions.join(',') || '-'} | state=${summary.state} reps=${summary.reps} due=${summary.dueAt} phase=${summary.phase}`,
      );
      updates.push({
        userId: row.user_id,
        kanaId: row.kana_id,
        card: result.card,
        legacyDimensions: dimensions,
        dimensionStats: result.dimensionStats,
        introducedAt: result.introducedAt,
        phase: result.phase,
      });
    }

    console.log(
      `\nmode=${apply ? 'APPLY' : 'DRY RUN'} | rows=${cardRows.length} | toMigrate=${updates.length} | skipped=${skipped}`,
    );
    if (!apply) {
      console.log('dry run: no write performed. Re-run with --apply to migrate.');
      return;
    }
    if (updates.length === 0) return;

    const backupTable = `kana_srs_cards_bak_word_level_${now
      .toISOString()
      .replace(/[-:TZ.]/g, '')
      .slice(0, 14)}`;
    const client = await pool.connect();
    try {
      await client.query('begin');
      await client.query(`create table app.${backupTable} as select * from app.kana_srs_cards`);
      for (const u of updates) {
        await client.query(
          `update app.kana_srs_cards
              set card = $1::jsonb,
                  legacy_dimensions = $2::jsonb,
                  dimension_stats = $3::jsonb,
                  introduced_at = $4::jsonb,
                  phase = $5,
                  focus_dimension = null,
                  focus_streak = 0,
                  updated_at = now()
            where user_id = $6 and kana_id = $7`,
          [
            JSON.stringify(u.card),
            JSON.stringify(u.legacyDimensions),
            JSON.stringify(u.dimensionStats),
            JSON.stringify(u.introducedAt),
            u.phase,
            u.userId,
            u.kanaId,
          ],
        );
      }
      await client.query('commit');
      console.log(`applied ${updates.length} rows; backup table: app.${backupTable}`);
    } catch (err) {
      await client.query('rollback');
      throw err;
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

/** A no-database dry run of the SAME mapping, for local/CI evidence. */
function runFixture(): void {
  const now = new Date('2026-12-11T00:00:00.000Z');
  const base = {
    state: 0 as const,
    stability: 0,
    difficulty: 0,
    due: now,
    last_review: undefined,
    reps: 0,
    lapses: 0,
    elapsed_days: 0,
    scheduled_days: 0,
    learning_steps: 0,
  };
  const dimensions = {
    recognition: { ...base, reps: 2, stability: 5, due: new Date('2026-11-20T10:00:00.000Z') },
    listening: { ...base, reps: 1, stability: 2, due: new Date('2026-11-10T10:00:00.000Z') },
  };
  const revlogs: KanaMigrationRevlogInput[] = [
    { dimension: 'recognition', rating: 'good', reviewedAt: new Date('2026-10-01T10:00:00.000Z') },
    { dimension: 'recognition', rating: 'good', reviewedAt: new Date('2026-10-15T10:00:00.000Z') },
    { dimension: 'listening', rating: 'again', reviewedAt: new Date('2026-11-01T10:00:00.000Z') },
  ];
  const result = migrateKanaToWordLevel({ kanaId: 'hira-a', dimensions, revlogs, now });
  console.log('KANA FIXTURE DRY RUN (no database):', JSON.stringify(kanaMigrationSummary(result), null, 2));
}

main().catch((err) => {
  console.error('[kana-word-level-srs-migration] FAILED:', err);
  process.exit(1);
});
