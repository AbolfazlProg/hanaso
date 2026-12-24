// @vitest-environment jsdom
/**
 * KANA-WRITING-COMPOSITE (REVIEW-WRITING §1, 2026-12-13) — the compound-kana
 * renderer, pinned in real DOM:
 *
 *  1. りゃ is TWO independent canvases, laid out LTR (never reversed by the
 *     Persian RTL page), base standard / small kana smaller, with a separate
 *     box for each glyph;
 *  2. the base is written FIRST; the small kana is NOT previewed before its
 *     turn (no answer leak); after the base completes it rests in reference
 *     form while the small kana gets a BRAND-NEW canvas;
 *  3. the parent receives ONE global attempt state — continuous stroke numbers
 *     (0..4 for り+ゃ), never a restarting local count;
 *  4. the intro pass teaches り then ゃ, and the parent is told ONCE;
 *  5. the narration numbers the small kana's strokes globally (ضربهٔ ۳ از ۵).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

import { KanaWritingCanvas, partOfStroke } from '@/components/writing/kana-writing-canvas';
import { strokeInfoFaAt } from '@/modules/writing/render';

const DATA: Record<string, { strokes: string[]; medians: number[][][] }> = {
  り: {
    strokes: ['M0,0 c1,1 1,1 1,1', 'M1,1 c1,1 1,1 1,1'],
    medians: [
      [
        [0, 0],
        [1, 1],
      ],
      [
        [1, 1],
        [2, 2],
      ],
    ],
  },
  ゃ: {
    strokes: ['M0,0 c1,1 1,1 1,1', 'M1,1 c1,1 1,1 1,1', 'M2,2 c1,1 1,1 1,1'],
    medians: [
      [
        [0, 0],
        [1, 1],
      ],
      [
        [1, 1],
        [2, 2],
      ],
      [
        [2, 2],
        [3, 3],
      ],
    ],
  },
};

vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    writingAvailability: vi.fn(async (ch: string) =>
      DATA[ch] ? { status: 'available', strokes: DATA[ch]!.strokes.length } : { status: 'data_missing' },
    ),
    loadWritingCharData: vi.fn(async (ch: string) => DATA[ch]!),
  };
});

/* The canvas is a CONTROL: it fires the composite's real callbacks on demand.
 * The mount counter proves each part received a BRAND-NEW instance. */
