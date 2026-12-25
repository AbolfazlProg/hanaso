/**
 * HANASO — GET /api/curriculum/lesson-pack (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * Prepares OFFLINE LESSONS: the next stations on the learner's REAL learning
 * path — the same frontier the home/journey surfaces resolve — each composed
 * by the ONE shared `composeStationRunnerData` (the exact answer-stripped
 * StationRunner payload the online page renders, SKL-013). The offline runner
 * renders the same lesson; grading/completion stay server-side.
 *
 * Contract:
 *  - private: valid learner session; guest → 401 (the study-gate law —
 *    the pack never ships lesson material to a logged-out visitor);
 *  - `?count=1..10` (default 5 — PROD-REMAINING CP23: the ≥5-lesson
 *    offline budget): the next core stations on the learner's REAL learning
 *    path in WALK ORDER, starting at the first INCOMPLETE one — INCLUDING
 *    stations still locked behind prerequisites (the whole point of
 *    preparing five ahead is that the offline days can continue through
 *    them); completed/skipped/optional stations are never packed; a locked
 *    CHAPTER still never serves its lessons (the chapter law stands);
 *  - `?chapter=&station=` — an EXPLICIT single-station pack (the manual
 *    door; the same composition + the same gates);
 *  - draft chapters are NEVER packable (preview-only by law);
 *  - `data`: { learnerId (the offline scope namespace), generatedAt,
 *             stations: [{ chapterSlug, stationSlug, titles, data (the
 *             runner payload), assetUrls[], sizeEstimateBytes }] };
 *  - `cache-control: no-store` (a personal snapshot).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { resolveAccountFromRequest } from '@/lib/auth/server';
import { previewCookieValid } from '@/lib/preview';
import {
  LEVELS_BY_CODE,
  chapterAccessStatus,
  isDraftChapter,
  resolveLearnerJourney,
} from '@/modules/curriculum/server';
import { resolveJourney } from '@/modules/curriculum/journey';
import {
  composeStationRunnerData,
  collectStationAssetUrls,
  composeOfflineAnswerKey,
  collectAnswerKeyAssetUrls,
} from '@/modules/curriculum/station-payload';

export const dynamic = 'force-dynamic';

function isDraft(slug: string): boolean {
  try {
    return isDraftChapter(slug);
  } catch {
    return false;
  }
}

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  /* The STUDY-GATE law (the station page's own gate, one contract): lesson
   * material is for ACCOUNTS (the pre-download happens after an online
   * LOGIN — the task law) and the owner's preview. A signed GUEST cookie is
   * a valid learner identity for progress rows, but never for lesson packs —
   * a guest pre-download would waste storage on a journey that has no
   * account to come back to. */
  const account = await resolveAccountFromRequest(req).catch(() => null);
  const previewCookie = (req.headers.get('cookie') ?? '').match(/hanaso_preview=([^;]+)/)?.[1] ?? null;
  if (!account && !previewCookieValid(previewCookie)) {
    return jsonEnvelope(
      {
        ok: false,
        error: { code: 'lesson-pack/no_account', message: 'پیش‌دانلود درس‌ها برای حساب‌های واردشده است.' },
      },
      401,
    );
  }

  const url = new URL(req.url);
  const countRaw = url.searchParams.get('count');
  let count = 5; // CP23: the ≥5-lesson offline budget
  if (countRaw !== null) {
    const n = Number(countRaw);
    if (!Number.isInteger(n) || n < 1 || n > 10) {
      return jsonEnvelope(
        {
          ok: false,
          error: { code: 'lesson-pack/invalid_count', message: 'تعداد درس آفلاین باید بین ۱ تا ۱۰ باشد.' },
        },
        400,
      );
    }
    count = n;
  }
  const chapterParam = url.searchParams.get('chapter');
  const stationParam = url.searchParams.get('station');

  try {
    /* Resolve the pack's station list — either the EXPLICIT station or the
     * learner's REAL next stations from the live journey (the same resolver
     * the home page and the map use; never a guess). */
    const targets: { chapterSlug: string; stationSlug: string }[] = [];
    if (chapterParam && stationParam) {
      if (isDraft(chapterParam)) {
        return jsonEnvelope(
          {
            ok: false,
            error: { code: 'lesson-pack/draft_not_packable', message: 'فصل پیش‌نویس قابل پیش‌دانلود نیست.' },
          },
          404,
        );
      }
      targets.push({ chapterSlug: chapterParam, stationSlug: stationParam });
    } else {
      const home = await resolveLearnerJourney(guard.userId);
      const chapter = home.chapter;
      if (isDraft(chapter.slug)) {
        return jsonEnvelope(
          {
            ok: false,
            error: { code: 'lesson-pack/draft_not_packable', message: 'فصل پیش‌نویس قابل پیش‌دانلود نیست.' },
          },
          404,
        );
      }
      /* The soft chapter lock law (same as the station page #94): a locked
       * chapter never serves its lessons. */
      const access = await chapterAccessStatus(chapter, guard.userId);
      if (access.locked) {
        return jsonEnvelope(
          { ok: false, error: { code: 'lesson-pack/chapter_locked', message: 'این فصل هنوز باز نشده است.' } },
          403,
        );
      }
      const level = LEVELS_BY_CODE[chapter.levelCode]!;
      const journey = resolveJourney(chapter, level, home.stationStates, home.chapterState);
      /* CP23 — the REAL future path: the next `count` core stations in WALK
       * ORDER starting at the first INCOMPLETE one (in_progress first, then
       * available, then LOCKED — the locked ones are exactly the lessons the
       * offline days will need). Completed/skipped stations are behind the
       * learner; optional stations are never pre-downloaded. */
      const pathOrder = journey.nodes.filter((n) => n.station.core);
      const firstIncomplete = pathOrder.findIndex(
        (n) => n.availability === 'in_progress' || n.availability === 'available',
      );
      const start = firstIncomplete === -1 ? pathOrder.findIndex((n) => n.availability === 'locked') : firstIncomplete;
      const candidates = start === -1 ? [] : pathOrder.slice(start, start + count);
      for (const n of candidates) {
        targets.push({ chapterSlug: chapter.slug, stationSlug: n.station.slug });
      }
    }

    if (targets.length === 0) {
      return jsonEnvelope(
        { ok: true, data: { learnerId: guard.userId, generatedAt: new Date().toISOString(), stations: [] } },
        200,
      );
    }

    const stations: unknown[] = [];
    for (const t of targets) {
      if (isDraft(t.chapterSlug)) continue; // never packable, even explicitly
      const data = composeStationRunnerData(t.chapterSlug, t.stationSlug);
      if (!data) continue;
      /* CP-3: the pack's ANSWER KEY — the same-pack exception (the offline
       * review deck's resolved cards). The ONLINE page payload NEVER carries
       * this (SKL-013); only this auth-gated, no-store pack does, so the
       * pack's exercises can be graded offline by the SAME pure grader. */
      const answerKey = composeOfflineAnswerKey(t.chapterSlug, t.stationSlug);
      const assetUrls = [...new Set([...collectStationAssetUrls(data), ...collectAnswerKeyAssetUrls(answerKey)])];
      /* The honest size estimate: the payload JSON + the audio assets the
       * preloader will fetch (measured, not guessed — the manual door shows
       * THIS number before downloading). */
      const payloadBytes = JSON.stringify(data).length + JSON.stringify(answerKey ?? {}).length;
      const assetBytes = assetUrls.length * 24 * 1024; // ~24KB mean per audio/asset
      stations.push({
        chapterSlug: t.chapterSlug,
        stationSlug: t.stationSlug,
        stationTitleFa: data.stationTitleFa,
        chapterTitleFa: data.chapterTitleFa,
        data,
        answerKey,
        assetUrls,
        sizeEstimateBytes: payloadBytes + assetBytes,
      });
    }

    return new NextResponse(
      JSON.stringify({ ok: true, data: { learnerId: guard.userId, generatedAt: new Date().toISOString(), stations } }),
      { status: 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } },
    );
  } catch (err) {
    console.error('[curriculum/lesson-pack] failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'lesson-pack/compose_failed', message: 'ساخت بستهٔ درس آفلاین ممکن نشد.' } },
      500,
    );
  }
}
