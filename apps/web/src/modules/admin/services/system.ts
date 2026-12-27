/**
 * HANASO — OWNER ADMIN PANEL system-health read model (2026-12-27).
 *
 * «سلامت سیستم و امنیت» — LIVE probes only, from inside the running web
 * process (no agent, no side channel):
 *  - web: the process itself (version/commit/env, uptime, node, memory rss);
 *  - postgres: SELECT 1 round-trip latency + database size + live connections;
 *  - pg-boss: the queue/schedule/job tables the worker actually uses —
 *    per-queue last run + state counts + recent failures + the exact cron
 *    rows (the same WORKER_SCHEDULES the code registers);
 *  - backup: the last ops.backup job outcome (timestamp + state) and the
 *    retention policy from the worker's own record;
 *  - READ-ONLY: this module never mutates boss tables or pokes the worker.
 */
import { getDbClient } from '@/db/client';
import { buildInfo } from '@/lib/build-info';
import { WORKER_SCHEDULES } from '@/worker/schedules';

export interface WebHealth {
  version: string;
  commitSha: string;
  env: string;
  uptimeSec: number;
  nodeVersion: string;
  rssMb: number;
}

export interface PostgresHealth {
  ok: boolean;
  latencyMs: number | null;
  databaseSize: string | null; // human-readable (pg_size_pretty)
  activeConnections: number | null;
}

export interface BossQueueHealth {
  name: string;
  cron: string;
  lastRunAt: Date | null;
  lastState: string | null; // completed / failed / …
  failed30d: number;
}

export interface SystemHealth {
  web: WebHealth;
  postgres: PostgresHealth;
  boss: {
    reachable: boolean;
    queues: BossQueueHealth[];
    activeJobs: number;
    createdJobs: number;
  };
  backup: {
    lastRunAt: Date | null;
    lastState: string | null;
    /** the operator-configured retention (from the worker record) — null = not recorded */
    retentionDays: number | null;
    nextScheduledCron: string | null;
  };
}

export async function systemHealth(): Promise<SystemHealth> {
  const web: WebHealth = {
    version: buildInfo().version,
    commitSha: buildInfo().commitSha,
    env: buildInfo().env,
    uptimeSec: Math.round(process.uptime()),
    nodeVersion: process.version,
    rssMb: Math.round(process.memoryUsage().rss / (1024 * 1024)),
  };

  const { pool } = getDbClient();

  // postgres probe (timed SELECT 1 + facts)
  let postgres: PostgresHealth = { ok: false, latencyMs: null, databaseSize: null, activeConnections: null };
  try {
    const started = Date.now();
    await pool.query('select 1');
    const latencyMs = Date.now() - started;
    const facts = await pool.query<{ size: string; conns: string }>(
      `select pg_size_pretty(pg_database_size(current_database())) as size,
              (select count(*) from pg_stat_activity where datname = current_database()) as conns`,
    );
    postgres = {
      ok: true,
      latencyMs,
      databaseSize: facts.rows[0]?.size ?? null,
      activeConnections: Number(facts.rows[0]?.conns ?? 0),
    };
  } catch {
    postgres = { ok: false, latencyMs: null, databaseSize: null, activeConnections: null };
  }

  // pg-boss probe — read-only against the boss schema (v12 table set)
  let boss: SystemHealth['boss'] = { reachable: false, queues: [], activeJobs: 0, createdJobs: 0 };
  let backup: SystemHealth['backup'] = {
    lastRunAt: null,
    lastState: null,
    retentionDays: null,
    nextScheduledCron: null,
  };
  try {
    const lastRuns = await pool.query<{ name: string; state: string; createddt: Date; completedon: Date | null }>(
      `
      select distinct on (name) name, state, createddt, completedon
      from pgboss.job
      where name = any($1)
      order by name, createddt desc
    `,
      [WORKER_SCHEDULES.map((s) => s.name)],
    );

    const failures = await pool.query<{ name: string; cnt: string }>(`
      select name, count(*) as cnt from pgboss.job
      where state = 'failed' and createddt >= now() - interval '30 days'
      group by name
    `);

    const jobStates = await pool.query<{ active: string; created: string }>(`
      select
        count(*) filter (where state = 'active') as active,
        count(*) filter (where state = 'created') as created
      from pgboss.job
    `);

    const byName = new Map(lastRuns.rows.map((r) => [r.name, r]));
    const failByName = new Map(failures.rows.map((r) => [r.name, Number(r.cnt)]));

    boss = {
      reachable: true,
      queues: WORKER_SCHEDULES.map((s) => {
        const last = byName.get(s.name);
        return {
          name: s.name,
          cron: s.cron,
          lastRunAt: last?.createddt ?? null,
          lastState: last?.state ?? null,
          failed30d: failByName.get(s.name) ?? 0,
        };
      }),
      activeJobs: Number(jobStates.rows[0]?.active ?? 0),
      createdJobs: Number(jobStates.rows[0]?.created ?? 0),
    };

    const backupLast = byName.get('ops.backup');
    backup = {
      lastRunAt: backupLast?.createddt ?? null,
      lastState: backupLast?.state ?? null,
      retentionDays: null, // not recorded in the DB (the worker prunes by env) — honest null
      nextScheduledCron: WORKER_SCHEDULES.find((s) => s.name === 'ops.backup')?.cron ?? null,
    };
  } catch {
    boss = { reachable: false, queues: [], activeJobs: 0, createdJobs: 0 };
    backup = { lastRunAt: null, lastState: null, retentionDays: null, nextScheduledCron: null };
  }

  return { web, postgres, boss, backup };
}
