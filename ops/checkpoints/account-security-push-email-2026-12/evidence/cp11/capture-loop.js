#!/usr/bin/env node
/**
 * CP11 — capture THE ASCENDING H brand loop (frame-exact, no wall clock):
 *  - a real Chromium steps window.__render(t) at 30fps, t = 0..4.5s
 *    (135 deterministic frames of the SHIPPED OG composition, animated);
 *  - ffmpeg assembles:
 *    1. og-animated.mp4   (h264 yuv420p, no audio, faststart — the Telegram
 *       animated-preview carrier via og:video; budget ≤ 1.5MB)
 *    2. og-animated.gif  (480px wide, 12fps — the dedicated GIF: animated on
 *       X via twitter:image, plays anywhere GIFs play)
 *    3. og-animated-frame.png (the 1200×630 composed end state — the NEW
 *       og:image URL: static fallback + Telegram cache-bust)
 */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const DIR = '/home/z/my-project/scripts/cp11';
const FRAMES = `${DIR}/frames`;
const OUT = '/home/z/my-project/hanaso-repo/apps/web/public/brand';

const FPS = 30;
const DURATION = 5.0; // 4.75s last animation end + the hold
const COUNT = Math.round(DURATION * FPS);

(async () => {
  fs.rmSync(FRAMES, { recursive: true, force: true });
  fs.mkdirSync(FRAMES, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto(`file://${DIR}/brand-loop.html`);
  await page.waitForTimeout(600); // the Vazirmatn woff2 settle
  await page.evaluate(() => document.fonts.ready);

  for (let i = 0; i < COUNT; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.__render(tt), t);
    await page.screenshot({ path: `${FRAMES}/f-${String(i).padStart(4, '0')}.png` });
  }
  await browser.close();
  console.log(`captured ${COUNT} frames @ ${FPS}fps`);

  // 1. the MP4 (the Telegram og:video carrier)
  execFileSync('ffmpeg', [
    '-y', '-framerate', String(FPS), '-i', `${FRAMES}/f-%04d.png`,
    '-t', String(DURATION),
    '-an',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-profile:v', 'main', '-level', '4.0',
    '-movflags', '+faststart',
    '-crf', '26', '-preset', 'slow',
    `${OUT}/og-animated.mp4`,
  ], { stdio: 'inherit' });

  // 2. the dedicated GIF (480px, 12fps — sampled from the same 30fps master)
  execFileSync('ffmpeg', [
    '-y', '-framerate', String(FPS), '-i', `${FRAMES}/f-%04d.png`,
    '-t', String(DURATION),
    '-vf', 'fps=12,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer:bayer_scale=4',
    `${OUT}/og-animated.gif`,
  ], { stdio: 'inherit' });

  // 3. the composed static frame (the new og:image)
  fs.copyFileSync(`${FRAMES}/f-${String(COUNT - 1).padStart(4, '0')}.png`, `${OUT}/og-animated-frame.png`);

  for (const f of ['og-animated.mp4', 'og-animated.gif', 'og-animated-frame.png']) {
    const s = fs.statSync(path.join(OUT, f));
    console.log(`${f}: ${(s.size / 1024).toFixed(0)} KB`);
  }
})();
