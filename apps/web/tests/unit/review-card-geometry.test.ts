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
  it('§1 — the tokens exist with the VERTICAL ladder (Issue #264: w = h×0.72, h = real remaining space)', () => {
    const tokens = read('styles/tokens.css');
    // base measures — a vertical card whose height is the real free viewport
    expect(tokens).toContain('clamp(18rem, 100dvh * 0.72 - 6.5rem, 26rem)');
    expect(tokens).toContain('clamp(21rem, 100dvh - 13rem, 36rem)');
    // the sm/md ladder keeps the 0.72 ratio and the dvh-derived height
    expect(tokens).toMatch(/@media \(min-width: 40rem\)\s*\{\s*:root\s*\{\s*--review-card-w: clamp\(20rem,/);
    expect(tokens).toMatch(
      /@media \(min-width: 40rem\)[\s\S]*?--review-card-w: clamp\(20rem[^;]*;\s*--review-card-h: clamp\(24rem,/s,
    );
    expect(tokens).toMatch(
      /@media \(min-width: 48rem\)[\s\S]*?--review-card-w: clamp\(21.5rem, calc\(100dvh - 11rem\) \* 0.72, 32rem\);\s*--review-card-h: clamp\(26rem,/s,
    );
  });

  it('§2 — the shell consumes ONLY the tokens (or the measured height); no per-surface sizing survives', () => {
    const engine = read('components/review-card/card-engine.tsx');
    // CARD-LAYOUT: the width derives from the SAME live measured height
    // (w = h × 0.72) so the card grows in both dimensions; the token stays
    // the fallback before the first measurement. Height stays the one token.
    expect(engine).toContain("width: cardW != null ? `min(${cardW}px, 100%)` : 'min(var(--review-card-w), 100%)'");
    expect(engine).toContain("height: 'var(--review-card-h)'");
    expect(engine).toContain(
      "const ratio = typeof window !== 'undefined' && window.innerHeight <= 560 ? 1 : 0.72",
    );
    expect(engine).toContain('const cardW = measuredCardH != null ? Math.round(measuredCardH * ratio) : null');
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
