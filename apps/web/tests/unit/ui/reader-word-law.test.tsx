/**
 * READER WORD LAW (pre-release audit 2026-12-19) — the reading-sheet surfaces
 * (RealWorldBoard + WordWall, the de-facto Reader) render their Japanese words
 * through the ONE shared word renderer:
 *   - a kana-only word renders as-is with data-word-form="kana" (the single
 *     legal form — the law's !hasKanji branch);
 *   - the board word runs through WordFormText INSIDE the reveal button with
 *     NO nested interactive control (the old SmartJaText inspect-trigger
 *     inside the button is gone);
 *   - the wall words render through the same shared renderer.
 */
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';

import { getChapter } from '@/modules/curriculum/content';
import { RealWorldBoard, WordWall } from '@/components/curriculum/realworld-board';
import type { ClientTeachingBlock } from '@/modules/curriculum/client-transport';

const chapter = getChapter('kana-foundation-01')!;
const boardBlock = chapter.stations
  .find((s) => s.slug === 'stn-kana-17-hira-reading')!
  .blocks.find((b) => b.kind === 'realworld-board') as Extract<ClientTeachingBlock, { kind: 'realworld-board' }>;
const wallBlock = chapter.stations
  .find((s) => s.slug === 'stn-kana-17-hira-reading')!
  .blocks.find((b) => b.kind === 'word-wall') as Extract<ClientTeachingBlock, { kind: 'word-wall' }>;

describe('the Reader surfaces follow the ONE shared word law', () => {
  it('the board words render through WordFormText (kana words: the single legal form)', () => {
    const html = renderToString(<RealWorldBoard block={boardBlock} audioByWord={{}} />);
    expect(html).toContain('data-board-word');
    expect(html).toContain('data-word-surface="board-word"');
    /* the station's words are kana-only (わたし、ねこ…) → the law's kana
     * branch — one legal form, no ruby to hang, no toggle needed. */
    expect(html).toContain('data-word-form="kana"');
  });

  it('the board word runs through the shared renderer with NO nested interactive control', () => {
    const html = renderToString(<RealWorldBoard block={boardBlock} audioByWord={{}} />);
    /* WordFormText's kana branch is a plain span — never a control inside
     * the reveal button (the old nested-inspect hazard is gone). Scope to
     * ONE word's button (up to its own closing tag, before the next item). */
    const word = (html.split('data-board-word')[1] ?? '').split('</button>')[0] ?? '';
    expect(word).not.toContain('role="button"');
    expect(word).not.toContain('<button');
    expect(word).toContain('data-word-form="kana"');
  });

  it('the wall words render through the same shared renderer', () => {
    const html = renderToString(<WordWall block={wallBlock} audioByWord={{}} />);
    expect(html).toContain('data-wall-word');
    expect(html).toContain('data-word-surface="wall-word"');
    expect(html).toContain('data-word-form="kana"');
  });
});
