/**
 * HANASO — the suspension box (client, OWNER ADMIN PANEL 2026-12-27).
 * The owner's ONLY account mutation: mandatory reason + the typed Persian
 * confirmation word (the API re-verifies backend-side — this UI is never
 * the gate). All actions hit POST /api/admin/users/[id].
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';
import { faDate } from '@/modules/admin/ui/primitives';

export function SuspendBox({
  userId,
  suspended,
  currentReason,
  suspendedAt,
}: {
  userId: string;
  suspended: boolean;
  currentReason: string | null;
  suspendedAt: Date | null;
}) {
  const router = useRouter();
  const [reason, setReason] = useState('');
  const [word, setWord] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const confirmWord = suspended ? 'رفع تعلیق' : 'تعلیق';
  const action = suspended ? 'unsuspend' : 'suspend';
  const wordPrompt = suspended ? fa.admin.suspendConfirmWordUn : fa.admin.suspendConfirmWord;

  async function submit() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const body: Record<string, unknown> = { action };
      if (action === 'suspend') body.reason = reason;
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-confirm': encodeURIComponent(word.trim()),
        },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setReason('');
        setWord('');
        router.refresh();
        return;
      }
      const payload = (await res.json().catch(() => null)) as { error?: { code: string; message: string } } | null;
      setError(payload?.error?.message ?? 'عملیات ناموفق بود.');
    } catch {
      setError('عملیات ناموفق بود.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-md border-2 border-error/40 bg-card p-5">
      <h2 className="mb-3 text-h3 font-bold text-error">{suspended ? fa.admin.unsuspend : fa.admin.suspend}</h2>

      {suspended && (
        <p className="mb-3 rounded-md bg-error/10 px-3 py-2 text-small">
          تعلیق از {faDate(suspendedAt)} — دلیل: «{currentReason ?? '—'}»
        </p>
      )}

      {!suspended && (
        <label className="mb-3 flex flex-col gap-1.5">
          <span className="text-small font-bold text-ink">{fa.admin.suspendReason}</span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={fa.admin.suspendReasonPlaceholder}
            rows={2}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small text-ink outline-none focus:border-error"
          />
        </label>
      )}

      <label className="mb-3 flex flex-col gap-1.5">
        <span className="text-small font-bold text-ink">{wordPrompt}</span>
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          dir="rtl"
          className="w-56 rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small text-ink outline-none focus:border-error"
        />
      </label>

      {error && (
        <p role="alert" className="mb-3 rounded-md bg-error/10 px-3 py-2 text-small font-bold text-error">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={submit}
        disabled={busy || word.trim() !== confirmWord || (!suspended && reason.trim().length < 3)}
        className="rounded-md bg-error px-4 py-2 text-small font-black text-paper transition-colors hover:bg-shu-deep disabled:opacity-40"
      >
        {busy ? '…' : suspended ? fa.admin.unsuspend : fa.admin.suspend}
      </button>
      <p className="mt-2 text-caption text-ink-faint">
        تعلیق فقط دسترسی را می‌بندد؛ پیشرفت و مرورهای کاربر دست‌نخورده می‌ماند.
      </p>
    </section>
  );
}
