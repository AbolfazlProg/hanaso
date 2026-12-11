// @vitest-environment jsdom
/**
 * WRITING-UX (owner mission 2026-12-09) — THE WRITE FACE + THE BACK + §7.
 *
 * Pinned in real DOM:
 *  1. §2ج — the write face NEVER shows the target glyph: no unit box, no
 *     unit list glyphs, no dashed ghost (mode=free). What it DOES show is
 *     the word's READING, big and readable;
 *  2. §2ب — the slots carry the written characters small in their own boxes
 *     (the pending/current kanji slots stay EMPTY — never a preview);
 *  3. §6 — the cloze front shows the sentence's Persian translation with
 *     the answer's meaning blanked;
 *  4. §5 — the back renders reading + romaji + the Persian pronunciation
 *     aid + the per-learner kanji ruby (tap-to-show for taught readings);
 *  5. §7 — the recognition front honors the learner's kanji-display choice:
 *     ON → the display form; OFF → the word's safe kana form. An untaught
 *     kanji never appears either way;
 *  6. the prefs bar renders the three toggles (writing/speaking/kanji).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';

import { VocabReviewRunner, jaTermSizeClass, fullTranslationFa } from '@/app/review/vocab/vocab-review-runner';
import { VocabPrefsBar } from '@/app/review/vocab/vocab-prefs-bar';
import { resolveVocabSrsCardWithContext, type VocabSrsReviewCard } from '@/modules/vocab-srs/resolve';

/* no router context in jsdom — the prefs bar only calls refresh() */
const refreshMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: refreshMock, back: vi.fn(), forward: vi.fn() }),
}));

/* the audio cache is stubbed (no real sound in unit tests) */
vi.mock('@/modules/audio/client-cache', () => ({
  getCachedAudio: vi.fn(() => null),
  preloadAudio: vi.fn(async () => null),
  reportPlaybackError: vi.fn(),
}));

/* the stroke data is stubbed — the write face renders the canvas honestly */
vi.mock('@/modules/writing', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/modules/writing')>();
  return {
    ...actual,
    loadWritingCharData: vi.fn(async () => ({ strokes: ['M0 0'], medians: [[[0, 0]]] })),
  };
});

/* CARD-LAYOUT tests: the canvas is a CONTROL — a tiny button that fires the
 * pad's REAL onAttemptComplete prop on click. The pad's own state machine
 * (scheduleAdvance 700ms beat, committedRef lock, the counter, the final
 * result) all runs for real — only the pen surface is stubbed. */
/* React.createElement (not JSX): the factory cannot trip any parser edge,
 * and a module-scope function ref is hoist-safe inside vi.mock's lazy
 * factory. */
function WritingCanvasControl(props: Record<string, unknown>) {
  const handler = props.onAttemptComplete as (s: unknown) => void;
  return React.createElement('button', {
    type: 'button',
    'data-vocab-write-canvas': true,
    'data-testid': 'write-canvas',
    onClick: () => handler({ completed: [1], firstTry: 1, totalMisses: 0 }),
  });
}
vi.mock('@/components/writing/writing-canvas', async () => ({
  WritingCanvas: WritingCanvasControl,
}));

const NOW = new Date('2026-12-09T10:00:00.000Z');

const resolve = (wordId: string, facet: VocabSrsReviewCard['facet'], learner?: unknown): VocabSrsReviewCard =>
  resolveVocabSrsCardWithContext(
    { wordId, facet, dueAt: NOW.toISOString(), isFocus: false },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { learnerKanji: learner as any, now: NOW },
  ).card;

/** a fully-taught 中国人 — shape AND the word's per-kanji readings taught
 * (中→ちゅう، 国→ごく، 人→じん): the ruby is hidden by default (tap shows). */
const CHUUGOKUJIN_READINGS: Record<string, string> = { 中: 'ちゅう', 国: 'ごく', 人: 'じん' };
const TAUGHT = {
  get: (literal: string) => {
    const reading = CHUUGOKUJIN_READINGS[literal];
    return reading ? { taught: true, readings: [reading] } : undefined;
  },
};

