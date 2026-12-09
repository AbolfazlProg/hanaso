/**
 * REVIEW-STABILITY (owner mission 2026-12-09 §2) — the ONE card box.
 *
 * The mission: EVERY review card (kana + vocab, every facet, both faces)
 * renders inside the SAME content-independent box; a very short and a very
 * long card occupy identical measures; the frame and the rating row never
 * move; ONE scroll area inside the face; NO per-surface sizing. These tests
 * pin the CONTRACT structurally (CI-level, no browser needed — the live
 * browser proof ships as docs/missions/evidence/review-stability-card-dimensions.json):
 *  1. the two tokens exist with the kana-reference width ladder (26→28→32rem)
 *     and a FIXED height per breakpoint;
 *  2. the shell consumes ONLY the tokens — no per-surface max-w classes;
 *  3. the face row IS the box (gridTemplateRows 100%) and BOTH faces are the
 *     one scroll area (min-h-0 + overflow-y-auto, touch-pannable);
 *  4. both runners render through the SAME shell (structural identity — the
 *     divergence the #238 mission removed can never grow back silently).
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const WEB = path.join(process.cwd(), 'src');
const read = (rel: string) => readFileSync(path.join(WEB, rel), 'utf-8');

describe('review-card-geometry — the ONE card box', () => {
  it('§1 — the tokens exist with the kana-reference ladder (26rem → sm 28rem → md 32rem) + fixed heights', () => {
    const tokens = read('styles/tokens.css');
    // base measures
    expect(tokens).toContain('--review-card-w: 26rem;');
    expect(tokens).toContain('--review-card-h: clamp(16rem, 100dvh - 18.5rem, 23rem);');
    // the sm/md ladder — the width matches the shell's former max-w classes
    expect(tokens).toMatch(/@media \(min-width: 40rem\)\s*\{\s*:root\s*\{\s*--review-card-w: 28rem;/);
    expect(tokens).toMatch(
      /@media \(min-width: 40rem\)\s*\{\s*:root\s*\{\s*--review-card-w: 28rem;\s*--review-card-h: 28rem;/s,
    );
    expect(tokens).toMatch(
      /@media \(min-width: 48rem\)\s*\{\s*:root\s*\{\s*--review-card-w: 32rem;\s*--review-card-h: 31rem;/s,
    );
  });

  it('§2 — the shell consumes ONLY the tokens; no per-surface sizing survives', () => {
    const engine = read('components/review-card/card-engine.tsx');
    expect(engine).toContain("width: 'min(var(--review-card-w), 100%)'");
    expect(engine).toContain("height: 'var(--review-card-h)'");
    // the old content-independent-width classes are GONE (they were the drift
    // point between kana 26rem and any other surface's sizing)
    expect(engine).not.toContain('max-w-[26rem]');
    expect(engine).not.toContain('sm:max-w-md');
    expect(engine).not.toContain('md:max-w-lg');
  });

  it('§3 — the face row IS the box; both faces are the ONE scroll area (touch-pannable)', () => {
    const engine = read('components/review-card/card-engine.tsx');
    expect(engine).toContain("gridTemplateRows: '100%'");
    // front: centered when it fits, start-aligned when it overflows (safe);
    // both faces: min-h-0 + overflow-y-auto = the ONE scroll area
    expect(engine).toContain(
      'flex min-h-0 flex-col items-center justify-center-safe gap-3 overflow-y-auto px-5 py-4 text-center [touch-action:pan-y] sm:py-6',
    );
    expect(engine).toContain('flex min-h-0 flex-col gap-2 overflow-y-auto px-4 py-3 [touch-action:pan-y] sm:px-5');
    // native vertical touch scrolling stays available under the drag hand
    expect(engine).toContain('[touch-action:pan-y]');
  });

  it('§4 — BOTH runners render through the SAME shell with the SAME rating row (identity)', () => {
    const kana = read('app/review/kana/kana-review-runner.tsx');
    const vocab = read('app/review/vocab/vocab-review-runner.tsx');
    for (const [name, src] of [
      ['kana', kana],
      ['vocab', vocab],
    ] as const) {
      expect(src, name).toContain('ReviewCardShell');
      expect(src, name).toMatch(/<ReviewCardShell[\s\S]{0,400}surface="/);
      expect(src, name).toContain('RatingButtons'); // the rating row lives OUTSIDE the box
      expect(src, name).toContain('useCardEngine'); // the same motion engine
    }
  });
});
