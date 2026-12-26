/**
 * PHASE-3 CP-1 — the PWA install surface contract (structural).
 *
 * The manifest must be a real installable web app manifest (icons 192+512 +
 * maskable, standalone display, RTL fa, brand colors). The service worker
 * must cache the offline shell, keep `/api/*` network-only (a cached review
 * or session read would be a lie), and never auto-activate an update.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

interface Manifest {
  name: string;
  short_name: string;
  lang: string;
  dir: string;
  start_url: string;
  scope: string;
  display: string;
  theme_color: string;
  background_color: string;
  icons: Array<{ sizes: string; purpose?: string }>;
  shortcuts?: Array<{ url: string }>;
}

const manifest = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as Manifest;
const sw = readFileSync('public/sw.js', 'utf8');

describe('manifest — installable PWA', () => {
  it('declares the identity, direction, start url and standalone display', () => {
    expect(manifest.name).toContain('هاناسو');
    expect(manifest.short_name).toBe('هاناسو');
    expect(manifest.lang).toBe('fa');
    expect(manifest.dir).toBe('rtl');
    expect(manifest.start_url).toBe('/');
    expect(manifest.scope).toBe('/');
    expect(manifest.display).toBe('standalone');
  });

  it('carries the brand colors', () => {
    expect(manifest.theme_color).toBe('#173049');
    expect(manifest.background_color).toBe('#faf7ef');
  });

  it('has the required icons: 192, 512 and a maskable 512', () => {
    const icons = manifest.icons as Array<{ sizes: string; purpose?: string }>;
    expect(icons.some((i) => i.sizes === '192x192')).toBe(true);
    expect(icons.some((i) => i.sizes === '512x512' && (i.purpose ?? 'any') === 'any')).toBe(true);
    expect(icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable')).toBe(true);
  });

  it('exposes the review + learn shortcuts', () => {
    const shortcuts = (manifest.shortcuts ?? []).map((s: { url: string }) => s.url);
    expect(shortcuts).toContain('/review');
    expect(shortcuts).toContain('/learn');
  });
});

describe('service worker — offline shell, cache policy, safe update', () => {
  it('precaches the offline shell + manifest + icons', () => {
    expect(sw).toContain("const OFFLINE_URL = '/offline'");
    expect(sw).toContain("'/review/offline'");
    expect(sw).toContain('/manifest.webmanifest');
    expect(sw).toContain('/icons/icon-512.png');
    expect(sw).toContain('caches.open');
    expect(sw).toContain('cache.addAll(PRECACHE)');
  });

  it('OFFLINE-FIRST CP-1 (v6) → CP-2 (v7): the offline LESSON shell is precached and navigations match it ignoring ?c=&s=', () => {
    /* The lesson shell is static (reads its pack from IndexedDB); its station
     * coordinates ride the query string, so the offline fallback must match
     * the precached page by PATH (ignoreSearch) — a strict match dead-ends
     * /learn/offline?c=...&s=... into the generic offline page. */
    expect(sw).toContain("'/learn/offline'");
    expect(sw).toContain('MEDIA_CACHE_MAX = 200');
    const nav = sw.slice(sw.indexOf('async function networkFirstNavigation'), sw.indexOf('async function cacheFirst'));
    expect(nav).toContain('ignoreSearch: true');
  });

  it('OFFLINE-FIRST CP-3 (v8) → CP-2 v12: the DB_VERSION bump rides with a SW bump (the shell/schema match law)', () => {
    /* The precached shells embed the idb module's DB_VERSION. A DB schema
     * bump without a SW bump leaves stale shells opening the OLD version —
     * a VersionError that honestly-degrades every offline lesson to «not
     * prepared». Found live in the CP-3 forced test; the law: both bump
     * together. */
    const sw = readFileSync(join(process.cwd(), 'public/sw.js'), 'utf-8');
    const idb = readFileSync(join(process.cwd(), 'src/modules/offline/idb.ts'), 'utf-8');
    expect(sw).toContain("const VERSION = 'hanaso-pwa-v14'");
    expect(idb).toContain('DB_VERSION = 4');
  });

  it('never caches /api/* (user data + auth stay network-only)', () => {
    expect(sw).toContain("url.pathname.startsWith('/api/')");
    expect(sw).toMatch(/if \(url\.pathname\.startsWith\('\/api\/'\)\) return;/);
  });

  it('serves the offline shell for failed navigations and uses three cache policies', () => {
    expect(sw).toContain('networkFirstNavigation');
    expect(sw).toContain('cacheFirst');
    expect(sw).toContain('staleWhileRevalidate');
    expect(sw).toContain('caches.match(OFFLINE_URL');
  });

  it('FINAL-QUALITY CP-2: ranged media requests are NEVER cached and a cache failure never breaks a good response', () => {
    /* The production audio outage: media elements issue ranged reads (the
     * server answers 206) and Cache.put REJECTS partial responses — the old
     * handler caught that throw and collapsed into Response.error(), so
     * every first-listen play() promise never settled. */
    expect(sw).toContain("req.headers.has('range')");
    expect(sw).toContain('fresh.status === 200');
    expect(sw).not.toMatch(/caches\.open[\s\S]{0,80}await cache\.put/);
  });

  it('does NOT auto-activate an update (the learner taps the update bar)', () => {
    const installBlock = sw.slice(sw.indexOf("addEventListener('install'"), sw.indexOf("addEventListener('activate'"));
    expect(installBlock).not.toContain('self.skipWaiting()');
    expect(installBlock).not.toContain('skipWaiting()');
    expect(sw).toContain("data.type === 'SKIP_WAITING'");
  });

  it('keeps the reminder push + notificationclick contract (CP-2 law)', () => {
    expect(sw).toContain("addEventListener('push'");
    /* CP25 — the per-category replacement tag (same-category cards replace, never stack) */
    expect(sw).toContain('tag: `hanaso-${category}`');
    expect(sw).toContain("addEventListener('notificationclick'");
    expect(sw).toContain('clients.openWindow');
  });
});
