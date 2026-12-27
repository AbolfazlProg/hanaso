/**
 * HANASO — the report resolve box (client, OWNER ADMIN PANEL 2026-12-27).
 * Mandatory note + the typed word «بستن» — POST /api/admin/support/[id].
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';

export function ReportCard({ reportId }: { reportId: string }) {
  const router = useRouter();
  const [note, setNote] = useState('');
  const [word, setWord] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function resolve() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/support/${reportId}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-admin-confirm': encodeURIComponent(word.trim()),
        },
        body: JSON.stringify({ action: 'resolve', note }),
      });
      if (res.ok) {
        setNote('');
        setWord('');
        router.refresh();
        return;
      }
      const payload = (await res.json().catch(() => null)) as { error?: { message: string } } | null;
      setError(payload?.error?.message ?? 'عملیات ناموفق بود.');
    } catch {
      setError('عملیات ناموفق بود.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-3 flex flex-col gap-2 rounded-md border-2 border-ink-faint bg-surface-warm/50 p-3">
      <label className="flex flex-col gap-1">
        <span className="text-caption font-bold text-ink">{fa.admin.resolveNote}</span>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-indigo"
        />
      </label>
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1">
          <span className="text-caption font-bold text-ink">{fa.admin.resolveConfirm}</span>
          <input
            value={word}
            onChange={(e) => setWord(e.target.value)}
            className="w-44 rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-indigo"
          />
        </label>
        <button
          type="button"
          onClick={resolve}
          disabled={busy || word.trim() !== 'بستن' || note.trim().length < 3}
          className="rounded-md bg-indigo px-4 py-2 text-small font-black text-paper disabled:opacity-40"
        >
          {busy ? '…' : fa.admin.resolve}
        </button>
      </div>
      {error && (
        <p role="alert" className="rounded-md bg-error/10 px-3 py-2 text-caption font-bold text-error">
          {error}
        </p>
      )}
    </div>
  );
}
