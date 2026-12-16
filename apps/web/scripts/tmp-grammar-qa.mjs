/* GRAMMAR-REVIEW CP-2 QA — the three-face grammar review in a real browser:
 * (1) /review/grammar serves the grammar cards — face A (recall) first:
 *     the Persian concept cue on the front, NO pattern leak;
 * (2) the back is THE shared dossier — the pattern answer + concept/usage/
 *     structure/elements/examples sections;
 * (3) a Good rating advances to the next card (the FSRS write);
 * (4) SKIP — the card returns at the END of the same session with the SAME
 *     face (skip writes nothing);
 * (5) /review/all — the ONE mixed queue: rating through it serves the
 *     grammar card with the گرامر badge;
 * (6) the hub shows the Grammar door;
 * (7) the FSRS due gate owns WHEN: ~10 min after the first Good, the card
 *     returns and the rotation serves face B (translation) — the Persian
 *     sentence on the front, the Japanese answer + alternatives on the back.
 */
import { createRequire } from 'node:module';
const require = createRequire('/home/z/my-project/');
const { chromium } = require('/home/z/.npm-global/lib/node_modules/playwright');
import { readFileSync } from 'node:fs';

const BASE = 'http://localhost:3100';
const OUT = '/home/z/my-project/download/qa';
const savedCookies = JSON.parse(readFileSync('/tmp/qa-grammar-cookie.txt', 'utf8'));
const cookies = savedCookies.map((c) => ({
  name: c.name,
  value: c.value,
  domain: 'localhost',
  path: c.path ?? '/',
  secure: c.name === 'hanaso_preview',
  httpOnly: !!c.httpOnly,
  sameSite: 'Lax',
}));

