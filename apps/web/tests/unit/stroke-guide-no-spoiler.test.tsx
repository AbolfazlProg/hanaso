// @vitest-environment jsdom
/**
 * STROKE-GUIDE SPOILER FIX (owner mission §۱, 2026-12-14) — the REAL
 * WritingCanvas against the reported leak:
 *
 *  «وقتی کاربر راهنمای ضربه را می‌زند، فقط مسیر نویسهٔ فعلی نمایش داده شود.
 *   ضربهٔ اول یا مسیر هیچ‌کدام از نویسه‌های بعدی نباید لو برود. با تغییر
 *   نویسه، کارت یا تمرین، وضعیت راهنما Reset شود.»
 *
 * The root cause: a parent's `hintSignal` is a persistent counter. A fresh
 * canvas (a new character / a remount after an advance) used to MOUNT with the
 * previous request's non-zero counter, and its hint effect fired on the very
 * first render — flashing the FIRST STROKE OF THE NEXT CHARACTER without any
 * new request. The fix lives in the renderer: only a real increment observed
 * by THIS canvas instance is a request; a character/mode/restart change
 * re-consumes the counter, so a request can never replay onto a later
 * character.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';

import { WritingCanvas } from '@/components/writing/writing-canvas';

vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    writingAvailability: vi.fn(async () => ({ status: 'available' as const })),
    loadWritingCharData: vi.fn(async () => ({
      strokes: ['M100 100 L900 900', 'M100 900 L900 100'],
      medians: [
        [
          [100, 100],
          [900, 900],
        ],
        [
          [100, 900],
          [900, 100],
        ],
      ],
    })),
  };
});

const flush = async () => {
  await act(async () => {
    await Promise.resolve();
  });
};

describe('WritingCanvas — the stroke guide never leaks onto a later character (§۱)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('a stale counter carried into a FRESH mount flashes NOTHING', async () => {
    // the previous character's help request left hintSignal at 3
    const { container } = render(<WritingCanvas character="あ" mode="free" hintSignal={3} />);
    await flush(); // availability + data land
    expect(container.querySelector('[data-stroke-guide]')).toBeNull();
  });

  it('a NEW request flashes ONLY the current stroke — then dies', async () => {
    const { container, rerender } = render(<WritingCanvas character="あ" mode="free" hintSignal={3} />);
    await flush();
    rerender(<WritingCanvas character="あ" mode="free" hintSignal={4} />);
    await flush();
    const guide = container.querySelector('[data-stroke-guide]') as HTMLElement | null;
    expect(guide).toBeTruthy();
    expect(guide!.getAttribute('data-stroke-guide-for')).toBe('0'); // the CURRENT stroke only
    expect(guide!.getAttribute('data-stroke-guide-mode')).toBe('free');
    // the flash window closes by itself
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(container.querySelector('[data-stroke-guide]')).toBeNull();
  });

  it('a character change with the SAME counter flashes NOTHING — the guide state resets', async () => {
    const { container, rerender } = render(<WritingCanvas character="あ" mode="free" hintSignal={4} />);
    await flush();
    expect(container.querySelector('[data-stroke-guide]')).toBeNull();
    // the character changes; the old request must not replay on the new one
    rerender(<WritingCanvas character="い" mode="free" hintSignal={4} />);
    await flush();
    expect(container.querySelector('[data-stroke-guide]')).toBeNull();
    // a fresh request on the NEW character works normally
    rerender(<WritingCanvas character="い" mode="free" hintSignal={5} />);
    await flush();
    const guide = container.querySelector('[data-stroke-guide]') as HTMLElement | null;
    expect(guide).toBeTruthy();
    expect(guide!.getAttribute('data-stroke-guide-for')).toBe('0');
  });

  it('a guided-mode canvas still shows its guide (the lesson stage is not the hint flash)', async () => {
    const { container } = render(<WritingCanvas character="あ" mode="guided" hintSignal={0} />);
    await flush();
    const guide = container.querySelector('[data-stroke-guide]') as HTMLElement | null;
    expect(guide).toBeTruthy();
    expect(guide!.getAttribute('data-stroke-guide-mode')).toBe('guided');
  });
});
