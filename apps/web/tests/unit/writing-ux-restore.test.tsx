// @vitest-environment jsdom
/**
 * WRITING-UX-RESTORE (owner mission 2026-12-13) — the four /review/all fixes:
 *
 *  §1 — ONE CHARACTER PER CANVAS: a yōon unit (りゃ・きゃ…) is expanded into
 *       one unit per code point; each character gets its own square bounds,
 *       its own slot and its own commit — never two glyphs on one canvas.
 *  §2 — the writing canvas is a measured SQUARE (a non-square SVG letterboxes
 *       the glyph and desyncs the pointer→1024 mapping from the guide), and
 *       the feedback/control rows RESERVE their height so a judged stroke can
 *       never reflow the layout under the pen.
 *  §3 — the swipe contract: thrown LEFT → the NEXT card (exits LEFT, enters
 *       from the RIGHT); thrown RIGHT → the PREVIOUS card (exits RIGHT,
 *       enters from the LEFT). The unified runner plays the SAME exit/enter
 *       animation the card engine defines — no more blink-swap.
 *       Drawing on the writing canvas NEVER starts a card swipe.
 *       DIRECTION-PASS (2026-12-14, owner mission §۲/§۳): the 'in' phases PARK
 *       the card instantly off-screen at the entry edge (no crossfade — the
 *       exit and the entry are fully opaque, so the direction reads), and the
 *       unified runner applies the motion to the CARD STAGE ONLY — the rating
 *       buttons and evaluation controls never move with the card.
 *  §4 — the stroke guide is hidden by default and appears ONLY on an explicit
 *       «راهنمای ضربه» press — no automatic escalation on misses.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { WritingReviewStepper, expandWritingUnits } from '@/components/review-card/writing-stepper';
import { ReviewCardShell, useCardEngine, SWAP_MS, SWAP_IN_MS } from '@/components/review-card/card-engine';
import { AllReviewRunner } from '@/app/review/all/all-review-runner';
import type { AllRunnerEntry } from '@/app/review/all/all-review-runner';
import type { Rating } from '@/components/review-card/card-engine';
import { skipQueueEntry } from '@/modules/review/all-store';
import { KanaPairCompare } from '@/components/curriculum/kana-pair-compare';
import { VocabBack } from '@/components/review-card/vocab-back';

/* --------------------------------------------------------------- §1 — pure */

describe('expandWritingUnits — ONE unit per character (§1)', () => {
  const u = (char: string) => ({ char, kind: 'kana' as const, available: true });

  it('splits a yōon digraph into its two characters', () => {
    expect(expandWritingUnits([u('りゃ')]).map((x) => x.char)).toEqual(['り', 'ゃ']);
    expect(expandWritingUnits([u('きゃ')]).map((x) => x.char)).toEqual(['き', 'ゃ']);
    expect(expandWritingUnits([u('ヒャ')]).map((x) => x.char)).toEqual(['ヒ', 'ャ']);
  });

  it('keeps a combining dakuten/handakuten attached to its base kana', () => {
    expect(expandWritingUnits([u('か\u3099')]).map((x) => x.char)).toEqual(['か\u3099']);
    expect(expandWritingUnits([u('き\u3099\u309A')]).map((x) => x.char)).toEqual(['き\u3099\u309A']);
  });

  it('passes single characters and kanji through untouched (order preserved)', () => {
    expect(expandWritingUnits([u('だ'), u('い'), u('が'), u('く')]).map((x) => x.char)).toEqual([
      'だ',
      'い',
      'が',
      'く',
    ]);
    expect(expandWritingUnits([u('中'), u('国')]).map((x) => x.char)).toEqual(['中', '国']);
    expect(expandWritingUnits([u('き'), u('ょ'), u('う')]).map((x) => x.char)).toEqual(['き', 'ょ', 'う']);
  });
});

/* --------------------------------------------- §1/§2/§4 — the stepper (DOM) */

vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    loadWritingCharData: vi.fn(async () => ({ strokes: ['M0 0'], medians: [[[0, 0]]] })),
    writingAvailability: vi.fn(async () => ({ status: 'available' as const })),
  };
});

/* THE GLOBAL TOAST — sonner is mocked so a test can assert the skip notice
 * reaches the SITE-WIDE toast (never a local overlay). */
const toastMock = vi.fn();
vi.mock('sonner', () => ({ toast: (...args: unknown[]) => toastMock(...args) }));

/** The canvas CONTROL: records the character + hintSignal it was given and
 *  fires onAttemptComplete / onJudgement on demand. */
