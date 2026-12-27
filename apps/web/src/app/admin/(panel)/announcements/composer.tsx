/**
 * HANASO — the announcement composer (client, OWNER ADMIN PANEL 2026-12-27).
 * Preview panel (how the push will look), audience selector, optional
 * scheduling, and the immediate send with the typed word «ارسال».
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';

const AUDIENCES = [
  { value: 'all', label: fa.admin.audienceAll },
  { value: 'active', label: fa.admin.audienceActive },
  { value: 'inactive', label: fa.admin.audienceInactive },
  { value: 'selected', label: fa.admin.audienceSelected },
] as const;

export function AnnouncementComposer() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState<'all' | 'active' | 'inactive' | 'selected'>('all');
  const [selected, setSelected] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [word, setWord] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const selectedIds = selected
    .split(/[,،\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  async function save(kind: 'draft' | 'schedule' | 'send') {
    if (busy) return;
    setBusy(true);
    setError(null);
    setStatus(null);
    try {
      const payload: Record<string, unknown> = { title, body, audience };
      if (audience === 'selected') payload.audienceUserIds = selectedIds;
      if (kind === 'schedule' && scheduledAt) payload.scheduledAt = new Date(scheduledAt).toISOString();

      let res = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const failBody = (await res.json().catch(() => null)) as { error?: { message: string } } | null;
        throw new Error(failBody?.error?.message ?? 'ساخت اطلاعیه ناموفق بود.');
      }
      const created = (await res.json()) as { ok: boolean; data: { id: string } };
      const id = created.data.id;

      if (kind === 'send') {
        res = await fetch(`/api/admin/announcements/${id}`, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-admin-confirm': encodeURIComponent(word.trim()),
          },
          body: JSON.stringify({ action: 'send' }),
        });
        if (!res.ok) {
          const failBody = (await res.json().catch(() => null)) as { error?: { message: string } } | null;
          throw new Error(failBody?.error?.message ?? 'ارسال ناموفق بود.');
        }
        const sent = (await res.json()) as { ok: boolean; data: { sent: number; delivered: number } };
        setStatus(
          `ارسال شد — تحویل ${new Intl.NumberFormat('fa-IR').format(sent.data.delivered)} از ${new Intl.NumberFormat('fa-IR').format(sent.data.sent)} کاربر.`,
        );
        setWord('');
      } else {
        setStatus(kind === 'schedule' ? 'زمان‌بندی شد.' : 'پیش‌نویس ذخیره شد.');
      }
      setTitle('');
      setBody('');
      setScheduledAt('');
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const canSave =
    title.trim().length >= 3 && body.trim().length >= 3 && (audience !== 'selected' || selectedIds.length > 0);
  const canSend = canSave && word.trim() === 'ارسال' && !scheduledAt;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* form */}
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-small font-bold text-ink">{fa.admin.annTitle} (۳ تا ۸۰ نویسه)</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={80}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-indigo"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-small font-bold text-ink">{fa.admin.annBody} (۳ تا ۵۰۰ نویسه)</span>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            maxLength={500}
            className="rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-indigo"
          />
        </label>

        <fieldset className="flex flex-col gap-1">
          <span className="text-small font-bold text-ink">{fa.admin.annAudience}</span>
          <div className="flex flex-wrap gap-2">
            {AUDIENCES.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setAudience(option.value)}
                aria-pressed={audience === option.value}
                className={`rounded-full px-3 py-1.5 text-caption font-bold ${
                  audience === option.value ? 'bg-indigo text-paper' : 'bg-surface-sunken text-ink'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {audience === 'selected' && (
            <>
              <textarea
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                rows={2}
                dir="ltr"
                placeholder="id1, id2, …"
                className="mt-1 rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-caption outline-none focus:border-indigo"
              />
              <p className="text-caption text-ink-soft">{fa.admin.audienceSelectedHint}</p>
            </>
          )}
        </fieldset>

        <label className="flex flex-col gap-1">
          <span className="text-small font-bold text-ink">{fa.admin.annSchedule}</span>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="w-fit rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-indigo"
          />
          <span className="text-caption text-ink-soft">{fa.admin.annScheduleHint}</span>
        </label>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!canSave || busy}
            onClick={() => save('draft')}
            className="rounded-md border-2 border-indigo px-4 py-2 text-small font-bold text-indigo disabled:opacity-40"
          >
            ذخیرهٔ پیش‌نویس
          </button>
          <button
            type="button"
            disabled={!canSave || busy || !scheduledAt}
            onClick={() => save('schedule')}
            className="rounded-md bg-ai px-4 py-2 text-small font-bold text-paper disabled:opacity-40"
          >
            زمان‌بندی
          </button>
        </div>

        {/* immediate send — sensitive */}
        <div className="mt-3 rounded-md border-2 border-error/40 p-3">
          <p className="mb-2 text-small font-bold text-error">{fa.admin.annSendNow}</p>
          <label className="mb-2 flex flex-col gap-1">
            <span className="text-caption text-ink">{fa.admin.annSendConfirm}</span>
            <input
              value={word}
              onChange={(e) => setWord(e.target.value)}
              className="w-56 rounded-md border-2 border-ink-faint bg-card px-3 py-2 text-small outline-none focus:border-error"
            />
          </label>
          <button
            type="button"
            disabled={!canSend || busy}
            onClick={() => save('send')}
            className="rounded-md bg-error px-4 py-2 text-small font-black text-paper disabled:opacity-40"
          >
            {busy ? '…' : fa.admin.annSendNow}
          </button>
        </div>

        {status && <p className="rounded-md bg-success/10 px-3 py-2 text-small font-bold text-success">{status}</p>}
        {error && (
          <p role="alert" className="rounded-md bg-error/10 px-3 py-2 text-small font-bold text-error">
            {error}
          </p>
        )}
      </div>

      {/* preview */}
      <div>
        <p className="mb-2 text-small font-bold text-ink-soft">{fa.admin.annPreview}</p>
        <div className="mx-auto max-w-sm rounded-2xl border-2 border-ink-faint bg-card p-4 shadow-sm" dir="rtl">
          <p className="text-caption text-ink-faint">هاناسو · الان</p>
          <p className="mt-1 text-body font-black text-ink">{title || 'عنوان اطلاعیه'}</p>
          <p className="mt-1 text-small text-ink-soft">{body || 'متن اطلاعیه همین‌جا نمایش داده می‌شود.'}</p>
          <p className="mt-2 text-micro text-ink-faint">h‌anaso.ir</p>
        </div>
      </div>
    </div>
  );
}
