// @vitest-environment jsdom
/**
 * HANASO — KANJI-WRITE-FIX walk regression (2026-11-23 — owner order:
 * «هر کانجی اسلاید مخصوص خودش را دارد، بدون دکمهٔ رد شدن، با نمایش خودکار و
 * شکل نهایی سالم» — all three fixes AT THE ENGINE/WALK LEVEL, over the REAL
 * chapter content and the REAL StationRunner).
 *
 * Redesign v3: chapter 02 now has TWO dedicated kanji stations, one kanji each
 * (stn-fm01-23-kanji → 人, stn-fm01-kanji-kuni → 国). Each authored writing
 * deck carries exactly ONE kanji, so the transport keeps one slide; the walk
 * still auto-plays the stroke demo, offers no skip, and advances honestly.
 */
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as React from 'react';

import { StationRunner } from '@/components/curriculum/station-runner';
import { getChapter } from '@/modules/curriculum/content';
import { toClientStation, toClientExercise } from '@/modules/curriculum';
import { fa } from '@/messages/fa';
import type { Chapter } from '@/modules/curriculum/types';
import type { KanjiCardData } from '@/components/curriculum/kanji-card';
import { KANJI_ITEMS_BY_ID } from '@/modules/curriculum/kanji';

const webRoot = join(__dirname, '..', '..', '..');
const INDEX = readFileSync(join(webRoot, 'public', 'writing-data', 'index.json'), 'utf8');
const JIN = readFileSync(join(webRoot, 'public', 'writing-data', '人.json'), 'utf8');
const KUNI = readFileSync(join(webRoot, 'public', 'writing-data', '国.json'), 'utf8');
const JIN_DATA = JSON.parse(JIN) as { medians: number[][][] };
const KUNI_DATA = JSON.parse(KUNI) as { medians: number[][][] };

const chapter = getChapter('first-meeting-01') as Chapter;

const SPECS = [
  {
    slug: 'stn-fm01-23-kanji',
    literal: '人',
    writingId: 'blk-kj25-writing',
    kanjiId: 'kj-4eba',
    data: JIN_DATA,
  },
  {
    slug: 'stn-fm01-kanji-kuni',
    literal: '国',
    writingId: 'blk-kj26-writing',
    kanjiId: 'kj-56fd',
    data: KUNI_DATA,
  },
] as const;

const clientExercises = Object.fromEntries(
  Object.values(chapter.exercises)
    .filter((ex) => ex.assessmentRole === 'practice')
    .map((ex) => [ex.id, toClientExercise(ex)]),
);

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock, back: vi.fn(), forward: vi.fn() }),
}));

/* jsdom canvas geometry — the same mapping the walk-regression suites use */
const RECT = { left: 0, top: 0, width: 512, height: 512, x: 0, y: 0, right: 512, bottom: 512, toJSON: () => ({}) };
const cx = (x: number) => x / 2;
const cy = (y: number) => y / 2;
let rectSpy: ReturnType<typeof vi.spyOn>;

