import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getFsrsProfileStore, getFsrsReviewStore, getReviewAllSessionStore, getVocabSrsStore } from '@/lib/poc/stores';
import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { resolveReviewStats } from '@/modules/review/stats';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { resolveKanjiSrsCard } from '@/modules/kanji-srs/resolve';
import { loadKanjiLearnerContext } from '@/modules/kanji-srs/learner-view';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { resolveReviewCardWithContext } from '@/modules/fsrs/item-registry';
import { AllReviewRunner, type AllRunnerEntry } from './all-review-runner';
import { buildReviewAllQueue, reviewAllRefKey } from '@/modules/review/all-queue';
import { ReviewPageShell } from '@/components/review-card/review-page-shell';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';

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
  let loadFailed = false;
  /* R4 (2026-12-10): the mixed-session counter counts PRIMARY items — one
   * per kana / word / legacy card — never the method slots. */
  let primaryOrder: number[] = [];
  let primaryTotal = 0;
  let stats: Awaited<ReturnType<typeof resolveReviewStats>> | null = null;
  try {
    const now = new Date();
    /* the controlled backfill (§۲) — best-effort, idempotent */
    await backfillReviewEnrollments(learnerId, now).catch(() => undefined);
    stats = await resolveReviewStats(learnerId, now).catch(() => null);

    const store = getReviewAllSessionStore();
    const session = await store.ensureSession(learnerId, now);
    /* The pinned session stores only refs; resolve each ref with its live
     * FSRS schedule so the shared RatingButtons show the REAL per-button
     * intervals on kana/vocab cards too (one queue build, mapped by refKey). */
    const freshAll = await buildReviewAllQueue(learnerId, now, 200);
    const freshByKey = new Map(freshAll.map((e) => [reviewAllRefKey(e), e]));
    /* WRITING-UX §7: the kanji-display choice rides every vocab entry (the
     * embedded runner's fronts must match /review/vocab). */
    /* ROOT-FIX §6 (Issue #247) — the legacy entries resolve with their live
     * FSRS Card + the learner's profile, so the shared RatingButtons show the
     * REAL per-button intervals on legacy cards too (one due-with-schedule
     * scan feeds the map; an entry no longer due renders honest-absent). */
    const [profile, learnerKanji, vocabKanjiDisplay, legacyDue, kanjiLearnerCtx] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadVocabLearnerKanji(learnerId),
      getVocabSrsStore()
        .kanjiDisplayEnabled(learnerId)
        .catch(() => true),
      getFsrsReviewStore()
        .listDueWithSchedule(learnerId, now, 50)
        .catch(() => []),
      loadKanjiLearnerContext(learnerId),
    ]);
    const legacyScheduleById = new Map(legacyDue.map((l) => [l.itemId, l]));

    const slice = session.queue.slice(session.position, session.position + 200);
    // one ordinal per DISTINCT primary item (kind + id), in session order
    const ordinalByKey = new Map<string, number>();
    for (const ref of session.queue) {
      const key = `${ref.kind}\u0000${ref.id}`;
      if (!ordinalByKey.has(key)) ordinalByKey.set(key, ordinalByKey.size + 1);
    }
    primaryTotal = ordinalByKey.size;
    primaryOrder = slice.map((ref) => ordinalByKey.get(`${ref.kind}\u0000${ref.id}`) ?? 0);
    entries = slice.map((ref): AllRunnerEntry => {
      const refKey = `${ref.kind}\u0000${ref.id}\u0000${ref.slot ?? ''}`;
      if (ref.kind === 'kana') {
        const resolved = resolveKanaSrsCard(
          {
            kanaId: ref.id,
            dimension: (ref.slot ?? 'recognition') as Parameters<typeof resolveKanaSrsCard>[0]['dimension'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: freshByKey.get(refKey)?.schedule as
              Parameters<typeof resolveKanaSrsCard>[0]['schedule'] | undefined,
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
            schedule: freshByKey.get(refKey)?.schedule as
              Parameters<typeof resolveVocabSrsCardWithContext>[0]['schedule'] | undefined,
          },
          { profile, learnerKanji, now },
        );
        return { kind: 'vocab', refKey, vocabCard: resolved.card, vocabKanjiDisplay };
      }
      if (ref.kind === 'kanji') {
        const resolved = resolveKanjiSrsCard(
          {
            kanjiId: ref.id,
            facet: (ref.slot ?? 'meaning-recognition') as Parameters<typeof resolveKanjiSrsCard>[0]['facet'],
            dueAt: now.toISOString(),
            isFocus: false,
            schedule: freshByKey.get(refKey)?.schedule as
              Parameters<typeof resolveKanjiSrsCard>[0]['schedule'] | undefined,
          },
          { profile, learner: kanjiLearnerCtx, now },
        );
        return resolved.resolved
          ? { kind: 'kanji', refKey, kanjiCard: resolved.card }
          : { kind: 'kanji', refKey }; // honest unresolvable → skip-only card
      }
      const legacyResolved = resolveReviewCardWithContext(
        ref.id,
        (ref.slot ?? 'w') as Parameters<typeof resolveReviewCardWithContext>[1],
        {
          schedule: legacyScheduleById.get(ref.id)?.schedule,
          now,
          profile,
        },
      );
      return { kind: 'legacy', refKey, legacyCard: legacyResolved };
    });
    initialIndex = 0; // the slice STARTS at the session pointer — index 0 IS the current card
  } catch {
    loadFailed = true;
  }

  const accountDoor = await resolveAccountDoor();

  return (
    <>
      <SiteNav
        accountHref={accountDoor.href}
        accountLabel={accountDoor.label}
        active="review"
        reviewDueCount={stats?.totalDue ?? null}
      />
      <ReviewPageShell>
        <AllReviewRunner
          entries={entries}
          loadFailed={loadFailed}
          initialIndex={initialIndex}
          primaryOrder={primaryOrder}
          primaryTotal={primaryTotal}
        />
      </ReviewPageShell>
    </>
  );
}
