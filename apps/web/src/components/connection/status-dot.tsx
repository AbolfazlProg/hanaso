'use client';

/**
 * HANASO — the header connection STATUS DOT (OFFLINE-FIRST CP-4,
 * 2026-12-23).
 *
 * Replaces the decorative brand mark beside «هاناسو» (the G5 gap): one dot,
 * honest states, never color alone:
 *  - green  — the server is reachable (probe/engine-confirmed);
 *  - grey   — the browser is offline (no network at all);
 *  - red    — the browser is online but the server is unreachable;
 *  - amber  — reconnecting (the probe has not confirmed yet) OR the
 *    connection is fine but events await sync — the LABEL names which.
 *
 * Accessible by law: `role="status"` + `aria-live="polite"` + the full
 * Persian label (also the hover tooltip) — the dot is never just a color.
 * The sync-pending axis is never confused with the connection: when amber
 * is about pending sync, the label says exactly that (with the count).
 */
import { useEffect, useState } from 'react';

import { fa } from '@/messages/fa';
import {
  getConnectionStatus,
  pendingSyncCount,
  subscribeConnectionStatus,
  type ConnectionStatus,
} from '@/modules/connection/health';
import { subscribeSyncStatus } from '@/modules/offline/reviews';

export interface DotLabel {
  state: ConnectionStatus['state'];
  amber: boolean;
  text: string;
}

/** The pure label law (unit-tested): the exact condition, never a guess. */
export function labelForConnection(
  status: ConnectionStatus,
  pendingSync: number,
): DotLabel {
  const amber = pendingSync > 0 && (status.state === 'online' || status.state === 'reconnecting');
  switch (status.state) {
    case 'online':
      return {
        state: 'online',
        amber,
        text: amber ? fa.connection.onlinePending(pendingSync) : fa.connection.online,
      };
    case 'reconnecting':
      return { state: 'reconnecting', amber: true, text: fa.connection.reconnecting };
    case 'unreachable':
      return { state: 'unreachable', amber: false, text: fa.connection.unreachable };
    case 'offline':
      return { state: 'offline', amber: false, text: fa.connection.offline };
    default:
      return { state: 'unknown', amber: false, text: fa.connection.checking };
  }
}

const DOT_CLASSES: Record<DotLabel['state'] | 'pending', string> = {
  online: 'bg-success',
  offline: 'bg-ink-faint',
  unreachable: 'bg-error',
  reconnecting: 'bg-warning',
  unknown: 'bg-ink-faint',
  pending: 'bg-warning',
};

export function ConnectionStatusDot({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState<ConnectionStatus>(getConnectionStatus());
  const [pendingSync, setPendingSync] = useState(0);

  useEffect(() => {
    const unsubscribeConnection = subscribeConnectionStatus(setStatus);
    /* The sync-pending axis refreshes on connection changes AND the review
     * sync store's own updates (a drained sync re-renders the dot). */
    let cancelled = false;
    const readPending = () => {
      void pendingSyncCount().then((n) => {
        if (!cancelled) setPendingSync(n);
      });
    };
    readPending();
    const unsubscribeSync = subscribeSyncStatus(() => readPending());
    /* CP-4 — the engine's sync-done ping (the walk sync's drain updates the
     * pending count too — the review store alone can't see it). */
    const onSyncDone = () => readPending();
    window.addEventListener('hanaso:offline-sync', onSyncDone);
    return () => {
      cancelled = true;
      unsubscribeConnection();
      unsubscribeSync();
      window.removeEventListener('hanaso:offline-sync', onSyncDone);
    };
  }, []);

  const label = labelForConnection(status, pendingSync);
  const dotClass = label.amber ? DOT_CLASSES.pending : DOT_CLASSES[label.state];

  return (
    <span
      role="status"
      aria-live="polite"
      title={label.text}
      aria-label={label.text}
      data-connection-dot
      data-connection-state={label.amber ? 'pending-sync' : label.state}
      className={`inline-block size-2.5 shrink-0 rounded-full ${dotClass} ${className}`}
    />
  );
}
