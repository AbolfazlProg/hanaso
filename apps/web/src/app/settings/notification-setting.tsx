'use client';

/**
 * HANASO — the notifications setting (HOME-DASHBOARD CP-2, 2026-12-20;
 * account-security-push-email CP1, 2026-12-26 — the mobile activation root
 * fix).
 *
 * The production bug (owner report): on the INSTALLED mobile PWA the
 * «فعال‌سازی اعلان‌ها» tap always ended in «فعال‌سازی ناموفق بود». The root
 * causes fixed here:
 *  - the VAPID key is PRELOADED on mount — the tap path (permission →
 *    register → subscribe) now contains ZERO network awaits, so the iOS
 *    transient-activation window survives until subscribe() (modules/push/
 *    activation.ts, THE GESTURE LAW);
 *  - every failure kind now has its own simple Persian sentence (THE
 *    MESSAGE LAW) — the old single «فعال‌سازی ناموفق بود» covered
 *    unsupported browsers, uninstalled iOS, rejected permission,
 *    settings-blocked permission, offline, server hiccups and expired
 *    sessions alike;
 *  - iOS without the installed PWA is gated BEFORE any prompt with its own
 *    honest message (push exists only inside the installed app there);
 *  - CP4 (this wave): enable / test / disable own INDEPENDENT busy flags —
 *    pressing one never locks the others; a re-submit of the same action
 *    is refused; each finish restores only its own button.
 *
 * The permission law (owner order, unchanged): requestPermission runs ONLY
 * behind the explicit button, never on load; 'denied' and 'unsupported'
 * render honest states; a granted permission alone NEVER renders enabled —
 * only a SAVED subscription does.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { BellOff, BellRing, CircleCheck } from 'lucide-react';
import { fa } from '@/messages/fa';
import { activatePush, detectPushPlatform, type PushFailureKind, type PushPlatform } from '@/modules/push/activation';

type NotifState = 'unsupported' | 'install-required' | 'denied' | 'default' | 'subscribed';
type NotifAction = 'enable' | 'test' | 'disable';

/** The sibling-sections signal: `detail.subscribed` = a live push
 * subscription exists on this device (the reminder section listens). */
export const PUSH_STATE_EVENT = 'hanaso:push-state';

function broadcastPushState(subscribed: boolean) {
  window.dispatchEvent(new CustomEvent(PUSH_STATE_EVENT, { detail: { subscribed } }));
}

/** THE MESSAGE LAW — one simple, human, actable Persian sentence per kind. */
export const PUSH_FAILURE_MESSAGE: Record<PushFailureKind, string> = {
  unsupported: fa.settings.notifUnsupported,
  'install-required': fa.settings.notifInstallRequired,
  'permission-denied': fa.settings.notifPermRejected,
  'permission-blocked': fa.settings.notifPermBlocked,
  offline: fa.settings.notifOffline,
  'vapid-unavailable': fa.settings.notifTemporary,
  'subscribe-refused': fa.settings.notifSubscribeRefused,
  'push-service-unreachable': fa.settings.notifPushServiceUnreachable,
  'account-unavailable': fa.settings.notifAccount,
  'save-failed': fa.settings.notifTemporary,
  temporary: fa.settings.notifTemporary,
};

