/**
 * HANASO — the in-app notification BUS (POST-RELEASE CP13).
 *
 * A module-level singleton: the single in-tab channel between emitters
 * (the product wiring) and the ONE host (layout-mounted). Module-singleton
 * (not a window event) on purpose: an event would be visible to any
 * stray listener in the page; the bus keeps the notification stream typed
 * and private to the notification system.
 */
import type { AppNotification } from './types';

type Listener = (notification: AppNotification) => void;

const listeners = new Set<Listener>();

/** The host subscribes once; emitters never touch this. */
export function subscribeToNotifications(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Dispatch a notification to every subscriber in this tab. */
export function dispatchNotification(notification: AppNotification): void {
  for (const listener of [...listeners]) {
    try {
      listener(notification);
    } catch {
      /* one broken surface never breaks the others */
    }
  }
}

/** Test seam — drop every subscriber. NEVER called by product code. */
export function resetBusForTests(): void {
  listeners.clear();
}
