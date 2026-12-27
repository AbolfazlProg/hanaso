/**
 * HANASO — OWNER ADMIN PANEL learning-management read model (2026-12-27).
 *
 * «مدیریت آموزش»: the real curriculum inventory (content schema — the same
 * source the product renders from, no drift) joined with the real walk
 * evidence (station_progress / chapter_progress):
 *  - chapters with their station counts and est. load;
 *  - per-station completion / retry / skip rates (drop-off + difficulty);
 *  - incomplete content: lessons with no items, vocab items with no audio —
 *    the honest gaps the owner can act on;
 *  - chapter funnel: started → stations_complete → mastery → understood.
 *
 * Everything is a live count; `hasData:false` flags empty inventories.
 */


import { getDbClient } from '@/db/client';

export interface AdminChapterRow {
  slug: string;
  titleFa: string;
  levelCode: string;
  orderInLevel: number;
  estMinutes: number;
  estLoad: string;
  stationCount: number;
  learnersStarted: number;
  learnersUnderstood: number;
  /** station statuses across all learners of this chapter (evidence) */
  stations: Record<string, number>;
}

export async function learningChapters(): Promise<AdminChapterRow[]> {
  const { pool } = getDbClient();
  const result = await pool.query<{
    slug: string;
    title_fa: string;
    level_code: string;
    order_in_level: number;
    est_minutes: number;
    est_load: string;
    station_count: string;
    learners_started: string;
    learners_understood: string;
    stations: Record<string, string> | null;
  }>(`
    select
      u.slug, u.title_fa, l.code as level_code, u.order_in_level, u.est_minutes, u.est_load,
      (select count(*) from content.lessons ls where ls.unit_id = u.id) as station_count,
      (select count(*) from app.chapter_progress cp where cp.unit_id = u.id) as learners_started,
      (select count(*) from app.chapter_progress cp where cp.unit_id = u.id and cp.status = 'understood') as learners_understood,
      (
        select jsonb_object_agg(status, cnt) from (
          select sp.status, count(*) as cnt
          from app.station_progress sp
          join content.lessons ls on ls.id = sp.station_id
          where ls.unit_id = u.id
          group by sp.status
        ) s
      ) as stations
    from content.units u
    join content.levels l on l.id = u.level_id
    order by l.order_in_course, u.order_in_level
  `);
  return result.rows.map((r) => ({
    slug: r.slug,
    titleFa: r.title_fa,
    levelCode: r.level_code,
    orderInLevel: r.order_in_level,
    estMinutes: r.est_minutes,
    estLoad: r.est_load,
    stationCount: Number(r.station_count),
    learnersStarted: Number(r.learners_started),
    learnersUnderstood: Number(r.learners_understood),
    stations: Object.fromEntries(Object.entries(r.stations ?? {}).map(([k, v]) => [k, Number(v)])),
  }));
}

export interface AdminStationDifficultyRow {
  stationSlug: string;
  chapterSlug: string;
  titleFa: string;
  learners: number;
  completed: number;
  needsRetry: number;
  skipped: number;
  /** share of terminal walks that ended in needs_retry (0..1, null = no data) */
  retryRate: number | null;
  avgBestScore: number | null;
}

/** Station difficulty/drop-off — ordered by retry rate (the hardest first). */
export async function stationDifficulty(limit = 30): Promise<AdminStationDifficultyRow[]> {
  const { pool } = getDbClient();
  const result = await pool.query<{
    station_slug: string;
    chapter_slug: string;
    title_fa: string;
    learners: string;
    completed: string;
    needs_retry: string;
    skipped: string;
    retry_rate: string | null;
    avg_best: string | null;
  }>(
    `
    select
      ls.slug as station_slug, u.slug as chapter_slug, ls.title_fa,
      count(*) as learners,
      count(*) filter (where sp.status = 'completed') as completed,
      count(*) filter (where sp.status = 'needs_retry') as needs_retry,
      count(*) filter (where sp.status = 'skipped') as skipped,
      case when count(*) filter (where sp.status in ('completed','needs_retry','skipped')) > 0
        then count(*) filter (where sp.status = 'needs_retry')::real
             / count(*) filter (where sp.status in ('completed','needs_retry','skipped'))
        else null end as retry_rate,
      case when count(sp.best_score) > 0 then avg(sp.best_score) else null end as avg_best
    from app.station_progress sp
    join content.lessons ls on ls.id = sp.station_id
    join content.units u on u.id = ls.unit_id
    group by ls.slug, u.slug, ls.title_fa
    order by retry_rate desc nulls last, learners desc
    limit $1
  `,
    [limit],
  );
  return result.rows.map((r) => ({
    stationSlug: r.station_slug,
    chapterSlug: r.chapter_slug,
    titleFa: r.title_fa,
    learners: Number(r.learners),
    completed: Number(r.completed),
    needsRetry: Number(r.needs_retry),
    skipped: Number(r.skipped),
    retryRate: r.retry_rate === null ? null : Number(r.retry_rate),
    avgBestScore: r.avg_best === null ? null : Number(r.avg_best),
  }));
}

export interface AdminContentGaps {
  totalLessons: number;
  totalStations: number;
  totalVocabItems: number;
  totalGrammarPoints: number;
  totalAudioAssets: number;
  lessonsWithoutItems: Array<{ id: string; titleFa: string | null }>;
  dialogueLinesWithoutAudio: number;
}

/** Content-completeness inventory (the publish/curation gaps). */
export async function contentInventory(): Promise<AdminContentGaps> {
  const { pool } = getDbClient();
  const totals = await pool.query<{
    lessons: string;
    units: string;
    vocab: string;
    grammar: string;
    audio: string;
    lines_no_audio: string;
  }>(`
    select
      (select count(*) from content.lessons) as lessons,
      (select count(*) from content.units) as units,
      (select count(*) from content.vocab_items) as vocab,
      (select count(*) from content.grammar_points) as grammar,
      (select count(*) from content.audio_assets) as audio,
      (select count(*) from content.dialogue_lines l where not exists (
        select 1 from content.audio_assets a where a.line_id = l.id)) as lines_no_audio
  `);

  const gapless = await pool.query<{ id: string; title_fa: string | null }>(`
    select ls.id, ls.title_fa
    from content.lessons ls
    where not exists (select 1 from content.lesson_items li where li.lesson_id = ls.id)
    order by ls.created_at
    limit 50
  `);

  const t = totals.rows[0];
  return {
    totalLessons: Number(t?.lessons ?? 0),
    totalStations: Number(t?.lessons ?? 0),
    totalVocabItems: Number(t?.vocab ?? 0),
    totalGrammarPoints: Number(t?.grammar ?? 0),
    totalAudioAssets: Number(t?.audio ?? 0),
    lessonsWithoutItems: gapless.rows.map((g) => ({ id: g.id, titleFa: g.title_fa })),
    dialogueLinesWithoutAudio: Number(t?.lines_no_audio ?? 0),
  };
}

/** The chapter funnel across ALL chapters (status → learner count). */
export async function chapterFunnel(): Promise<Record<string, number>> {
  const { pool } = getDbClient();
  const result = await pool.query<{ status: string; cnt: string }>(
    `select status, count(*) as cnt from app.chapter_progress group by status`,
  );
  return Object.fromEntries(result.rows.map((r) => [r.status, Number(r.cnt)]));
}
