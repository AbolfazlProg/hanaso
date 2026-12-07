import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsReviewStore, getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

/**
 * /review — FIX-B (owner 2026-12-07): the REVIEW HUB.
 *
 * The old page force-forwarded kana-only learners to /review/kana (no
 * choice, no overview — «هیچ اپشنی برای مرور کردن نیست»). The hub lists the
 * learner's REAL review surfaces with their true due counts; the learner
 * picks. Every count is best-effort (a store failure reads as 0 — the hub
 * stays reachable, the surface itself reports its own failure honestly).
 */
export const dynamic = 'force-dynamic';

async function safeCount(fn: () => Promise<number>): Promise<number> {
  try {
    return await fn();
  } catch {
    return 0;
  }
}

export default async function ReviewPage() {
  // The STUDY GATE (owner 2026-11-25): review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();
  const now = new Date();

  /* Best-effort one-time legacy carry so both surfaces agree on the count. */
  try {
    await getKanaSrsStore().migrateLegacyKanaCards(learnerId, now);
  } catch {
    // ignore — /review/kana retries the idempotent migration
  }

  const [kanaDue, vocabDue, legacyDue] = await Promise.all([
    safeCount(() => getKanaSrsStore().countDue(learnerId, now)),
    safeCount(() => getVocabSrsStore().countDue(learnerId, now)),
    safeCount(async () => {
      const legacy = await getFsrsReviewStore().listDue(learnerId, now, 200);
      return legacy.filter((c) => c.kind !== 'kn' && c.kind !== 'kn-migrated').length;
    }),
  ]);

  const totalDue = kanaDue + vocabDue + legacyDue;
  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={totalDue}
      />
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-24 pt-10">
        <header className="mb-6 flex flex-col gap-2">
          <h1 className="text-h1 font-black text-indigo">{fa.reviewHub.title}</h1>
          <p className="text-lead text-ink-soft">{fa.reviewHub.lead}</p>
        </header>

        <div className="flex flex-col gap-3">
          {/* ——— مرور کانا ——— */}
          <Link
            href="/review/kana"
            className="group flex flex-col gap-1 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card transition-colors hover:border-indigo hover:bg-indigo-wash"
            data-review-hub="kana"
          >
            <span className="flex items-center justify-between gap-2">
              <span className="text-h3 font-black text-ink group-hover:text-indigo-deep">
                {fa.reviewHub.kanaTitle}
              </span>
              {kanaDue > 0 ? (
                <span className="rounded-full bg-indigo px-3 py-1 text-caption font-bold text-paper">
                  {fa.reviewHub.dueCount(kanaDue)}
                </span>
              ) : null}
            </span>
            <span className="text-small text-ink-soft">{fa.reviewHub.kanaLead}</span>
          </Link>

          {/* ——— مرور واژگان ——— */}
          <Link
            href="/review/vocab"
            className="group flex flex-col gap-1 rounded-2xl border-2 border-indigo/30 bg-card p-5 shadow-card transition-colors hover:border-indigo hover:bg-indigo-wash"
            data-review-hub="vocab"
          >
            <span className="flex items-center justify-between gap-2">
              <span className="text-h3 font-black text-ink group-hover:text-indigo-deep">
                {fa.reviewHub.vocabTitle}
              </span>
              {vocabDue > 0 ? (
                <span className="rounded-full bg-indigo px-3 py-1 text-caption font-bold text-paper">
                  {fa.reviewHub.dueCount(vocabDue)}
                </span>
              ) : null}
            </span>
            <span className="text-small text-ink-soft">{fa.reviewHub.vocabLead}</span>
          </Link>

          {/* ——— کارت‌های عمومی قدیمی (فقط اگر واقعاً کارت غیر-کانا/غیر-واژه سرِ قرار باشد) ——— */}
          {legacyDue > 0 ? (
            <Link
              href="/review/legacy"
              className="group flex flex-col gap-1 rounded-2xl border border-ink-faint/30 bg-card p-5 shadow-card transition-colors hover:border-indigo hover:bg-indigo-wash"
              data-review-hub="legacy"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-h3 font-black text-ink group-hover:text-indigo-deep">
                  {fa.reviewHub.legacyTitle}
                </span>
                <span className="rounded-full bg-indigo px-3 py-1 text-caption font-bold text-paper">
                  {fa.reviewHub.dueCount(legacyDue)}
                </span>
              </span>
              <span className="text-small text-ink-soft">{fa.reviewHub.legacyLead}</span>
            </Link>
          ) : null}
        </div>

        {totalDue === 0 ? (
          <p className="mt-6 rounded-xl border border-success/50 bg-card px-4 py-3 text-small text-ink-soft">
            {fa.reviewHub.emptyNote}
          </p>
        ) : null}
      </main>
    </>
  );
}