const results = [];
const check = (step, ok, detail = '') => {
  results.push({ step, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${step}${detail ? ` — ${detail}` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addCookies(cookies);
const page = await ctx.newPage();

const stateOf = () =>
  page.evaluate(() => ({
    front: document.querySelector('[data-grammar-front]')?.getAttribute('data-grammar-front') ?? null,
    frontText:
      document.querySelector('[data-grammar-front]')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 90) ?? null,
    hasPatternOnFront: (document.querySelector('[data-grammar-front]')?.textContent ?? '').includes('です'),
    runner: !!document.querySelector('[data-grammar-runner]'),
    counter:
      document.querySelector('[data-session-header]')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 24) ?? null,
    queueLen: document.querySelector('[data-all-runner]')?.getAttribute('data-all-queue-length') ?? null,
  }));

const gotoGrammar = async () => {
  await page.goto(`${BASE}/review/grammar`, { waitUntil: 'domcontentloaded', timeout: 90_000 });
  await page.waitForSelector('[data-all-runner]', { timeout: 60_000 });
  await sleep(1800);
};

const rate = async (rating) => {
  await page
    .locator('[data-anki-buttons] button[data-rating="' + rating + '"]')
    .first()
    .click();
  await sleep(1300);
};
const flip = async () => {
  await page.locator('[data-reveal-button]').first().click();
  await sleep(800);
};

/* (1) the grammar filter view — face A first, the queue length */
await gotoGrammar();
let s = await stateOf();
check('1) /review/grammar renders the grammar runner (face A recall)', s.front === 'recall', String(s.front));
check('1) the queue is the GRAMMAR cards (5 clusters)', s.queueLen === '5', `queueLen=${s.queueLen}`);
check(
  '1) the recall front is the Persian cue (no pattern leak)',
  !!s.frontText && !s.hasPatternOnFront,
  (s.frontText ?? '').slice(0, 50),
);
check('1) the counter reads «کارت ۱ از ۵»', (s.counter ?? '').includes('۱ از ۵'), s.counter);
await page.screenshot({ path: `${OUT}/grammar-faceA-front.png` });

/* (2) flip → the shared dossier back */
await flip();
const back = await page.evaluate(() => ({
  answer: document.querySelector('[data-grammar-back-answer]')?.getAttribute('data-grammar-back-answer'),
  pattern: document.querySelector('[data-grammar-pattern]')?.textContent?.trim() ?? null,
  hasRef: !!document.querySelector('[data-grammar-back-reference]'),
  sections: [...document.querySelectorAll('[data-grammar-back-detail]')].map((n) =>
    n.getAttribute('data-grammar-back-detail'),
  ),
}));
check('2) the back highlights the PATTERN as the recall answer', back.answer === 'pattern', back.answer);
check('2) the pattern is the big answer (AはBです)', back.pattern === 'AはBです', back.pattern);
check(
  '2) the shared dossier reference renders all sections',
  back.sections.join('|') === 'مفهوم|کاربرد|ساختار الگو|عناصر کلیدی|مثال‌ها',
  back.sections.join('|'),
);
await page.screenshot({ path: `${OUT}/grammar-faceA-back.png` });

/* (3) SKIP the first card — it must return at the END with the SAME face */
const skippedText = s.frontText;
// swipe-skip: drag the CARD from its left edge (the established gesture)
const stageBox = await page.locator('[data-all-swap-stage]').first().boundingBox();
if (stageBox) {
  await page.mouse.move(stageBox.x + 14, stageBox.y + stageBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(stageBox.x + 220, stageBox.y + stageBox.height / 2, { steps: 16 });
  await page.mouse.up();
  await sleep(1700);
}
let after = await stateOf();
check('3) the swipe-skip served the next card', after.counter !== null && after.counter !== s.counter, after.counter);
await page.screenshot({ path: `${OUT}/grammar-skip-toast.png` });
// rate the remaining cards Good — the skipped one returns LAST
const order = [];
for (let i = 0; i < 6; i += 1) {
  const cur = await stateOf();
  if (!cur.runner) break; // done screen
  order.push(cur.front);
  await flip().catch(() => undefined);
  await rate('good').catch(() => undefined);
}
const returned = await stateOf();
check(
  '3) the skipped card returned in the SAME session (not dropped)',
  returned.runner,
  `counter=${returned.counter} queue=${returned.queueLen}`,
);
const sameFace =
  returned.front === 'recall' && (returned.frontText ?? '').slice(0, 40) === (skippedText ?? '').slice(0, 40);
check(
  '3) the returned card is the SAME card with the SAME face A',
  sameFace,
  `front=${returned.front} text=${(returned.frontText ?? '').slice(0, 30)}`,
);
// rate it too — the session ends
await flip().catch(() => undefined);
await rate('good').catch(() => undefined);

/* (4) /review/all — the ONE mixed queue: walk it until the grammar card */
await page.goto(`${BASE}/review/all`, { waitUntil: 'domcontentloaded', timeout: 90_000 });
await page.waitForSelector('[data-all-runner]', { timeout: 60_000 });
await sleep(1800);
let foundGrammar = false;
let badgeSeen = '';
for (let i = 0; i < 26; i += 1) {
  const st = await page.evaluate(() => ({
    grammar: !!document.querySelector('[data-grammar-runner]'),
    badge: document.querySelector('[data-session-header]')?.textContent ?? '',
    runner: !!document.querySelector('[data-all-runner]'),
  }));
  if (st.grammar) {
    foundGrammar = true;
    badgeSeen = st.badge.replace(/\s+/g, ' ').trim().slice(0, 30);
    break;
  }
  if (!st.runner) break; // done
  await page
    .locator('[data-reveal-button]')
    .first()
    .click()
    .catch(() => undefined);
  await sleep(500);
  await page
    .locator('[data-anki-buttons] button[data-rating="good"]')
    .first()
    .click()
    .catch(() => undefined);
  await sleep(1200);
}
check('4) /review/all (the SAME engine) serves the grammar card in the mixed queue', foundGrammar, badgeSeen);
await page.screenshot({ path: `${OUT}/grammar-in-all.png` });

/* (5) the hub door */
await page.goto(`${BASE}/review`, { waitUntil: 'domcontentloaded', timeout: 90_000 });
await sleep(2000);
const hub = await page.evaluate(() => ({
  grammarDoor: [...document.querySelectorAll('a')].some((n) => (n.getAttribute('href') ?? '') === '/review/grammar'),
  grammarCount: (document.body.innerText.match(/مرور گرامر[^\n]*\n?[^\n]*/g) ?? [''])[0].slice(0, 60),
}));
check('5) the hub shows the Grammar door', hub.grammarDoor, hub.grammarCount);
await page.screenshot({ path: `${OUT}/grammar-hub.png` });

/* (6) the FSRS due gate owns WHEN — the first-rated grammar returns ~10 min
 *     after its Good rating and the rotation serves face B (translation). */
console.log('   waiting ~10.5 min for the FSRS learning step (face B rotation)…');
await sleep(640_000);
await gotoGrammar();
const rot = await stateOf();
check(
  '6) after the learning step, the rotation serves face B (translation) or the next uncovered face',
  rot.front === 'translation' || rot.front === 'fill-blank',
  `front=${rot.front} counter=${rot.counter}`,
);
if (rot.front === 'translation') {
  check(
    '6) the translation front is the Persian sentence (no Japanese answer leak)',
    !!rot.frontText && !/[぀-ヿ㐀-䶿]/.test(rot.frontText),
    rot.frontText,
  );
  await page.screenshot({ path: `${OUT}/grammar-faceB-translation.png` });
  await flip();
  const tb = await page.evaluate(() => ({
    answer: document.querySelector('[data-grammar-back-answer]')?.getAttribute('data-grammar-back-answer'),
    hasAlts: (document.querySelector('[data-grammar-back-dossier]')?.textContent ?? '').includes('پاسخ‌های معتبر دیگر'),
    ja: document.querySelector('[data-grammar-back-answer]')?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 40),
  }));
  check(
    '6) the translation back shows the Japanese answer + alternatives',
    tb.answer === 'translation' && tb.hasAlts,
    JSON.stringify(tb).slice(0, 80),
  );
  await page.screenshot({ path: `${OUT}/grammar-faceB-back.png` });
}

/* summary */
const fails = results.filter((r) => !r.ok);
console.log(`\nQA SUMMARY: ${results.length - fails.length}/${results.length} passed`);
fsSummary();
function fsSummary() {
  /* noop kept for readability */
}
await browser.close();
process.exit(fails.length > 0 ? 1 : 0);
