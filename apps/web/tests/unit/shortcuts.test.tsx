// @vitest-environment jsdom
/**
 * PHASE-3 CP-4 — keyboard shortcuts + the command palette.
 *
 *  - the pure laws: goto mapping, typing/canvas guards, palette triggers;
 *  - the goto component: g→h/r/l/s navigates, a wrong key disarms, the prefix
 *    expires, and NOTHING fires while typing or drawing;
 *  - the palette: Ctrl+K opens, `?` opens, typing in an input does NOT,
 *    the sync command renders only when reviews are really queued.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, refresh: vi.fn(), back: vi.fn(), forward: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
}));

/* jsdom has no ResizeObserver — cmdk needs one to mount. */
class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}
(globalThis as { ResizeObserver?: unknown }).ResizeObserver = ResizeObserverStub;
Element.prototype.scrollIntoView ??= function scrollIntoView(): void {};

import { KeyboardGoto } from '@/components/shortcuts/keyboard-goto';
import { CommandPalette } from '@/components/shortcuts/command-palette';
import {
  GOTO_TIMEOUT_MS,
  isGotoTrigger,
  isHelpTrigger,
  isPaletteOpenEvent,
  resolveGoto,
  shouldIgnoreHotkey,
} from '@/modules/shortcuts/hotkeys';

const pendingReviewCount = vi.fn(async () => 0);
const syncPendingReviews = vi.fn(async () => ({ sent: 0, failed: 0, remaining: 0, offline: false }));
vi.mock('@/modules/offline/reviews', () => ({
  pendingReviewCount: (...args: unknown[]) => pendingReviewCount(...(args as [])),
  syncPendingReviews: (...args: unknown[]) => syncPendingReviews(...(args as [])),
}));

function key(overrides: Partial<KeyboardEventInit> = {}): KeyboardEvent {
  return new KeyboardEvent('keydown', { key: 'g', bubbles: true, ...overrides });
}

function withTarget(event: KeyboardEvent, element: Element): KeyboardEvent {
  Object.defineProperty(event, 'target', { value: element });
  return event;
}

describe('hotkeys — the pure laws', () => {
  it('maps g then h/r/l/s to the four destinations', () => {
    expect(resolveGoto('h')).toBe('/');
    expect(resolveGoto('r')).toBe('/review');
    expect(resolveGoto('l')).toBe('/learn');
    expect(resolveGoto('s')).toBe('/settings');
    expect(resolveGoto('x')).toBeNull();
  });

  it('ignores hotkeys on typing surfaces and the Writing Canvas', () => {
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].map((tag) => document.createElement(tag));
    for (const el of typing) expect(shouldIgnoreHotkey(withTarget(key(), el)), el.tagName).toBe(true);
    const editable = document.createElement('div');
    editable.setAttribute('contenteditable', 'true'); // jsdom reflects this
    expect(shouldIgnoreHotkey(withTarget(key(), editable))).toBe(true);
    const canvas = document.createElement('div');
    canvas.setAttribute('data-writing-canvas', '');
    canvas.innerHTML = '<svg></svg>';
    expect(shouldIgnoreHotkey(withTarget(key(), canvas.querySelector('svg')!))).toBe(true);
    expect(shouldIgnoreHotkey(withTarget(key(), document.body))).toBe(false);
  });

  it('goto requires a plain key; the palette is Ctrl/Cmd+K; help is a plain ?', () => {
    expect(isGotoTrigger(key({ key: 'h' }))).toBe(true);
    expect(isGotoTrigger(key({ key: 'h', ctrlKey: true }))).toBe(false);
    expect(isGotoTrigger(key({ key: 'Escape' }))).toBe(false);
    expect(isPaletteOpenEvent(key({ key: 'k', ctrlKey: true }))).toBe(true);
    expect(isPaletteOpenEvent(key({ key: 'k', metaKey: true }))).toBe(true);
    expect(isPaletteOpenEvent(key({ key: 'k' }))).toBe(false);
    expect(isPaletteOpenEvent(key({ key: 'j', ctrlKey: true }))).toBe(false);
    expect(isHelpTrigger(key({ key: '?', shiftKey: true }))).toBe(true);
    expect(isHelpTrigger(key({ key: '?', ctrlKey: true }))).toBe(false);
  });
});

