// @vitest-environment jsdom
/**
 * THE SHARED WORD RENDERER (pre-release fix 2026-12-19) — the restored
 * word-display law, pinned in the real DOM:
 *
 *  1. the KANA form while any required kanji is untaught (no kanji glyph
 *     anywhere in the display, no toggle — the reading IS the display);
 *  2. the KANJI form the day every required kanji is taught, with the
 *     furigana HIDDEN BY DEFAULT;
 *  3. ONE TAP on the word reveals the ruby; a second tap hides it again;
 *  4. the learner's kanji-display OFF choice forces the kana form;
 *  5. a pre-resolved wordForm (the server path — review cards, Library)
 *     renders through the SAME law as the client-side resolve.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';

import { WordFormText } from '@/components/patterns/word-form-text';
import { LearnerJaProvider } from '@/components/patterns/learner-ja-provider';
import { getLearnerJaView, getRubyTransportModel } from '@/modules/curriculum/knowledge/learner-ja-server';
import { resolveWordDisplayForm } from '@/modules/vocab-srs/word-form';

/* the provider fetches /api/curriculum/learner-ja once per session — the
 * mocked answer carries the REAL per-learner view for a learner who
 * completed stn-fm01-23-kanji (人 taught, with its じん reading exhibited
 * inside the completed anchor words). */
const TAUGHT_VIEW = getLearnerJaView(new Set(['stn-fm01-23-kanji']));
const MODEL = getRubyTransportModel();

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify({ ok: true, data: TAUGHT_VIEW }), { status: 200 })),
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  cleanup();
});

describe('WordFormText — the restored word-display law', () => {
  it('§1 — an untaught word renders on its FULL KANA form (no kanji, no ruby, no toggle)', () => {
    const { container } = render(<WordFormText term="中国人" readingKana="ちゅうごくじん" />);
    const el = container.querySelector('[data-word-form="kana"]')!;
    expect(el).toBeTruthy();
    expect(el.textContent).toBe('ちゅうごくじん');
    expect(container.querySelector('ruby')).toBeNull(); // nothing to reveal
    expect(container.querySelector('[data-word-ruby-toggle]')).toBeNull();
  });

  it('§2 — the day every kanji is taught, the KANJI form shows with the ruby HIDDEN by default', async () => {
    const { container } = render(
      <LearnerJaProvider model={MODEL}>
        <WordFormText term="イラン人" readingKana="イランじん" />
      </LearnerJaProvider>,
    );
    const btn = await waitFor(() => {
      const el = container.querySelector('[data-word-form="kanji-ruby-off"]');
      expect(el).toBeTruthy();
      return el as HTMLElement;
    });
    expect(btn.textContent).toBe('イラン人');
    expect(container.querySelector('rt')).toBeNull(); // HIDDEN by default
    expect(btn.getAttribute('aria-pressed')).toBe('false');
  });

  it('§3 — ONE TAP on the word reveals the ruby; a second tap hides it again', async () => {
    const { container } = render(
      <LearnerJaProvider model={MODEL}>
        <WordFormText term="イラン人" readingKana="イランじん" />
      </LearnerJaProvider>,
    );
    const btn = await waitFor(() => {
      const el = container.querySelector('[data-word-ruby-toggle]');
      expect(el).toBeTruthy();
      return el as HTMLButtonElement;
    });
    fireEvent.click(btn);
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelector('rt')?.textContent).toBe('じん'); // the ruby rides
    fireEvent.click(btn);
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect(container.querySelector('rt')).toBeNull(); // hidden again
  });

  it("§4 — the learner's kanji-display OFF choice forces the kana form", async () => {
    const { container } = render(
      <LearnerJaProvider model={MODEL}>
        <WordFormText term="イラン人" readingKana="イランじん" forceKana />
      </LearnerJaProvider>,
    );
    await waitFor(() => expect(container.querySelector('[data-word-form="kana"]')).toBeTruthy());
    expect(container.querySelector('[data-word-form="kana"]')?.textContent).toBe('イランじん');
    expect(container.querySelector('[data-word-ruby-toggle]')).toBeNull();
  });

  it('§5 — a pre-resolved wordForm (the server path) renders through the SAME law', () => {
    const kanaForm = resolveWordDisplayForm('中国人', 'ちゅうごくじん', undefined);
    const { container: kanaC } = render(<WordFormText wordForm={kanaForm} surface="library" />);
    expect(kanaC.querySelector('[data-word-form="kana"]')?.textContent).toBe('ちゅうごくじん');

    const kanjiForm = resolveWordDisplayForm(
      'イラン人',
      'イランじん',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      { get: (l: string) => (l === '人' ? { taught: true, readings: ['じん'] } : undefined) } as any,
    );
    const { container: kanjiC } = render(<WordFormText wordForm={kanjiForm} surface="library" />);
    expect(kanjiC.querySelector('[data-word-form="kanji-ruby-off"]')?.textContent).toBe('イラン人');
    expect(kanjiC.querySelector('rt')).toBeNull(); // hidden by default here too
  });
});
