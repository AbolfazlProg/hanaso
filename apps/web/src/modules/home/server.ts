/**
 * HANASO — Home server composition (TASK-HANASO-17) — node-only.
 *
 * Gathers the REAL progress facts (stores + resolvers — no new state, mission
 * §10: «State معتبر Progress از Backend یا Source of Truth موجود استخراج
 * شود») and feeds them to the PURE home-view resolver. The page renders the
 * result; nothing here computes presentation.
 */
import { listChapters, resolveLearnerJourney } from '@/modules/curriculum/server';
import { courseOrder } from '@/modules/curriculum/reveal';
import {
  getStationProgressStore,
  getFsrsReviewStore,
  getDashboardActivityStore,
  getLearnerPrefsStore,
} from '@/lib/poc/stores';
import { fsrsPort } from '@/modules/fsrs/integration';
import { parseActivityAt } from '@/modules/curriculum/resume-policy';
import { resolveLearnerActivity, type LearnerActivity } from '@/modules/dashboard/activity';
import { DEFAULT_LEARNER_TZ } from '@/modules/dashboard/day-law';
import { resolveHomeView, faDateLine, type HomeView, type HomeCourseFacts, type HomeReviewFacts } from './home-view';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveReviewStats } from '@/modules/review/stats';
import { resolveReviewForecast } from '@/modules/dashboard/forecast';
import { resolveAccountDoor } from '@/components/site-nav';

/** Terminal walk states (completed / soft-passed / skipped) — island §۹. */
const TERMINAL = new Set(['completed', 'needs_retry', 'skipped']);
/** Live walk states the continue-card may resume. */
const LIVE = new Set(['in_progress', 'needs_retry']);

export interface HomeRender {
  view: HomeView;
  /** Persian day-line for the greeting (Asia/Tehran, fa-IR). */
  dateLine: string;
  /** HOME-DASHBOARD CP-1: the learner's real-activity picture (streak /
   *  calendar / today's counts) under their own timezone — null ONLY on a
   *  store outage (the page then hides the card, never invents a number). */
  activity: LearnerActivity | null;
  /** The learner's day-law timezone (the prefs read's honest value). */
  timezone: string;
  /** CP-2: the learner's daily review goal (null = off — the goal card
   *  then shows its quiet «set a goal» hint). */
  dailyGoal: number | null;
  /** CP13 (2026-12-25): the reminder prefs for the IN-APP daily reminder —
   *  the same learner choice the server-side web-push job honors (the
   *  in-app track fires at the same chosen local hour while a tab is open). */
  reminderEnabled: boolean;
  reminderHour: number;
}

