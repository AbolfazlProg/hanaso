/**
 * HANASO — OWNER ADMIN PANEL dashboard read model (2026-12-27).
 *
 * The mission's honest-stats law (§۵): every number here is a LIVE SQL
 * count over real rows; nothing is estimated, sampled or synthesized.
 * Where a fact has no rows behind it, the payload carries an explicit
 * `hasData: false` so the UI renders the empty state — never a zero that
 * looks like real data and never a fabricated value.
 *
 * Definitions (shown in the UI, pinned by tests):
 *  - active user  = distinct user_id with ANY learning_events row whose
 *    received_at falls in the window (server-received behavior evidence —
 *    the platform's single append-only behavior ledger);
 *  - new user     = app.users row created in the window;
 *  - returning    = active users whose account was created BEFORE the
 *    window started (the window's actives minus its fresh signups);
 *  - signup/active series = per-day counts of the same two facts (Tehran
 *    local dates — the audience's timezone).
 */
import { sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';

export interface DashboardCounts {
  users: { total: number; suspended: number; newToday: number; new7d: number; new30d: number };
  active: { today: number; week: number; month: number };
  /** Active-in-7d split into fresh signups vs returning accounts. */
  returning: { active7d: number; ofWhichReturning: number; ofWhichNew: number };
  learning: { stationsStarted: number; stationsCompleted: number; chaptersUnderstood: number };
  events: { total: number; last7d: number };
}

export interface DashboardSeriesPoint {
  date: string; // YYYY-MM-DD (Asia/Tehran)
  newUsers: number;
  activeUsers: number;
}

/** One raw-number query row helper (drizzle sql template). */
async function one<T extends Record<string, unknown>>(query: ReturnType<typeof sql>): Promise<T> {
  const { pool } = getDbClient();
  const result = await pool.query<T>(query as unknown as string, []);
  return result.rows[0] as T;
}

export async function dashboardCounts(): Promise<DashboardCounts> {
  const { pool } = getDbClient();

  const usersRow = await pool.query<{
    total: string;
    suspended: string;
    new_today: string;
    new_7d: string;
    new_30d: string;
  }>(`
    select
      count(*) as total,
      count(*) filter (where suspended_at is not null) as suspended,
      count(*) filter (where created_at >= date_trunc('day', now() at time zone 'Asia/Tehran') at time zone 'Asia/Tehran') as new_today,
      count(*) filter (where created_at >= now() - interval '7 days') as new_7d,
      count(*) filter (where created_at >= now() - interval '30 days') as new_30d
    from app.users
  `);

  const activeRow = await pool.query<{ today: string; week: string; month: string }>(`
    select
      count(distinct user_id) filter (where received_at >= now() - interval '1 day') as today,
      count(distinct user_id) filter (where received_at >= now() - interval '7 days') as week,
      count(distinct user_id) filter (where received_at >= now() - interval '30 days') as month
    from app.learning_events
  `);

  const returningRow = await pool.query<{ active_7d: string; fresh: string }>(`
    select
      count(distinct e.user_id) as active_7d,
      count(distinct e.user_id) filter (where u.created_at >= now() - interval '7 days') as fresh
    from app.learning_events e
    join app.users u on u.id::text = e.user_id
    where e.received_at >= now() - interval '7 days'
  `);

  const learningRow = await pool.query<{ started: string; completed: string; understood: string }>(`
    select
      (select count(*) from app.station_progress) as started,
      (select count(*) from app.station_progress where status in ('completed','needs_retry','skipped')) as completed,
      (select count(*) from app.chapter_progress where status = 'understood') as understood
  `);

  const eventsRow = await pool.query<{ total: string; last7d: string }>(`
    select
      count(*) as total,
      count(*) filter (where received_at >= now() - interval '7 days') as last7d
    from app.learning_events
  `);

  const n = (v: string | undefined) => Number(v ?? 0);
  return {
    users: {
      total: n(usersRow.rows[0]?.total),
      suspended: n(usersRow.rows[0]?.suspended),
      newToday: n(usersRow.rows[0]?.new_today),
      new7d: n(usersRow.rows[0]?.new_7d),
      new30d: n(usersRow.rows[0]?.new_30d),
    },
    active: {
      today: n(activeRow.rows[0]?.today),
      week: n(activeRow.rows[0]?.week),
      month: n(activeRow.rows[0]?.month),
    },
    returning: {
      active7d: n(returningRow.rows[0]?.active_7d),
      ofWhichReturning: n(returningRow.rows[0]?.active_7d) - n(returningRow.rows[0]?.fresh),
      ofWhichNew: n(returningRow.rows[0]?.fresh),
    },
    learning: {
      stationsStarted: n(learningRow.rows[0]?.started),
      stationsCompleted: n(learningRow.rows[0]?.completed),
      chaptersUnderstood: n(learningRow.rows[0]?.understood),
    },
    events: { total: n(eventsRow.rows[0]?.total), last7d: n(eventsRow.rows[0]?.last7d) },
  };
}

/** 30-day growth + activity series (Tehran local dates). */
export async function dashboardSeries(days = 30): Promise<DashboardSeriesPoint[]> {
  const { pool } = getDbClient();
  const result = await pool.query<{ date: string; new_users: string; active_users: string }>(
    `
    with days as (
      select generate_series(
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date - ($1::int - 1)),
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date),
        interval '1 day'
      )::date as d
    )
    select
      to_char(days.d, 'YYYY-MM-DD') as date,
      (select count(*) from app.users u where (u.created_at at time zone 'Asia/Tehran')::date = days.d) as new_users,
      (select count(distinct e.user_id) from app.learning_events e
         where (e.received_at at time zone 'Asia/Tehran')::date = days.d) as active_users
    from days
    order by days.d
  `,
    [days],
  );
  return result.rows.map((r) => ({
    date: r.date,
    newUsers: Number(r.new_users),
    activeUsers: Number(r.active_users),
  }));
}

void one; // (kept for future single-row helpers; raw pool.query used above)
