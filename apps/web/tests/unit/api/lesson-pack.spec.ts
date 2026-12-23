// @vitest-environment node
/**
 * OFFLINE-FIRST CP-1 — the lesson-pack law.
 *
 * Direct route-handler invocation with a signed learner cookie (the repo's
 * established pattern — learning-api.spec.ts):
 *  - a GUEST never receives lesson material (the study-gate law — 401);
 *  - `?count` is bounded (1..2 — the pre-download budget);
 *  - a fresh learner's pack carries the REAL next stations from the live
 *    journey (the first two actionable core stations, in walk order);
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

const parse = async (res: Response) => (await res.json()) as { ok: boolean; data?: { stations?: PackStation[]; learnerId?: string } };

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

  it('bounds the count parameter (the 1..2 pre-download budget)', async () => {
    for (const bad of ['0', '3', '9', 'abc']) {
      const res = await getLessonPack(authReq(`/api/curriculum/lesson-pack?count=${bad}`));
      expect(res.status).toBe(400);
    }
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=1'));
    expect(res.status).toBe(200);
  });

  it('packs the REAL next stations of the live journey (walk order, core, actionable)', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=2'));
    expect(res.status).toBe(200);
    const body = await parse(res);
    expect(body.ok).toBe(true);
    const stations = body.data?.stations ?? [];
    /* The task law — completed/LOCKED stations are never pre-downloaded: a
     * fresh learner has exactly ONE actionable core station (the second is
     * locked behind it), so the honest pack carries one. */
    expect(stations.map((s) => s.stationSlug)).toEqual(['stn-kana-01-orientation']);
    /* The preview door remaps the learner into the pv- namespace (the owner's
     * QA space — the account path itself is covered by the live browser QA). */
    expect(body.data?.learnerId).toBe(`pv-${UUID}`);

    /* The path moved: station 1 completes → the pack follows the frontier
     * (station 2). Station 3 stays LOCKED behind station 2 (the linear
     * prerequisite chain) — locked lessons are NEVER pre-downloaded (the
     * task law), so the honest pack carries the actionable frontier only. */
    await getStationProgressStore().upsert(`pv-${UUID}`, 'stn-kana-01-orientation', {
      stationSlug: 'stn-kana-01-orientation',
      status: 'completed',
      bestScore: 1,
      attemptCount: 1,
      currentBlock: null,
      lastActivityAt: new Date().toISOString(),
    });
    const res2 = await getLessonPack(authReq('/api/curriculum/lesson-pack?count=2'));
    const body2 = await parse(res2);
    expect((body2.data?.stations ?? []).map((s) => s.stationSlug)).toEqual(['stn-kana-02-hira-vowels']);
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

  it('the pack asset list is exactly the lesson\'s real static surfaces', async () => {
    const res = await getLessonPack(authReq('/api/curriculum/lesson-pack'));
    const body = await parse(res);
    for (const station of body.data?.stations ?? []) {
      expect(station.assetUrls.length).toBeGreaterThan(0);
      expect(station.sizeEstimateBytes).toBeGreaterThan(0);
      for (const url of station.assetUrls) {
        expect(url.startsWith('/audio/') || url.startsWith('/writing-data/')).toBe(true);
      }
    }
  });

  it('a DRAFT chapter is never packable (preview-only by law)', async () => {
    const res = await getLessonPack(
      authReq('/api/curriculum/lesson-pack?chapter=n5-lesson-01&station=whatever'),
    );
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