describe('KeyboardGoto — the g-prefix navigation', () => {
  beforeEach(() => {
    push.mockClear();
    vi.useFakeTimers();
  });

  it('navigates on g then r, and a wrong key disarms', () => {
    render(<KeyboardGoto />);
    fireEvent(window, key({ key: 'g' }));
    fireEvent(window, key({ key: 'r' }));
    expect(push).toHaveBeenCalledWith('/review');
    /* a stray second sequence with a wrong key never navigates */
    fireEvent(window, key({ key: 'g' }));
    fireEvent(window, key({ key: 'x' }));
    expect(push).toHaveBeenCalledTimes(1);
    cleanup();
  });

  it('the prefix expires', () => {
    render(<KeyboardGoto />);
    fireEvent(window, key({ key: 'g' }));
    vi.advanceTimersByTime(GOTO_TIMEOUT_MS + 10);
    fireEvent(window, key({ key: 'h' }));
    expect(push).not.toHaveBeenCalled();
    cleanup();
  });

  it('never fires while typing or with modifiers held', () => {
    render(<KeyboardGoto />);
    const input = document.createElement('input');
    document.body.appendChild(input);
    input.focus();
    /* events with a typing target are ignored by the guard */
    const gTyping = withTarget(key({ key: 'g' }), input);
    window.dispatchEvent(gTyping);
    const hTyping = withTarget(key({ key: 'h' }), input);
    window.dispatchEvent(hTyping);
    expect(push).not.toHaveBeenCalled();
    /* modifier-held keys are the browser's */
    fireEvent(window, key({ key: 'g', ctrlKey: true }));
    fireEvent(window, key({ key: 'h' }));
    expect(push).not.toHaveBeenCalled();
    input.remove();
    cleanup();
  });

  it('cleans its listeners on unmount', () => {
    const { unmount } = render(<KeyboardGoto />);
    unmount();
    fireEvent(window, key({ key: 'g' }));
    fireEvent(window, key({ h: 'h' } as Partial<KeyboardEventInit>));
    expect(push).not.toHaveBeenCalled();
  });
});

describe('CommandPalette', () => {
  beforeEach(() => {
    push.mockClear();
    pendingReviewCount.mockClear();
    pendingReviewCount.mockResolvedValue(0);
    vi.useRealTimers();
  });

  it('opens with Ctrl+K and closes with Escape; `?` also opens', async () => {
    render(<CommandPalette />);
    expect(document.querySelector('[cmdk-root]')).toBeNull();
    fireEvent(window, key({ key: 'k', ctrlKey: true }));
    await waitFor(() => expect(document.querySelector('[cmdk-root]')).toBeTruthy());
    fireEvent.keyDown(document.querySelector('[cmdk-root]')!, { key: 'Escape' });
    await waitFor(() => expect(document.querySelector('[cmdk-root]')).toBeNull());
    fireEvent(window, key({ key: '?', shiftKey: true }));
    await waitFor(() => expect(document.querySelector('[cmdk-root]')).toBeTruthy());
    cleanup();
  });

  it('ONE list: a row runs its command AND carries its own kbd hint; no separate help group', async () => {
    const { getByText } = render(<CommandPalette />);
    fireEvent(window, key({ key: 'k', ctrlKey: true }));
    await waitFor(() => expect(document.querySelector('[cmdk-root]')).toBeTruthy());
    /* the duplicate disabled help list is GONE — only runnable rows remain */
    expect(document.querySelectorAll('[data-shortcut]')).toHaveLength(0);
    expect(document.querySelectorAll('[cmdk-item][aria-disabled="true"]')).toHaveLength(0);
    /* the review row itself carries the real shortcut hint */
    const reviewRow = document.querySelector('[data-palette-command="review"]');
    expect(reviewRow).toBeTruthy();
    expect(reviewRow?.querySelector('[data-palette-kbd="G R"]')).toBeTruthy();
    /* clicking a row runs the SAME command the shortcut would */
    fireEvent.click(getByText(/شروع مرور همه/));
    await waitFor(() => expect(push).toHaveBeenCalledWith('/review/all'));
    cleanup();
  });

  it('the sync command renders only when reviews are really queued', async () => {
    render(<CommandPalette />);
    fireEvent(window, key({ key: 'k', ctrlKey: true }));
    await waitFor(() => expect(document.querySelector('[cmdk-root]')).toBeTruthy());
    expect(document.querySelector('[data-palette-sync]')).toBeNull(); // 0 pending
    cleanup();

    pendingReviewCount.mockResolvedValue(3);
    render(<CommandPalette />);
    fireEvent(window, key({ key: 'k', ctrlKey: true }));
    await waitFor(() => expect(document.querySelector('[data-palette-sync]')).toBeTruthy());
    cleanup();
  });
});