const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
  const u = String(url);
  if (u.startsWith('/api/curriculum/station?')) {
    return new Response(JSON.stringify({ data: { state: null } }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }
  if (u === '/api/curriculum/station' && init?.method === 'POST') {
    return new Response(JSON.stringify({ data: {} }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }
  if (u.includes('index.json')) return new Response(INDEX, { status: 200 });
  if (u.includes('%E4%BA%BA') || u.endsWith('/人.json')) return new Response(JIN, { status: 200 });
  if (u.includes('%E5%9B%BD') || u.endsWith('/国.json')) return new Response(KUNI, { status: 200 });
  return new Response('{}', { status: 200 });
});

beforeAll(() => {
  rectSpy = vi.spyOn(SVGSVGElement.prototype, 'getBoundingClientRect').mockReturnValue(RECT as DOMRect);
});

afterAll(() => {
  rectSpy.mockRestore();
});

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

function drawAll(svg: Element, medians: number[][][]) {
  for (const median of medians) {
    const pts = median.map(([x = 0, y = 0]) => ({ x, y }));
    fireEvent.pointerDown(svg, { pointerId: 1, pointerType: 'mouse', clientX: cx(pts[0]!.x), clientY: cy(pts[0]!.y) });
    for (const p of pts.slice(1)) {
      fireEvent.pointerMove(svg, { pointerId: 1, pointerType: 'mouse', clientX: cx(p.x), clientY: cy(p.y) });
    }
    fireEvent.pointerUp(svg, {
      pointerId: 1,
      pointerType: 'mouse',
      clientX: cx(pts[pts.length - 1]!.x),
      clientY: cy(pts[pts.length - 1]!.y),
    });
  }
}

/** The kanji card data — the same resolution the station page performs. */
function kanjiDataFor(slug: string): Record<string, KanjiCardData | undefined> {
  const station = chapter.stations.find((s) => s.slug === slug)!;
  const out: Record<string, KanjiCardData | undefined> = {};
  for (const block of station.blocks) {
    if (block.kind !== 'kanji-card') continue;
    const ref = KANJI_ITEMS_BY_ID.get(block.kanjiId);
    if (!ref) continue;
    out[block.kanjiId] = {
      kanjiId: block.kanjiId,
      literal: ref.literal,
      meaningFa: ref.meaningFa,
      strokeCount: ref.strokeCount,
      anchors: block.anchorWordIds.flatMap((wid) => {
        const w = chapter.words.find((x) => x.id === wid);
        if (!w) return [];
        return [
          {
            wordId: w.id,
            term: w.term,
            termFurigana: w.termFurigana,
            readingKana: w.readingKana,
            meaningFa: w.meaningFa,
            audio: null,
          },
        ];
      }),
    };
  }
  return out;
}

function renderWalkAt(slug: string, blockId: string) {
  const station = chapter.stations.find((s) => s.slug === slug)!;
  const clientStation = toClientStation(station);
  return render(
    <StationRunner
      chapterSlug={chapter.slug}
      station={clientStation}
      chapter={{ words: chapter.words, expressions: chapter.expressions }}
      clientExercises={clientExercises}
      dialogue={{ lines: [], speakers: {} }}
      audioByLine={{}}
      audioAvailable={false}
      kanjiDataByKanjiId={kanjiDataFor(slug)}
      initialBlockId={blockId}
    />,
  );
}

/** Advance fake time until the predicate holds (bounded). */
async function untilTrue(pred: () => boolean, rounds = 24, stepMs = 5000): Promise<boolean> {
  for (let k = 0; k < rounds; k += 1) {
    if (pred()) return true;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(stepMs);
    });
  }
  return pred();
}

describe('KANJI-WRITE-FIX — the two dedicated kanji stations (engine level)', () => {
  it('§۱ each v3 station carries ONE writing slide with its own kanji', () => {
    for (const spec of SPECS) {
      const station = chapter.stations.find((s) => s.slug === spec.slug)!;
      const client = toClientStation(station);
      const decks = client.blocks.filter((b) => b.kind === 'writing-practice');
      expect(decks.map((b) => b.id)).toEqual([spec.writingId]);
      expect(decks.map((b) => (b as { characters: string[] }).characters)).toEqual([[spec.literal]]);
    }
  });

  for (const spec of SPECS) {
    it(
      `§۲+§۳ ${spec.literal}: no skip, intro auto-plays, writing completes and the walk advances`,
      { timeout: 90000 },
      async () => {
        vi.useFakeTimers();
        const { container } = renderWalkAt(spec.slug, spec.writingId);

        expect(container.querySelector('[data-kanji-writing-block]')).toBeTruthy();
        expect(container.querySelector(`[data-kj-active="${spec.literal}"]`)).toBeTruthy();

        // §۲ — the forward button is NEVER offered on this slide (the gate)
        const forward = [...container.querySelectorAll('button')].find(
          (b) => b.textContent?.trim() === fa.curriculum.continueBlock,
        );
        expect(forward, 'the «ادامه» skip button must not exist on a kanji writing slide').toBeUndefined();

        // §۳ — the intro teaching pass AUTO-PLAYS on entry (no click yet)
        const narrated = await untilTrue(() => Boolean(container.querySelector('[data-stroke-info]')));
        expect(narrated, 'the intro pass narrates its strokes').toBe(true);
        const reachedReady = await untilTrue(() => Boolean(container.querySelector('[data-kj-stage="ready"]')));
        expect(reachedReady, 'intro auto-flowed to ready').toBe(true);

        // the ONE confirm CTA starts guided practice
        const cta = container.querySelector('[data-ready-cta]');
        expect(cta).toBeTruthy();
        await act(async () => {
          fireEvent.click(cta!);
        });
        await untilTrue(() => Boolean(container.querySelector('[data-kj-stage="guided"]')));

        let svg = container.querySelector('svg[role="img"]');
        expect(svg, 'canvas present in guided').not.toBeNull();
        drawAll(svg!, spec.data.medians);
        await untilTrue(() => Boolean(container.querySelector('[data-kj-stage="free"]')));

        svg = container.querySelector('svg[role="img"]');
        drawAll(svg!, spec.data.medians);
        await untilTrue(() => Boolean(container.querySelector('[data-kanji-writing-done]')), 24, 5000);

        // the walk left the writing slide (the next block renders)
        await untilTrue(() => !container.querySelector('[data-kanji-writing-block]'), 24, 5000);
        expect(container.querySelector('[data-kanji-writing-block]')).toBeNull();
      },
    );
  }
});
