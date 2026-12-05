#!/usr/bin/env node
/* KANA-SRS E2E — draw the reference strokes of あ on the live writing canvas
 * by dispatching real PointerEvents into the DOM. The eval payload is
 * SINGLE-LINE (the agent-browser CLI breaks on multi-line input). */
const { execSync } = require('node:child_process');
const fs = require('node:fs');

const strokes = JSON.parse(fs.readFileSync('/tmp/strokes.json', 'utf8'));

function abEval(body) {
  const wrapped = `(async () => { ${body} })()`;
  try {
    const out = execSync(`agent-browser eval ${JSON.stringify(wrapped)}`, { encoding: 'utf8', timeout: 180000 });
    return out.trim();
  } catch (e) {
    return 'ERR ' + (e.stderr || e.message || '').slice(0, 160);
  }
}

const FIND = "const svg = Array.from(document.querySelectorAll('svg[aria-label]')).find(s => (s.getAttribute('viewBox')||'').includes('0 0 1024'));";

(async () => {
  console.log('canvas:', abEval(`${FIND} return svg ? 'found' : 'missing';`).slice(-40));
  for (let i = 0; i < strokes.length; i++) {
    const seq = JSON.stringify(strokes[i]);
    const body = `${FIND} if (!svg) return 'nosvg'; const fire = (type, x, y) => svg.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'pen', clientX: x, clientY: y, isPrimary: true })); const seq = ${seq}; fire('pointerdown', seq[0][0], seq[0][1]); for (const [x, y] of seq) { fire('pointermove', x, y); await new Promise(r => setTimeout(r, 8)); } fire('pointerup', seq[seq.length - 1][0], seq[seq.length - 1][1]); return 'stroke${i + 1}-ok';`;
    const res = abEval(body);
    console.log('stroke ' + (i + 1) + ':', res.slice(-60));
    await new Promise((r) => setTimeout(r, 800));
    // structural progress: read the two numeric badges next to the canvas
    const prog = abEval(`const t = document.body.innerText; const m = t.match(/\\u0636\\u0631\\u0628\\u0647\\u0654 (\\d+) \\u0627\\u0632 (\\d+)/); return m ? m[1] + '/' + m[2] : 'noprogress';`);
    console.log('  progress:', prog.slice(-30));
  }
})();
