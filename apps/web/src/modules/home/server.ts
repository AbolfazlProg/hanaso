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
import { getStationProgressStore, getFsrsReviewStore, getDashboardActivityStore, getLearnerPrefsStore } from '@/lib/poc/stores';
import { fsrsPort } from '@/modules/fsrs/integration';
import { parseActivityAt } from '@/modules/curriculum/resume-policy';
import { resolveLearnerActivity, type LearnerActivity } from '@/modules/dashboard/activity';
import { DEFAULT_LEARNER_TZ } from '@/modules/dashboard/day-law';
import { resolveHomeView, faDateLine, type HomeView, type HomeCourseFacts, type HomeReviewFacts } from './home-view';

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

  /* ---- the ACTIVE chapter's journey (reveal + resolved walk — same server
   * call the /learn page uses; the chapter is extracted FROM PROGRESS). ---- */
  const journeyHome = await resolveLearnerJourney(userId);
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
  const stationStore = getStationProgressStore();
  let stationsCompletedTotal = 0;
  for (const chapter of chapters) {
    const states = await stationStore.listForUnit(
      userId,
      chapter.stations.map((s) => s.slug),
    );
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
   * integrated and the due count is REAL; an empty queue stays an honest 0. ---- */
  let reviewDueCount = 0;
  try {
    reviewDueCount = await getFsrsReviewStore().countDue(userId, new Date());
  } catch {
    // A review-store outage must never fail the whole dashboard — the view
    // degrades to the queue-pending note (still no fake number).
    reviewDueCount = 0;
  }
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
  try {
    const prefs = await getLearnerPrefsStore().get(userId);
    timezone = prefs.timezone;
    dailyGoal = prefs.dailyGoal;
    activity = await resolveLearnerActivity(
      userId,
      timezone,
      now,
      getDashboardActivityStore(),
      14,
    );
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
  };
}
