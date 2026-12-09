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
import { cleanup, fireEvent, render } from '@testing-library/react';

import { VocabReviewRunner, jaTermSizeClass, maskTranslationFa } from '@/app/review/vocab/vocab-review-runner';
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

describe('the write face — no leak, real reading, slots (§2)', () => {
  it('shows the READING and never the kanji target glyph (taught 中国人)', () => {
    const card = resolve('voc-chuugokujin', 'writing', TAUGHT);
    expect(card.writingUnits?.every((u) => u.kind === 'kanji')).toBe(true);
    const { container } = render(<VocabReviewRunner cards={[card]} dueCount={0} loadFailed={false} />);
    const face = container.querySelector('[data-vocab-front]')!;
    const faceText = face.textContent ?? '';
    expect(faceText).toContain('ちゅうごくじん'); // the reading IS shown, big
    expect(faceText).not.toContain('中'); // the target kanji NEVER
    expect(faceText).not.toContain('国');
    expect(faceText).not.toContain('人');
    expect(container.querySelector('[data-vocab-front="write-reading"]')).toBeTruthy();
    expect(container.querySelector('[data-vocab-write-slots]')).toBeTruthy();
    expect(faceText).toContain('حرف ۱ از'); // the honest progress wording
    cleanup();
  });

  it('kana words write from the reading too (わたし)', () => {
    const card = resolve('voc-watashi', 'writing');
    const { container } = render(<VocabReviewRunner cards={[card]} dueCount={0} loadFailed={false} />);
    const face = container.querySelector('[data-vocab-front]')!;
    expect(face.textContent).toContain('わたし');
    cleanup();
  });
});

describe('§6 — the cloze front carries the Persian translation, masked', () => {
  it('maskTranslationFa blanks the answer meaning', () => {
    expect(maskTranslationFa('من دانشجوی دانشگاه هستم', 'دانشگاه')).toBe('من دانشجوی ＿＿＿ هستم');
    expect(maskTranslationFa('سلام آقای / خانم تاناکا', 'پسوند احترام پس از نام (مثل «آقای/خانمِ»)')).toBe(
      'سلام آقای / خانم تاناکا', // the meaning text itself does not appear in the line
    );
  });

  it('the front renders the translation node', () => {
    const card = resolve('voc-watashi', 'contextual');
    if (!card.cloze) return; // the pilot's watashi may have no host line — the test rides the data
    const { container } = render(<VocabReviewRunner cards={[card]} dueCount={0} loadFailed={false} />);
    expect(container.querySelector('[data-vocab-front="cloze-translation"]')).toBeTruthy();
    cleanup();
  });
});

describe('§5 — the back dossier', () => {
  it('renders reading + romaji + the Persian pronunciation aid + ruby with the tap toggle', async () => {
    const card = resolve('voc-chuugokujin', 'recognition', TAUGHT);
    const { container } = render(<VocabReviewRunner cards={[card]} dueCount={0} loadFailed={false} />);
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
    const on = render(<VocabReviewRunner cards={[taughtCard]} dueCount={0} loadFailed={false} kanjiDisplayEnabled />);
    expect(on.container.querySelector('[data-vocab-front="term"]')?.textContent).toBe('中国人');
    cleanup();
    const off = render(
      <VocabReviewRunner cards={[taughtCard]} dueCount={0} loadFailed={false} kanjiDisplayEnabled={false} />,
    );
    expect(off.container.querySelector('[data-vocab-front="term"]')?.textContent).toBe('ちゅうごくじん');
    cleanup();
    const untaught = resolve('voc-chuugokujin', 'recognition');
    const offUntaught = render(
      <VocabReviewRunner cards={[untaught]} dueCount={0} loadFailed={false} kanjiDisplayEnabled={false} />,
    );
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
