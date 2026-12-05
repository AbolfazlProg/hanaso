#!/usr/bin/env node
/* KANA-SRS E2E: draw the three reference strokes of あ on the live writing
 * canvas through CDP-style pointer events dispatched into the real DOM. */
const { execSync } = require('node:child_process');
const fs = require('node:fs');

const strokes = JSON.parse(fs.readFileSync('/tmp/strokes.json', 'utf8'));

function ab(args) {
  const out = execSync(`agent-browser ${args}`, { encoding: 'utf8', timeout: 120000 });
  return out.trim();
}

function dispatchFor(stroke, idx) {
  const pts = stroke.map((p) => `${p[0]},${p[1]}`).join('],[ );
  // build a JS snippet that synthesizes the pointer path for this stroke
  const js = `
  (async () => {
    const svg = Array.from(document.querySelectorAll('svg')).find(s => (s.getAttribute('aria-label')||'').indexOf('محل نوشتن') >= 0);
    if (!svg) return 'nosvg';
    const pts = [[${stroke.map((p) => `[${p[0]},${p[1]}]`).join(',')}]];
    const seq = pts[0];
    const fire = (type, x, y) => svg.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, pointerId: 1, pointerType: 'pen', clientX: x, clientY: y, isPrimary: true,
    }));
    fire('pointerdown', seq[0][0], seq[0][1]);
    for (const [x, y] of seq) {
      fire('pointermove', x, y);
      await new Promise(r => setTimeout(r, 8));
    }
    fire('pointerup', seq[seq.length-1][0], seq[seq.length-1][1]);
    return 'stroke${idx + 1}-done';
  })()`;
  return js;
}

(async () => {
  for (let i = 0; i < strokes.length; i++) {
    const js = dispatchFor(strokes[i], i);
    // agent-browser eval needs a plain expression — wrap in an IIFE string
    const quoted = JSON.stringify(js).slice(1, -1);
    const res = ab(`eval ${JSON.stringify(quoted)}`);
    console.log(`stroke ${i + 1}:`, res.slice(-80));
    // read progress
    const prog = ab(`eval "document.body.innerText.includes('ضربهٔ ' + ${i + 2} + ' از 3') || document.body.innerText.includes('مرحله') ? 'progress-ok' : 'checking'"`);
    console.log('after:', prog.slice(-60));
  }
})();
