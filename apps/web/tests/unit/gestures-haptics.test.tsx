// @vitest-environment jsdom
/**
 * PHASE-3 CP-5 — the gesture axis laws + haptics.
 *
 *  - the dominant axis decides: a vertical scroll never drags the card and
 *    never flips it on release;
 *  - a tap is the only release below the threshold on BOTH axes;
 *  - haptics: pattern firing, the opt-out, the graceful no-op without
 *    navigator.vibrate.
 */
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';

import { decideSwipeAxis, isTapRelease } from '@/modules/gestures/swipe';
import { hapticFeedback, hapticsEnabled, setHapticsEnabled, HAPTICS_KEY } from '@/lib/haptics';

describe('swipe — the dominant-axis law', () => {
  it('stays pending until the threshold is crossed on some axis', () => {
    expect(decideSwipeAxis(3, 2)).toBe('pending');
    expect(decideSwipeAxis(0, 7)).toBe('pending');
    expect(decideSwipeAxis(0, 8)).not.toBe('pending');
  });

  it('the first dominant axis decides — vertical scrolls never drag', () => {
    expect(decideSwipeAxis(20, 60)).toBe('vertical');
    expect(decideSwipeAxis(60, 20)).toBe('horizontal');
    expect(decideSwipeAxis(60, 60)).toBe('horizontal'); // a tie is not a scroll
  });

  it('a tap is the only release below the threshold on BOTH axes', () => {
    expect(isTapRelease(3, 4)).toBe(true);
    expect(isTapRelease(20, 4)).toBe(false);
    expect(isTapRelease(4, 20)).toBe(false); // a small vertical scroll is NOT a tap
  });
});

describe('haptics', () => {
  const vibrate = vi.fn();

  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true, writable: true });
    vibrate.mockClear();
  });
  afterEach(() => {
    Object.defineProperty(navigator, 'vibrate', { value: undefined, configurable: true, writable: true });
  });

  it('is on by default and fires a short pattern', () => {
    expect(hapticsEnabled()).toBe(true);
    hapticFeedback('light');
    expect(vibrate).toHaveBeenCalledWith(8);
    hapticFeedback('success');
    expect(vibrate).toHaveBeenLastCalledWith([12, 60, 12]);
  });

  it('the settings opt-out silences every pattern', () => {
    setHapticsEnabled(false);
    expect(window.localStorage.getItem(HAPTICS_KEY)).toBe('off');
    hapticFeedback('medium');
    expect(vibrate).not.toHaveBeenCalled();
  });

  it('a device without navigator.vibrate is a graceful no-op', () => {
    Object.defineProperty(navigator, 'vibrate', { value: undefined, configurable: true, writable: true });
    expect(() => hapticFeedback('warning')).not.toThrow();
  });
});
