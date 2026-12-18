// @vitest-environment jsdom
/**
 * KANJI-ADAPTIVE-SRS (owner mission 2026-12-19) — the three facets' faces,
 * pinned in real DOM (§۲/§۳/§۸ items ۷/۹/۱۲'s DOM half):
 *
 *  1. meaning-recognition — the glyph IS the front; no answer text rides it;
 *  2. vocabulary-reading — the taught anchor words render with their
 *     meanings; NO reading, NO furigana anywhere on the front; the BACK
 *     shows every word's reading (the answer) + the per-word self-check;
 *  3. active-writing — the cue (kana reading + meaning + hint) renders and
 *     the kanji's shape NEVER appears on the front: not in the cue text, not
 *     as a canvas ghost (mode=free), no stroke guide, no hint-flash button;
 *  4. the SHARED back (§۳ fixed order) renders identically from every
 *     facet: big glyph → meaning + explanation → components/radical →
 *     selected words with readings → stroke count + the stroke-order entry.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';

import { KanjiReviewRunner } from '@/app/review/kanji/kanji-review-runner';
import { resolveKanjiSrsCard, type KanjiSrsReviewCard } from '@/modules/kanji-srs/resolve';
import type { KanjiSrsFacet } from '@/modules/kanji-srs/scheduler';

/* no router context in jsdom */
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn(), back: vi.fn(), forward: vi.fn() }),
}));

/* the audio cache is stubbed (no real sound in unit tests) */
vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  preloadAudio: vi.fn(async () => null),
  reportPlaybackError: vi.fn(),
}));

/* the stroke data is stubbed — the write faces render the canvas honestly */
vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    loadWritingCharData: vi.fn(async () => ({ strokes: ['M0 0'], medians: [[[0, 0]]] })),
  };
});

/* The canvas is a CONTROL — fires the REAL onAttemptComplete prop (the
 * vocab face test's pattern). The control ALSO exposes its mode so the
 * free-mode (zero-leak) law is pinnable from the DOM. */
