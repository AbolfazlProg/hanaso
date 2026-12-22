/**
 * FINAL-UX CP-1 — the dark palette's contrast contract (CI-enforced).
 *
 * The palette lives in ONE file (src/styles/appearance.css). This test parses
 * its token values and computes the REAL WCAG ratios for the pairs the dark
 * theme renders — text ≥ 4.5:1, shapes/markers ≥ 3:1 (1.4.11). A regression
 * in the tokens fails the build here BEFORE any user sees it.
 */
import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

const CSS = readFileSync('src/styles/appearance.css', 'utf8');

const DARK_CARD = '#17212c';
const DARK_PAPER = '#0f151d';
const CREAM = '#faf7ef';

function hexToRgb(value: string): [number, number, number] {
  const raw = value.trim().replace('#', '');
  return [
    Number.parseInt(raw.slice(0, 2), 16),
    Number.parseInt(raw.slice(2, 4), 16),
    Number.parseInt(raw.slice(4, 6), 16),
  ];
}

function luminance(value: string): number {
  const [r, g, b] = hexToRgb(value).map((c) => {
    const channel = c / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function token(name: string): string {
  const block = CSS.match(/html\[data-theme='dark'\]\s*\{[\s\S]*?\n\}/)?.[0] ?? '';
  const found = block.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
  expect(found, `token ${name} must exist in the dark block`).toBeTruthy();
  return found!;
}

function pinnedFill(name: string): string {
  const found = CSS.match(
    new RegExp(`html\\[data-theme='dark'\\] \\.bg-${name} \\{\\s*background-color:\\s*(#[0-9a-fA-F]{6})`),
  )?.[1];
  expect(found, `the solid .bg-${name} pin must exist`).toBeTruthy();
  return found!;
}

function textTint(selector: string): string {
  const found = CSS.match(
    new RegExp(
      `html\\[data-theme='dark'\\] ${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:,[^{}]*?)?\\s*\\{\\s*color:\\s*(#[0-9a-fA-F]{6})`,
    ),
  )?.[1];
  expect(found, `the ${selector} dark text override must exist`).toBeTruthy();
  return found!;
}

describe('the dark palette contract (WCAG 2.1)', () => {
  it('body and secondary text stay readable', () => {
    expect(contrast(token('--color-ink'), DARK_CARD)).toBeGreaterThanOrEqual(7);
    expect(contrast(token('--color-ink-soft'), DARK_CARD)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token('--color-ink-faint'), DARK_CARD)).toBeGreaterThanOrEqual(4.5);
  });

  it('selected chips: text on wash + the wash is actually visible', () => {
    expect(contrast(textTint('.text-indigo'), token('--color-indigo-wash'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token('--color-indigo-wash'), DARK_CARD)).toBeGreaterThanOrEqual(1.45);
  });

  it('primary buttons: cream text on the fill + a fill SHAPE the eye can find', () => {
    expect(contrast(CREAM, token('--color-indigo'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token('--color-indigo'), DARK_CARD)).toBeGreaterThanOrEqual(3);
    expect(contrast(token('--color-indigo'), DARK_PAPER)).toBeGreaterThanOrEqual(3);
  });

  it('the journey markers are distinguishable shapes (1.4.11)', () => {
    expect(contrast(token('--color-success'), DARK_CARD)).toBeGreaterThanOrEqual(3); // the done ring
    expect(contrast(pinnedFill('success'), DARK_CARD)).toBeGreaterThanOrEqual(3); // the done dot
    expect(contrast(CREAM, pinnedFill('success'))).toBeGreaterThanOrEqual(3); // the check icon
    expect(contrast(pinnedFill('error'), DARK_CARD)).toBeGreaterThanOrEqual(3); // the record stop
    expect(contrast(CREAM, pinnedFill('error'))).toBeGreaterThanOrEqual(4.5);
  });

  it('status text + focus rings remain readable', () => {
    expect(contrast(token('--color-success'), DARK_CARD)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token('--color-error'), DARK_CARD)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token('--color-warning'), DARK_CARD)).toBeGreaterThanOrEqual(4.5);
    expect(contrast('#9cc0dc', DARK_CARD)).toBeGreaterThanOrEqual(3); // the focus ring
  });

  it('the shared scrollbar stays visible in dark (FINAL-UX CP-8)', () => {
    const scrollbar = readFileSync('src/styles/scrollbar.css', 'utf8');
    const darkThumb = scrollbar.match(/html\[data-theme='dark'\][\s\S]*?--scrollbar-thumb: (#[0-9a-fA-F]{6})/)?.[1];
    expect(darkThumb).toBeTruthy();
    expect(contrast(darkThumb!, DARK_CARD)).toBeGreaterThanOrEqual(3);
    expect(scrollbar).toContain('scrollbar-width: thin');
    expect(scrollbar).toContain('scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track)');
    expect(scrollbar).toContain('::-webkit-scrollbar-thumb:hover');
  });

  it('the disabled law exists (a disabled control never reads as enabled)', () => {
    expect(CSS).toContain("html[data-theme='dark'] button:disabled");
    expect(CSS).toContain("html[data-theme='dark'] [aria-disabled='true']");
    expect(CSS).toMatch(/filter:\s*saturate\(0\.35\)/);
  });
});
