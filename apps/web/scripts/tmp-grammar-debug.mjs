/* debug — dump what /review/grammar actually renders */
import { createRequire } from 'node:module';
const require = createRequire('/home/z/my-project/');
const { chromium } = require('/home/z/.npm-global/lib/node_modules/playwright');
import { readFileSync } from 'node:fs';

const savedCookies = JSON.parse(readFileSync('/tmp/qa-grammar-cookie.txt', 'utf8'));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addCookies(
  savedCookies.map((c) => ({
    name: c.name,
    value: c.value,
    domain: 'localhost',
    path: c.path ?? '/',
    secure: c.name === 'hanaso_preview',
    httpOnly: !!c.httpOnly,
    sameSite: 'Lax',
  })),
);
const page = await ctx.newPage();
page.on('console', (m) => {
  if (m.type() === 'error') console.log('CONSOLE ERR:', m.text().slice(0, 200));
});
page.on('pageerror', (e) => console.log('PAGE ERR:', String(e).slice(0, 300)));
await page.goto(process.env.QA_PATH ?? 'http://localhost:3100/review/grammar', {
  waitUntil: 'domcontentloaded',
  timeout: 90_000,
});
await page.waitForTimeout(6000);
const text = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 500));
console.log('PAGE TEXT:', text);
const attrs = await page.evaluate(() =>
  [...document.querySelectorAll('[data-all-runner],[data-grammar-runner],[role="status"]')].map((n) =>
    n.outerHTML.slice(0, 120),
  ),
);
console.log('RUNNER NODES:', JSON.stringify(attrs, null, 1).slice(0, 600));
await browser.close();