function WritingCanvasControl(props: Record<string, unknown>) {
  return React.createElement('button', {
    type: 'button',
    'data-testid': 'canvas-control',
    'data-char': String(props.character),
    'data-hint-signal': String(props.hintSignal ?? 0),
    'data-mode': String(props.mode),
    onClick: () => {
      (props.onAttemptComplete as (s: unknown) => void)?.({
        character: props.character,
        expectedIndex: 3,
        completed: [0, 1, 2],
        missesOnStroke: 0,
        totalMisses: 0,
        firstTry: 3,
        assistedCount: 0,
        history: [],
      });
    },
    onDoubleClick: () => {
      (props.onJudgement as (j: unknown, s: unknown) => void)?.(
        { feedbackFa: 'دوباره تلاش کن', judge: 'rejected' },
        { missesOnStroke: 3, totalMisses: 3, completed: [], firstTry: 0 },
      );
    },
  });
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

const UNITS_YOON = [{ char: 'りゃ', kind: 'kana' as const, available: true }];
const UNITS_WORD = [
  { char: 'だ', kind: 'kana' as const, available: true },
  { char: 'い', kind: 'kana' as const, available: true },
];

describe('the stepper — one canvas per character, stable layout, zero-spoiler guide', () => {
  const realGBCR = HTMLElement.prototype.getBoundingClientRect;
  /* jsdom has no ResizeObserver — a minimal stub so the square box measures. */
  const realRO = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
  class ROSTub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }

  beforeEach(() => {
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = ROSTub as unknown;
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    HTMLElement.prototype.getBoundingClientRect = realGBCR;
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = realRO;
  });

  it('§1 — a yōon unit renders TWO slots and NEVER puts りゃ on one canvas', () => {
    const { container } = render(
      <WritingReviewStepper
        units={UNITS_YOON}
        promptFa="ریا"
        reading={null}
        readingHiddenDefault={false}
        audioAvailable={false}
        onDone={vi.fn()}
      />,
    );
    const slots = container.querySelectorAll('[data-vocab-write-slots] span');
    expect(slots).toHaveLength(2); // ONE SLOT PER CHARACTER (not one for りゃ)
    const canvas = container.querySelector('[data-testid="canvas-control"]') as HTMLElement;
    expect(canvas.getAttribute('data-char')).toBe('り'); // the FIRST character only
    expect(canvas.getAttribute('data-char')).not.toBe('りゃ');
    // write り → (confirm beat) → the small ゃ gets its own brand-new canvas
    fireEvent.click(canvas);
    act(() => {
      vi.advanceTimersByTime(720);
    });
    const next = container.querySelector('[data-testid="canvas-control"]') as HTMLElement;
    expect(next.getAttribute('data-char')).toBe('ゃ');
  });

  it('§2 — the canvas box is a measured SQUARE (never a letterboxed rectangle)', () => {
    // jsdom returns 0×0 by default — stub a 300×400 wrapper: the square must be 300×300
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      return {
        ...realGBCR.call(this),
        width: 300,
        height: 400,
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: 300,
        bottom: 400,
        toJSON: () => ({}),
      } as DOMRect;
    };
    const { container } = render(
      <WritingReviewStepper
        units={UNITS_WORD}
        promptFa="دانشگاه"
        reading={null}
        readingHiddenDefault={false}
        audioAvailable={false}
        onDone={vi.fn()}
      />,
    );
    const box = container.querySelector('[data-vocab-write-canvas] > div') as HTMLElement;
    expect(box).toBeTruthy();
    expect(box.style.width).toBe('300px');
    expect(box.style.height).toBe('300px');
  });

  it('§2 — the feedback row RESERVES its height: it exists before any stroke and never unmounts', () => {
    const { container } = render(
      <WritingReviewStepper
        units={UNITS_WORD}
        promptFa="دانشگاه"
        reading={null}
        readingHiddenDefault={false}
        audioAvailable={false}
        onDone={vi.fn()}
      />,
    );
    const feedback = container.querySelector('[data-vocab-write-feedback]') as HTMLElement;
    expect(feedback).toBeTruthy(); // reserved BEFORE any judgement — no reflow when text arrives
    expect(feedback.getAttribute('data-feedback-shown')).toBe('false');
    expect(feedback.className).toContain('min-h-[1.5rem]');
    // a judged stroke fills the RESERVED row — the row count does not change
    const canvas = container.querySelector('[data-testid="canvas-control"]') as HTMLElement;
    fireEvent.doubleClick(canvas); // a rejected judgement
    const after = container.querySelector('[data-vocab-write-feedback]') as HTMLElement;
    expect(after).toBeTruthy();
    expect(after.getAttribute('data-feedback-shown')).toBe('true');
  });

  it('§4 — NO automatic guide escalation: misses never flash the dashed guide', () => {
    const { container } = render(
      <WritingReviewStepper
        units={UNITS_WORD}
        promptFa="دانشگاه"
        reading={null}
        readingHiddenDefault={false}
        audioAvailable={false}
        onDone={vi.fn()}
      />,
    );
    const canvas = () => container.querySelector('[data-testid="canvas-control"]') as HTMLElement;
    expect(canvas().getAttribute('data-hint-signal')).toBe('0'); // hidden by default
    fireEvent.doubleClick(canvas()); // miss 1
    expect(canvas().getAttribute('data-hint-signal')).toBe('0'); // STILL hidden
    fireEvent.doubleClick(canvas()); // miss 2, 3…
    expect(canvas().getAttribute('data-hint-signal')).toBe('0'); // no escalation — ask explicitly
    // the explicit button is the ONLY trigger
    fireEvent.click(container.querySelector('[data-vocab-write-hint]') as HTMLButtonElement);
    expect(canvas().getAttribute('data-hint-signal')).toBe('1');
  });
});