function WritingCanvasControl(props: Record<string, unknown>) {
  const handler = props.onAttemptComplete as (s: unknown) => void;
  const mode = props.mode as string;
  const revealOnDone = props.revealOnDone as boolean | undefined;
  return React.createElement('button', {
    type: 'button',
    'data-kanji-canvas': true,
    'data-testid': 'kanji-canvas',
    'data-mode': mode,
    'data-reveal-on-done': String(revealOnDone ?? false),
    onClick: () => handler({ completed: [1], firstTry: 1, totalMisses: 0 }),
  });
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

const NOW = new Date('2026-12-19T10:00:00.000Z');
const HITO = 'kj-4eba'; // 人
const KUNI = 'kj-56fd'; // 国
const HITO_ANCHORS = ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'];
const KUNI_ANCHORS = ['voc-chuugokujin', 'voc-kankokujin'];

const resolve = (kanjiId: string, facet: KanjiSrsFacet): KanjiSrsReviewCard =>
  resolveKanjiSrsCard(
    { kanjiId, facet, dueAt: NOW.toISOString(), isFocus: false },
    { learner: { eligibleWordIds: new Set(facet === 'vocabulary-reading' && kanjiId === KUNI ? KUNI_ANCHORS : HITO_ANCHORS), kanjiView: { get: () => undefined } }, now: NOW },
  ).card;

/** flip the active card to its back (the reveal button) */
function flip(container: ReturnType<typeof render>['container']): void {
  const reveal = container.querySelector('[data-reveal-button]') as HTMLButtonElement | null;
  expect(reveal).toBeTruthy();
  fireEvent.click(reveal!);
}

describe('the meaning facet — the glyph is the whole front', () => {
  afterEach(cleanup);

  it('the glyph renders big; no meaning/reading text rides the front', () => {
    const card = resolve(HITO, 'meaning-recognition');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    const front = container.querySelector('[data-kanji-front="meaning"]')!;
    expect(front).toBeTruthy();
    expect(front.textContent).toContain('人');
    // the ANSWER (the meaning) never rides the front
    expect(front.textContent).not.toContain(card.back.meaningFa);
    // the readings never ride the front either
    expect(front.textContent).not.toContain('じん');
  });
});

describe('the reading facet — shapes only, readings on the back', () => {
  afterEach(cleanup);

  it('multiple taught words render with meanings; NO reading/furigana on the front', () => {
    const card = resolve(KUNI, 'vocabulary-reading');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    const front = container.querySelector('[data-kanji-front="reading"]')!;
    expect(front).toBeTruthy();
    const rows = front.querySelectorAll('[data-kanji-reading-word]');
    expect(rows.length).toBe(2); // 国 has exactly two learner-taught anchors
    const frontText = front.textContent ?? '';
    // the word SHAPES + meanings serve the front…
    expect(frontText).toContain('韓国人');
    expect(frontText).toContain('中国人');
    for (const w of card.front.facet === 'vocabulary-reading' ? card.front.words : []) {
      expect(frontText).toContain(w.meaningFa); // meanings — recall support
    }
    // …and the READINGS (the answer) NEVER do — no reading, no furigana
    expect(frontText).not.toContain('かんこくじん');
    expect(frontText).not.toContain('ちゅうごくじん');
    expect(front.querySelector('ruby')).toBeNull(); // no furigana markup at all
  });

  it('the BACK shows every reading as the answer + the per-word self-check toggles', () => {
    const card = resolve(KUNI, 'vocabulary-reading');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    flip(container);
    const answer = container.querySelector('[data-kanji-answer="reading"]')!;
    expect(answer).toBeTruthy();
    expect(answer.textContent).toContain('かんこくじん'); // the answers now
    expect(answer.textContent).toContain('ちゅうごくじん');
    // the per-word independent self-verification toggle exists per word
    const checks = answer.querySelectorAll('[data-kanji-reading-check]');
    expect(checks.length).toBe(2);
  });
});

describe('the writing facet — zero glyph leakage on the front', () => {
  afterEach(cleanup);

  it('the cue renders (kana + meaning + hint); the glyph NEVER appears', () => {
    const card = resolve(HITO, 'active-writing');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    const front = container.querySelector('[data-kanji-front="writing"]')!;
    expect(front).toBeTruthy();
    const frontText = front.textContent ?? '';
    // the CUE renders completely (sufficient information)
    expect(container.querySelector('[data-kanji-cue-reading]')!.textContent!.length).toBeGreaterThan(0);
    expect(frontText).toContain(card.front.facet === 'active-writing' ? card.front.cue.wordMeaningFa : '');
    expect(frontText).toContain(card.front.facet === 'active-writing' ? card.front.cue.hintFa : '');
    // ——— ZERO LEAK: the glyph never appears as text anywhere on the front ———
    expect(frontText).not.toContain('人');
    // the cue is KANA (a reading) — no kanji glyph in it at all
    if (card.front.facet === 'active-writing') {
      expect(card.front.cue.reading).toMatch(/^[ぁ-んー]+$/);
      expect(card.front.cue.reading).not.toContain('人');
    }
    // the canvas runs FREE mode (no guide, no ghost) and does not auto-reveal
    const canvas = container.querySelector('[data-kanji-write-canvas]')!.querySelector('[data-kanji-canvas]')!;
    expect(canvas.getAttribute('data-mode')).toBe('free');
    expect(canvas.getAttribute('data-reveal-on-done')).toBe('false');
    // NO stroke-guide hint button exists on this front (the §۲-C law — the
    // guide itself would leak the answer's shape)
    expect(container.querySelector('[data-kanji-write-hint]')).toBeNull();
  });

  it('completing the attempt records the structured result; the BACK shows the glyph + stroke order', () => {
    const card = resolve(HITO, 'active-writing');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    // finish the writing attempt through the canvas control (the real path)
    const canvas = container.querySelector('[data-kanji-canvas]') as HTMLButtonElement;
    fireEvent.click(canvas);
    expect(container.querySelector('[data-kanji-write-status]')!.textContent).toContain('کانجی نوشته شد');
    // flip → the answer: the correct glyph + the stroke-order entry
    flip(container);
    const answer = container.querySelector('[data-kanji-answer="writing"]')!;
    expect(answer).toBeTruthy();
    expect(container.querySelector('[data-kanji-answer-glyph]')!.textContent).toBe('人');
    expect(container.querySelector('[data-kanji-stroke-order]')).toBeTruthy();
  });
});

describe('the SHARED back (§۳) — identical sections, fixed order, no placeholder', () => {
  afterEach(cleanup);

  it('every facet renders the same shared block: glyph → meaning + explanation → components/radical → words → strokes', () => {
    for (const facet of ['meaning-recognition', 'vocabulary-reading', 'active-writing'] as const) {
      const card = resolve(HITO, facet);
      const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
      flip(container);
      const shared = container.querySelector('[data-kanji-shared-back]')!;
      expect(shared).toBeTruthy();
      // 1 — the big glyph
      expect(container.querySelector('[data-kanji-back-glyph]')!.textContent).toBe('人');
      // 2 — the core meaning + the explanation
      expect(container.querySelector('[data-kanji-back-meaning]')!.textContent).toBe(card.back.meaningFa);
      expect(container.querySelector('[data-kanji-back-explanation]')!.textContent).toBe(card.back.explanationFa);
      // 3 — the components/radical
      expect(container.querySelector('[data-kanji-back-components]')!.textContent!.length).toBeGreaterThan(10);
      // 4 — the selected words with readings + meanings
      const words = container.querySelector('[data-kanji-back-words]')!;
      expect(words.textContent).toContain('にほんじん'); // readings on the back
      // 5 — the stroke count + the writing entry
      expect(container.querySelector('[data-kanji-back-strokes]')!.textContent).toContain('۲'); // 人 = ۲ خط
      expect(container.querySelector('[data-kanji-stroke-order]')).toBeTruthy();
      cleanup();
    }
  });

  it('the back fits the fixed card face — the shared block is compact (no scroll needed for the essentials)', () => {
    // the DOM-level half: the back renders as ONE column whose height is
    // bounded by the card face (grid rows) — the real no-scroll proof runs
    // in the browser e2e at 390px/1440px viewports (§۸-۱۲)
    const card = resolve(HITO, 'meaning-recognition');
    const { container } = render(<KanjiReviewRunner cards={[card]} loadFailed={false} />);
    flip(container);
    const back = container.querySelector('[data-kanji-shared-back]')!;
    // all five sections rendered within one shared block (nothing spills)
    const sections = back.children.length;
    expect(sections).toBeGreaterThanOrEqual(4);
  });
});
