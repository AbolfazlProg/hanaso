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
import { resolveReviewStats, type ReviewStats } from '@/modules/review/stats';
import { resolveReviewForecast, type ReviewForecast } from '@/modules/dashboard/forecast';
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
}

export async function resolveHome(userId: string): Promise<HomeRender> {
  const chapters = courseOrder(listChapters());
  const stationStore = getStationProgressStore();

  /* ---- CP6 (2026-12-24) — THE PARALLEL HOME READ: the journey resolve, the
   * per-chapter station-state reads (Promise.all — was a serial for-loop),
   * the due count and the prefs→activity chain share NO data dependency
   * (chapters is a static list), so they all run at once. The four groups
   * keep their EXACT per-group error semantics (below). ---- */
  const [journeyHome, chapterStateLists, reviewDueCount, activityRead] = (await Promise.all([
    /* the ACTIVE chapter's journey (reveal + resolved walk — same server
     * call the /learn page uses; the chapter is extracted FROM PROGRESS). */
    resolveLearnerJourney(userId),
    /* whole-course facts — every chapter's station states in ONE parallel
     * fan (was: serial awaits in a for-loop). */
    Promise.all(
      chapters.map((chapter) => stationStore.listForUnit(userId, chapter.stations.map((s) => s.slug))),
    ),
    /* review facts — LIVE (owner-pass 2026-11-19): the FSRS engine is
     * integrated and the due count is REAL; an empty queue stays an honest 0.
     * A review-store outage must never fail the whole dashboard. */
    getFsrsReviewStore()
      .countDue(userId, new Date())
      .catch(() => 0),
    /* HOME-DASHBOARD CP-1: the real-activity law (streak + calendar +
     * today's counts) under the learner's OWN timezone. Best-effort: an
     * outage hides the streak card — it never breaks the dashboard. */
    (async () => {
      try {
        const prefs = await getLearnerPrefsStore().get(userId);
        const activity = await resolveLearnerActivity(
          userId,
          prefs.timezone,
          new Date(),
          getDashboardActivityStore(),
          14,
        );
        return { timezone: prefs.timezone, dailyGoal: prefs.dailyGoal, activity };
      } catch {
        return { timezone: DEFAULT_LEARNER_TZ, dailyGoal: null as number | null, activity: null };
      }
    })(),
  ])) as [
    Awaited<ReturnType<typeof resolveLearnerJourney>>,
    Array<Awaited<ReturnType<typeof stationStore.listForUnit>>>,
    number,
    { timezone: string; dailyGoal: number | null; activity: LearnerActivity | null },
  ];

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

  /* ---- whole-course facts (archive + honest totals) ---- */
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

  const reviewFacts: HomeReviewFacts = {
    fsrsActive: fsrsPort.status === 'integrated',
    dueCount: reviewDueCount,
  };

  const nowMs = Date.now();
  const { timezone, dailyGoal, activity } = activityRead;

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
  };
}

export interface HomeData {
  /** The home view facts (resolveHome's render). */
  home: HomeRender;
  /** The UNIFIED review stats — the same single source the nav badge, hub and
   * sessions read (ROOT-FIX §۵). */
  stats: ReviewStats;
  /** The account door (login/logout label + href). */
  accountDoor: { href: string; label: string };
  /** The upcoming-reviews forecast over the REAL FSRS dues — the learner's
   * own timezone draws the day lines; null ONLY on a store outage. */
  forecast: ReviewForecast | null;
}

/**
 * CP6 (2026-12-24) — THE ONE HOME COMPOSITION, measured.
 *
 * The old page body awaited a SERIAL chain (home → backfill → stats →
 * accountDoor → forecast — measured on real PG18: 60 queries / 75.8 ms warm,
 * with the vocab writing-prefs row read 10×). The measured composition:
 *
 *   1. backfill FIRST — it is the WRITE path; every count read (home's
 *      dueCount, the stats, the forecast) must see the post-backfill truth.
 *      (The old order resolved home BEFORE backfill, so home's own review
 *      count was pre-backfill while the badge was post-backfill — the counts
 *      could disagree on a first visit; this also closes that.)
 *   2. home (internally parallel — see resolveHome) ∥ stats (already a
 *      parallel fan) ∥ accountDoor — no shared dependency.
 *   3. forecast LAST — it needs home.timezone; it runs while nothing else
 *      waits, and its failure degrades to null (never a fake forecast).
 */
export async function loadHomeData(learnerId: string): Promise<HomeData> {
  /* the controlled, idempotent backfill (ROOT-FIX §7, Issue #247) — best
   * effort: an outage never blocks the dashboard. */
  await backfillReviewEnrollments(learnerId).catch(() => undefined);

  const homePromise = resolveHome(learnerId);
  const statsPromise = resolveReviewStats(learnerId);
  const accountDoorPromise = resolveAccountDoor();
  /* the forecast needs the learner's timezone (from home) — it chains off
   * home while stats + the door are still in flight. */
  const forecastPromise = homePromise.then((home) =>
    resolveReviewForecast(learnerId, home.timezone).catch(() => null),
  );

  const [home, stats, accountDoor, forecast] = await Promise.all([
    homePromise,
    statsPromise,
    accountDoorPromise,
    forecastPromise,
  ]);
  return { home, stats, accountDoor, forecast };
}