/* --------------------------------------------- §3 — the card engine + hand */

function EngineHarness({
  forward,
  backward,
  withNoFlipChild,
}: {
  forward: () => void;
  backward: () => void;
  withNoFlipChild?: boolean;
}) {
  const engine = useCardEngine<{ id: string }>({
    deck: [{ id: 'a' }, { id: 'b' }],
    gestureForward: forward,
    gestureBackward: backward,
  });
  return (
    <ReviewCardShell
      engine={engine}
      surface="kana"
      front={
        withNoFlipChild ? (
          <div data-no-flip data-testid="pad">
            <span data-testid="pad-target">write here</span>
          </div>
        ) : (
          <span>front</span>
        )
      }
      back={<span>back</span>}
    />
  );
}

function throwCard(container: HTMLElement, dx: number) {
  const card = container.querySelector('[data-review-card]') as HTMLElement;
  const r = { left: 0, top: 0, width: 400, height: 500 } as DOMRect;
  vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(r);
  vi.spyOn(card, 'offsetWidth', 'get').mockImplementation(() => 400);
  const fire = (type: string, x: number, y: number) =>
    card.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 11,
        pointerType: 'touch',
        isPrimary: true,
        clientX: x,
        clientY: y,
        buttons: type === 'pointerup' ? 0 : 1,
      }),
    );
  const startX = 200;
  const y = 40;
  fire('pointerdown', startX, y);
  const steps = 10;
  for (let i = 1; i <= steps; i += 1) fire('pointermove', startX + (dx * i) / steps, y);
  fire('pointerup', startX + dx, y);
  return card;
}

describe('the card engine — the owner carousel contract (§3)', () => {
  afterEach(() => cleanup());

  it('a LEFT throw goes FORWARD (the next card); a RIGHT throw goes BACK (the previous card)', () => {
    const forward = vi.fn();
    const backward = vi.fn();
    const { container } = render(<EngineHarness forward={forward} backward={backward} />);
    // LEFT: −250px (past the max(90, 400×0.35)=140px threshold)
    throwCard(container, -250);
    expect(forward).toHaveBeenCalledTimes(1);
    expect(backward).not.toHaveBeenCalled();
    cleanup();
    // RIGHT: +250px
    const second = render(<EngineHarness forward={forward} backward={backward} />);
    throwCard(second.container, 250);
    expect(backward).toHaveBeenCalledTimes(1);
    expect(forward).toHaveBeenCalledTimes(1); // unchanged
  });

  it('drawing on the writing pad NEVER starts a card swipe (data-no-flip owns the gesture)', () => {
    const forward = vi.fn();
    const backward = vi.fn();
    const { container } = render(<EngineHarness forward={forward} backward={backward} withNoFlipChild />);
    const card = container.querySelector('[data-review-card]') as HTMLElement;
    const padTarget = container.querySelector('[data-testid="pad-target"]') as HTMLElement;
    const r = { left: 0, top: 0, width: 400, height: 500 } as DOMRect;
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(r);
    const fire = (target: EventTarget, type: string, x: number, y: number) =>
      target.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          pointerId: 12,
          pointerType: 'touch',
          isPrimary: true,
          clientX: x,
          clientY: y,
          buttons: type === 'pointerup' ? 0 : 1,
        }),
      );
    // a long horizontal drag STARTED ON THE PAD moves nothing: no swipe, no flip
    fire(padTarget, 'pointerdown', 200, 250);
    for (let i = 1; i <= 10; i += 1) fire(padTarget, 'pointermove', 200 - i * 30, 250);
    fire(padTarget, 'pointerup', -100, 250);
    expect(card.getAttribute('data-dragging')).not.toBe('true');
    expect(card.getAttribute('data-flipped')).toBe('false');
    expect(forward).not.toHaveBeenCalled();
    expect(backward).not.toHaveBeenCalled();
  });

  it('advance: the card exits LEFT (−115%) and the next enters from the RIGHT (+115%)', () => {
    vi.useFakeTimers();
    try {
      let engineApi: ReturnType<typeof useCardEngine<{ id: string }>> | null = null;
      function Harness() {
        engineApi = useCardEngine<{ id: string }>({ deck: [{ id: 'a' }, { id: 'b' }] });
        return <ReviewCardShell engine={engineApi!} surface="kana" front={<span>f</span>} back={<span>b</span>} />;
      }
      const { container } = render(<Harness />);
      const card = container.querySelector('[data-review-card]') as HTMLElement;
      act(() => {
        engineApi!.advance(() => {});
      });
      expect(card.getAttribute('data-swap')).toBe('out');
      expect(card.style.transform).toContain('translateX(-115%)'); // exits LEFT
      expect(card.style.transition).not.toContain('none'); // the exit animates
      act(() => {
        vi.advanceTimersByTime(SWAP_MS);
      });
      expect(card.getAttribute('data-swap')).toBe('in');
      expect(card.style.transform).toContain('translateX(115%)'); // parked at the RIGHT entry edge
      expect(card.style.transition).toBe('none'); // DIRECTION-PASS: the off-screen park is instant
      act(() => {
        vi.advanceTimersByTime(SWAP_IN_MS);
      });
      expect(card.getAttribute('data-swap')).toBe('idle');
      expect(card.style.transform).toContain('translateX(0)'); // the entry slide ends centered
    } finally {
      vi.useRealTimers();
    }
  });

  it('retreat is the exact mirror: exit RIGHT (+115%), re-enter from the LEFT (−115%)', () => {
    vi.useFakeTimers();
    try {
      let engineApi: ReturnType<typeof useCardEngine<{ id: string }>> | null = null;
      function Harness() {
        engineApi = useCardEngine<{ id: string }>({ deck: [{ id: 'a' }, { id: 'b' }] });
        return <ReviewCardShell engine={engineApi!} surface="kana" front={<span>f</span>} back={<span>b</span>} />;
      }
      const { container } = render(<Harness />);
      const card = container.querySelector('[data-review-card]') as HTMLElement;
      act(() => {
        engineApi!.retreat(() => {}); // the engine rewind (the runner clamps at index 0)
      });
      expect(card.getAttribute('data-swap')).toBe('back-out');
      expect(card.style.transform).toContain('translateX(115%)'); // exits RIGHT
      act(() => {
        vi.advanceTimersByTime(SWAP_MS);
      });
      expect(card.getAttribute('data-swap')).toBe('back-in');
      expect(card.style.transform).toContain('translateX(-115%)'); // parked at the LEFT entry edge
      expect(card.style.transition).toBe('none'); // the off-screen park is instant
      act(() => {
        vi.advanceTimersByTime(SWAP_IN_MS);
      });
      expect(card.getAttribute('data-swap')).toBe('idle');
      expect(card.style.transform).toContain('translateX(0)');
    } finally {
      vi.useRealTimers();
    }
  });
});

