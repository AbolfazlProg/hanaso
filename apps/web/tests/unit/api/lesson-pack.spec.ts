// @vitest-environment node
/**
 * OFFLINE-FIRST CP-1 — the lesson-pack law.
 *
 * Direct route-handler invocation with a signed learner cookie (the repo's
 * established pattern — learning-api.spec.ts):
 *  - a GUEST never receives lesson material (the study-gate law — 401);
 *  - `?count` is bounded (1..10 — PROD-REMAINING CP23: the ≥5-lesson
 *    pre-download budget, default 5);
 *  - a fresh learner's pack carries the next FIVE stations of the REAL
 *    learning path in walk order — INCLUDING still-locked ones (the whole
 *    point of preparing five ahead); a completed station drops OFF the
 *    frontier and the fifth-next joins it (the completion law);
 *  - the pack payload is the SAME answer-stripped composition the online
 *    page renders (SKL-013 — no correctOptionId/feedback/production models);
 *  - an explicit DRAFT chapter is never packable (preview-only by law);
 *  - every asset URL is a real static surface (audio / writing-data) —
 *    nothing speculative crosses to the client.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { GET as getLessonPack } from '@/app/api/curriculum/lesson-pack/route';
import { composeStationRunnerData, collectStationAssetUrls } from '@/modules/curriculum/station-payload';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';
import { previewCookieValue } from '@/lib/preview';
import { resetStoresForTests, getStationProgressStore } from '@/lib/poc/stores';

/* The account gate is satisfied through the OWNER PREVIEW door (the same
 * study-gate classification the station page uses — QA walks lessons
 * logged-out through it; the account path itself is exercised live in the
 * real-browser QA). */
const PREVIEW_KEY = 'unit-preview-key-cp1';
process.env.PREVIEW_MODE_KEY = PREVIEW_KEY;

const UUID = 'a1b2c3d4-e5f6-4789-a123-456789abcdef';
const COOKIE = `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(UUID)}; hanaso_preview=${previewCookieValue(PREVIEW_KEY)}`;

const authReq = (url: string): Request => new Request(`https://hanaso.test${url}`, { headers: { cookie: COOKIE } });
/* A signed GUEST learner cookie WITHOUT an account/preview — a valid identity
 * for progress rows, but NOT for lesson material (the study-gate law). */
const guestReq = (url: string): Request =>
  new Request(`https://hanaso.test${url}`, {
    headers: { cookie: `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(UUID)}` },
  });

interface PackStation {
  chapterSlug: string;
  stationSlug: string;
  stationTitleFa: string;
  data: {
    station: { slug: string; blocks: unknown[] };
    clientExercises: Record<string, Record<string, unknown>>;
    audioByLine: Record<string, string>;
    dialogueScene?: unknown;
  };
  assetUrls: string[];
  sizeEstimateBytes: number;
}

const parse = async (res: Response) =>
  (await res.json()) as { ok: boolean; data?: { stations?: PackStation[]; learnerId?: string } };

