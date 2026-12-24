// @vitest-environment jsdom
/**
 * OFFLINE-ROOT CP3 (2026-12-24) — the STATION side of offline:
 *
 *  1. offlineFetch queues the idempotent station events (enter / progress /
 *     writing-practice) and NOT the graded ones (grade / grade-block /
 *     complete — the server's verdict cannot be faked, SKL-013);
 *  2. the writing-practice event carries clientEventId (the replay-dedupe
 *     key) and the synthetic answer is honest ({ offlineQueued: true });
 *  3. the station-pack API manifest walks a real chapter (kana-foundation-01):
 *     station URLs + writing data + audio URLs, all public asset paths;
 *  4. prepareStationPack caches the station pages + assets and records the
 *     pack in IndexedDB.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const enqueueReview = vi.fn(async () => undefined);

vi.mock('@/modules/offline/reviews', () => ({
  enqueueReview: (...a: unknown[]) => enqueueReview(...(a as [])),
}));

/* the route's learner gate — stubbed for the manifest spec (the pack is a
 * private API; the guard's own laws live in its own tests) */
vi.mock('@/lib/api/guard', () => ({
  requireLearner: async () => ({ ok: true }),
  jsonEnvelope: (body: unknown, status = 200) => new Response(JSON.stringify(body), { status }),
}));

import { offlineFetch } from '@/modules/offline/fetch';
import { GET as stationPackGet } from '@/app/api/offline/station-pack/route';
import { prepareStationPack } from '@/modules/offline/station-pack';

function stationBody(action: string, extra: Record<string, unknown> = {}): RequestInit {
  return {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action,
      chapterSlug: 'kana-foundation-01',
      stationSlug: 'stn-kana-02-hira-vowels',
      ...extra,
    }),
  };
}

beforeEach(() => {
  enqueueReview.mockClear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('offlineFetch — the station queue law', () => {
  it('queues enter/progress/writing-practice when the network is unreachable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      }),
    );
    for (const action of ['enter', 'progress', 'writing-practice'] as const) {
      const res = await offlineFetch('/api/curriculum/station', stationBody(action));
      expect(res.status).toBe(200);
      const json = (await res.json()) as { ok: boolean; data: { offlineQueued: boolean } };
      expect(json.ok).toBe(true);
      expect(json.data.offlineQueued).toBe(true);
    }
    expect(enqueueReview).toHaveBeenCalledTimes(3);
    for (const call of enqueueReview.mock.calls as unknown as Array<[{ id: string; endpoint: string }]>) {
      expect(call[0]!.endpoint).toBe('/api/curriculum/station');
    }
  });

  it('NEVER queues grade / grade-block / complete / hint — the server verdict cannot be faked', async () => {
    const fetchMock = vi.fn(async () => new Response('{"ok":true}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    for (const action of ['grade', 'grade-block', 'complete', 'hint']) {
      const res = await offlineFetch('/api/curriculum/station', stationBody(action));
      expect(res.status).toBe(200);
    }
    /* every graded action passed STRAIGHT THROUGH to the network — the fetch
     * mock answers 200 so the pass-through is observable by call count */
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(enqueueReview).not.toHaveBeenCalled();
  });

  it('a queued writing-practice keeps its clientEventId as the idempotency key', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch');
      }),
    );
    const init = stationBody('writing-practice', {
      character: 'あ',
      clientEventId: '11111111-2222-4333-8444-555555555555',
    });
    await offlineFetch('/api/curriculum/station', init);
    expect(enqueueReview).toHaveBeenCalledTimes(1);
    interface QueuedStationOp {
      id: string;
      body: Record<string, unknown>;
    }
    const calls = enqueueReview.mock.calls as unknown as Array<Array<QueuedStationOp>>;
    const op = calls[0]![0]!;
    expect(op.id).toBe('11111111-2222-4333-8444-555555555555');
    expect(op.body.action).toBe('writing-practice');
    expect(op.body.clientEventId).toBe('11111111-2222-4333-8444-555555555555');
  });
});