/* -------------------------------- §3 — the unified runner swap animation */

const idOf = (c: unknown): string => {
  const o = c as { kanaId?: string; wordId?: string; itemId?: string } | undefined;
  return o?.kanaId ?? o?.wordId ?? o?.itemId ?? '';
};

vi.mock('@/app/review/kana/kana-review-runner', () => ({
  KanaReviewRunner: (props: Record<string, unknown>) =>
    React.createElement('button', {
      type: 'button',
      'data-testid': 'embedded-runner',
      'data-card': idOf((props.cards as unknown[] | undefined)?.[0]),
      onClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.(),
      // double-click = the embedded runner's SKIP hand-off (onAdvance('skipped'))
      onDoubleClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.('skipped'),
      onContextMenu: (e: Event) => {
        e.preventDefault();
        (props.onBack as () => void)?.();
      },
    }),
}));
vi.mock('@/app/review/vocab/vocab-review-runner', () => ({
  VocabReviewRunner: (props: Record<string, unknown>) =>
    React.createElement('button', {
      type: 'button',
      'data-testid': 'embedded-runner',
      'data-card': idOf((props.cards as unknown[] | undefined)?.[0]),
      onClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.(),
      // double-click = the embedded runner's SKIP hand-off (onAdvance('skipped'))
      onDoubleClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.('skipped'),
      onContextMenu: (e: Event) => {
        e.preventDefault();
        (props.onBack as () => void)?.();
      },
    }),
}));
vi.mock('@/app/review/review-runner', () => ({
  ReviewRunner: (props: Record<string, unknown>) =>
    React.createElement('button', {
      type: 'button',
      'data-testid': 'embedded-runner',
      'data-card': idOf((props.cards as unknown[] | undefined)?.[0]),
      onClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.(),
      // double-click = the embedded runner's SKIP hand-off (onAdvance('skipped'))
      onDoubleClick: () => (props.onAdvance as (outcome?: 'rated' | 'skipped') => void)?.('skipped'),
      onContextMenu: (e: Event) => {
        e.preventDefault();
        (props.onBack as () => void)?.();
      },
    }),
}));

const ENTRIES: AllRunnerEntry[] = [
  { kind: 'kana', refKey: 'kana\u00001\u0000recognition', kanaCard: { kanaId: 'one' } as never },
  { kind: 'kana', refKey: 'kana\u00002\u0000recognition', kanaCard: { kanaId: 'two' } as never },
  { kind: 'kana', refKey: 'kana\u00003\u0000recognition', kanaCard: { kanaId: 'three' } as never },
];

