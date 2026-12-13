// @vitest-environment jsdom
/**
 * WRITING-STATE-MACHINE (owner mission 2026-12-13, bug 2) — the Review writing
 * stepper's commit contract, pinned in real DOM:
 *
 *  1. every unit is recorded EXACTLY ONCE, in source order, INCLUDING the last
 *     character (the previous fix published the last row from inside a React
 *     state updater, which React can drop — the "last character never
 *     registered" bug);
 *  2. a double onAttemptComplete inside the same step is a no-op (the
 *     committed-index lock);
 *  3. the canvas is a BRAND-NEW instance per unit — even for two consecutive
 *     identical characters — so no stroke/state leaks between units;
 *  4. the learner may flip and rate the card BEFORE finishing the writing —
 *     writing is optional, and the already-committed results still ride the
 *     rating.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';

import { VocabReviewRunner, VocabWritingPad } from '@/app/review/vocab/vocab-review-runner';
import { resolveVocabSrsCardWithContext, type VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';

const refreshMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: refreshMock, back: vi.fn(), forward: vi.fn() }),
}));

vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  preloadAudio: vi.fn(async () => null),
  reportPlaybackError: vi.fn(),
}));

vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    loadWritingCharData: vi.fn(async () => ({ strokes: ['M0 0'], medians: [[[0, 0]]] })),
  };
});

/* The canvas is a CONTROL: it fires the pad's REAL onAttemptComplete on click.
 * The pad's commit/advance/reset machine all runs for real. The mount counter
 * lets the tests prove that every unit received a BRAND-NEW canvas instance. */
