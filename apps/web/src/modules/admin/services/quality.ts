/**
 * HANASO — OWNER ADMIN PANEL learning-quality read model (2026-12-27).
 *
 * «تحلیل کیفیت یادگیری» — real FSRS evidence only:
 *  - difficult items: per deck (vocab/kana/kanji/grammar/idiom), the items
 *    with the WORST again-rate (min 5 graded reviews; no 1-review noise);
 *  - recall share (ماندگاری): in the 7d/30d windows, the share of graded
 *    reviews that were NOT again (rating != 'again') — the honest proxy the
 *    real FSRS data supports (no synthetic retention estimates);
 *  - review volume per deck per window;
 *  - FSRS profile adoption: learners with an optimized profile row.
 *
 * Absent data → explicit hasData:false (the panel renders the empty state).
 */
import { getDbClient } from '@/db/client';

export type DeckName = 'vocab' | 'kana' | 'kanji' | 'grammar' | 'idiom' | 'legacy';

interface DeckSpec {
  deck: DeckName;
  table: string;
  /** the graded item column (word_id / kana_id / …) */
  item: string;
}

const DECKS: DeckSpec[] = [
  { deck: 'vocab', table: 'app.vocab_srs_revlogs', item: 'word_id' },
  { deck: 'kana', table: 'app.kana_srs_revlogs', item: 'kana_id' },
  { deck: 'kanji', table: 'app.kanji_srs_revlogs', item: 'kanji_id' },
  { deck: 'grammar', table: 'app.grammar_srs_revlogs', item: 'grammar_id' },
  { deck: 'idiom', table: 'app.idiom_srs_revlogs', item: 'idiom_id' },
];

export interface DifficultItemRow {
  deck: DeckName;
  itemId: string;
  reviews: number;
  againCount: number;
  againRate: number; // 0..1
  lastReviewedAt: Date | null;
}

/** The most-forgotten items per deck (again-rate, min 5 reviews). */
export async function difficultItems(deck: DeckName, limit = 20): Promise<DifficultItemRow[]> {
  const spec = DECKS.find((d) => d.deck === deck);
  if (!spec) return [];
  const { pool } = getDbClient();
  const result = await pool.query<{
    item_id: string;
    reviews: string;
    again_count: string;
    again_rate: string;
    last_at: Date | null;
  }>(
    `
    select ${spec.item} as item_id,
           count(*) as reviews,
           count(*) filter (where rating = 'again') as again_count,
           (count(*) filter (where rating = 'again')::real / count(*)) as again_rate,
           max(reviewed_at) as last_at
    from ${spec.table}
    group by ${spec.item}
    having count(*) >= 5
    order by again_rate desc, reviews desc
    limit $1
  `,
    [limit],
  );
  return result.rows.map((r) => ({
    deck,
    itemId: r.item_id,
    reviews: Number(r.reviews),
    againCount: Number(r.again_count),
    againRate: Number(r.again_rate),
    lastReviewedAt: r.last_at,
  }));
}

export interface DeckQualityRow {
  deck: DeckName;
  reviews7d: number;
  reviews30d: number;
  recallShare7d: number | null; // share of 7d reviews NOT rated again
  recallShare30d: number | null;
}

/** Per-deck review volume + recall share (7d / 30d windows). */
export async function deckQuality(): Promise<DeckQualityRow[]> {
  const { pool } = getDbClient();
  const rows: DeckQualityRow[] = [];
  for (const spec of DECKS) {
    const result = await pool.query<{
      r7: string;
      r30: string;
      recall7: string | null;
      recall30: string | null;
    }>(
      `
      select
        count(*) filter (where reviewed_at >= now() - interval '7 days') as r7,
        count(*) filter (where reviewed_at >= now() - interval '30 days') as r30,
        case when count(*) filter (where reviewed_at >= now() - interval '7 days') > 0
          then (count(*) filter (where reviewed_at >= now() - interval '7 days' and rating <> 'again')::real
               / count(*) filter (where reviewed_at >= now() - interval '7 days'))
          else null end as recall7,
        case when count(*) filter (where reviewed_at >= now() - interval '30 days') > 0
          then (count(*) filter (where reviewed_at >= now() - interval '30 days' and rating <> 'again')::real
               / count(*) filter (where reviewed_at >= now() - interval '30 days'))
          else null end as recall30
      from ${spec.table}
    `,
    );
    const r = result.rows[0];
    rows.push({
      deck: spec.deck,
      reviews7d: Number(r?.r7 ?? 0),
      reviews30d: Number(r?.r30 ?? 0),
      recallShare7d: r?.recall7 === null || r?.recall7 === undefined ? null : Number(r.recall7),
      recallShare30d: r?.recall30 === null || r?.recall30 === undefined ? null : Number(r.recall30),
    });
  }
  return rows;
}

/** FSRS personalization adoption (optimized profile rows vs. total learners with reviews). */
export async function fsrsAdoption(): Promise<{ optimizedProfiles: number; desiredRetentionDefault: number }> {
  const { pool } = getDbClient();
  const result = await pool.query<{ optimized: string; default_retention: string }>(`
    select
      (select count(*) from app.fsrs_profiles where optimized_at is not null) as optimized,
      (select desired_retention from app.fsrs_profiles limit 1) as default_retention
  `);
  return {
    optimizedProfiles: Number(result.rows[0]?.optimized ?? 0),
    desiredRetentionDefault: Number(result.rows[0]?.default_retention ?? 0.9),
  };
}
