/**
 * account-security-push-email CP6 — the theme-adaptive brand laws.
 *
 * The owner's ask: the logo must fit BOTH themes on every surface — the
 * dark mark never left unprotected on dark, consistent padding, maskable
 * PWA, favicon legibility. The measured audit (contrast ratios, band pins,
 * the maskable safe circle) lives in evidence/cp6/contrast-audit.json; these
 * laws pin the CODE so a regression fails the suite before it ships.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const TOKENS = readFileSync('src/styles/tokens.css', 'utf8');
const APPEARANCE = readFileSync('src/styles/appearance.css', 'utf8');
const GLOBALS = readFileSync('src/styles/globals.css', 'utf8');
const MARK = readFileSync('src/components/brand/hanaso-mark.tsx', 'utf8');
const AUTH_SHELL = readFileSync('src/components/auth/auth-shell.tsx', 'utf8');
const LAYOUT = readFileSync('src/app/layout.tsx', 'utf8');
const FAVICON = readFileSync('public/icons/favicon-adaptive.svg', 'utf8');
const MANIFEST = readFileSync('public/manifest.webmanifest', 'utf8');

describe('CP6 — the brand tokens re-ink for the dark theme', () => {
  it('the mark ink token: navy on light, the mist tint on dark (never dark-on-dark)', () => {
    expect(TOKENS).toContain('--color-brand-mark: #173049');
    expect(APPEARANCE).toContain('--color-brand-mark: #b9cbdc');
  });

  it('the point token: vermilion on light, the bright tint on dark', () => {
    expect(TOKENS).toContain('--color-brand-point: #c2401c');
    expect(APPEARANCE).toContain('--color-brand-point: #e06a45');
  });

  it('the mark component rides the brand tokens (with the old token as fallback)', () => {
    expect(MARK).toContain('var(--color-brand-mark, var(--color-indigo, #173049))');
    expect(MARK).toContain('var(--color-brand-point, var(--color-shu, #c2401c))');
  });
});

describe('CP6 — THE BAND LAW: the identity band is theme-independent art', () => {
  it('the band gradient + cream are PINNED (the dark palette never re-inks them)', () => {
    expect(GLOBALS).toContain('linear-gradient(160deg, #173049 0%, #12253a 100%)');
    expect(GLOBALS).toContain('color: #faf7ef;');
    /* the ::after band edge pinned too */
    expect(GLOBALS).toContain('linear-gradient(90deg, #c2401c 0 34%, #faf7ef 34% 100%)');
  });

  it('the text utilities inside the band stay cream/mist whatever the theme does', () => {
    expect(GLOBALS).toMatch(/\.band-indigo \.text-paper\s*{\s*color: #faf7ef;/);
    expect(GLOBALS).toMatch(/\.band-indigo \.text-indigo-mist\s*{\s*color: #c9d8e4;/);
  });

  it('the auth brand: the pinned cream mark + the BRIGHT dot on the band (3:1+)', () => {
    expect(AUTH_SHELL).toContain("inkColor={onIndigo ? '#faf7ef' : undefined}");
    expect(AUTH_SHELL).toContain("pointColor={onIndigo ? '#e06a45' : undefined}");
    /* the old token-flip bug is gone */
    expect(AUTH_SHELL).not.toContain("var(--color-paper, #faf7ef)");
  });
});

describe('CP6 — the adaptive favicon (the browser-theme surface)', () => {
  it('the SVG favicon carries BOTH inks via prefers-color-scheme', () => {
    expect(FAVICON).toContain('@media (prefers-color-scheme: dark)');
    expect(FAVICON).toContain('.glyph { fill: #faf7ef; }');
    expect(FAVICON).toContain('fill="#173049"');
    /* the dot brightens on dark strips */
    expect(FAVICON).toContain('.dot { fill: #e06a45; }');
  });

  it('the layout wires the SVG favicon after the PNG fallbacks', () => {
    expect(LAYOUT).toContain("url: '/icons/favicon-adaptive.svg', type: 'image/svg+xml'");
  });
});

describe('CP6 — the bounded-background surfaces (their own tiles)', () => {
  it('the PWA manifest: standalone + maskable + theme colors (the splash surfaces)', () => {
    expect(MANIFEST).toContain('"display": "standalone"');
    expect(MANIFEST).toContain('"purpose": "maskable"');
    expect(MANIFEST).toContain('"background_color": "#faf7ef"');
    expect(MANIFEST).toContain('"theme_color": "#173049"');
  });

  it('every brand raster exists (the surfaces the OS/clients render)', () => {
    for (const file of [
      'public/icons/favicon-16.png',
      'public/icons/favicon-32.png',
      'public/icons/apple-180.png',
      'public/icons/icon-192.png',
      'public/icons/icon-512.png',
      'public/icons/maskable-512.png',
      'public/icons/notify-192.png',
      'public/icons/badge-72.png',
      'public/brand/logo-email-560.png',
      'public/brand/og-1200x630.png',
    ]) {
      expect(readFileSync(file, 'utf8').length).toBeGreaterThan(100);
    }
  });
});
