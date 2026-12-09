'use client';
/**
 * VocabPrefsBar — WRITING-UX §7 (2026-12-09): the learner's own vocab
 * review options, one row above the session.
 *
 *  - نوشتن / گفتاری: the existing facet opt-outs (skip/disable is never a
 *    grade, never a penalty) — toggling re-parks the queue, so the page
 *    re-queries after the POST;
 *  - نمایش کانجی: the §7 choice for the recognition/speaking fronts —
 *    DISPLAY-ONLY, no queue effect, applies immediately.
 *
 * Every toggle is optimistic with an honest revert: a failed POST never
 * leaves the pill lying about the real server state.
 */
import { useCallback, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { fa } from '@/messages/fa';

type PrefKey = 'writing' | 'speaking' | 'kanjiDisplay';

const ENDPOINT: Record<PrefKey, string> = {
  writing: 'writing',
  speaking: 'speaking',
  kanjiDisplay: 'kanji',
};

export function VocabPrefsBar({
  writing,
  speaking,
  kanjiDisplay,
}: {
  writing: boolean;
  speaking: boolean;
  kanjiDisplay: boolean;
}) {
  const router = useRouter();
  const [state, setState] = useState<PrefBooleans>({ writing, speaking, kanjiDisplay });
  const [pending, startTransition] = useTransition();

  const toggle = useCallback(
    (key: PrefKey) => {
      const next = !state[key];
      setState((s) => ({ ...s, [key]: next })); // optimistic
      void (async () => {
        try {
          const res = await fetch(`/api/review/vocab/${ENDPOINT[key]}`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ enabled: next }),
          });
          const json = (await res.json()) as { ok?: boolean; data?: { enabled?: boolean } };
          if (!res.ok || !json.ok) throw new Error('toggle failed');
          const confirmed = json.data?.enabled ?? next;
          setState((s) => ({ ...s, [key]: confirmed }));
          // the writing/speaking opt-out re-parks the queue — the session
          // must re-query; the display-only kanji choice needs no re-query
          if (key !== 'kanjiDisplay') startTransition(() => router.refresh());
        } catch {
          setState((s) => ({ ...s, [key]: !next })); // honest revert
        }
      })();
    },
    [state, router],
  );

  const pill = (key: PrefKey, labelOn: string, labelOff: string, title: string) => {
    const on = state[key];
    return (
      <button
        key={key}
        type="button"
        onClick={() => toggle(key)}
        title={title}
        aria-pressed={on}
        disabled={pending}
        data-vocab-pref={key}
        data-vocab-pref-on={on ? 'true' : 'false'}
        className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-caption font-bold transition-colors ${
          on
            ? 'border-indigo bg-indigo-wash text-indigo-deep'
            : 'border-ink-faint/50 bg-card text-ink-faint line-through'
        } ${pending ? 'opacity-60' : ''}`}
      >
        {on ? labelOn : labelOff}
      </button>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2" data-vocab-prefs-bar>
      {pill(
        'writing',
        fa.vocabReview.writingToggleOn,
        fa.vocabReview.writingToggleOff,
        fa.vocabReview.writingToggleHint,
      )}
      {pill('speaking', fa.vocabReview.speakingToggleOn, fa.vocabReview.speakingToggleOff, '')}
      {pill(
        'kanjiDisplay',
        fa.vocabReview.kanjiDisplayToggle,
        fa.vocabReview.kanjiDisplayToggleOff,
        fa.vocabReview.kanjiDisplayHint,
      )}
    </div>
  );
}

interface PrefBooleans {
  writing: boolean;
  speaking: boolean;
  kanjiDisplay: boolean;
}