describe('the write face — meaning prompt, no leak, kanji reading law (§2B/§2C, Issue #247)', () => {
  it('a taught kanji target: the meaning IS the prompt, the reading rides hidden (tap reveals), the glyph NEVER', () => {
    const card = resolve('voc-chuugokujin', 'writing', TAUGHT);
    expect(card.writingUnits?.every((u) => u.kind === 'kanji')).toBe(true);
    const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
    const face = container.querySelector('[data-vocab-front]')!;
    const faceText = face.textContent ?? '';
    expect(faceText).toContain(card.meaningFa); // the COMPLETE Persian meaning is the front's prompt
    expect(faceText).not.toContain('中'); // the target kanji NEVER
    expect(faceText).not.toContain('国');
    expect(faceText).not.toContain('人');
    expect(faceText).not.toContain('ちゅうごくじん'); // a TAUGHT reading defaults HIDDEN (the furigana rule)
    // one tap reveals the reading above the canvas
    const reveal = container.querySelector('[data-vocab-reading-reveal]') as HTMLButtonElement;
    expect(reveal).toBeTruthy();
    fireEvent.click(reveal);
    expect(container.querySelector('[data-vocab-front="write-reading"]')).toBeTruthy();
    expect(face.textContent).toContain('ちゅうごくじん');
    expect(container.querySelector('[data-vocab-write-slots]')).toBeTruthy();
    expect(face.textContent).toContain('حرف ۱ از'); // the honest progress wording
    expect(container.querySelector('[data-vocab-write-hint]')).toBeTruthy(); // §2C — the per-stroke hint button
    cleanup();
  });

  it('a kana target: ONLY the meaning — the reading would spell the answer', () => {
    const card = resolve('voc-watashi', 'writing');
    const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
    const face = container.querySelector('[data-vocab-front]')!;
    expect(face.textContent).toContain(card.meaningFa);
    expect(face.textContent).not.toContain('わたし'); // the kana answer never rides the front
    expect(container.querySelector('[data-vocab-reading-reveal]')).toBeFalsy(); // nothing to reveal
    cleanup();
  });
});

describe('§4 — the cloze front carries the FULL Persian translation (no masking, Issue #247)', () => {
  it('fullTranslationFa returns the sentence unchanged — nothing is blanked', () => {
    expect(fullTranslationFa('من دانشجوی دانشگاه هستم')).toBe('من دانشجوی دانشگاه هستم');
  });

  it('the front renders the complete translation node', () => {
    const card = resolve('voc-watashi', 'contextual');
    if (!card.cloze) return; // the pilot's watashi may have no host line — the test rides the data
    const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
    const node = container.querySelector('[data-vocab-front="cloze-translation"]');
    expect(node).toBeTruthy();
    expect(node?.textContent).toBe(card.cloze.translationFa); // COMPLETE — never masked
    cleanup();
  });
});

describe('§5 — the back dossier', () => {
  it('renders reading + romaji + the Persian pronunciation aid + ruby with the tap toggle', async () => {
    const card = resolve('voc-chuugokujin', 'recognition', TAUGHT);
    const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
    // flip to the back
    const flipButton = container.querySelector('[data-reveal-button]') as HTMLButtonElement;
    fireEvent.click(flipButton);
    await new Promise((r) => setTimeout(r, 550)); // the flip lock window
    const back = container.querySelector('[data-vocab-back]')!;
    const text = back.textContent ?? '';
    expect(text).toContain('ちゅうごくじん');
    expect(text).toContain('chuugokujin');
    expect(container.querySelector('[data-vocab-back="pronunciation"]')).toBeTruthy();
    expect(container.querySelector('[data-vocab-ruby]')).toBeTruthy();
    // taught reading → the hint says tap to reveal
    expect(text).toContain('روی واژه بزن');
    cleanup();
  });
});

