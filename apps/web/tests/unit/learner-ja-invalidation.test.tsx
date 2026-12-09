// @vitest-environment jsdom
/**
 * REVIEW-STABILITY (owner mission 2026-12-09 §3) — the station-completion
 * invalidation of the learner-ja cache.
 *
 * The server resolves are per-request (never cached) — the ONLY stale window
 * after a kanji-station completion is the BROWSER's 5-minute learner-ja cache
 * (sessionStorage). The law: completing a station MUST surface on the very
 * next review of OLD words — no TTL wait, no full reload. These tests pin:
 *  1. invalidateLearnerJa() clears the cache AND the timestamp sidecar;
 *  2. the mounted provider REFETCHES immediately on invalidation (no TTL);
 *  3. the refetched view lands (two completed stations → both in the view
 *     the tree receives) and the cache is rewritten with it.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';

import { LearnerJaProvider, invalidateLearnerJa, useLearnerJa } from '@/components/patterns/learner-ja-provider';
import type { LearnerJaView, ReadingModel } from '@/modules/curriculum/knowledge/reading-model';

const CACHE_KEY = 'hanaso.learner-ja.v1';

const MODEL: ReadingModel = {
  wordsBySurface: new Map(),
  surfacesByFirst: new Map(),
  kanjiByLiteral: new Map(),
  chapterSlugs: [],
};

const viewWithStations = (stations: string[]): LearnerJaView => ({
  schemaVersion: 1,
  completedStations: stations,
  kanji: stations.map((s) => ({
    literal: s,
    taught: true,
    readings: [],
    kanjiId: null,
    meaningFa: null,
    strokeCount: null,
    taughtStationTitleFa: null,
  })),
  words: [],
});

function Probe({ onView }: { onView?: (v: LearnerJaView) => void }) {
  const { view } = useLearnerJa();
  onView?.(view);
  return <div data-testid="probe-count">{view.completedStations.length}</div>;
}

describe('learner-ja invalidation (station completion → fresh kanji law at once)', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.unstubAllGlobals();
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('§1 — invalidateLearnerJa clears the cache AND its timestamp sidecar', () => {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(viewWithStations(['stn-a'])));
    sessionStorage.setItem(`${CACHE_KEY}.at`, String(Date.now()));
    invalidateLearnerJa();
    expect(sessionStorage.getItem(CACHE_KEY)).toBeNull();
    expect(sessionStorage.getItem(`${CACHE_KEY}.at`)).toBeNull();
  });

  it('§2 — the mounted provider REFETCHES on invalidation (no 5-minute TTL wait)', async () => {
    // a FRESH cache would normally suppress the initial fetch — invalidation
    // must fetch regardless
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(viewWithStations(['stn-a'])));
    sessionStorage.setItem(`${CACHE_KEY}.at`, String(Date.now()));

    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({ ok: true, data: viewWithStations(['stn-a']) }),
    }));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    render(
      <LearnerJaProvider model={MODEL}>
        <Probe />
      </LearnerJaProvider>,
    );
    await waitFor(() => expect(fetchMock).not.toHaveBeenCalled()); // cache fresh → no initial fetch
    expect(screen.getByTestId('probe-count').textContent).toBe('1');

    await act(async () => {
      invalidateLearnerJa();
      await Promise.resolve();
    });
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1)); // the invalidation refetch
  });

  it('§3 — the refetched view lands: two completed stations arrive and the cache is rewritten', async () => {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(viewWithStations([])));
    sessionStorage.setItem(`${CACHE_KEY}.at`, '0'); // stale cache → initial fetch happens too

    let call = 0;
    const fetchMock = vi.fn(async () => {
      call += 1;
      const stations = call === 1 ? ['stn-a'] : ['stn-a', 'stn-b'];
      return { ok: true, json: async () => ({ ok: true, data: viewWithStations(stations) }) };
    });
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    render(
      <LearnerJaProvider model={MODEL}>
        <Probe />
      </LearnerJaProvider>,
    );
    // initial: 1 station
    await waitFor(() => expect(screen.getByTestId('probe-count').textContent).toBe('1'));
    expect(JSON.parse(sessionStorage.getItem(CACHE_KEY)!).completedStations).toEqual(['stn-a']);

    // «the learner completed another station» → invalidate → BOTH arrive
    await act(async () => {
      invalidateLearnerJa();
      await Promise.resolve();
    });
    await waitFor(() => expect(screen.getByTestId('probe-count').textContent).toBe('2'));
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY)!) as LearnerJaView;
    expect(cached.completedStations).toEqual(['stn-a', 'stn-b']);
  });
});
