/**
 * HANASO — WORD-LEVEL SRS DATA MIGRATION RUNNER (owner mission 2026-12-11 §۵).
 *
 * Usage (from apps/web):
 *   DATABASE_URL=... corepack pnpm exec tsx scripts/migrate-word-level-srs.ts --dry-run
 *   DATABASE_URL=... corepack pnpm exec tsx scripts/migrate-word-level-srs.ts --apply
 *
 * Contract:
 *  - additive columns only (migration 0016); this script fills them;
 *  - DRY RUN is the default: it prints the per-word mapping summary and writes
 *    NOTHING;
 *  - `--apply` first creates a full backup table
 *    (`app.vocab_srs_cards_bak_word_level_<timestamp>`), then updates each row
 *    in ONE transaction; a failure rolls the whole batch back;
 *  - idempotent: rows that already carry a word-level `card` are skipped
 *    (pass `--force` to re-derive them);
 *  - no revlog row is ever modified or deleted; the old per-facet map is
 *    archived verbatim in `legacy_facets`.
 */
import { Pool } from 'pg';
import type { Card } from 'ts-fsrs';

import {
  migrateWordToWordLevel,
  migrationSummary,
  type MigrationRevlogInput,
} from '../src/modules/vocab-srs/word-level-migration';
import type { VocabFacetPerf, VocabSrsFacet } from '../src/modules/vocab-srs/scheduler';

interface CardRow {
  user_id: string;
  word_id: string;
  facets: Partial<Record<VocabSrsFacet, Card>> | null;
  card: Card | null;
  introduced_at: Record<string, string> | null;
  facet_stats: Partial<Record<string, VocabFacetPerf>> | null;
}

interface RevlogRow {
  user_id: string;
  word_id: string;
  facet: string;
  rating: 'again' | 'hard' | 'good' | 'easy';
  reviewed_at: Date;
  card_before: Card | null;
}


/** A no-database dry run of the SAME mapping, for local/CI evidence. It
 *  exercises the reporting path without touching any real row. */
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
  const facets = {
    recognition: { ...base, reps: 2, stability: 5, due: new Date('2026-11-20T10:00:00.000Z') },
    listening: { ...base, reps: 1, stability: 2, due: new Date('2026-11-10T10:00:00.000Z') },
  };
  const revlogs: MigrationRevlogInput[] = [
    { facet: 'recognition', rating: 'good', reviewedAt: new Date('2026-10-01T10:00:00.000Z') },
    { facet: 'recognition', rating: 'good', reviewedAt: new Date('2026-10-15T10:00:00.000Z') },
    { facet: 'listening', rating: 'again', reviewedAt: new Date('2026-11-01T10:00:00.000Z') },
  ];
  const result = migrateWordToWordLevel({ wordId: 'voc-watashi', facets, revlogs, now });
  console.log('FIXTURE DRY RUN (no database):', JSON.stringify(migrationSummary(result), null, 2));
}

async function main(): Promise<void> {
  if (process.argv.includes('--fixture')) {
    runFixture();
    return;
  }
  const apply = process.argv.includes('--apply');
  const force = process.argv.includes('--force');
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is required (the migration reads the real vocab tables).');

  const pool = new Pool({ connectionString: url, max: 2 });
  try {
    const { rows: cardRows } = await pool.query<CardRow>(
      `select user_id, word_id, facets, card, introduced_at, facet_stats
         from app.vocab_srs_cards
        order by user_id, word_id`,
    );
    const { rows: revlogRows } = await pool.query<RevlogRow>(
      `select user_id, word_id, facet, rating, reviewed_at, card_before
         from app.vocab_srs_revlogs
        order by user_id, word_id, reviewed_at asc`,
    );

    const revlogsByWord = new Map<string, MigrationRevlogInput[]>();
    for (const row of revlogRows) {
      const key = `${row.user_id}\u0000${row.word_id}`;
      const list = revlogsByWord.get(key) ?? [];
      list.push({
        facet: row.facet,
        rating: row.rating,
        reviewedAt: new Date(row.reviewed_at),
        cardBefore: row.card_before,
      });
      revlogsByWord.set(key, list);
    }

    const updates: Array<{
      userId: string;
      wordId: string;
      card: Card;
      legacyFacets: Partial<Record<VocabSrsFacet, Card>>;
      facetStats: Partial<Record<VocabSrsFacet, VocabFacetPerf>>;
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
      const facets = row.facets ?? {};
      const result = migrateWordToWordLevel({
        wordId: row.word_id,
        facets,
        revlogs: revlogsByWord.get(`${row.user_id}\u0000${row.word_id}`) ?? [],
        introducedAt: row.introduced_at ?? {},
        now,
      });
      const summary = migrationSummary(result);
      console.log(
        `${row.user_id.slice(0, 8)}… ${row.word_id}: ${summary.strategy} | revlogs=${summary.revlogCount} | facets=${summary.sourceFacets.join(',') || '-'} | state=${summary.state} reps=${summary.reps} due=${summary.dueAt} phase=${summary.phase}`,
      );
      updates.push({
        userId: row.user_id,
        wordId: row.word_id,
        card: result.card,
        legacyFacets: facets,
        facetStats: result.facetStats,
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

    const backupTable = `vocab_srs_cards_bak_word_level_${now
      .toISOString()
      .replace(/[-:TZ.]/g, '')
      .slice(0, 14)}`;
    const client = await pool.connect();
    try {
      await client.query('begin');
      await client.query(`create table app.${backupTable} as select * from app.vocab_srs_cards`);
      for (const u of updates) {
        await client.query(
          `update app.vocab_srs_cards
              set card = $1::jsonb,
                  legacy_facets = $2::jsonb,
                  facet_stats = $3::jsonb,
                  introduced_at = $4::jsonb,
                  phase = $5,
                  focus_facet = null,
                  focus_streak = 0,
                  updated_at = now()
            where user_id = $6 and word_id = $7`,
          [
            JSON.stringify(u.card),
            JSON.stringify(u.legacyFacets),
            JSON.stringify(u.facetStats),
            JSON.stringify(u.introducedAt),
            u.phase,
            u.userId,
            u.wordId,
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

main().catch((err) => {
  console.error('[word-level-srs-migration] FAILED:', err);
  process.exit(1);
});
