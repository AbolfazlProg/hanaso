'use client';

/**
 * HANASO — the in-home daily-goal editor (FINAL-UX CP-4).
 *
 * The learner sets or changes today's goal WITHOUT leaving Home: a small
 * dialog with the current value, the same off/۵/۱۰/۲۰/custom 1..500 law the
 * settings page uses, Save/Cancel, honest validation + a failure message.
 * A successful save calls router.refresh() so the server-rendered card (and
 * every other honest number on Home) updates from the SAME source; a failed
 * save keeps the previous value.
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Target } from 'lucide-react';

import { fa } from '@/messages/fa';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { notify } from '@/lib/toast';

const PRESETS = [5, 10, 20] as const;

export function GoalEditDialog({
  dailyGoal,
  variant,
}: {
  dailyGoal: number | null;
  /** 'set' = the no-goal quiet state's primary CTA; 'change' = the compact
   *  edit affordance on a card that already has a goal. */
  variant: 'set' | 'change';
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [goal, setGoal] = useState<number | null>(dailyGoal);
  const [custom, setCustom] = useState<string>(
    dailyGoal !== null && ![5, 10, 20].includes(dailyGoal) ? String(dailyGoal) : '',
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openDialog = () => {
    setGoal(dailyGoal);
    setCustom(dailyGoal !== null && ![5, 10, 20].includes(dailyGoal) ? String(dailyGoal) : '');
    setError(null);
    setOpen(true);
  };

  const choose = (next: number | null) => {
    setGoal(next);
    if (next === null || [5, 10, 20].includes(next)) setCustom('');
  };

  const customNumber = Number(custom);
  const customValid =
    custom.trim() !== '' && Number.isInteger(customNumber) && customNumber >= 1 && customNumber <= 500;

  const save = async () => {
    const next = custom.trim() !== '' ? (customValid ? customNumber : null) : goal;
    if (custom.trim() !== '' && !customValid) {
      setError(fa.home.goalEditInvalid);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/settings/prefs', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dailyGoal: next }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !json?.ok) throw new Error('save failed');
      setOpen(false);
      notify('success', fa.settings.goalSaved);
      /* the server re-renders Home — the card + every honest number updates
       * from the same source, so nothing can drift from the saved value. */
      router.refresh();
    } catch {
      setError(fa.settings.goalFailed); // the previous value stays
    } finally {
      setSaving(false);
    }
  };

  const trigger =
    variant === 'set' ? (
      <button
        type="button"
        onClick={openDialog}
        className="flex h-11 shrink-0 items-center rounded-md border-2 border-indigo px-4 text-small font-bold text-indigo transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        data-goal-edit-trigger="set"
      >
        {fa.home.goalCardSetCta}
      </button>
    ) : (
      <button
        type="button"
        onClick={openDialog}
        className="flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-ink-faint px-3 text-caption font-bold text-ink-soft transition-colors hover:border-indigo hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
        data-goal-edit-trigger="change"
      >
        <Target aria-hidden className="size-3.5" />
        {fa.home.goalEditCta}
      </button>
    );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-sm" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-h3 font-black text-indigo">{fa.home.goalEditTitle}</DialogTitle>
          <DialogDescription className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.settings.goalBody}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3" data-goal-edit-dialog>
          <div role="radiogroup" aria-label={fa.settings.goalTitle} className="flex flex-wrap gap-2">
            <button
              type="button"
              role="radio"
              aria-checked={goal === null}
              onClick={() => choose(null)}
              className={[
                'min-h-11 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
                goal === null
                  ? 'border-indigo bg-indigo-wash text-indigo'
                  : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
              ].join(' ')}
            >
              {fa.settings.goalOff}
            </button>
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                role="radio"
                aria-checked={goal === preset}
                onClick={() => choose(preset)}
                className={[
                  'min-h-11 rounded-md border-2 px-4 text-small font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai',
                  goal === preset
                    ? 'border-indigo bg-indigo-wash text-indigo'
                    : 'border-ink-faint bg-card text-ink-soft hover:border-ink-soft hover:text-ink',
                ].join(' ')}
              >
                {new Intl.NumberFormat('fa-IR').format(preset)}
              </button>
            ))}
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-small font-bold text-ink">{fa.settings.goalCustom}</span>
            <input
              type="number"
              min={1}
              max={500}
              inputMode="numeric"
              value={custom}
              onChange={(e) => {
                setCustom(e.target.value);
                setGoal(null);
              }}
              placeholder="۱ تا ۵۰۰"
              className="h-11 rounded-md border border-ink-faint bg-paper px-3 text-body text-ink focus:border-ai focus:outline-2 focus:outline-offset-2 focus:outline-ai"
            />
          </label>

          {error ? (
            <p role="alert" className="text-small font-bold text-error">
              {error}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-11 rounded-md border-2 border-ink-faint px-4 text-small font-bold text-ink-soft transition-colors hover:border-ink-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
            >
              {fa.common.cancel}
            </button>
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="min-h-11 rounded-md bg-indigo px-5 text-small font-bold text-paper transition-colors hover:bg-indigo-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-60"
            >
              {fa.common.save}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
