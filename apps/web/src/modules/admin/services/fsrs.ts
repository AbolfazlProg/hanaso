/**
 * HANASO — OWNER ADMIN PANEL FSRS/review-center read model (2026-12-27).
 *
 * «مرکز FSRS و Review»:
 *  - card census per deck: total / due now / by ts-fsrs state (the `card`
 *    jsonb's state field — New(0)/Learning(1)/Review(2)/Relearning(3));
 *  - review volume per day (last 14 days, Tehran local dates);
 *  - the CARD INSPECTOR (read-only, mission law: «بررسی علت زمان‌بندی یک
 *    کارت بدون تغییر دستی و خطرناک Scheduler»): one learner's card + its
 *    full revlog timeline + the learner's FSRS profile — everything the
 *    engine actually used, no mutation paths anywhere in this module.
 *
 * Honesty: scheduler/sync error surfaces have NO stored evidence tables —
 * the payload says so explicitly (hasData:false) instead of inventing counts.
 */
import { getDbClient } from '@/db/client';
import type { DeckName } from './quality';

interface DeckCardSpec {
  deck: Exclude<DeckName, 'legacy'>;
  table: string;
  item: string;
}

const CARD_DECKS: DeckCardSpec[] = [
  { deck: 'vocab', table: 'app.vocab_srs_cards', item: 'word_id' },
  { deck: 'kana', table: 'app.kana_srs_cards', item: 'kana_id' },
  { deck: 'kanji', table: 'app.kanji_srs_cards', item: 'kanji_id' },
  { deck: 'grammar', table: 'app.grammar_srs_cards', item: 'grammar_id' },
  { deck: 'idiom', table: 'app.idiom_srs_cards', item: 'idiom_id' },
];

const STATE_NAMES: Record<string, string> = {
  '0': 'new',
  '1': 'learning',
  '2': 'review',
  '3': 'relearning',
};

export interface DeckCardCensus {
  deck: string;
  total: number;
  dueNow: number;
  byState: Record<string, number>; // new/learning/review/relearning
  learners: number;
}

export async function cardCensus(): Promise<DeckCardCensus[]> {
  const { pool } = getDbClient();
  const out: DeckCardCensus[] = [];
  for (const spec of CARD_DECKS) {
    const result = await pool.query<{
      total: string;
      due_now: string;
      learners: string;
      states: Record<string, string> | null;
    }>(`
      select
        count(*) as total,
        count(*) filter (where card->>'due' is not null and (card->>'due')::timestamptz <= now()) as due_now,
        count(distinct user_id) as learners,
        (select jsonb_object_agg(state, cnt) from (
           select card->>'state' as state, count(*) as cnt
           from ${spec.table} where card is not null group by card->>'state'
        ) s) as states
      from ${spec.table}
    `);
    const r = result.rows[0];
    const byState: Record<string, number> = {};
    for (const [k, v] of Object.entries(r?.states ?? {})) {
      byState[STATE_NAMES[k] ?? k] = Number(v);
    }
    out.push({
      deck: spec.deck,
      total: Number(r?.total ?? 0),
      dueNow: Number(r?.due_now ?? 0),
      byState,
      learners: Number(r?.learners ?? 0),
    });
  }
  return out;
}

export interface ReviewDayPoint {
  date: string;
  reviews: number;
}

/** Review volume per day (all decks, last N days — Tehran local dates). */
export async function reviewVolume(days = 14): Promise<ReviewDayPoint[]> {
  const { pool } = getDbClient();
  const unions = CARD_DECKS.map(
    (d) => `select reviewed_at from app.${d.deck === 'vocab' ? 'vocab' : d.deck}_srs_revlogs`,
  ).join(' union all ');
  const result = await pool.query<{ date: string; reviews: string }>(
    `
    with reviews as (${unions}),
    days as (
      select generate_series(
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date - ($1::int - 1)),
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date),
        interval '1 day'
      )::date as d
    )
    select to_char(days.d, 'YYYY-MM-DD') as date,
      (select count(*) from reviews r where (r.reviewed_at at time zone 'Asia/Tehran')::date = days.d) as reviews
    from days order by days.d
  `,
    [days],
  );
  return result.rows.map((r) => ({ date: r.date, reviews: Number(r.reviews) }));
}

export interface CardInspection {
  deck: string;
  itemId: string;
  card: unknown | null;
  revlogs: Array<{ rating: string; facet: string | null; reviewedAt: Date; dueAfter: Date }>;
  profile: { desiredRetention: number; optimized: boolean; reviewCount: number } | null;
}

/**
 * The READ-ONLY card inspector: one (learner, deck, item) — the card as the
 * engine stores it, the revlog timeline, and the profile that shaped it.
 */
export async function inspectCard(
  userId: string,
  deck: string,
  itemId: string,
): Promise<CardInspection | null> {
  const spec = CARD_DECKS.find((d) => d.deck === deck);
  if (!spec) return null;
  const { pool } = getDbClient();

  const cardResult = await pool.query<{ card: unknown; enrolled_at: Date }>(
    `select card, enrolled_at from ${spec.table} where user_id = $1 and ${spec.item} = $2 limit 1`,
    [userId, itemId],
  );
  if (cardResult.rows.length === 0) return null;

  const revlogs = await pool.query<{ rating: string; facet: string | null; reviewed_at: Date; due_after: Date }>(
    `select rating, ${
      spec.deck === 'vocab' ? 'facet' : spec.deck === 'kana' ? 'dimension' : 'mode'
    } as facet, reviewed_at, due_after
     from app.${spec.deck}_srs_revlogs where user_id = $1 and ${spec.item} = $2
     order by reviewed_at desc limit 50`,
    [userId, itemId],
  );

  const profile = await pool.query<{ desired_retention: string; optimized_at: Date | null; review_count: number }>(
    `select desired_retention, optimized_at, review_count from app.fsrs_profiles where user_id = $1`,
    [userId],
  );

  const p = profile.rows[0];
  return {
    deck,
    itemId,
    card: cardResult.rows[0]!.card ?? null,
    revlogs: revlogs.rows.map((r) => ({
      rating: r.rating,
      facet: r.facet,
      reviewedAt: r.reviewed_at,
      dueAfter: r.due_after,
    })),
    profile: p
      ? {
          desiredRetention: Number(p.desired_retention),
          optimized: p.optimized_at !== null,
          reviewCount: p.review_count,
        }
      : null,
  };
}
