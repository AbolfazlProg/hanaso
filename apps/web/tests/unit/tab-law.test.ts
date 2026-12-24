// @vitest-environment node
/**
 * CP-2 (UX/OFFLINE/PERF/REVIEW 2026-12-24) — THE TAB LAW.
 *
 * The owner's report: «وقتی بین بخش‌های مختلف جابه‌جا می‌شوم و کمی زمان
 * می‌گذرد، ظاهراً تب‌ها یا پنجره‌های اضافه باز می‌شوند» — every internal
 * navigation must stay in THE window the learner opened. The static laws:
 *   1. NO `window.open` anywhere in the app source;
 *   2. NO `target="_blank"` on a same-origin (internal) href — the ONE
 *      historical offender (the KanjiVG license link) is a normal link now;
 *      only genuinely EXTERNAL links may open a new tab (and today there
 *      are none in the product source);
 *   3. the service worker's `notificationclick` NEVER calls
 *      `client.navigate()` (the force-navigate that yanked an open lesson
 *      to /review) and only calls `openWindow` as the cold-start fallback
 *      (the handler's last statement — after the focus loop returns).
 * The DYNAMIC law (the real journey proof) lives in the E2E monitor
 * (scripts/cp2-tab-monitor.py): a full navigation walk with popup/page
 * listeners asserting ZERO extra targets ever appear.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(process.cwd(), 'src');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...walk(full));
    } else if (/\.(ts|tsx)$/.test(name)) {
      out.push(full);
    }
  }
  return out;
}

function appSources(): string[] {
  return walk(SRC);
}

describe('the TAB LAW (CP-2) — static half', () => {
  it('NO window.open anywhere in the app source', () => {
    for (const file of appSources()) {
      const text = readFileSync(file, 'utf-8');
      expect(text.includes('window.open('), `${file}: window.open is forbidden`).toBe(false);
    }
  });

  it('NO target="_blank" in the app source (there are no external links today; internal links stay in-window)', () => {
    for (const file of appSources()) {
      const text = readFileSync(file, 'utf-8');
      expect(text.includes('target="_blank"'), `${file}: target="_blank" is forbidden`).toBe(false);
      expect(text.includes("target='_blank'"), `${file}: target='_blank' is forbidden`).toBe(false);
    }
  });

  it('the service worker: notificationclick NEVER navigates a live client and openWindow is the cold-start fallback only', () => {
    const sw = readFileSync(join(process.cwd(), 'public/sw.js'), 'utf-8');
    const call = "addEventListener('notificationclick'";
    const start = sw.indexOf(call);
    expect(start).toBeGreaterThanOrEqual(0);
    /* comments are stripped so the law is checked on CODE, not on prose */
    const handler = sw
      .slice(start, sw.length)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    /* the force-navigate is gone from the handler */
    expect(handler.includes('client.navigate'), 'client.navigate must not appear in notificationclick').toBe(false);
    /* the focus loop precedes the openWindow fallback */
    expect(handler.indexOf('client.focus()')).toBeGreaterThanOrEqual(0);
    expect(handler.indexOf('openWindow')).toBeGreaterThan(handler.indexOf('client.focus()'));
    /* the law is documented where it is enforced (in the RAW handler text,
     * comments included — the comment strip above is for the code checks) */
    expect(sw.slice(start, sw.length)).toContain('THE TAB LAW');
  });

  it('the ONLY new-window path in the whole service worker is openWindow (cold start)', () => {
    const sw = readFileSync(join(process.cwd(), 'public/sw.js'), 'utf-8');
    const code = sw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    const opens = code.match(/openWindow/g) ?? [];
    expect(opens.length).toBe(1);
  });
});