export async function resolveHome(userId: string): Promise<HomeRender> {
  const chapters = courseOrder(listChapters());

  /* ---- the ACTIVE chapter's journey (reveal + resolved walk — same server
   * call the /learn page uses; the chapter is extracted FROM PROGRESS). ---- */
  /* CP6 (2026-12-24): the internal fan — the journey ∥ the per-chapter
   * station-state reads ∥ the due count ∥ the prefs→activity chain run in
   * ONE Promise.all (each block below consumed the others' inputs only
   * after the join). Measured on real PG18: the serial composition read 55
   * queries in 36.0 ms warm; the fan keeps the query count and drops the
   * wall time (the evidence: cp6-home-fanout.json). */
  const stationStore = getStationProgressStore();
  const [journeyHome, chapterStateLists, dueCountRead, prefsRead] = await Promise.all([
    resolveLearnerJourney(userId),
    /* whole-course facts: every chapter's terminal-state reads, in
     * parallel (was: a serial for-loop awaiting each chapter in turn). */
    Promise.all(
      chapters.map((chapter) =>
        stationStore.listForUnit(
          userId,
          chapter.stations.map((s) => s.slug),
        ),
      ),
    ),
    /* review facts — LIVE (an outage degrades to the honest 0, never a
     * failed dashboard). */
    getFsrsReviewStore()
      .countDue(userId, new Date())
      .catch(() => 0),
    /* prefs → activity (the timezone chain — best-effort). */
    getLearnerPrefsStore()
      .get(userId)
      .catch(() => null),
  ]);
  const nodes = journeyHome.sections
    .flatMap((s) => s.rows.map((r) => r.node))
    .sort((a, b) => a.station.order - b.station.order);

  // walk-order facts from the SAME resolver output the map renders (no drift)
  const orderedNodes = [...nodes].sort((a, b) => a.station.order - b.station.order);
  const liveNodes = orderedNodes.filter((n) => LIVE.has(n.availability));
  const coreLive = liveNodes.filter((n) => n.station.core);
  const chosen = coreLive[0] ?? liveNodes[0] ?? null;
  const nextAvailable = orderedNodes.find((n) => n.station.core && n.availability === 'available') ?? null;

  const stateBySlug = new Map(journeyHome.stationStates.map((s) => [s.stationSlug, s]));

  const journeyFacts = {
    chapterSlug: journeyHome.chapter.slug,
    chapterTitleFa: journeyHome.chapter.titleFa,
    coreCompleted: journeyHome.coreCompleted,
    // HOME-DASHBOARD CP-1: the honest «n از m» denominator — every core
    // station of the ACTIVE chapter (same resolver output the map renders).
    coreTotal: nodes.filter((n) => n.station.core).length,
    corePathComplete: journeyHome.corePathComplete,
    nextStation: nextAvailable
      ? {
          slug: nextAvailable.station.slug,
          titleFa: nextAvailable.station.titleFa,
          estMinutes: nextAvailable.station.estMinutes,
        }
      : null,
    inProgress: chosen
      ? {
          slug: chosen.station.slug,
          titleFa: chosen.station.titleFa,
          estMinutes: chosen.station.estMinutes,
          // null on legacy rows → resume-policy treats it as unknown (fresh)
          lastActivityAtMs: parseActivityAt(stateBySlug.get(chosen.station.slug)?.lastActivityAt),
        }
      : null,
  };

  /* ---- whole-course facts (archive + honest totals) — the fanned reads
   * join here (CP6: was a serial for-loop of awaits). ---- */
  let stationsCompletedTotal = 0;
  for (const states of chapterStateLists) {
    stationsCompletedTotal += states.filter((row) => TERMINAL.has(row.status)).length;
  }

  const understood = journeyHome.reveal.archive;
  const allUnderstood = understood.length === chapters.length && chapters.length > 0;

  const courseFacts: HomeCourseFacts = {
    allUnderstood,
    archive: understood.map((c) => ({ slug: c.slug, titleFa: c.titleFa })),
    stationsCompletedTotal,
    lastChapterTitleFa: chapters.length > 0 ? chapters[chapters.length - 1]!.titleFa : null,
  };

  /* ---- review facts — LIVE (owner-pass 2026-11-19): the FSRS engine is
   * integrated and the due count is REAL; an empty queue stays an honest 0.
   * CP6: the count comes from the fan (an outage degraded to the honest 0
   * inside the fan — never a a failed dashboard). ---- */
  const reviewDueCount = dueCountRead;
  const reviewFacts: HomeReviewFacts = {
    fsrsActive: fsrsPort.status === 'integrated',
    dueCount: reviewDueCount,
  };

  const nowMs = Date.now();
  const now = new Date(nowMs);

  /* ---- HOME-DASHBOARD CP-1: the real-activity law (streak + calendar +
   * today's counts) under the learner's OWN timezone. Best-effort: an
   * outage hides the streak card — it never breaks the dashboard. ---- */
  let timezone = DEFAULT_LEARNER_TZ;
  let activity: LearnerActivity | null = null;
  let dailyGoal: number | null = null;
  let reminderEnabled = false;
  let reminderHour = 20;
  try {
    /* CP6: the prefs read came from the fan; the activity resolves in the
     * same try block (the fan's output is already in hand). */
    const prefs = prefsRead;
    timezone = prefs?.timezone ?? DEFAULT_LEARNER_TZ;
    dailyGoal = prefs?.dailyGoal ?? null;
    reminderEnabled = prefs?.reminderEnabled ?? false;
    reminderHour = prefs?.reminderHour ?? 20;
    activity = await resolveLearnerActivity(userId, timezone, now, getDashboardActivityStore(), 14);
  } catch {
    timezone = DEFAULT_LEARNER_TZ;
    activity = null;
    dailyGoal = null;
  }

  return {
    view: resolveHomeView({
      nowMs,
      journey: journeyFacts,
      course: courseFacts,
      review: reviewFacts,
    }),
    dateLine: faDateLine(nowMs),
    activity,
    timezone,
    dailyGoal,
    reminderEnabled,
    reminderHour,
  };
}

/* ------------------------------------------------------------------ CP6 loadHomeData */

/**
 * CP6 (2026-12-24) — THE Home loader: ONE composition for the page, measured
 * on real PG18.
 *
 * The pre-CP6 serial composition (page.tsx as shipped) measured 55 queries /
 * 36.0 ms warm with the vocab writing-prefs row read 11×. The laws:
 *
 *   1. backfill FIRST — it is the WRITE path; every count read (home's
 *      dueCount, the stats, the forecast) must see the post-backfill truth
 *      (the old order resolved home BEFORE backfill, so home's own review
 *      count was pre-backfill while the badge was post-backfill — the counts
 *      could disagree on a first visit; this closes that).
 *   2. home (internally parallel — see resolveHome) ∥ stats (already a
 *      parallel fan) ∥ accountDoor — no shared dependency.
 *   3. forecast LAST — it needs home.timezone; it runs while nothing else
 *      waits, and its failure degrades to null (never a fake forecast).
 */
export interface HomeData {
  home: HomeRender;
  stats: Awaited<ReturnType<typeof resolveReviewStats>>;
  accountDoor: Awaited<ReturnType<typeof resolveAccountDoor>>;
  forecast: Awaited<ReturnType<typeof resolveReviewForecast>> | null;
}

export async function loadHomeData(learnerId: string): Promise<HomeData> {
  /* the controlled, idempotent backfill (ROOT-FIX §7, Issue #247) — best
   * effort: an outage never blocks the dashboard. */
  await backfillReviewEnrollments(learnerId).catch(() => undefined);

  const homePromise = resolveHome(learnerId);
  const statsPromise = resolveReviewStats(learnerId);
  const accountDoorPromise = resolveAccountDoor();
  /* the forecast needs the learner's timezone (from home) — it chains off
   * home while stats + the door are still in flight. */
  const forecastPromise = homePromise.then((home) => resolveReviewForecast(learnerId, home.timezone).catch(() => null));

  const [home, stats, accountDoor, forecast] = await Promise.all([
    homePromise,
    statsPromise,
    accountDoorPromise,
    forecastPromise,
  ]);
  return { home, stats, accountDoor, forecast };
}
