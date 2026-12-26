/**
 * PROD-REMAINING CP25 — the rich notification laws.
 *
 * The SW (public/sw.js) is plain JS served as its own document, so its laws
 * are asserted the way the repo's established PWA spec does it: structural
 * reads of the worker source + behavioral reads of the payload builders.
 * Under test:
 *  - every showNotification capability is FEATURE-DETECTED (badge / image /
 *    renotify / requireInteraction / vibrate / actions) with the honest
 *    fallback (an unknown option is simply ignored — the core card still
 *    shows on every browser that has push);
 *  - the category picks the dedicated icon from the brand family + the
 *    per-category replacement tag (same-category cards replace, never
 *    stack);
 *  - the ACTION buttons route by their key while the body tap keeps the TAB
 *    LAW (focus-first, never a forced navigate);
 *  - the reminder + test payloads carry the FINAL design (category icon +
 *    quick action + vibration) — what the learner tests is what production
 *    delivers;
 *  - the Open Graph + Twitter Card meta are wired to the 1200×630 image.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SW = readFileSync('public/sw.js', 'utf8');
const LAYOUT = readFileSync('src/app/layout.tsx', 'utf8');
const PUSH = readFileSync('src/modules/dashboard/push.ts', 'utf8');
const TEST_ROUTE = readFileSync('src/app/api/push/test/route.ts', 'utf8');

describe('CP25 — the SW push handler: feature detection + honest fallback', () => {
  it('detects EVERY modern capability before enabling it', () => {
    for (const capability of [
      "'badge' in Notification.prototype",
      "'image' in Notification.prototype",
      "'renotify' in Notification.prototype",
      "'requireInteraction' in Notification.prototype",
      "'vibrate' in Notification.prototype",
      "'actions' in Notification.prototype",
    ]) {
      expect(SW).toContain(capability);
    }
    /* the detection lives inside a guard — a glitch must never kill the card */
    expect(SW).toContain('a detection glitch must never kill the notification');
  });

  it('the always-safe core shows on every push-capable browser', () => {
    expect(SW).toContain('body: payload.body');
    expect(SW).toContain("lang: 'fa'");
    expect(SW).toContain("dir: 'rtl'");
    expect(SW).toContain('icon: NOTIFY_ICONS[category]');
    expect(SW).toContain('timestamp: payload.timestamp ?? Date.now()');
  });

  it('the category picks the dedicated brand icon + the replacement tag', () => {
    expect(SW).toContain("reminder: '/icons/notify-192.png'");
    expect(SW).toContain("streak: '/icons/notify-streak-192.png'");
    expect(SW).toContain("security: '/icons/notify-security-192.png'");
    expect(SW).toContain("lesson: '/icons/notify-lesson-192.png'");
    expect(SW).toContain('tag: `hanaso-${category}`');
  });

  it('the badge is the monochrome brand H', () => {
    expect(SW).toContain("options.badge = '/icons/badge-72.png'");
  });

  it('the ACTION buttons route by key; the body tap keeps the TAB LAW', () => {
    expect(SW).toContain('const action = event.action || null');
    expect(SW).toContain('HANASO_NOTIFICATION_ACTION');
    /* the tab law stands: focus an open window, never a forced navigate */
    expect(SW).toContain('NO navigate, NO new tab');
  });

  it('the icon files exist on disk', () => {
    for (const file of [
      'notify-192.png',
      'notify-streak-192.png',
      'notify-security-192.png',
      'notify-lesson-192.png',
      'badge-72.png',
    ]) {
      expect(() => readFileSync(`public/icons/${file}`)).not.toThrow();
    }
  });
});

describe('CP25 — the rich payload + the final-design test notification', () => {
  it('PushPayload carries every optional rich field', () => {
    for (const field of ['category?', 'image?', 'requireInteraction?', 'vibrate?', 'timestamp?', 'actions?']) {
      expect(PUSH).toContain(field);
    }
  });

  it('the reminder payload is the FULL final design', () => {
    expect(PUSH).toContain("category: 'reminder'");
    expect(PUSH).toContain("{ action: 'review-now', title: 'شروع مرور' }");
    expect(PUSH).toContain('vibrate: [80, 40, 80]');
  });

  it('the TEST button sends exactly the production design', () => {
    expect(TEST_ROUTE).toContain("category: 'reminder'");
    expect(TEST_ROUTE).toContain('review-now');
    expect(TEST_ROUTE).toContain('what the learner tests is EXACTLY');
  });
});

describe('CP25 + CP11 → PROD-BUGS CP1 — the per-messenger share preview', () => {
  /* CP1: the static metadata contract moved into the UA-aware law
   * (modules/share/preview.ts, unit-pinned by share-preview.test.ts —
   * Telegram/X get the animated GIF, everyone else the static card).
   * This block now pins the LAYOUT WIRING: the root layout must classify
   * the crawler server-side and compose from the shared law. */
  it('the layout wires the UA-aware share-preview law (generateMetadata + headers)', () => {
    expect(LAYOUT).toContain("import { buildSharePreviewMetadata } from '@/modules/share/preview'");
    expect(LAYOUT).toContain('export async function generateMetadata');
    expect(LAYOUT).toContain('await headers()');
    expect(LAYOUT).toContain("headerList.get('user-agent')");
    /* the force-static offline shells keep their shells — no force-dynamic
     * leak from the metadata read (empty headers → the safe static family). */
    expect(LAYOUT).not.toContain('force-dynamic');
  });

  it('the legacy static OG image file stays on disk as the fallback asset', async () => {
    const stat = await import('node:fs/promises').then((fs) => fs.stat('public/brand/og-1200x630.png'));
    expect(stat.size).toBeGreaterThan(50_000); // a real designed image, not a stub
  });
});
