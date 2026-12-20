'use client';

/**
 * HANASO — the notifications setting (HOME-DASHBOARD CP-2, 2026-12-20).
 *
 * The permission law (owner order):
 *  - Notification.requestPermission() runs ONLY behind the explicit
 *    «فعال‌سازی اعلان‌ها» button (never on page load, never pre-prompted);
 *  - 'denied' and 'unsupported' render honest states (no fake buttons);
 *  - a granted permission subscribes through the REAL VAPID public key
 *    (/api/push/vapid) and POSTs the subscription (/api/push/subscribe) —
 *    registration is REAL, cancellable, and testable in place:
 *    «ارسال اعلان آزمایشی» walks the exact same transport the reminder
 *    job uses (a genuine web-push POST, never a local Notification).
 */
import { useCallback, useEffect, useState } from 'react';
import { BellOff, BellRing, CircleCheck } from 'lucide-react';
import { fa } from '@/messages/fa';

type NotifState = 'unsupported' | 'denied' | 'default' | 'subscribed';

/** The sibling-sections signal: `detail.subscribed` = a live push
 *  subscription exists on this device (the reminder section listens). */
export const PUSH_STATE_EVENT = 'hanaso:push-state';

function broadcastPushState(subscribed: boolean) {
  window.dispatchEvent(new CustomEvent(PUSH_STATE_EVENT, { detail: { subscribed } }));
}

/** base64url → Uint8Array (the applicationServerKey format the API needs). */
function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

export function NotificationSetting() {
  const [state, setState] = useState<NotifState>('default');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string | null>(null);

  const probe = useCallback(async () => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) {
      setState('unsupported');
      return;
    }
    const perm = window.Notification?.permission ?? 'denied';
    if (perm === 'denied') {
      setState('denied');
      return;
    }
    if (perm !== 'granted') {
      setState('default');
      return;
    }
    const reg = await navigator.serviceWorker.getRegistration('/sw.js');
    const sub = await reg?.pushManager.getSubscription();
    setState(sub ? 'subscribed' : 'default');
  }, []);

  useEffect(() => {
    void probe();
  }, [probe]);

  const enable = async () => {
    setBusy(true);
    setNote(null);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') {
        setState(perm === 'denied' ? 'denied' : 'default');
        return;
      }
      const reg = await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;
      const keyRes = await fetch('/api/push/vapid');
      const keyJson = await keyRes.json();
      const publicKey = keyJson?.data?.publicKey as string | undefined;
      if (!publicKey) throw new Error('no vapid key');
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      });
      const json = sub.toJSON();
      const saveRes = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint: json.endpoint, keys: json.keys }),
      });
      if (!saveRes.ok) throw new Error('save failed');
      setState('subscribed');
      broadcastPushState(true);
    } catch {
      setNote(fa.settings.notifSubscribeFailed);
    } finally {
      setBusy(false);
    }
  };

  const disable = async () => {
    setBusy(true);
    setNote(null);
    try {
      const reg = await navigator.serviceWorker.getRegistration('/sw.js');
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        await sub.unsubscribe();
      }
      setState('default');
      broadcastPushState(false);
    } finally {
      setBusy(false);
    }
  };

  const sendTest = async () => {
    setBusy(true);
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
      setTestResult(fa.settings.notifTestFailed);
    } finally {
      setBusy(false);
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
              disabled={busy}
              className="h-11 rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {fa.settings.notifTest}
            </button>
            <button
              type="button"
              onClick={() => void disable()}
              disabled={busy}
              className="h-11 rounded-md border-2 border-ink-faint px-4 text-small font-bold text-ink-soft transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {fa.settings.notifOff}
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
      ) : (
        <>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.settings.reminderNeedsNotifications}
          </p>
          <button
            type="button"
            onClick={() => void enable()}
            disabled={busy}
            className="h-11 w-fit rounded-md bg-indigo px-5 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
          >
            {busy ? fa.settings.notifEnabling : fa.settings.notifEnable}
          </button>
        </>
      )}
      {note ? <p className="text-small text-ink-soft">{note}</p> : null}
      {testResult ? (
        <p className="flex items-center gap-1.5 text-small text-success">
          <CircleCheck aria-hidden className="size-4" />
          {testResult}
        </p>
      ) : null}
    </div>
  );
}