export function NotificationSetting() {
  const [state, setState] = useState<NotifState>('default');
  /* CP4 — per-action independent loading: the ref owns the synchronous truth
   * (a rapid double-click before any re-render must never fire twice), the
   * state mirrors it for rendering. Different actions run concurrently. */
  const busyRef = useRef<Set<NotifAction>>(new Set());
  const [busyActions, setBusyActions] = useState<ReadonlySet<NotifAction>>(new Set());
  const beginAction = (key: NotifAction): boolean => {
    if (busyRef.current.has(key)) return false;
    busyRef.current.add(key);
    setBusyActions(new Set(busyRef.current));
    return true;
  };
  const endAction = (key: NotifAction) => {
    if (!busyRef.current.has(key)) return;
    busyRef.current.delete(key);
    setBusyActions(new Set(busyRef.current));
  };
  const busy = (key: NotifAction) => busyActions.has(key);

  const [note, setNote] = useState<string | null>(null);
  const [noteTone, setNoteTone] = useState<'error' | 'success'>('error');
  const [testResult, setTestResult] = useState<string | null>(null);

  /* THE GESTURE LAW — the VAPID public key is PRELOADED (before any tap) so
   * the tap path never awaits the network before subscribe(). The ref keeps
   * the promise for the race where the user taps while it is still loading. */
  const vapidKeyRef = useRef<string | null>(null);
  const vapidPromiseRef = useRef<Promise<string | null> | null>(null);

  const preloadVapid = useCallback((): Promise<string | null> => {
    if (vapidKeyRef.current) return Promise.resolve(vapidKeyRef.current);
    vapidPromiseRef.current ??= fetch('/api/push/vapid')
      .then((res) => res.json())
      .then((json: { data?: { publicKey?: string } }) => {
        const key = (json?.data?.publicKey as string | undefined) ?? null;
        if (key) vapidKeyRef.current = key;
        return key;
      })
      .catch(() => null);
    return vapidPromiseRef.current;
  }, []);

  /** The mount probe — the honest state WITHOUT any prompt. */
  const probe = useCallback(async () => {
    const platform = detectPushPlatform({
      navigator: typeof navigator === 'undefined' ? undefined : navigator,
      window: typeof window === 'undefined' ? undefined : window,
      Notification: typeof Notification === 'undefined' ? undefined : Notification,
      matchMediaStandalone:
        typeof window !== 'undefined' && typeof window.matchMedia === 'function'
          ? window.matchMedia('(display-mode: standalone)').matches
          : false,
    });
    if (!platform.pushSupported) {
      setState('unsupported');
      return;
    }
    /* iOS without the installed PWA can never subscribe — the honest state
     * up front, instead of a doomed permission prompt. */
    if (platform.ios && !platform.standalone) {
      setState('install-required');
      return;
    }
    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'denied';
    if (perm === 'denied') {
      setState('denied');
      return;
    }
    if (perm !== 'granted') {
      setState('default');
      return;
    }
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = await reg?.pushManager.getSubscription();
      setState(sub ? 'subscribed' : 'default');
    } catch {
      setState('default');
    }
  }, []);

  useEffect(() => {
    void probe();
    /* the preload starts immediately on mount — by the time a human taps,
     * the key is already in memory (THE GESTURE LAW) */
    if ('serviceWorker' in navigator && 'PushManager' in window) void preloadVapid();
  }, [probe, preloadVapid]);

  const enable = async () => {
    if (!beginAction('enable')) return;
    setNote(null);
    try {
      const platform: PushPlatform = detectPushPlatform({
        navigator,
        window,
        Notification: typeof Notification === 'undefined' ? undefined : Notification,
        matchMediaStandalone:
          typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)').matches : false,
      });
      const outcome = await activatePush({
        platform,
        currentPermission: () => {
          if (typeof Notification === 'undefined') return 'unsupported';
          if (Notification.permission === 'granted') return 'granted';
          if (Notification.permission === 'denied') return 'denied';
          return 'default';
        },
        vapidKey: vapidKeyRef.current,
        fetchVapidKey: preloadVapid,
        registerServiceWorker: async () => {
          const reg = await navigator.serviceWorker.register('/sw.js');
          await navigator.serviceWorker.ready;
          return reg;
        },
        requestPermission: () => Notification.requestPermission(),
        /* CP2 (prod-bugs) — THE EXISTING-SUBSCRIPTION LAW: the engine asks for
         * the browser's current subscription BEFORE subscribe() — a still-live
         * subscription bound to the live VAPID key is REUSED (no FCM
         * round-trip), a stale one (old key / rotated) is unsubscribed once
         * and re-created, and an InvalidStateError triggers exactly one
         * rotate-and-retry. This was the owner's live symptom on the phone. */
        getSubscription: async (registration) =>
          (registration as ServiceWorkerRegistration | null)?.pushManager?.getSubscription?.() ?? null,
        unsubscribe: async (subscription) => (await subscription.unsubscribe?.()) ?? true,
        subscribe: (registration, applicationServerKey) =>
          (registration as ServiceWorkerRegistration).pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: applicationServerKey as BufferSource,
          }),
        saveSubscription: async (sub) => {
          const json = typeof sub.toJSON === 'function' ? sub.toJSON() : sub;
          const res = await fetch('/api/push/subscribe', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ endpoint: json.endpoint, keys: json.keys }),
          });
          return { ok: res.ok, status: res.status };
        },
      });
      if (outcome.ok) {
        setState('subscribed');
        broadcastPushState(true);
        setNoteTone('success');
        setNote(fa.settings.notifEnabledOk);
      } else {
        /* an honest per-kind message + the safe correlation id (HP-XXXXXX —
         * random, no user data; a screenshot maps 1:1 onto the logs); a
         * granted-but-unsaved permission still shows the default state —
         * never the enabled lie */
        setNoteTone('error');
        const message = PUSH_FAILURE_MESSAGE[outcome.failure ?? 'temporary'];
        setNote(
          outcome.errorId ? `${message} (${fa.settings.notifErrorId}: ${outcome.errorId})` : message,
        );
        void probe();
      }
    } finally {
      endAction('enable');
    }
  };

  const disable = async () => {
    if (!beginAction('disable')) return;
    setNote(null);
    setNoteTone('error');
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        }).catch(() => null);
        await sub.unsubscribe();
      }
      setState('default');
      broadcastPushState(false);
    } catch {
      setNote(fa.settings.notifTemporary);
    } finally {
      endAction('disable');
    }
  };

  const sendTest = async () => {
    if (!beginAction('test')) return;
    setTestResult(null);
    try {
      const res = await fetch('/api/push/test', { method: 'POST' });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) {
        setTestResult(`${fa.settings.notifTestSent} (${body.data.delivered}/${body.data.attempted})`);
      } else {
        setTestResult(body?.error?.message ?? fa.settings.notifTestFailed);
      }
    } catch {
      setTestResult(fa.settings.notifOffline);
    } finally {
      endAction('test');
    }
  };

  return (
    <div className="flex flex-col gap-2.5" data-settings-notifications>
      {state === 'subscribed' ? (
        <>
          <p className="flex items-center gap-1.5 text-small font-bold text-success">
            <BellRing aria-hidden className="size-4" />
            {fa.settings.notifEnabled}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void sendTest()}
              disabled={busy('test')}
              aria-busy={busy('test') || undefined}
              className="h-11 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {busy('test') ? fa.settings.notifTesting : fa.settings.notifTest}
            </button>
            <button
              type="button"
              onClick={() => void disable()}
              disabled={busy('disable')}
              aria-busy={busy('disable') || undefined}
              className="h-11 rounded-md border-2 border-ink-faint px-4 text-small font-bold text-ink-soft transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {busy('disable') ? fa.settings.notifDisabling : fa.settings.notifOff}
            </button>
          </div>
        </>
      ) : state === 'denied' ? (
        <p className="flex items-start gap-1.5 text-small leading-[var(--leading-fa)] text-ink-soft">
          <BellOff aria-hidden className="mt-0.5 size-4 shrink-0" />
          {fa.settings.notifDenied}
        </p>
      ) : state === 'unsupported' ? (
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.notifUnsupported}</p>
      ) : state === 'install-required' ? (
        <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.settings.notifInstallRequired}</p>
      ) : (
        <>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.settings.reminderNeedsNotifications}
          </p>
          <button
            type="button"
            onClick={() => void enable()}
            disabled={busy('enable')}
            aria-busy={busy('enable') || undefined}
            className="h-11 w-fit rounded-md bg-indigo px-5 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {busy('enable') ? fa.settings.notifEnabling : fa.settings.notifEnable}
          </button>
        </>
      )}
      {note ? (
        <p
          role="status"
          className={
            noteTone === 'success'
              ? 'flex items-center gap-1.5 text-small text-success'
              : 'text-small leading-[var(--leading-fa)] text-shu'
          }
        >
          {noteTone === 'success' ? <CircleCheck aria-hidden className="size-4 shrink-0" /> : null}
          {note}
        </p>
      ) : null}
      {testResult ? (
        <p className="flex items-center gap-1.5 text-small text-success">
          <CircleCheck aria-hidden className="size-4" />
          {testResult}
        </p>
      ) : null}
    </div>
  );
}
