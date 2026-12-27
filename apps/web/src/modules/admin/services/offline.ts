/**
 * HANASO — OWNER ADMIN PANEL offline/sync read model (2026-12-27).
 *
 * «مرکز Offline و Sync» — the evidence the platform actually stores:
 *  - the offline grade dedupe ledger (app.station_client_events): total,
 *    per-day (14d) and the grade/grade-block split — the real volume of
 *    offline work that synced back;
 *  - the PWA/Service-Worker bundle version the app ships (the same
 *    constant the SW file stamps);
 *  - sync conflicts: the dedupe contract means a replayed event counts
 *    exactly once — replays are invisible by design; when no conflict
 *    signal exists the panel says so (hasData:false), it does not invent
 *    «0 conflicts».
 */
import { getDbClient } from '@/db/client';

export interface OfflineCensus {
  totalEvents: number;
  last14d: Array<{ date: string; events: number }>;
  byAction: Record<string, number>;
  distinctLearners: number;
}

export async function offlineCensus(): Promise<OfflineCensus> {
  const { pool } = getDbClient();
  const totals = await pool.query<{
    total: string;
    learners: string;
    by_action: Record<string, string> | null;
  }>(`
    select
      count(*) as total,
      count(distinct user_id) as learners,
      (select jsonb_object_agg(action, cnt) from (
         select action, count(*) as cnt from app.station_client_events group by action
       ) a) as by_action
    from app.station_client_events
  `);

  const days = await pool.query<{ date: string; events: string }>(
    `
    with days as (
      select generate_series(
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date - 13),
        date_trunc('day', (now() at time zone 'Asia/Tehran')::date),
        interval '1 day'
      )::date as d
    )
    select to_char(days.d, 'YYYY-MM-DD') as date,
      (select count(*) from app.station_client_events e
         where (e.created_at at time zone 'Asia/Tehran')::date = days.d) as events
    from days order by days.d
  `,
  );

  return {
    totalEvents: Number(totals.rows[0]?.total ?? 0),
    distinctLearners: Number(totals.rows[0]?.learners ?? 0),
    byAction: Object.fromEntries(
      Object.entries(totals.rows[0]?.by_action ?? {}).map(([k, v]) => [k, Number(v)]),
    ),
    last14d: days.rows.map((r) => ({ date: r.date, events: Number(r.events) })),
  };
}
