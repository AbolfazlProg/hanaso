/**
 * HANASO — the in-app notification EMIT door (POST-RELEASE CP13).
 *
 * ONE function for every product wiring:
 *   notify({ category, title, body, tone?, action?, dedupe })
 *
 * The laws, in order:
 *  1. CATEGORY OFF → nothing (the settings law);
 *  2. DEDUPE — claim under the cross-tab lock (Web Locks where present):
 *     exactly-once per scope+day across re-mounts, refreshes, restarts
 *     and peer tabs. A claim WITHOUT a dedupe key (an always-relevant
 *     interactive confirmation, e.g. «رمز تغییر کرد») still displays —
 *     the wiring decides the semantics, not the door;
 *  3. dispatch to the bus — the ONE layout host renders it (brand mark,
 *     RTL, dark/light, animation, category tones);
 *  4. acknowledge peer tabs (`shown`) so a second tab never repeats it.
 *
 * This is the IN-APP track only: it never touches Notification.permission,
 * never claims push delivery — the Web-Push track is the server's
 * reminder_log + VAPID infrastructure, untouched.
 */
import { dispatchNotification } from './bus';
import { claimNotification, markNotificationShownByPeer, withClaimLock, type DedupeScope } from './dedup';
import { isCategoryEnabled } from './settings';
import { CATEGORY_TONE, type AppNotification, type NotificationCategory, type NotificationTone } from './types';

export interface NotifyOptions {
  category: NotificationCategory;
  title: string;
  body: string;
  /** Overrides the category's default tone (rare — keep the default). */
  tone?: NotificationTone;
  /** Optional CTA — one link-style button, an honest destination. */
  action?: { label: string; href: string };
  /**
   * Dedupe contract: `key` + `scope` + the fact's `dayKey`.
   * Omit `dedupe` for a notification that must ALWAYS display.
   */
  dedupe?: { key: string; scope: DedupeScope; dayKey: string };
}

let seq = 0;

function nextId(): string {
  seq += 1;
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `n-${Date.now().toString(36)}-${seq.toString(36)}-${random}`;
}

/** Broadcast the peer ack (never throws — a missing channel just means no peer). */
function ackPeers(key: string, scope: DedupeScope, dayKey: string): void {
  try {
    const channel = new BroadcastChannel('hanaso:notifications');
    channel.postMessage({ type: 'shown', key, scope, dayKey });
    channel.close();
  } catch {
    /* no BroadcastChannel — the shared localStorage claim still guards peers */
  }
}

/** The peer side of the ack (wired once by the notification host). */
export function handlePeerAck(message: unknown): void {
  const data = message as { type?: string; key?: string; scope?: DedupeScope; dayKey?: string } | null;
  if (
    data?.type === 'shown' &&
    typeof data.key === 'string' &&
    (data.scope === 'day' || data.scope === 'session') &&
    typeof data.dayKey === 'string'
  ) {
    markNotificationShownByPeer(data.key, data.scope, data.dayKey);
  }
}

/**
 * The ONE door. Fire-and-forget (returns void): callers never await; the
 * dedupe decision happens inside the cross-tab lock.
 */
export function notify(options: NotifyOptions): void {
  if (!isCategoryEnabled(options.category)) return;

  if (!options.dedupe) {
    dispatchNotification(buildNotification(options));
    return;
  }

  const { key, scope, dayKey } = options.dedupe;
  void withClaimLock(key, () => {
    if (!claimNotification(key, scope, dayKey)) return false;
    dispatchNotification(buildNotification(options));
    ackPeers(key, scope, dayKey);
    return true;
  });
}

function buildNotification(options: NotifyOptions): AppNotification {
  return {
    id: nextId(),
    category: options.category,
    tone: options.tone ?? CATEGORY_TONE[options.category],
    title: options.title,
    body: options.body,
    action: options.action,
    createdAt: Date.now(),
  };
}

/**
 * A DIRECT test hook — inject a notification bypassing settings/dedupe
 * (the settings' «نمایش نمونه» preview button). Product wiring never
 * calls this.
 */
export function notifyDirect(options: NotifyOptions): void {
  dispatchNotification(buildNotification(options));
}
