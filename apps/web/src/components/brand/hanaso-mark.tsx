/**
 * HANASO — the brand mark (POST-RELEASE CP10 — the real custom logo).
 *
 * The mark: a vermilion hanko-style seal (sharp geometry, rx ~4%) carrying
 * 話 (hanasu — "to speak") in paper negative space, with a speech-bubble
 * tail. The seal is a real union of the stamp body and the tail: the tail
 * subpath is winding-matched to the seal so fill-rule nonzero keeps ONE
 * solid silhouette (an opposite winding would punch a hole exactly where
 * they overlap — the r1 seam bug, caught in review and fixed at the source).
 *
 * The name of the product IS the invitation: 話そう (hanasō) — "let's
 * speak". The glyph outline is extracted from the product's own JP-serif
 * brand font (Noto Serif JP 900) — the mark is pixel-identical everywhere:
 * header, favicon, PWA icon, email header (the outlined /brand assets).
 *
 * Self-contained vector — no font dependency, no network request (the
 * header must never wait for an image). Works on paper, indigo and dark
 * surfaces alike: vermilion + paper is contrast-safe on all three. Colors
 * resolve to the Aizen design tokens when present (DD-084).
 */
import type { SVGProps } from 'react';

/** The seal geometry + the speech tail — one solid union (same winding). */
const SEAL_D =
  'M 90 56 H 422 A 14 14 0 0 1 436 70 V 402 A 14 14 0 0 1 422 416 H 90 A 14 14 0 0 1 76 402 V 70 A 14 14 0 0 1 90 56 Z M 196 404 L 316 404 L 150 486 Z';

/** 話 — Noto Serif JP 900, outlined (source: /brand/logo-mark.svg). */
const HANASHI_D =
  'M429.0 -519.0H796.0L862.0 -615.0Q862.0 -615.0 874.0 -604.5Q886.0 -594.0 905.0 -577.0Q924.0 -560.0 944.0 -541.5Q964.0 -523.0 980.0 -507.0Q977.0 -491.0 952.0 -491.0H437.0ZM470.0 -306.0V-360.0L609.0 -306.0H832.0V-278.0H604.0V53.0Q604.0 59.0 587.0 69.0Q570.0 79.0 544.0 87.0Q518.0 95.0 489.0 95.0H470.0ZM779.0 -306.0H769.0L831.0 -373.0L958.0 -277.0Q954.0 -272.0 944.5 -266.0Q935.0 -260.0 920.0 -257.0V43.0Q920.0 47.0 900.5 56.5Q881.0 66.0 854.5 73.5Q828.0 81.0 803.0 81.0H779.0ZM550.0 -24.0H849.0V4.0H550.0ZM809.0 -858.0 949.0 -741.0Q941.0 -734.0 924.0 -732.5Q907.0 -731.0 881.0 -738.0Q828.0 -723.0 756.5 -710.5Q685.0 -698.0 606.5 -690.0Q528.0 -682.0 453.0 -680.0L450.0 -692.0Q515.0 -711.0 583.5 -739.5Q652.0 -768.0 711.5 -799.5Q771.0 -831.0 809.0 -858.0ZM619.0 -722.0 759.0 -772.0V-298.0Q758.0 -298.0 728.5 -298.0Q699.0 -298.0 645.0 -298.0H619.0ZM79.0 -778.0H250.0L307.0 -853.0Q307.0 -853.0 325.0 -839.0Q343.0 -825.0 368.0 -804.5Q393.0 -784.0 412.0 -766.0Q408.0 -750.0 385.0 -750.0H87.0ZM74.0 -520.0H254.0L310.0 -593.0Q310.0 -593.0 327.5 -579.0Q345.0 -565.0 369.0 -545.5Q393.0 -526.0 412.0 -508.0Q408.0 -492.0 385.0 -492.0H82.0ZM74.0 -389.0H254.0L310.0 -462.0Q310.0 -462.0 327.5 -448.0Q345.0 -434.0 369.0 -414.5Q393.0 -395.0 412.0 -377.0Q408.0 -361.0 385.0 -361.0H82.0ZM25.0 -651.0H308.0L365.0 -726.0Q365.0 -726.0 383.0 -712.0Q401.0 -698.0 426.0 -677.5Q451.0 -657.0 470.0 -639.0Q466.0 -623.0 443.0 -623.0H33.0ZM73.0 -266.0V-317.0L204.0 -266.0H336.0V-238.0H201.0V55.0Q201.0 61.0 185.0 70.5Q169.0 80.0 143.5 87.5Q118.0 95.0 91.0 95.0H73.0ZM272.0 -266.0H262.0L320.0 -328.0L438.0 -239.0Q434.0 -234.0 425.5 -228.5Q417.0 -223.0 403.0 -220.0V43.0Q403.0 47.0 385.0 56.0Q367.0 65.0 342.0 72.0Q317.0 79.0 295.0 79.0H272.0ZM137.0 -18.0H335.0V10.0H137.0Z';

export interface HanasoMarkProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Decorative by default — the adjacent text carries the name (a11y). */
  'aria-hidden'?: boolean;
  /**
   * The seal color (default: the design token --color-shu). Override for
   * the monochrome contexts (e.g. all-ink on print, all-paper on indigo).
   */
  sealColor?: string;
  /** The 話 negative-space color (default: the design token --color-paper). */
  glyphColor?: string;
}

/**
 * The seal mark. Size via className (e.g. `size-8`). The glyph transform
 * centers 話 optically at the seal's own center (256, 236).
 */
export function HanasoMark({
  className,
  sealColor,
  glyphColor,
  ...rest
}: HanasoMarkProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden
      className={className}
      role="presentation"
      {...rest}
    >
      <path d={SEAL_D} fill={sealColor ?? 'var(--color-shu, #c2401c)'} />
      <g transform="translate(113.93 343.86) scale(0.28272)">
        <path d={HANASHI_D} fill={glyphColor ?? 'var(--color-paper, #faf7ef)'} />
      </g>
    </svg>
  );
}
