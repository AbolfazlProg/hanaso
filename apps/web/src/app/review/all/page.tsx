import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getReviewAllSessionStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
import { AllReviewRunner, type AllRunnerEntry } from './all-review-runner';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { fa } from '@/messages/fa';

/**
 * /review/all — ROOT-FIX mission §۶ (2026-12-08): the ONE intelligent cycle
 * over every ACTIVE review category.
 *
 * The pinned MIXED session (review_all_sessions) is ensured/reconciled
 * server-side (the §۴ live-merge), its remaining slice is resolved into real
 * cards (kana → kana registry, vocab → chapter words, legacy → the item
 * registry) and handed to the unified runner, which renders each entry via
 * its own surface's embedded runner. One queue, real FSRS order, category
 * sessions untouched, no invented cards — an entry whose content vanished
 * renders an honest skip-only card.
 */
export const dynamic = 'force-dynamic';

export default async function ReviewAllPage() {
  // The STUDY GATE: review is a study surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/review/all" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  let entries: AllRunnerEntry[] = [];
  let initialIndex = 0;
  let totalDue = 0;
  let loadFailed = false;
  try {
    const now = new Date();
    /* the controlled backfill (§۲) — best-effort, idempotent */
    await backfillReviewEnrollments(learnerId, now).catch(() => undefined);

    const store = getReviewAllSessionStore();
    const session = await store.ensureSession(learnerId, now);
    /* WRITING-UX §7: the kanji-display choice rides every vocab entry (the
     * embedded runner's fronts must match /review/vocab). */
    const [profile, learnerKanji, vocabKanjiDisplay] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadVocabLearnerKanji(learnerId),
      getVocabSrsStore()
        .kanjiDisplayEnabled(learnerId)
        .catch(() => true),
    ]);

    const slice = session.queue.slice(session.position, session.position + 50);
    entries = slice.map((ref): AllRunnerEntry => {
      const refKey = `${ref.kind}\u0000${ref.id}\u0000${ref.slot ?? ''}`;
      if (ref.kind === 'kana') {
        const resolved = resolveKanaSrsCard(
          {
            kanaId: ref.id,
            dimension: (ref.slot ?? 'recognition') as Parameters<typeof resolveKanaSrsCard>[0]['dimension'],
            dueAt: now.toISOString(),
            isFocus: false,
          },
          now,
          profile,
        );
        return { kind: 'kana', refKey, kanaCard: resolved ?? undefined };
      }
      if (ref.kind === 'vocab') {
        const resolved = resolveVocabSrsCardWithContext(
          {
            wordId: ref.id,
            facet: (ref.slot ?? 'recognition') as Parameters<typeof resolveVocabSrsCardWithContext>[0]['facet'],
            dueAt: now.toISOString(),
            isFocus: false,
          },
          { profile, learnerKanji, now },
        );
        return { kind: 'vocab', refKey, vocabCard: resolved.card, vocabKanjiDisplay };
      }
      const legacyResolved = resolveReviewCard(ref.id, (ref.slot ?? 'w') as Parameters<typeof resolveReviewCard>[1]);
      return { kind: 'legacy', refKey, legacyCard: legacyResolved };
    });
    initialIndex = 0; // the slice STARTS at the session pointer — index 0 IS the current card

    const stats = await resolveReviewStats(learnerId, now);
    totalDue = stats.totalDue ?? 0;
  } catch {
    loadFailed = true;
  }

  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active="review" reviewDueCount={null} />
      <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-16 pt-4 sm:pt-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h3 font-black text-indigo">{fa.vocabReview.allTitle}</h1>
          <p className="hidden text-small text-ink-soft sm:block">{fa.vocabReview.allLead}</p>
        </header>
        <AllReviewRunner entries={entries} totalDue={totalDue} loadFailed={loadFailed} initialIndex={initialIndex} />
      </main>
    </>
  );
}