let mounts = 0;
function WritingCanvasControl(props: Record<string, unknown>) {
  const [mountId] = React.useState(() => ++mounts);
  const character = String(props.character);
  const mode = String(props.mode);
  const complete = () =>
    (props.onAttemptComplete as (s: unknown) => void)?.({
      character,
      expectedIndex: DATA[character]!.medians.length,
      completed: DATA[character]!.medians.map((_, i) => i),
      missesOnStroke: 0,
      totalMisses: 0,
      firstTry: DATA[character]!.medians.length,
      assistedCount: 0,
      history: DATA[character]!.medians.map((_, i) => ({ strokeIndex: i, judge: 'accepted' })),
    });
  return React.createElement(
    'div',
    { 'data-testid': 'canvas', 'data-char': character, 'data-mode': mode, 'data-mount': mountId },
    React.createElement('button', { type: 'button', 'data-complete': character, onClick: complete }, 'complete'),
    React.createElement(
      'button',
      { type: 'button', 'data-intro': character, onClick: () => (props.onIntroDone as (() => void) | undefined)?.() },
      'intro',
    ),
  );
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

afterEach(() => cleanup());

describe('strokeInfoFaAt — the small kana keeps its OWN geometry with GLOBAL numbering', () => {
  it('numbers the small kana’s first stroke as ۳ از ۵, not ۱ از ۳', () => {
    const info = strokeInfoFaAt(DATA['ゃ']!, 0, 2, 5);
    expect(info.label).toBe('ضربهٔ ۳ از ۵');
    // the geometry is the part's own (the local median), not the compound box
    expect(info.startFa).toContain('شروع کن');
    expect(info.directionFa).toContain('بکش');
  });
});

describe('partOfStroke — the global index maps to its own part', () => {
  it('maps 0,1 to part 0 and 2,3,4 to part 1 for り+ゃ', () => {
    const offsets = [0, 2, 5];
    expect(partOfStroke(offsets, 0)).toBe(0);
    expect(partOfStroke(offsets, 1)).toBe(0);
    expect(partOfStroke(offsets, 2)).toBe(1);
    expect(partOfStroke(offsets, 4)).toBe(1);
  });
});

describe('KanaWritingCanvas — CP1 skeleton parity (loading IS the row)', () => {
  it('the skeleton is the SAME structure as the loaded row: LTR flex row, two cells at 58%/40%, frames on the children — no single aspect-square box, no layout jump', () => {
    const { container } = render(<KanaWritingCanvas glyph="りゃ" mode="guided" />);
    // loading state paints BEFORE the async availability resolves
    const skeleton = container.querySelector('[data-kana-writing-skeleton]') as HTMLElement;
    expect(skeleton).toBeTruthy();
    // the row's geometry law is IDENTICAL to the loaded row: same container
    // classes, same LTR island — so width AND height match from the first paint
    expect(skeleton.getAttribute('dir')).toBe('ltr');
    expect(skeleton.style.unicodeBidi).toBe('isolate');
    expect(skeleton.classList.contains('flex-nowrap')).toBe(true);
    expect(skeleton.classList.contains('gap-[2%]')).toBe(true);
    // the OLD bug: ONE aspect-square box on the container (height = width,
    // ~1.7× the real row) — must never return
    expect(skeleton.classList.contains('aspect-square')).toBe(false);
    // the real row's per-part widths, on wrapper divs exactly like the loaded state
    const cells = [...container.querySelectorAll('[data-kana-writing-skeleton-part]')] as HTMLElement[];
    expect(cells).toHaveLength(2);
    const wrappers = [...skeleton.querySelectorAll(':scope > div')] as HTMLElement[];
    expect(wrappers.map((w) => w.style.width)).toEqual(['58%', '40%']);
    // each cell is the SAME framed square the real canvas renders: aspect +
    // radius + frame, frames on the CHILDREN (the old skeleton framed the container)
    for (const cell of cells) {
      expect(cell.classList.contains('aspect-square')).toBe(true);
      expect(cell.classList.contains('rounded-lg')).toBe(true);
      expect(cell.classList.contains('frame-ink')).toBe(true);
    }
  });

  it('the skeleton and the loaded row share ONE class law (same container classes verbatim)', async () => {
    const { container } = render(<KanaWritingCanvas glyph="りゃ" mode="reference" />);
    const skeleton = container.querySelector('[data-kana-writing-skeleton]') as HTMLElement;
    const skeletonClasses = [...skeleton.classList].sort().join(' ');
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(2));
    const loaded = container.querySelector(
      '[data-kana-writing-composite]:not([data-kana-writing-skeleton])',
    ) as HTMLElement;
    expect(loaded).toBeTruthy();
    // one shared geometry law — the loaded row keeps the identical class set
    expect([...loaded.classList].sort().join(' ')).toBe(skeletonClasses);
  });
});