let mounts = 0;
function WritingCanvasControl(props: Record<string, unknown>) {
  const handler = props.onAttemptComplete as (s: unknown) => void;
  const [mountId] = React.useState(() => ++mounts);
  return React.createElement('button', {
    type: 'button',
    'data-vocab-write-canvas': true,
    'data-testid': 'write-canvas',
    'data-mount': mountId,
    'data-char': String(props.character),
    onClick: () => handler({ completed: [1], firstTry: 1, totalMisses: 0 }),
  });
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

const NOW = new Date('2026-12-13T10:00:00.000Z');
const resolve = (wordId: string, facet: VocabSrsReviewCard['facet']): VocabSrsReviewCard =>
  resolveVocabSrsCardWithContext(
    { wordId, facet, dueAt: NOW.toISOString(), isFocus: false },
    { learnerKanji: undefined, now: NOW },
  ).card;

const UNITS_DAIGAKU = [
  { char: 'だ', kind: 'kana' as const, available: true },
  { char: 'い', kind: 'kana' as const, available: true },
  { char: 'が', kind: 'kana' as const, available: true },
  { char: 'く', kind: 'kana' as const, available: true },
];
const UNITS_REPEAT = [
  { char: 'っ', kind: 'kana' as const, available: true },
  { char: 'っ', kind: 'kana' as const, available: true },
];
const UNITS_YOON = [
  { char: 'り', kind: 'kana' as const, available: true },
  { char: 'ゃ', kind: 'kana' as const, available: true },
];

function renderPad(units: typeof UNITS_DAIGAKU, onDone = vi.fn()) {
  const utils = render(
    <VocabWritingPad
      units={units}
      meaningFa="دانشگاه"
      reading={null}
      readingHiddenDefault={false}
      onPlayAudio={vi.fn()}
      audioAvailable={false}
      onDone={onDone}
    />,
  );
  return { ...utils, onDone };
}

const clickCanvas = (container: HTMLElement) => {
  const btn = container.querySelector('[data-vocab-write-canvas] button') as HTMLButtonElement | null;
  expect(btn).toBeTruthy();
  fireEvent.click(btn!);
};
const beat = () =>
  act(() => {
    vi.advanceTimersByTime(720);
  });

describe('writing state machine — the commit contract (bug 2, 2026-12-13)', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('records EVERY unit exactly once, in source order, INCLUDING the last character', () => {
    vi.useFakeTimers();
    const { container, onDone } = renderPad(UNITS_DAIGAKU);
    expect(onDone).not.toHaveBeenCalled();
    for (let i = 0; i < UNITS_DAIGAKU.length; i += 1) {
      clickCanvas(container);
      beat();
    }
    // 4 commits → 4 publishes; the LAST publish carries all four rows.
    expect(onDone).toHaveBeenCalledTimes(UNITS_DAIGAKU.length);
    const last = onDone.mock.calls.at(-1)![0] as Array<{ character: string }>;
    expect(last.map((r) => r.character)).toEqual(['だ', 'い', 'が', 'く']);
    expect(new Set(last.map((r) => r.character)).size).toBe(4); // no duplicate row
    expect(container.querySelector('[data-write-unit]')?.getAttribute('data-write-unit')).toBe('complete');
    expect(container.querySelector('[data-write-phase]')?.getAttribute('data-write-phase')).toBe('done');
  });

  it('a double onAttemptComplete in the SAME step is a no-op — one row per character', () => {
    vi.useFakeTimers();
    const { container, onDone } = renderPad(UNITS_DAIGAKU);
    for (let i = 0; i < UNITS_DAIGAKU.length; i += 1) {
      clickCanvas(container);
      clickCanvas(container); // duplicate beat — the committed-index lock must absorb it
      beat();
    }
    expect(onDone).toHaveBeenCalledTimes(UNITS_DAIGAKU.length);
    const last = onDone.mock.calls.at(-1)![0] as Array<{ character: string }>;
    expect(last).toHaveLength(UNITS_DAIGAKU.length);
    expect(new Set(last.map((r) => r.character)).size).toBe(UNITS_DAIGAKU.length);
  });

  it('a Yōon pair (り + ゃ) commits as two independent units — the small kana is not lost', () => {
    vi.useFakeTimers();
    const { container, onDone } = renderPad(UNITS_YOON);
    for (let i = 0; i < UNITS_YOON.length; i += 1) {
      clickCanvas(container);
      beat();
    }
    const last = onDone.mock.calls.at(-1)![0] as Array<{ character: string }>;
    expect(last.map((r) => r.character)).toEqual(['り', 'ゃ']);
  });

  it('every unit gets a BRAND-NEW canvas — even two consecutive identical characters', () => {
    vi.useFakeTimers();
    const { container, onDone } = renderPad(UNITS_REPEAT);
    const firstMount = Number(container.querySelector('[data-vocab-write-canvas] button')?.getAttribute('data-mount'));
    clickCanvas(container);
    beat();
    const secondMount = Number(container.querySelector('[data-vocab-write-canvas] button')?.getAttribute('data-mount'));
    expect(secondMount).toBeGreaterThan(firstMount); // a fresh instance, not a reused canvas
    expect(container.querySelector('[data-vocab-write-canvas] button')?.getAttribute('data-char')).toBe('っ');
    clickCanvas(container);
    beat();
    const last = onDone.mock.calls.at(-1)![0] as Array<{ character: string }>;
    expect(last).toHaveLength(2);
    expect(last.map((r) => r.character)).toEqual(['っ', 'っ']);
  });

  it('the learner may flip and rate BEFORE finishing — writing stays optional, the committed row still rides the grade', async () => {
    vi.useFakeTimers();
    const card = resolve('voc-daigaku', 'writing');
    expect(card.writingUnits?.length).toBe(4);
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () =>
        new Response(JSON.stringify({ ok: true, data: { results: [{ dueAfter: NOW.toISOString() }] } }), {
          status: 200,
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
    // write ONLY the first character
    clickCanvas(container);
    beat();
    // flip mid-writing (the card must not demand completion)
    fireEvent.click(container.querySelector('[data-reveal-button]') as HTMLButtonElement);
    await act(async () => {
      vi.advanceTimersByTime(600);
    });
    expect(container.querySelector('[data-vocab-back]')).toBeTruthy();
    // rate Good — the one committed row rides the submit
    fireEvent.click(container.querySelector('[data-rating="good"]') as HTMLButtonElement);
    await act(async () => {
      vi.advanceTimersByTime(50);
    });
    const call = fetchMock.mock.calls.find((c) => String(c[0]) === '/api/review/vocab') as
      [string, RequestInit] | undefined;
    expect(call).toBeTruthy();
    const body = JSON.parse(String(call![1]?.body)) as {
      reviews: Array<{ writingAttempt?: Array<{ character: string }> }>;
    };
    expect(body.reviews[0]?.writingAttempt).toHaveLength(1);
    expect(body.reviews[0]?.writingAttempt?.[0]?.character).toBe('だ');
    vi.unstubAllGlobals();
  });
});
