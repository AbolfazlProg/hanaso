'use client';

/**
 * HANASO — the header connection dot (OFFLINE-FIRST CP-4, 2026-12-23).
 *
 * The SAME dot that sat next to the wordmark (the decorative shu point)
 * now tells the connection truth — no new big indicator, no new text:
 *  - green  → the HANASO server answered the health probe;
 *  - red/gray → offline (the device) or the server unreachable (the popup
 *    says which — the device's internet can be up while HANASO is down);
 *  - yellow → reconnecting / syncing the queued offline events (an
 *    ACTIVITY state — never conflated with connectivity).
 * Hover (desktop) AND tap (mobile — no hover there) open the same short
 * explanation; the button carries an aria-label that always states the
 * status in words (never color alone).
 */
import { useEffect, useRef, useState } from 'react';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

import { fa } from '@/messages/fa';
import {
  getConnectionStatus,
  probeConnection,
  reportSyncActivity,
  subscribeConnectionStatus,
  wireConnectionEvents,
  type ConnectionStatus,
} from '@/modules/connection/status';
import { subscribeSyncStatus } from '@/modules/offline/reviews';

const DOT_CLASS: Record<ConnectionStatus['state'], string> = {
  online: 'bg-success',
  offline: 'bg-error',
  syncing: 'bg-warning animate-pulse',
};

export function ConnectionDot() {
  const [status, setStatus] = useState<ConnectionStatus>(getConnectionStatus());
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  useEffect(() => {
    const unsubscribeStatus = subscribeConnectionStatus(setStatus);
    /* The browser events + the first probe (bounded, never a loop). */
    const unsubscribeEvents = wireConnectionEvents();
    if (navigator.onLine) void probeConnection();
    /* The sync engine's activity reflection (never conflated). */
    const unsubscribeSync = subscribeSyncStatus((sync) => {
      reportSyncActivity({ syncing: sync.syncing, pending: sync.pending });
    });
    const onDocPointerDown = (event: PointerEvent) => {
      if (!openRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target && !target.closest('[data-connection-dot-root]')) setOpen(false);
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    return () => {
      unsubscribeStatus();
      unsubscribeEvents();
      unsubscribeSync();
      document.removeEventListener('pointerdown', onDocPointerDown);
    };
  }, []);

  openRef.current = open;

  const label =
    status.state === 'online'
      ? fa.connection.onlineLabel
      : status.state === 'syncing'
        ? status.pending > 0
          ? fa.connection.syncingLabel(faNum(status.pending))
          : fa.connection.syncingLabel('')
        : status.deviceOffline
          ? fa.connection.offlineDeviceLabel
          : fa.connection.offlineServerLabel;

  const detail =
    status.state === 'online'
      ? fa.connection.onlineDetail
      : status.state === 'syncing'
        ? status.pending > 0
          ? fa.connection.syncingDetail(faNum(status.pending))
          : fa.connection.syncingEmptyDetail
        : status.deviceOffline
          ? fa.connection.offlineDeviceDetail
          : fa.connection.offlineServerDetail;

  return (
    <span className="relative flex items-center" data-connection-dot-root>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        title={label}
        onClick={() => setOpen((value) => !value)}
        data-connection-state={status.state}
        className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
      >
        <span aria-hidden className={`inline-block size-2.5 rounded-full ${DOT_CLASS[status.state]}`} />
      </button>
      {open ? (
        <span
          role="status"
          aria-live="polite"
          className="absolute top-9 start-0 z-40 w-56 rounded-md border border-ink-faint/60 bg-paper p-3 text-start shadow-raised"
          data-connection-popover
        >
          <span className="block text-small font-bold text-ink">{label}</span>
          <span className="mt-1 block text-caption leading-[var(--leading-fa)] text-ink-soft">{detail}</span>
        </span>
      ) : null}
    </span>
  );
}
