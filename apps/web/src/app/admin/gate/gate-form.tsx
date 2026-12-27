/**
 * HANASO — the gate form (client, OWNER ADMIN PANEL 2026-12-27).
 * One field, one button, one honest error. On success → /admin.
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';

export function GateForm() {
  const router = useRouter();
  const [method, setMethod] = useState<'password' | 'mnemonic'>('password');
  const [secret, setSecret] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/gate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ method, secret }),
      });
      if (res.ok) {
        router.push('/admin');
        router.refresh();
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: { code: string } } | null;
      if (body?.error?.code === 'admin/gate_rate_limited') {
        setError('تلاش‌های ناموفق زیاد بوده — کمی صبر کن و دوباره امتحان کن.');
      } else {
        setError(fa.admin.gateFailed);
      }
    } catch {
      setError(fa.admin.gateFailed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <fieldset className="flex gap-2">
        <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-md border-2 border-ink-faint bg-card px-3 py-2.5 text-small font-bold has-checked:border-indigo has-checked:bg-indigo-wash">
          <input
            type="radio"
            name="gate-method"
            checked={method === 'password'}
            onChange={() => setMethod('password')}
            className="accent-indigo"
          />
          {fa.admin.gatePassword}
        </label>
        <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-md border-2 border-ink-faint bg-card px-3 py-2.5 text-small font-bold has-checked:border-indigo has-checked:bg-indigo-wash">
          <input
            type="radio"
            name="gate-method"
            checked={method === 'mnemonic'}
            onChange={() => setMethod('mnemonic')}
            className="accent-indigo"
          />
          {fa.admin.gateMnemonic}
        </label>
      </fieldset>

      <label className="flex flex-col gap-1.5">
        <span className="text-small font-bold text-ink">{fa.admin.gateSecret}</span>
        <input
          type={method === 'password' ? 'password' : 'text'}
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          required
          minLength={method === 'password' ? 8 : 12}
          autoComplete={method === 'password' ? 'current-password' : 'off'}
          dir="ltr"
          className="rounded-md border-2 border-ink-faint bg-card px-3 py-2.5 text-body text-ink outline-none focus:border-indigo"
        />
      </label>

      {error && (
        <p role="alert" className="rounded-md bg-error/10 px-3 py-2 text-small font-bold text-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy || secret.length === 0}
        className="rounded-md bg-indigo px-4 py-2.5 text-body font-black text-paper transition-colors hover:bg-indigo-deep disabled:opacity-50"
      >
        {busy ? '…' : fa.admin.gateSubmit}
      </button>
    </form>
  );
}