describe('KanaWritingCanvas — りゃ is two independent glyphs', () => {
  it('reference mode renders り then ゃ in an LTR island, base bigger, small kana smaller', async () => {
    const { container } = render(<KanaWritingCanvas glyph="りゃ" mode="reference" />);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(2));
    const row = container.querySelector('[data-kana-writing-composite]') as HTMLElement;
    expect(row.getAttribute('dir')).toBe('ltr');
    expect(row.style.unicodeBidi).toBe('isolate');
    const canvases = [...container.querySelectorAll('[data-testid="canvas"]')];
    expect(canvases.map((c) => c.getAttribute('data-char'))).toEqual(['り', 'ゃ']); // Japanese order, never RTL-reversed
    const parts = [...container.querySelectorAll('[data-kana-writing-part]')] as HTMLElement[];
    expect(parts[0]!.style.width).toBe('58%');
    expect(parts[1]!.style.width).toBe('40%');
    // side by side in ONE fixed LTR row (58% + 40% + 2% gap = 100%), never wrapped.
    // jsdom has no layout, so the row's flex classes are the reliable witness.
    expect(row.classList.contains('flex-wrap')).toBe(false);
    expect(row.classList.contains('flex-nowrap')).toBe(true);
    expect(row.classList.contains('gap-[2%]')).toBe(true);
  });

  it('guided: the base is written first; the small kana is NOT previewed; completion is ONE global state', async () => {
    const onAttemptComplete = vi.fn();
    const onJudgement = vi.fn();
    const { container } = render(
      <KanaWritingCanvas glyph="りゃ" mode="guided" onAttemptComplete={onAttemptComplete} onJudgement={onJudgement} />,
    );
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(1));
    // only the base is mounted; the small kana is an EMPTY slot — no answer leak
    expect(container.querySelector('[data-testid="canvas"]')?.getAttribute('data-char')).toBe('り');
    expect(container.querySelector('[data-kana-writing-placeholder="1"]')).toBeTruthy();
    // complete the base
    fireEvent.click(container.querySelector('[data-complete="り"]') as HTMLButtonElement);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(2));
    // the base rests in reference form; the small kana is now ACTIVE in guided mode
    const canvases = [...container.querySelectorAll('[data-testid="canvas"]')];
    expect(canvases[0]!.getAttribute('data-mode')).toBe('reference');
    expect(canvases[1]!.getAttribute('data-char')).toBe('ゃ');
    expect(canvases[1]!.getAttribute('data-mode')).toBe('guided');
    expect(container.querySelector('[data-kana-writing-part="1"]')?.getAttribute('data-kana-writing-active')).toBe(
      'true',
    );
    // complete the small kana
    fireEvent.click(container.querySelector('[data-complete="ゃ"]') as HTMLButtonElement);
    expect(onAttemptComplete).toHaveBeenCalledTimes(1);
    const state = onAttemptComplete.mock.calls[0]![0] as {
      expectedIndex: number;
      completed: number[];
      history: unknown[];
      totalMisses: number;
    };
    expect(state.expectedIndex).toBe(5);
    expect(state.completed).toEqual([0, 1, 2, 3, 4]);
    expect(state.history).toHaveLength(5);
    expect(state.totalMisses).toBe(0);
  });

  it('intro: teaches り then ゃ and reports onIntroDone ONCE; no small-kana preview before its turn', async () => {
    const onIntroDone = vi.fn();
    const { container } = render(<KanaWritingCanvas glyph="りゃ" mode="intro" onIntroDone={onIntroDone} />);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(1));
    expect(container.querySelector('[data-kana-writing-placeholder="1"]')).toBeTruthy();
    fireEvent.click(container.querySelector('[data-intro="り"]') as HTMLButtonElement);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(2));
    expect(container.querySelector('[data-testid="canvas"]')?.getAttribute('data-mode')).toBe('reference');
    expect(container.querySelectorAll('[data-testid="canvas"]')[1]?.getAttribute('data-mode')).toBe('intro');
    fireEvent.click(container.querySelector('[data-intro="ゃ"]') as HTMLButtonElement);
    expect(onIntroDone).toHaveBeenCalledTimes(1);
  });

  it('every part gets a BRAND-NEW canvas instance when its turn comes', async () => {
    const { container } = render(<KanaWritingCanvas glyph="りゃ" mode="guided" />);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(1));
    const firstMount = Number(container.querySelector('[data-testid="canvas"]')?.getAttribute('data-mount'));
    fireEvent.click(container.querySelector('[data-complete="り"]') as HTMLButtonElement);
    await waitFor(() => expect(container.querySelectorAll('[data-testid="canvas"]')).toHaveLength(2));
    const secondMount = Number(container.querySelectorAll('[data-testid="canvas"]')[1]?.getAttribute('data-mount'));
    expect(secondMount).toBeGreaterThan(firstMount);
  });
});
