/**
 * PHASE-3 CP-1 — the PWA install surface contract (structural).
 *
 * The manifest must be a real installable web app manifest (icons 192+512 +
 * maskable, standalone display, RTL fa, brand colors). The service worker
 * must cache the offline shell, keep `/api/*` network-only (a cached review
 * or session read would be a lie), and never auto-activate an update.
 */
import { readFileSync } from 'node:fs';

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
     * every first-listen play() promise never settled. (The law is scoped
     * to the MEDIA handler — the station-visit prefetch may await its put:
     * it runs fully detached (`void …catch`) AFTER the learner already
     * received the page, so a cache failure still cannot break a visit.) */
    expect(sw).toContain("req.headers.has('range')");
    expect(sw).toContain('fresh.status === 200');
    const swrBlock = sw.slice(sw.indexOf('async function staleWhileRevalidate'));
    expect(swrBlock).not.toMatch(/caches\.open[\s\S]{0,80}await cache\.put/);
  });

  it('does NOT auto-activate an update (the learner taps the update bar)', () => {
    const installBlock = sw.slice(sw.indexOf("addEventListener('install'"), sw.indexOf("addEventListener('activate'"));
    expect(installBlock).not.toContain('self.skipWaiting()');
    expect(installBlock).not.toContain('skipWaiting()');
    expect(sw).toContain("data.type === 'SKIP_WAITING'");
  });

  it('keeps the reminder push + notificationclick contract (CP-2 law)', () => {
    expect(sw).toContain("addEventListener('push'");
    expect(sw).toContain("tag: 'hanaso-daily-reminder'");
    expect(sw).toContain("addEventListener('notificationclick'");
    /* CP2 (2026-12-24) — the window-reuse law: an existing same-origin window
     * is ALWAYS focused (never duplicated); the target is compared by PATH
     * (the old exact-string compare hijacked a window already on target);
     * openWindow stays ONLY as the no-window-at-all last resort. */
    expect(sw).toContain('clients.openWindow');
    expect(sw).toContain('startsWith(self.location.origin)');
    expect(sw).toContain('path !== target.pathname');
    // the old hijack compare must never return
    expect(sw).not.toContain('client.url !== self.location.origin + url');
  });

  it('CP3 v6: user-prepared caches are DURABLE (a deploy never wipes them)', () => {
    /* The v5 bug: every cache name carried the VERSION, so each release's
     * activate wiped the prepared media + station pages — a "prepared" deck
     * silently lost its assets. Durable caches carry stable names; only the
     * SHELL cache stays versioned. */
    expect(sw).toContain("const STATIC_CACHE = 'hanaso-static'");
    expect(sw).toContain("const MEDIA_CACHE = 'hanaso-media'");
    expect(sw).toContain("const STATION_CACHE = 'hanaso-stations'");
    const activateBlock = sw.slice(sw.indexOf("addEventListener('activate'"), sw.indexOf("addEventListener('fetch'"));
    expect(activateBlock).toContain('new Set([SHELL_CACHE, STATIC_CACHE, MEDIA_CACHE, STATION_CACHE])');
  });

  it('CP3: visited /learn pages are cached and re-served offline (stationNavigation)', () => {
    expect(sw).toContain('stationNavigation(req, url)');
    expect(sw).toContain("url.pathname === '/learn' || url.pathname.startsWith('/learn/')");
    expect(sw).toContain('cacheStationVisit');
    expect(sw).toContain('collectDocumentAssets');
    /* the offline fallback chain: cached page → loose match → offline shell */
    expect(sw).toMatch(/const loose = await caches\.match\(req, \{ ignoreSearch: true \}\)/);
  });

  it('CP4: Background Sync replays the pending queue from the worker', () => {
    expect(sw).toContain("addEventListener('sync'");
    expect(sw).toContain('event.tag !== SYNC_TAG');
    expect(sw).toContain('replayPendingFromWorker');
    /* the worker replays the SAME idempotent operations and deletes only on
     * 2xx + ok — the same law as the page's syncPendingReviews */
    const replayBlock = sw.slice(sw.indexOf('async function replayPendingFromWorker'));
    expect(replayBlock).toContain('const json = await res.json().catch(() => null)');
    expect(replayBlock).toContain('if (res.ok && json && json.ok)');
    expect(replayBlock).toContain('idbDeletePending(op.id)');
  });
});
