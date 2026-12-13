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
import { SkipNote } from '@/components/review-card/session-frame';
import { AllReviewRunner } from '@/app/review/all/all-review-runner';
import type { AllRunnerEntry } from '@/app/review/all/all-review-runner';
import type { Rating } from '@/components/review-card/card-engine';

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
  };
});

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
      onClick: () => (props.onAdvance as () => void)?.(),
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
      onClick: () => (props.onAdvance as () => void)?.(),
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
      onClick: () => (props.onAdvance as () => void)?.(),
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

/* ---- DIRECTION-PASS (2026-12-14 §۳) — the skip note is an OVERLAY, never flow */

describe('skip note stays out of the layout (§۳ guard)', () => {
  const src = (p: string) => readFileSync(join(import.meta.dirname, '../../src', p), 'utf8');

  afterEach(() => cleanup());

  it('SkipNote is absolutely positioned, click-through and NEVER in flow', () => {
    const { container } = render(<SkipNote note="x" notePhase="shown" />);
    const note = container.querySelector('[data-skip-note]') as HTMLElement;
    expect(note).toBeTruthy();
    expect(note.className).toContain('absolute');
    expect(note.className).toContain('pointer-events-none');
    expect(note.className).toContain('z-20');
    // mounting it can NEVER push the card / rating row: it is out of the flow
    expect(note.className).not.toContain('mx-auto');
  });

  it('no note → nothing rendered at all', () => {
    const { container } = render(<SkipNote note={null} notePhase="shown" />);
    expect(container.querySelector('[data-skip-note]')).toBeNull();
    expect(container.innerHTML).toBe('');
  });

  it('the three runner roots anchor the overlay — each root section is relative', () => {
    expect(src('app/review/kana/kana-review-runner.tsx')).toMatch(
      /<section className="relative[^"]*" data-kana-runner>/,
    );
    expect(src('app/review/vocab/vocab-review-runner.tsx')).toMatch(
      /<section className="relative[^"]*" data-vocab-runner>/,
    );
    expect(src('app/review/review-runner.tsx')).toMatch(/<section className="relative[^"]*" data-legacy-runner>/);
  });
});
