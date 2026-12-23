/**
 * HANASO — /api/offline/lessons/plan (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * The server-side truth for «the next lessons worth preparing offline»:
 *  - ACCOUNT-gated (the study-gate law: reading lessons is for accounts —
 *    a GUEST gets an honest empty plan, never lesson material);
 *  - the ACTIVE chapter (progress-driven reveal, the same resolver the
 *    journey map uses) — a locked chapter is never touched;
 *  - the FRONTIER station (first available / in-progress core station in
 *    walk order — the same `nextStation` selector home + the map use) + the
 *    NEXT core station, but ONLY if completing the frontier satisfies its
 *    real prerequisites (an unmet-prerequisite or locked station is never
 *    offered as prepared);
 *  - completed stations are never in the plan (no re-downloads);
 *  - `release` = the build identity (/api/health's version) — the client's
 *    staleness check.
 *
 * The chapter's journey MAP href rides along (the offline lesson path needs
 * the map page cached too: station → back-to-map must work offline).
 */
import { NextResponse } from 'next/server';

import { buildInfo } from '@/lib/build-info';
import { resolveAccountFromRequest } from '@/lib/auth/server';
import { resolveLearnerIdFromRequest } from '@/lib/learner/server';
import { resolveLearnerJourney } from '@/modules/curriculum/server';

export const dynamic = 'force-dynamic';

interface PlannedStation {
  chapterSlug: string;
  stationSlug: string;
  titleFa: string;
  href: string;
  role: 'frontier' | 'next';
  estMinutes: number | null;
}

interface PlanResponse {
  ok: boolean;
  data: {
    release: string;
    lessons: PlannedStation[];
    mapHref: string | null;
    mapTitle: string | null;
  };
}

export async function GET(req: Request): Promise<NextResponse> {
  const account = await resolveAccountFromRequest(req).catch(() => null);
  if (!account) {
    /* The honest empty plan — a guest owns no prepared lessons (the study
     * gate: reading a lesson is for accounts). */
    const empty: PlanResponse = {
      ok: true,
      data: { release: buildInfo().version, lessons: [], mapHref: null, mapTitle: null },
    };
    return NextResponse.json(empty, { headers: { 'cache-control': 'no-store' } });
  }

  const learnerId = await resolveLearnerIdFromRequest(req);
  const home = await resolveLearnerJourney(learnerId);
  const chapter = home.chapter;

  const lessons: PlannedStation[] = [];
  const coreByOrder = [...chapter.stations].filter((s) => s.core).sort((a, b) => a.order - b.order);
  const statusOf = (slug: string) => home.stationStates.find((st) => st.stationSlug === slug)?.status;

  /* The frontier: the first available / in-progress core station (the same
   * `nextStation` selector the journey + home use — one notion of «next»). */
  const frontier =
    coreByOrder.find((s) => s.slug === home.nextStationSlug) ??
    coreByOrder.find((s) => statusOf(s.slug) !== 'completed');
  if (frontier) {
    lessons.push({
      chapterSlug: chapter.slug,
      stationSlug: frontier.slug,
      titleFa: frontier.titleFa,
      href: `/learn/${chapter.slug}/journey/${frontier.slug}`,
      role: 'frontier',
      estMinutes: frontier.estMinutes ?? null,
    });

    /* The NEXT core station — only when completing the frontier satisfies
     * its real prerequisites (the plan never offers a locked lesson). */
    const next = coreByOrder.find((s) => s.order > frontier.order);
    const satisfiable =
      !!next && next.prerequisites.every((slug) => slug === frontier.slug || statusOf(slug) === 'completed');
    if (next && satisfiable) {
      lessons.push({
        chapterSlug: chapter.slug,
        stationSlug: next.slug,
        titleFa: next.titleFa,
        href: `/learn/${chapter.slug}/journey/${next.slug}`,
        role: 'next',
        estMinutes: next.estMinutes ?? null,
      });
    }
  }

  const body: PlanResponse = {
    ok: true,
    data: {
      release: buildInfo().version,
      lessons,
      mapHref: `/learn/${chapter.slug}/journey`,
      mapTitle: chapter.titleFa,
    },
  };
  return NextResponse.json(body, { headers: { 'cache-control': 'no-store' } });
}