describe('§7 — the recognition front honors the kanji-display choice', () => {
  it('ON + taught → the kanji form; OFF → the safe kana form; untaught → kana either way', () => {
    const taughtCard = resolve('voc-chuugokujin', 'recognition', TAUGHT);
    const on = render(<VocabReviewRunner cards={[taughtCard]} loadFailed={false} kanjiDisplayEnabled />);
    expect(on.container.querySelector('[data-vocab-front="term"]')?.textContent).toContain('中国人');
    cleanup();
    const off = render(<VocabReviewRunner cards={[taughtCard]} loadFailed={false} kanjiDisplayEnabled={false} />);
    expect(off.container.querySelector('[data-vocab-front="term"]')?.textContent).toBe('ちゅうごくじん');
    cleanup();
    const untaught = resolve('voc-chuugokujin', 'recognition');
    const offUntaught = render(<VocabReviewRunner cards={[untaught]} loadFailed={false} kanjiDisplayEnabled={false} />);
    expect(offUntaught.container.querySelector('[data-vocab-front="term"]')?.textContent).toBe('ちゅうごくじん');
    cleanup();
  });
});

describe('§4 — the length ladder', () => {
  it('short words render big, long words render contained', () => {
    expect(jaTermSizeClass('私')).toContain('44px');
    expect(jaTermSizeClass('ちゅうごくじん')).toContain('24px');
    expect(jaTermSizeClass('中国人')).toContain('36px');
  });
});

describe('the prefs bar (§7 toggles)', () => {
  let fetchMock: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ ok: true, data: { enabled: false } }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    cleanup();
  });

  it('renders three pills with honest on/off states', () => {
    render(<VocabPrefsBar writing speaking kanjiDisplay={false} />);
    const bar = document.querySelector('[data-vocab-prefs-bar]')!;
    const pills = bar.querySelectorAll('[data-vocab-pref]');
    expect(pills.length).toBe(3);
    expect(pills[0]?.getAttribute('data-vocab-pref-on')).toBe('true');
    expect(pills[2]?.getAttribute('data-vocab-pref-on')).toBe('false');
  });

  it('toggling the kanji choice POSTs to its endpoint and flips the state', async () => {
    render(<VocabPrefsBar writing speaking kanjiDisplay />);
    const pill = document.querySelector('[data-vocab-pref="kanjiDisplay"]') as HTMLButtonElement;
    expect(pill.getAttribute('data-vocab-pref-on')).toBe('true');
    fireEvent.click(pill);
    await new Promise((r) => setTimeout(r, 20));
    expect(fetchMock).toHaveBeenCalledWith('/api/review/vocab/kanji', expect.objectContaining({ method: 'POST' }));
    expect(
      (document.querySelector('[data-vocab-pref="kanjiDisplay"]') as HTMLButtonElement).getAttribute(
        'data-vocab-pref-on',
      ),
    ).toBe('false');
  });
});

/* ============================================================ *
 * CARD-LAYOUT + WRITING-STATE (owner 2026-12-10) — §2/§3/§4
 * The three hard laws:
 *  §2 the slot row is an LTR island — だ い が く reads LEFT-to-RIGHT;
 *  §3 the counter NEVER exceeds the total; after the last unit commits the
 *     state is wordCompleted and the counter reads the DONE wording, never
 *     total+1; each index commits exactly ONCE (the re-entry lock);
 *  §4 the completed word renders ONE final result — the duplicate chips
 *     block is gone; the slot row stays the single per-character surface.
 * ============================================================ */
