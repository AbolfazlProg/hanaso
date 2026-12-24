/**
 * HANASO — GET /api/review/offline-pack (PHASE-3 CP-2, 2026-12-21).
 *
 * Prepares an OFFLINE REVIEW deck: the SAME session view the online page
 * renders (`loadReviewSessionView` — the same queue, the same resolved card
 * DTOs, the same adaptive order) returned as ONE date-safe JSON envelope for
 * IndexedDB. Nothing is recomputed or simplified: the offline runner renders
 * the exact same embedded cards.
 *
 * Contract:
 *  - private: valid `hanaso_lid` session cookie; guest → 401
 *  - `?filter=` all|kana|vocab|kanji|grammar|idiom|phrases (default all)
 *  - `?limit=` 1..100 (default 50) — the prepared deck is a bounded snapshot
 *  - `data`: { learnerId (the offline scope — a namespace, never a
 *             credential), filter, entries[], primaryOrder[], primaryTotal,
 *             absoluteIndices[], preparedAt, expiresAt (7 days) }
 *  - `cache-control: no-store` (the pack is a personal snapshot)
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope, requireLearner } from '@/lib/api/guard';
import { loadReviewSessionView, type ReviewFilter } from '@/app/review/session-view';
import { stringifyDates } from '@/modules/offline/serialize';
import { PACK_TTL_MS } from '@/modules/offline/types';

export const dynamic = 'force-dynamic';

/* CP8 (2026-12-24): 'phrases' is GONE — the two-label law (single-word →
 * واژه, multi-word + dialogue lines → اصطلاح). The UI no longer offers it;
 * a stale request gets the honest 400 below. */
const FILTERS = ['all', 'kana', 'vocab', 'kanji', 'grammar', 'idiom'] as const;
type PackFilter = (typeof FILTERS)[number];

function isPackFilter(value: string): value is PackFilter {
  return (FILTERS as readonly string[]).includes(value);
}

export async function GET(req: Request): Promise<NextResponse> {
  const guard = await requireLearner(req);
  if (!guard.ok) return guard.response;

  const url = new URL(req.url);
  const filterRaw = url.searchParams.get('filter') ?? 'all';
  if (!isPackFilter(filterRaw)) {
    return jsonEnvelope(
      {
        ok: false,
        error: {
          code: 'offline-pack/invalid_filter',
          message: 'فیلتر مرور آفلاین معتبر نیست.',
        },
      },
      400,
    );
  }
  const limitRaw = url.searchParams.get('limit');
  let limit = 50;
  if (limitRaw !== null) {
    const n = Number(limitRaw);
    if (!Number.isInteger(n) || n < 1 || n > 100) {
      return jsonEnvelope(
        {
          ok: false,
          error: {
            code: 'offline-pack/invalid_limit',
            message: 'حد کارت آفلاین عددی صحیح بین ۱ تا ۱۰۰ است.',
          },
        },
        400,
      );
    }
    limit = n;
  }

  try {
    const view = await loadReviewSessionView(guard.userId, filterRaw as ReviewFilter);
    if (view.loadFailed) {
      return jsonEnvelope(
        { ok: false, error: { code: 'offline-pack/load_failed', message: 'ساخت بستهٔ آفلاین ممکن نشد.' } },
        500,
      );
    }
    const preparedAt = new Date();
    const entries = view.entries.slice(0, limit);
    const pack = {
      learnerId: guard.userId,
      filter: filterRaw,
      entries,
      primaryOrder: view.primaryOrder.slice(0, limit),
      primaryTotal: view.primaryTotal,
      absoluteIndices: view.absoluteIndices.slice(0, limit),
      preparedAt: preparedAt.toISOString(),
      expiresAt: new Date(preparedAt.getTime() + PACK_TTL_MS).toISOString(),
    };
    /* Date-safe envelope — JSON.stringify would flatten the card schedules'
     * Dates into strings and break the local FSRS preview. */
    return new NextResponse(stringifyDates({ ok: true, data: { ...pack, count: entries.length } }), {
      status: 200,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  } catch (err) {
    console.error('[review/offline-pack] failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'offline-pack/read_failed', message: 'خواندن صف مرور ممکن نشد.' } },
      500,
    );
  }
}
