/**
 * HANASO — the brand mark (PROD-REMAINING CP26 — the full redesign).
 *
 * THE ASCENDING H: the owner rejected the old hanko-seal + 話 glyph ("not
 * satisfied — do not tweak the old one"), so this is a fresh design chosen
 * from THREE genuinely different concepts (rendered at 512/128/48/32/16 and
 * reviewed — the comparison evidence lives in
 * ops/checkpoints/prod-remaining-fixes-2026-12/evidence/cp26/):
 *   A «مسیر» the dialogue path (open ring + switchback + dot) — richest
 *     meaning, but blurred into noise below 48px;
 *   B «دو کلام» the two turns (two speech turns + dot) — readable but the
 *     generic-chat cliché the owner explicitly forbade;
 *   C «هٔ رشد» THE ASCENDING H (winner) — the only mark legible at every
 *     size, chosen with two design-review passes (dot margins evened, the
 *     wordmark's optical weight matched, a dedicated pixel glyph for 16px).
 *
 * The mark's grammar (three strokes + one point, pure geometry):
 *   tall left stem    — the fluency the path rises toward;
 *   short right stem  — where the learner stands now (RTL: the rise reads
 *                       right-to-left, the Persian reading direction);
 *   crossbar          — the bridge: two parties, one conversation;
 *   vermilion point   — the word being exchanged, held in the H's window.
 * No Torii, no Fuji, no sun, no sakura, no seal, no kanji — the Japanese
 * spirit is the precision of the geometry itself.
 *
 * Self-contained vector — no font dependency, no network request. Colors
 * resolve to the Aizen design tokens when present (DD-084). The dedicated
 * small-size glyph (favicon-16/32) lives in /icons/logo-mark-small.svg —
 * pixel-aligned for 16px rasters.
 */
import type { SVGProps } from 'react';

/** The Ascending H — one solid geometry (same winding, plain shapes). */
const MARK_PATHS = (
  <>
    <rect x="104" y="104" width="60" height="304" rx="30" />
    <rect x="348" y="200" width="60" height="208" rx="30" />
    <rect x="104" y="268" width="304" height="60" rx="30" />
  </>
);

export interface HanasoMarkProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Decorative by default — the adjacent text carries the name (a11y). */
  'aria-hidden'?: boolean;
  /** The H color (default: the theme token --color-brand-mark — navy on
   * light, the mist tint on dark; CP6: never a dark mark on dark paper). */
  inkColor?: string;
  /** The vermilion point's color (default: the design token --color-shu). */
  pointColor?: string;
}

/**
 * The Ascending H. Size via className (e.g. `size-8`). The vermilion point
 * sits optically centered in the H's upper window (margins 52/48/40/40).
 */
export function HanasoMark({ className, inkColor, pointColor, ...rest }: HanasoMarkProps) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden className={className} role="presentation" {...rest}>
      <g fill={inkColor ?? 'var(--color-brand-mark, var(--color-indigo, #173049))'}>{MARK_PATHS}</g>
      <circle cx="258" cy="186" r="42" fill={pointColor ?? 'var(--color-brand-point, var(--color-shu, #c2401c))'} />
    </svg>
  );
}