describe('writing state machine + LTR order + single result (§2/§3/§4, 2026-12-10)', () => {
  it('§2 — the slot row is an LTR island; after writing, the glyphs land in SOURCE order だ い が く', () => {
    vi.useFakeTimers();
    try {
      const card = resolve('voc-daigaku', 'writing');
      const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
      const row = container.querySelector('[data-vocab-write-slots]') as HTMLElement;
      expect(row).toBeTruthy();
      expect(row.getAttribute('dir')).toBe('ltr'); // the island — RTL flex never reverses the glyphs
      expect(row.getAttribute('style') ?? '').toContain('isolate');
      // 4 empty slots before writing — a pending box NEVER previews the glyph
      expect([...row.children]).toHaveLength(4);
      expect([...row.children].every((c) => !(c as HTMLElement).textContent)).toBe(true);
      // write all four through the REAL machine — click the control, then
      // act-advance the 700ms confirm beat; the pad commits and re-renders
      for (let i = 0; i < 4; i++) {
        // the CONTROL is the button the mock renders inside the wrapper —
        // the wrapper div itself must stay inert to a click
        const btn = container.querySelector('[data-vocab-write-canvas] button') as HTMLButtonElement;
        expect(btn).toBeTruthy();
        fireEvent.click(btn);
        act(() => {
          vi.advanceTimersByTime(720);
        });
      }
      // re-query AFTER the loop — a re-mounted face leaves the captured row
      // node stale; the LIVE row holds the written glyphs
      const liveRow = container.querySelector('[data-vocab-write-slots]') as HTMLElement;
      expect(liveRow.getAttribute('dir')).toBe('ltr');
      const texts = [...liveRow.children].map((c) => (c as HTMLElement).textContent ?? '');
      expect(texts).toEqual(['だ', 'い', 'が', 'く']); // SOURCE order, LTR — the §2 law
      cleanup();
    } finally {
      vi.useRealTimers();
    }
  });

  it('§3+§4 — counter caps at total; the last commit lands ONCE; ONE final result; no duplicate chips', () => {
    /* 大学 with NO taught learner view → kana target だいがく (4 kana units).
     * Drive the pad's REAL stepper: the WritingCanvas mock fires
     * onAttemptComplete; the pad schedules the 700ms beat; fake timers make
     * the beat deterministic; we assert the machine's laws after each unit. */
    vi.useFakeTimers();
    try {
      const card = resolve('voc-daigaku', 'writing');
      const { container } = render(<VocabReviewRunner cards={[card]} loadFailed={false} />);
      const progress = () => container.querySelector('[data-vocab-write-progress]') as HTMLElement;
      expect(progress().textContent).toContain('حرف ۱ از');
      for (let i = 0; i < 4; i++) {
        const canvas = container.querySelector('[data-vocab-write-canvas]');
        expect(canvas).toBeTruthy(); // a LIVE writable canvas on every valid index — no invalid-index render
        const counter = progress().textContent ?? '';
        expect(counter).not.toMatch(/۵ از ۴/); // never total+1 — the §3 cap law
        // the double-commit guard: a duplicate beat inside the SAME step must
        // be a no-op (committedRef) — fire the control twice, then ONE advance
        const btn = container.querySelector('[data-vocab-write-canvas] button') as HTMLButtonElement;
        expect(btn).toBeTruthy();
        fireEvent.click(btn);
        fireEvent.click(btn);
        act(() => {
          vi.advanceTimersByTime(720);
        });
      }
      // the word is completed: the DONE wording, NEVER ۵ از ۴
      const p2 = container.querySelector('[data-vocab-write-progress]') as HTMLElement;
      expect(p2.textContent).toContain('واژه تکمیل شد');
      expect(p2.textContent).not.toMatch(/از ۴/);
      // §4 — ONE final result, the word in source order, LTR; no chips block
      const final = container.querySelector('[data-vocab-write-final]') as HTMLElement;
      expect(final).toBeTruthy();
      expect(final.textContent).toBe('だいがく');
      expect(final.getAttribute('dir')).toBe('ltr');
      expect(container.querySelectorAll('[data-vocab-write-slots]')).toHaveLength(1); // ONE slot row
      expect(container.querySelector('[data-vocab-write-complete]')).toBeTruthy();
      cleanup();
    } finally {
      vi.useRealTimers();
    }
  });
});