describe('GET /api/curriculum/lesson-pack', () => {
  beforeEach(() => resetStoresForTests());
  afterEach(() => resetStoresForTests());

  it('refuses a guest with the canonical 401 (the study-gate law)', async () => {
    const res = await getLessonPack(new Request('https://hanaso.test/api/curriculum/lesson-pack'));
    expect(res.status).toBe(401);
    const body = (await res.json()) as { ok: boolean; error: { code: string } };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe('learner/no_identity');
  });

  it('the study-gate law: a signed GUEST identity is NOT enough — no lesson packs for logged-out visitors', async () => {
    const res = await getLessonPack(guestReq('/api/curriculum/lesson-pack'));
    expect(res.status).toBe(401);
    const body = (await res.json()) as { ok: boolean; error: { code: string } };
    expect(body.error.code).toBe('lesson-pack/no_account');
  });

  it('bounds the count parameter (the 1..10 pre-download budget, CP23)', async () => {
    for (const bad of ['0', '11', 'abc']) {
      const res = await getLessonPack(authReq(`/api/curriculum/lesson-pack?count=${bad}`));
      expect(res.status).toBe(400);
    }
    /* CP23: 3..10 are VALID now — the ≥5-lesson budget */
    for (const good of ['1', '3', '5', '9', '10']) {
      const res = await getLessonPack(authReq(`/api/curriculum/lesson-pack?count=${good}`));
      expect(res.status).toBe(200);
    }
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=1'));
    expect(res.status).toBe(200);
  });

  it('packs the REAL next stations of the live journey (walk order, core, the five-ahead frontier)', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=5'));
    expect(res.status).toBe(200);
    const body = await parse(res);
    expect(body.ok).toBe(true);
    const stations = body.data?.stations ?? [];
    /* CP23 — the five-ahead frontier: a fresh learner gets the first
     * INCOMPLETE station plus the four LOCKED ones behind it (the real
     * future path — the offline days continue through them). Completed /
     * optional stations are never packed. */
    expect(stations.map((s) => s.stationSlug)).toEqual([
      'stn-kana-01-orientation',
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
      'stn-kana-05-review-aks',
    ]);
    /* The preview door remaps the learner into the pv- namespace (the owner's
     * QA space — the account path itself is covered by the live browser QA). */
    expect(body.data?.learnerId).toBe(`pv-${UUID}`);

    /* The completion law: station 1 completes → the frontier SLIDES — the
     * completed station drops off, the fifth-next joins. The walk order
     * and the REAL path never change. */
    await getStationProgressStore().upsert(`pv-${UUID}`, 'stn-kana-01-orientation', {
      stationSlug: 'stn-kana-01-orientation',
      status: 'completed',
      bestScore: 1,
      attemptCount: 1,
      currentBlock: null,
      lastActivityAt: new Date().toISOString(),
    });
    const res2 = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=5'));
    const body2 = await parse(res2);
    expect((body2.data?.stations ?? []).map((s) => s.stationSlug)).toEqual([
      'stn-kana-02-hira-vowels',
      'stn-kana-03-hira-ka',
      'stn-kana-04-hira-sa',
      'stn-kana-05-review-aks',
      'stn-kana-06-hira-ta',
    ]);
  });

  it('SKL-013: the pack payload carries NO answer material', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack'));
    const body = await parse(res);
    for (const station of body.data?.stations ?? []) {
      for (const ex of Object.values(station.data.clientExercises)) {
        expect(ex.correctOptionId).toBeUndefined();
        expect(ex.correctOrder).toBeUndefined();
        expect(ex.acceptedChipOrder).toBeUndefined();
        expect(ex.feedback).toBeUndefined();
        expect(ex.distractorRationaleFa).toBeUndefined();
      }
    }
  });

  it("the pack asset list is exactly the lesson's real static surfaces", async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack'));
    const body = await parse(res);
    for (const station of body.data?.stations ?? []) {
      expect(station.assetUrls.length).toBeGreaterThan(0);
      expect(station.sizeEstimateBytes).toBeGreaterThan(0);
      for (const url of station.assetUrls) {
        expect(url.startsWith('/audio/') || url.startsWith('/writing-data/')).toBe(true);
      }
      /* CP23 — the FULL run-package law: the completion seal's SFX pair
       * rides every pack (the fresh-completion stamp must sound offline). */
      expect(station.assetUrls).toContain('/audio/sfx/aizen-stamp.opus');
      expect(station.assetUrls).toContain('/audio/sfx/aizen-stamp.m4a');
    }
  });

  it('a DRAFT chapter is never packable (preview-only by law)', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack?chapter=n5-lesson-01&station=whatever'));
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe('lesson-pack/draft_not_packable');
  });

  it('no-store: the pack is a personal snapshot, never a shared cache entry', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack'));
    expect(res.headers.get('cache-control')).toBe('no-store');
  });
});

describe('composeStationRunnerData — the ONE composer', () => {
  it('composes the online page payload for a real station (null for unknown)', () => {
    const data = composeStationRunnerData('kana-foundation-01', 'stn-kana-02-hira-vowels');
    expect(data).not.toBeNull();
    expect(data!.chapterSlug).toBe('kana-foundation-01');
    expect(data!.station.slug).toBe('stn-kana-02-hira-vowels');
    expect(data!.station.blocks.length).toBeGreaterThan(0);
    expect(data!.mapHref).toContain('/learn/kana-foundation-01/journey');
    expect(data!.dialogue.lines.length).toBeGreaterThan(0);

    expect(composeStationRunnerData('kana-foundation-01', 'stn-does-not-exist')).toBeNull();
    expect(composeStationRunnerData('no-such-chapter', 'stn-kana-02-hira-vowels')).toBeNull();
  });

  it('collectStationAssetUrls lists only real static surfaces', () => {
    const data = composeStationRunnerData('kana-foundation-01', 'stn-kana-02-hira-vowels')!;
    const urls = collectStationAssetUrls(data);
    expect(urls).toContain('/writing-data/index.json');
    for (const url of urls) {
      expect(url.startsWith('/audio/') || url.startsWith('/writing-data/')).toBe(true);
    }
  });

  it('PARITY: the pack route composes the exact same payload as the direct call', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack'));
    const body = await parse(res);
    const station = body.data?.stations?.find((s) => s.stationSlug === 'stn-kana-01-orientation');
    expect(station).toBeDefined();
    const direct = composeStationRunnerData('kana-foundation-01', 'stn-kana-01-orientation');
    /* The composition is deterministic for the same inputs (no replay/block
     * options) — the online page and the pack can never drift. */
    expect(JSON.stringify(station!.data)).toBe(JSON.stringify(direct));
  });
});