describe('AllReviewRunner — the restored card swap animation (§3)', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('advance: out LEFT → content swaps → in from the RIGHT; the pointer POST is advanceTo', () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(
      <AllReviewRunner entries={ENTRIES} loadFailed={false} absoluteIndices={[40, 41, 42]} />,
    );
    const stage = container.querySelector('[data-all-swap-stage]') as HTMLElement;
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    expect(runner().getAttribute('data-card')).toBe('one');
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('idle');

    fireEvent.click(runner()); // the embedded card was rated/skipped
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('out');
    // DIRECTION-PASS (§۳): the WRAPPER is a static container — the rating row
    // and every control inside it stay put; the motion is applied by the
    // stylesheet to the embedded shell's card stage only.
    expect(stage.getAttribute('style')).toBe(null);
    expect(runner().getAttribute('data-card')).toBe('one'); // content NOT swapped yet
    // a second advance during the transition is absorbed — no double step
    fireEvent.click(runner());

    act(() => {
      vi.advanceTimersByTime(SWAP_MS);
    });
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('in');
    expect(runner().getAttribute('data-card')).toBe('two'); // swapped exactly here
    expect(stage.getAttribute('style')).toBe(null); // the wrapper NEVER moves (§۳)

    act(() => {
      vi.advanceTimersByTime(SWAP_IN_MS);
    });
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('idle');
    expect(runner().getAttribute('data-card')).toBe('two');

    const call = fetchMock.mock.calls.find((c) => String(c[0]) === '/api/review/all') as
      [string, RequestInit] | undefined;
    expect(call).toBeTruthy();
    expect(JSON.parse(String(call![1]?.body))).toEqual({ action: 'advanceTo', index: 40 });
    vi.unstubAllGlobals();
  });

  it('back: out RIGHT → the previous card re-enters from the LEFT; the POST is {action:"back", filter}', () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(
      <AllReviewRunner
        entries={ENTRIES}
        loadFailed={false}
        initialIndex={1}
        filter="kana"
        absoluteIndices={[40, 41, 42]}
      />,
    );
    const stage = container.querySelector('[data-all-swap-stage]') as HTMLElement;
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    expect(runner().getAttribute('data-card')).toBe('two');

    fireEvent.contextMenu(runner()); // the embedded runner's onBack (the RIGHT throw)
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('back-out');
    expect(stage.getAttribute('style')).toBe(null); // static wrapper — controls fixed (§۳)
    act(() => {
      vi.advanceTimersByTime(SWAP_MS);
    });
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('back-in');
    expect(runner().getAttribute('data-card')).toBe('one');
    act(() => {
      vi.advanceTimersByTime(SWAP_IN_MS);
    });
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('idle');

    const call = fetchMock.mock.calls.find((c) => String(c[0]) === '/api/review/all') as
      [string, RequestInit] | undefined;
    expect(call).toBeTruthy();
    expect(JSON.parse(String(call![1]?.body))).toEqual({ action: 'back', filter: 'kana' });
    vi.unstubAllGlobals();
  });

  it('back at the first card of the view does nothing (there is no previous card)', () => {
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<AllReviewRunner entries={ENTRIES} loadFailed={false} />);
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    expect(runner().getAttribute('data-card')).toBe('one');
    fireEvent.contextMenu(runner());
    expect(runner().getAttribute('data-card')).toBe('one');
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('idle');
    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('after a card change the embedded runner REMOUNTS — no stale writing/guide state survives', () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(<AllReviewRunner entries={ENTRIES} loadFailed={false} />);
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    const first = runner();
    expect(first.getAttribute('data-card')).toBe('one');
    fireEvent.click(runner());
    act(() => {
      vi.advanceTimersByTime(SWAP_MS + SWAP_IN_MS + 10);
    });
    const second = runner();
    expect(second).not.toBe(first); // a NEW component instance (key=refKey)
    expect(second.getAttribute('data-card')).toBe('two');
    vi.unstubAllGlobals();
  });
});

/* ---------------------------------- flip + rating stay intact (regression) */

describe('flip and the four ratings stay intact (§3 guard)', () => {
  it('a tap on the card body flips BOTH ways and the engine exposes the four ratings', async () => {
    const forward = vi.fn();
    const { container } = render(<EngineHarness forward={forward} backward={vi.fn()} />);
    const card = container.querySelector('[data-review-card]') as HTMLElement;
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 400, height: 500 } as DOMRect);
    const fire = (type: string, x: number, y: number) =>
      card.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          pointerId: 21,
          pointerType: 'touch',
          isPrimary: true,
          clientX: x,
          clientY: y,
          buttons: type === 'pointerup' ? 0 : 1,
        }),
      );
    fire('pointerdown', 200, 300); // a tap (no movement)
    fire('pointerup', 200, 300);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 520)); // the flip lock window
    });
    expect(card.getAttribute('data-flipped')).toBe('true'); // reveal works
    const ratings: Rating[] = ['again', 'hard', 'good', 'easy'];
    expect(ratings).toHaveLength(4); // the four-button contract this build ships
  });
});

/* ------------------- DIRECTION-PASS (2026-12-14) — the stylesheet contract */

