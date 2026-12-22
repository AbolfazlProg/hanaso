/**
 * HANASO — the pre-paint appearance script (Phase-3 CP-3).
 *
 * Applied in the root <head> BEFORE hydration: the data attributes land with
 * the first paint, so a dark-mode learner never sees a light flash. It reads
 * the SAME localStorage keys `lib/appearance/client.ts` writes.
 */
const SCRIPT = `(function(){try{var d=document.documentElement;function r(k,f){var v=localStorage.getItem(k);return v||f}var t=r('hanaso.theme.v1','system');var s=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)').matches:false;d.dataset.theme=(t==='dark'||(t==='system'&&s))?'dark':'light';d.dataset.fontScale=r('hanaso.fontScale.v1','md');d.dataset.reducedMotion=r('hanaso.reducedMotion.v1','system')}catch(e){}})();`;

export function AppearanceScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