describe('the station-pack manifest (a real chapter walk)', () => {
  it('kana-foundation-01 lists stations + writing data + audio, all PUBLIC asset paths', async () => {
    const req = new Request('http://hanaso.local/api/offline/station-pack?chapter=kana-foundation-01');
    const res = await stationPackGet(req);
    expect(res.status).toBe(200);
    const json = (await res.json()) as {
      ok: boolean;
      data: {
        chapter: string;
        stations: Array<{ slug: string; url: string }>;
        writing: string[];
        audio: string[];
      };
    };
    expect(json.ok).toBe(true);
    expect(json.data.chapter).toBe('kana-foundation-01');
    expect(json.data.stations.length).toBeGreaterThan(10);
    for (const s of json.data.stations) {
      expect(s.url).toBe(`/learn/kana-foundation-01/journey/${s.slug}`);
    }
    /* the writing data covers the taught glyphs (あ = %E3%81%82 percent-encoded) */
    expect(json.data.writing.some((u) => u.includes('%E3%81%82'))).toBe(true);
    /* audio is dual-format where committed */
    expect(json.data.audio.some((u) => u.endsWith('.m4a'))).toBe(true);
    expect(json.data.audio.some((u) => u.endsWith('.opus'))).toBe(true);
    /* every URL is a PUBLIC asset path — no API path, no answer material */
    for (const url of [...json.data.writing, ...json.data.audio]) {
      expect(url.startsWith('/audio/') || url.startsWith('/writing-data/')).toBe(true);
    }
  });

  it('rejects an unknown chapter honestly (404)', async () => {
    const req = new Request('http://hanaso.local/api/offline/station-pack?chapter=no-such-chapter');
    const res = await stationPackGet(req);
    expect(res.status).toBe(404);
  });
});

describe('prepareStationPack — caching + the IDB record', () => {
  it('caches every station page + asset and records the pack', async () => {
    const manifest = {
      ok: true,
      data: {
        chapter: 'kana-foundation-01',
        titleFa: 'فصل کانا',
        stations: [
          { slug: 'stn-a', url: '/learn/kana-foundation-01/journey/stn-a' },
          { slug: 'stn-b', url: '/learn/kana-foundation-01/journey/stn-b' },
        ],
        writing: ['/writing-data/%E3%81%82.json'],
        audio: ['/audio/kana/a.m4a', '/audio/kana/a.opus'],
      },
    };
    const cacheStore = new Map<string, Response>();
    const fakeCache = {
      match: async (url: string) => cacheStore.get(String(url)) ?? null,
      put: async (url: string, res: Response) => {
        cacheStore.set(String(url), res);
      },
    };
    const fetched: string[] = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      fetched.push(url);
      if (url.includes('/api/offline/station-pack')) return new Response(JSON.stringify(manifest), { status: 200 });
      if (url.includes('/_next/static/')) return new Response('console.log(1)', { status: 200 });
      return new Response(
        url.startsWith('/learn/') ? '<html><script src="/_next/static/chunks/x.js"></script></html>' : 'data',
        { status: 200 },
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('caches', {
      open: async () => fakeCache,
      match: async (url: string) => cacheStore.get(String(url)) ?? null,
    });

    const outcome = await prepareStationPack('kana-foundation-01');
    expect(outcome.ok).toBe(true);
    expect(outcome.pagesCached).toBe(2);
    /* both station pages + the linked chunk + the assets were fetched */
    expect(fetched).toContain('/learn/kana-foundation-01/journey/stn-a');
    expect(fetched).toContain('/writing-data/%E3%81%82.json');
    expect(outcome.pack?.chapter).toBe('kana-foundation-01');
    expect(outcome.pack?.stationCount).toBe(2);
    expect(typeof outcome.pack?.expiresAt).toBe('number');
  });
});