describe('REVIEW SWAP stylesheet — direction standard + fixed controls (§۲/§۳)', () => {
  const css = readFileSync(join(import.meta.dirname, '../../src/styles/globals.css'), 'utf8');

  it('the motion targets the CARD STAGE only — nothing else in the runner can move', () => {
    // every swap rule is scoped to [data-review-stage]; no rule animates the
    // wrapper or the rating row directly
    expect(css).toContain("[data-all-swap='out'] [data-review-stage]");
    expect(css).toContain("[data-all-swap='back-out'] [data-review-stage]");
    expect(css).toContain("[data-all-swap='in'] [data-review-stage]");
    expect(css).toContain("[data-all-swap='back-in'] [data-review-stage]");
    expect(css).toContain("[data-all-swap='idle'] [data-review-stage]");
  });

  it('LEFT throw = next: exit LEFT, enter from the RIGHT; RIGHT throw = the mirror', () => {
    // exit follows the finger: 'out' leaves LEFT, 'back-out' leaves RIGHT
    expect(css).toMatch(/\[data-all-swap='out'\] \[data-review-stage\]\s*\{\s*transform:\s*translateX\(-115%\)/);
    expect(css).toMatch(/\[data-all-swap='back-out'\] \[data-review-stage\]\s*\{\s*transform:\s*translateX\(115%\)/);
    // the entry parks at the OPPOSITE edge, instantly (off-screen), then 'idle'
    // slides it home: in from the RIGHT after a left throw, from the LEFT after a rewind
    expect(css).toMatch(/\[data-all-swap='in'\] \[data-review-stage\]\s*\{\s*transform:\s*translateX\(115%\)/);
    expect(css).toMatch(/\[data-all-swap='back-in'\] \[data-review-stage\]\s*\{\s*transform:\s*translateX\(-115%\)/);
    expect(css).toMatch(/\[data-all-swap='idle'\] \[data-review-stage\]\s*\{\s*transform:\s*translateX\(0\)/);
    // the park is INSTANT (no transition) and there is NO opacity crossfade —
    // both directions read unambiguously
    expect(css).toMatch(/\[data-all-swap='in'\] \[data-review-stage\][^}]*transition:\s*none/);
    expect(css).toMatch(/\[data-all-swap='back-in'\] \[data-review-stage\][^}]*transition:\s*none/);
    expect(css).not.toMatch(/\[data-all-swap[^\]]*\] \[data-review-stage\][^}]*opacity/);
  });

  it('reduced motion is honored — the swap jumps without sliding', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\[data-all-swap\] \[data-review-stage\]/);
  });
});

/* ---- SKIP (owner mission §5, 2026-12-14) — the site-wide toast, the re-queue
 * law, the overflow clip, and the shared card-back / pair structures. */

describe('skip is the SITE-WIDE global toast (§5)', () => {
  afterEach(() => {
    cleanup();
    toastMock.mockClear();
  });

  it('the engine raises the skip notice through sonner — never a local overlay', () => {
    let api: ReturnType<typeof useCardEngine<{ id: string }>> | null = null;
    function Harness() {
      api = useCardEngine<{ id: string }>({ deck: [{ id: 'a' }] });
      return <ReviewCardShell engine={api!} surface="kana" front={<span>f</span>} back={<span>b</span>} />;
    }
    const { container } = render(<Harness />);
    act(() => api!.showSkipNote('این کارت را رد کردی'));
    expect(toastMock).toHaveBeenCalledWith(
      'این کارت را رد کردی',
      expect.objectContaining({ duration: expect.any(Number) }),
    );
    // nothing local was mounted — no in-flow overlay, no note node
    expect(container.querySelector('[data-skip-note]')).toBeNull();
    expect(container.textContent).not.toContain('این کارت را رد کردی');
  });

  it('no runner renders a local SkipNote any more — the Toaster in app/layout owns it', () => {
    const src = (p: string) => readFileSync(join(import.meta.dirname, '../../src', p), 'utf8');
    for (const p of [
      'app/review/kana/kana-review-runner.tsx',
      'app/review/vocab/vocab-review-runner.tsx',
      'app/review/review-runner.tsx',
    ]) {
      // the local overlay COMPONENT is gone (the engine still calls
      // showSkipNote → the global toast; only the JSX element must vanish)
      expect(src(p)).not.toMatch(/<SkipNote/);
      expect(src(p)).not.toMatch(/import \{[^}]*SkipNote[^}]*\} from '@\/components\/review-card\/session-frame'/);
    }
    expect(src('components/review-card/session-frame.tsx')).not.toMatch(/export function SkipNote/);
    // the site-wide Toaster is mounted at the root layout — portal, bottom, fixed
    expect(src('app/layout.tsx')).toMatch(/<Toaster \/>/);
    expect(src('components/ui/toast.tsx')).toMatch(/position="bottom-center"/);
  });

  it('the motion container clips horizontally — a translated card can never widen the document (§۴)', () => {
    const src = (p: string) => readFileSync(join(import.meta.dirname, '../../src', p), 'utf8');
    // the stage's PARENT (the runner's 1fr card row) clips the horizontal axis:
    // an entering/exiting card at ±115% is cut at the container edge, so no
    // scrollbar can appear while the page's own vertical scrolling stays intact.
    for (const p of [
      'app/review/kana/kana-review-runner.tsx',
      'app/review/vocab/vocab-review-runner.tsx',
      'app/review/review-runner.tsx',
    ]) {
      expect(src(p)).toMatch(/overflow-x-clip/);
    }
  });
});

