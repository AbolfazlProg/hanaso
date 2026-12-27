/**
 * HANASO — the read-only card inspector (client, OWNER ADMIN PANEL
 * 2026-12-27). Reads one card's schedule + revlog timeline + the FSRS
 * profile that shaped it. There is NO mutation path — by design.
 */
'use client';

import { useState } from 'react';

import { fa } from '@/messages/fa';
import { AdminTable, Badge, EmptyState, faDate } from '@/modules/admin/ui/primitives';

interface Inspection {
  deck: string;
  itemId: string;
  card: { due?: string; state?: string; last_review?: string; reps?: number; lapses?: number } | null;
  revlogs: Array<{ rating: string; facet: string | null; reviewedAt: string; dueAfter: string }>;
  profile: { desiredRetention: number; optimized: boolean; reviewCount: number } | null;
}

const RATING_TONES: Record<string, 'error' | 'warning' | 'success' | 'info'> = {
  again: 'error',
  hard: 'warning',
  good: 'success',
  easy: 'info',
};

export function CardInspector() {
  const [userId, setUserId] = useState('');
  const [deck, setDeck] = useState('vocab');
  const [itemId, setItemId] = useState('');
  const [data, setData] = useState<Inspection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function inspect() {
    if (busy) return;
    setBusy(true);
    setError(null);
    setData(null);
    try {
      const params = new URLSearchParams({ user: userId.trim(), deck, item: itemId.trim() });
      const res = await fetch(`/api/admin/fsrs/inspect?${params}`);
      if (res.ok) {
        const body = (await res.json()) as { ok: boolean; data: Inspection };
        if (body.ok) setData(body.data);
      } else {
        setError('کارت پیدا نشد — شناسه‌ها را بررسی کن.');
      }
    } catch {
      setError('بررسی ناموفق بود.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-caption font-bold text-ink-soft">{fa.admin.inspectUser}</span>
          <input
            dir="ltr"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-caption outline-none focus:border-indigo"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-caption font-bold text-ink-soft">موتور</span>
          <select
            value={deck}
            onChange={(e) => setDeck(e.target.value)}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-caption outline-none focus:border-indigo"
          >
            <option value="vocab">{fa.admin.deckVocab}</option>
            <option value="kana">{fa.admin.deckKana}</option>
            <option value="kanji">{fa.admin.deckKanji}</option>
            <option value="grammar">{fa.admin.deckGrammar}</option>
            <option value="idiom">{fa.admin.deckIdiom}</option>
          </select>
        </label>
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-caption font-bold text-ink-soft">{fa.admin.inspectItem}</span>
          <input
            dir="ltr"
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-caption outline-none focus:border-indigo"
          />
        </label>
        <button
          type="button"
          onClick={inspect}
          disabled={busy || userId.trim().length === 0 || itemId.trim().length === 0}
          className="rounded-md bg-indigo px-4 py-2 text-small font-bold text-paper disabled:opacity-40"
        >
          {fa.admin.inspect}
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-md bg-error/10 px-3 py-2 text-small text-error">
          {error}
        </p>
      )}

      {data && (
        <div className="flex flex-col gap-4">
          <div className="grid gap-2 text-small sm:grid-cols-3">
            <p className="rounded border-2 border-ink-faint p-3">
              سررسید فعلی: <b dir="ltr">{data.card?.due ? new Date(data.card.due).toLocaleString('fa-IR') : '—'}</b>
            </p>
            <p className="rounded border-2 border-ink-faint p-3">
              وضعیت: <b>{data.card?.state ?? '—'}</b> · مرورها: <b>{data.card?.reps ?? '—'}</b> · لغزش‌ها:{' '}
              <b>{data.card?.lapses ?? '—'}</b>
            </p>
            <p className="rounded border-2 border-ink-faint p-3">
              پروفایل FSRS:{' '}
              <b>
                {data.profile
                  ? `R=${data.profile.desiredRetention} · ${data.profile.optimized ? 'بهینه‌شده' : 'پیش‌فرض'}`
                  : '—'}
              </b>
            </p>
          </div>

          {data.revlogs.length === 0 ? (
            <EmptyState note="این کارت هنوز مرور ثبت‌شده‌ای ندارد." />
          ) : (
            <AdminTable head={['نتیجه', 'بُعد', 'زمان مرور', 'سررسید بعدی']}>
              {data.revlogs.map((revlog, i) => (
                <tr key={i}>
                  <td className="px-3 py-2">
                    <Badge tone={RATING_TONES[revlog.rating] ?? 'neutral'}>{revlog.rating}</Badge>
                  </td>
                  <td dir="ltr" className="px-3 py-2 text-caption">
                    {revlog.facet ?? '—'}
                  </td>
                  <td className="px-3 py-2 text-caption whitespace-nowrap">{faDate(revlog.reviewedAt)}</td>
                  <td className="px-3 py-2 text-caption whitespace-nowrap">{faDate(revlog.dueAfter)}</td>
                </tr>
              ))}
            </AdminTable>
          )}
        </div>
      )}
    </div>
  );
}