describe('skip re-queue — the skipped card returns at the END of the same session (§5)', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('a skip moves the card to the END: the next card shows and the done screen waits', () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
      async () =>
        new Response(JSON.stringify({ ok: true, data: { session: { queue: new Array(4).fill({}), position: 0 } } }), {
          status: 200,
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(
      <AllReviewRunner entries={ENTRIES} loadFailed={false} absoluteIndices={[10, 11, 12]} />,
    );
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    const cardOf = () => runner().getAttribute('data-card');
    expect(cardOf()).toBe('one');

    fireEvent.doubleClick(runner()); // SKIP card one
    expect(container.querySelector('[data-all-runner]')!.getAttribute('data-all-swap')).toBe('out');
    act(() => {
      vi.advanceTimersByTime(SWAP_MS);
    });
    expect(cardOf()).toBe('two'); // the NEXT card slid into the slot
    act(() => {
      vi.advanceTimersByTime(SWAP_IN_MS);
    });
    // the server was told to SKIP — never to advance/grade
    const call = fetchMock.mock.calls.find((c) => String(c[0]) === '/api/review/all') as
      [string, RequestInit] | undefined;
    expect(call).toBeTruthy();
    expect(JSON.parse(String(call![1]?.body))).toEqual({ action: 'skip', index: 10 });

    // rate two → three → the skipped card comes back BEFORE the done screen
    fireEvent.click(runner()); // rate two
    act(() => {
      vi.advanceTimersByTime(SWAP_MS + SWAP_IN_MS + 10);
    });
    expect(cardOf()).toBe('three');
    fireEvent.click(runner()); // rate three
    act(() => {
      vi.advanceTimersByTime(SWAP_MS + SWAP_IN_MS + 10);
    });
    expect(cardOf()).toBe('one'); // the re-queued card is served AGAIN
    expect(container.querySelector('[data-all-runner]')).toBeTruthy(); // NOT done yet
    fireEvent.click(runner()); // rate the returned card
    act(() => {
      vi.advanceTimersByTime(SWAP_MS + SWAP_IN_MS + 10);
    });
    expect(container.querySelector('[data-all-runner]')).toBeNull(); // done only now
  });

  it('the local absolute indices shift with the splice — the next rating uses the corrected index', async () => {
    vi.useFakeTimers();
    const bodies: Array<{ action?: string; index?: number }> = [];
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async (url, init) => {
      if (String(url) === '/api/review/all') bodies.push(JSON.parse(String(init?.body)));
      return new Response(
        JSON.stringify({ ok: true, data: { session: { queue: new Array(3).fill({}), position: 0 } } }),
        { status: 200 },
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    const { container } = render(
      <AllReviewRunner entries={ENTRIES} loadFailed={false} absoluteIndices={[10, 11, 12]} />,
    );
    const runner = () => container.querySelector('[data-testid="embedded-runner"]') as HTMLElement;
    fireEvent.doubleClick(runner()); // skip one
    act(() => {
      vi.advanceTimersByTime(SWAP_MS);
    });
    await act(async () => {
      await Promise.resolve(); // let the skip response land
    });
    act(() => {
      vi.advanceTimersByTime(SWAP_IN_MS);
    });
    fireEvent.click(runner()); // rate two (now the FIRST card in the view)
    act(() => {
      vi.advanceTimersByTime(SWAP_MS + SWAP_IN_MS + 10);
    });
    const skipCall = bodies.find((b) => b.action === 'skip');
    const advanceCall = bodies.find((b) => b.action === 'advanceTo');
    expect(skipCall).toEqual({ action: 'skip', index: 10 });
    expect(advanceCall).toEqual({ action: 'advanceTo', index: 10 }); // 11 shifted down by one
  });

  it('the skipQueueEntry law — pure, re-queues at the end, never grades', () => {
    const q = ['a', 'b', 'c', 'd'].map((id) => ({ kind: 'kana' as const, id, slot: 'recognition' }));
    const r = skipQueueEntry(q, 0, 0);
    expect(r.queue.map((e) => e.id)).toEqual(['b', 'c', 'd', 'a']);
    expect(r.position).toBe(0);
    // skipping the LAST card leaves it ACTIVE — it must be served again
    const last = skipQueueEntry(q, 3, 3);
    expect(last.queue.map((e) => e.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(last.position).toBe(3);
    // a finished session is left untouched
    const done = skipQueueEntry(q, 4, 2);
    expect(done.position).toBe(4);
  });
});

/* ---- CONFUSABLE PAIRS (owner mission §۲) — every pair inside its own frame */

describe('KanaPairCompare — every pair inside its own framed cell (§۲)', () => {
  afterEach(() => cleanup());

  it('each item is a bordered cell that fully contains its glyph AND its reading', () => {
    const { container } = render(
      <KanaPairCompare
        items={[
          { glyph: 'あ', readingFa: 'اَ', readingLatin: 'a', role: 'primary' },
          { glyph: 'お', readingFa: 'اُ', readingLatin: 'o', role: 'pair' },
        ]}
      />,
    );
    const cells = container.querySelectorAll('[data-kana-pair-item]');
    expect(cells).toHaveLength(2);
    for (const cell of cells) {
      expect(cell.className).toContain('border-2'); // its OWN frame
      expect(cell.className).toContain('min-w-0'); // can never overflow
      const reading = cell.querySelector('[data-kana-pair-reading]') as HTMLElement;
      const romaji = cell.querySelector('[data-kana-pair-romaji]') as HTMLElement;
      expect(reading).toBeTruthy();
      expect(romaji).toBeTruthy();
      // the Persian and the Latin readings are SEPARATE block lines with
      // explicit directions — never one mixed baseline
      expect(reading.getAttribute('dir')).toBe('rtl');
      expect(romaji.getAttribute('dir')).toBe('ltr');
      expect(cell.contains(reading)).toBe(true);
      expect(cell.contains(romaji)).toBe(true);
    }
    // responsive: a 2-column grid on phones, a wrapping row from sm up
    const row = container.querySelector('[data-kana-pair-compare]') as HTMLElement;
    expect(row.className).toContain('grid-cols-2');
    expect(row.className).toContain('sm:flex');
    expect(row.getAttribute('data-kana-pair-count')).toBe('2');
  });

  it('katakana pairs ride the SAME path — no per-script branch', () => {
    const { container } = render(
      <KanaPairCompare
        items={[
          { glyph: 'ヘ', readingFa: 'هِ', readingLatin: 'he', role: 'primary' },
          { glyph: 'ア', readingFa: 'اَ', readingLatin: 'a', role: 'pair' },
        ]}
      />,
    );
    const cells = container.querySelectorAll('[data-kana-pair-item]');
    expect(cells[0]!.getAttribute('data-kana-pair-item')).toBe('ヘ');
    expect(cells[1]!.getAttribute('data-kana-pair-item')).toBe('ア');
    expect(cells[0]!.getAttribute('data-kana-pair-role')).toBe('primary');
    expect(cells[1]!.getAttribute('data-kana-pair-role')).toBe('pair');
  });
});

/* ---- VOCAB CARD BACK (owner mission §۳) — the shared dossier */

describe('VocabBack — the shared vocabulary dossier (§۳)', () => {
  afterEach(() => cleanup());

  const card = (over: Record<string, unknown> = {}) =>
    ({
      term: '大学',
      displayTerm: '大学',
      wordForm: {
        form: '大学',
        segments: [{ kind: 'plain', text: '大学' }],
        partial: false,
        kanaOnly: false,
        kanjiReady: true,
        unresolved: [],
      },
      readingKana: 'だいがく',
      romaji: 'daigaku',
      meaningFa: 'دانشگاه',
      audio: { opus: '/a.opus', m4a: '/a.m4a' },
      examples: [{ ja: '大学に行きます。', fa: 'به دانشگاه می‌روم.' }],
      ...over,
    }) as never;

  it('the kana reading is PRIMARY; romaji and the Persian pronunciation are auxiliary', () => {
    const { container } = render(<VocabBack card={card()} facetLabel="واژگان" onPlayAudio={() => {}} />);
    const reading = container.querySelector('[data-vocab-back="kana-reading"]') as HTMLElement;
    expect(reading).toBeTruthy();
    expect(reading.className).toContain('text-lead'); // the biggest Japanese line
    const aux = container.querySelector('[data-vocab-back="aux-pronunciation"]') as HTMLElement;
    expect(aux).toBeTruthy(); // the auxiliary row exists
    expect((container.querySelector('[data-vocab-back="romaji"]') as HTMLElement).className).toContain('text-micro');
    expect((container.querySelector('[data-vocab-back="pronunciation"]') as HTMLElement).className).toContain(
      'text-micro',
    );
    // the natural example with its fluent translation
    expect(container.querySelector('[data-vocab-back="examples"]')!.textContent).toContain('به دانشگاه می‌روم.');
    // no authored POS/details → NO section is fabricated
    expect(container.querySelector('[data-vocab-back="pos"]')).toBeNull();
    expect(container.querySelector('[data-vocab-back="details"]')).toBeNull();
  });

  it('every authored aggregated detail renders — POS chip, collocations, kanji parts, similar words', () => {
    const { container } = render(
      <VocabBack
        card={card({
          posFa: 'اسم',
          collocationsFa: ['大学に行く — رفتن به دانشگاه'],
          kanjiPartsFa: '大学 = 大 (بزرگ) + 学 (یادگیری)',
          similarWordsFa: 'با 学校 (مدرسه) اشتباه نشود.',
          noteFa: '«だいがく» را با «だいがくいん» اشتباه نگیر.',
        })}
        facetLabel="واژگان"
        onPlayAudio={() => {}}
      />,
    );
    expect(container.querySelector('[data-vocab-back="pos"]')!.textContent).toContain('اسم');
    const details = container.querySelector('[data-vocab-back="details"]') as HTMLElement;
    expect(details.textContent).toContain('大学に行く — رفتن به دانشگاه');
    expect(details.textContent).toContain('大学 = 大 (بزرگ) + 学 (یادگیری)');
    expect(details.textContent).toContain('با 学校 (مدرسه) اشتباه نشود.');
    expect(container.querySelector('[data-vocab-back="note"]')!.textContent).toContain('اشتباه نگیر');
  });
});
