import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getKanaSrsStore, getFsrsProfileStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveKanaSrsCard, type KanaSrsReviewCard } from '@/modules/kana-srs/resolve';
import {
  resolveVocabSrsCardWithContext,
  vocabWordAudioAvailable,
  vocabWordContent,
  type VocabSrsReviewCard,
} from '@/modules/vocab-srs/resolve';
import { wordReadingOf, resolveWordDisplayForm } from '@/modules/vocab-srs/word-form';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { VOCAB_WORD_SOURCE } from '@/modules/review/coverage';
import { KANA_SRS_DIMENSIONS } from '@/modules/kana-srs/scheduler';
import { VOCAB_SRS_FACETS } from '@/modules/vocab-srs/scheduler';
import { KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { KanaLibraryList, type LibraryItem } from './kana-library-list';
import { VocabLibraryList, type VocabLibraryItem } from './vocab-library-list';
import Link from 'next/link';
import { fa } from '@/messages/fa';

/**
 * /library — the Review Library (KANA-REVIEW-V9 §5, 2026-12-06).
 *
 * The Anki-Browse-like repository (mission §5): the learner's actually-taught
 * kana items with search/filter/detail/history and Front/Back previews of
 * every facet template. READ-ONLY by construction — the page renders from
 * the same stores the review session uses, but never writes: no rating
 * buttons, no reveal heartbeat, no session pointer move (mission:
 * «Preview نباید وضعیت FSRS، تاریخچهٔ مرور یا صف کاربر را تغییر دهد»).
 *
 * The architecture knows the other categories (Kanji / Vocabulary / Grammar
 * / Expressions render as «به‌زودی» tabs client-side) — the repository layer
 * is category-shaped from day one, only Kana is operational (mission §3 scope).
 */
export const dynamic = 'force-dynamic';

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active={null} reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-24 pt-10">
          <StudyDoor next="/library" />
        </main>
      </>
    );
  }

  const learnerId = await resolveLearnerId();

  /* Server-side: the list items (real cards) + the facet template previews
   * resolved for EVERY taught kana — the client drawer renders them as-is.
   * Nothing here writes; resolveKanaSrsCard is pure (preview math only). */
  const previews: Record<string, KanaSrsReviewCard> = {};
  const items: LibraryItem[] = [];
  try {
    const store = getKanaSrsStore();
    const now = new Date();
    const cards = await store.listCards(learnerId);
    for (const card of cards) {
      const item = KANA_ITEMS_BY_ID[card.kanaId];
      if (!item) continue; // registry-less rows never render (honest-absent)
      const facets = [];
      let nextDueMs: number | null = null;
      for (const dim of KANA_SRS_DIMENSIONS) {
        const schedule = card.dimensions[dim];
        // resolve the TEMPLATE preview per introduced facet (pure math)
        if (schedule) {
          const preview = resolveKanaSrsCard(
            {
              kanaId: card.kanaId,
              dimension: dim,
              isFocus: card.focusDimension === dim,
              dueAt: schedule.due.toISOString(),
              schedule: {
                state: Number(schedule.state),
                stability: schedule.stability,
                difficulty: schedule.difficulty,
                due: schedule.due,
                ...(schedule.last_review ? { last_review: schedule.last_review } : {}),
                reps: schedule.reps,
                lapses: schedule.lapses,
              },
            },
            now,
            null,
          );
          if (preview) previews[`${card.kanaId}\u0000${dim}`] = preview;
          const dueMs = schedule.due.getTime();
          nextDueMs = nextDueMs === null ? dueMs : Math.min(nextDueMs, dueMs);
          facets.push({
            dimension: dim,
            introduced: true,
            isFocus: card.focusDimension === dim,
          });
        } else {
          // NOT introduced: still resolve the template so the preview shows
          // the facet's future shape (mission §5: تمام قالب‌ها قابل پیش‌نمایش)
          const preview = resolveKanaSrsCard(
            { kanaId: card.kanaId, dimension: dim, isFocus: false, dueAt: now.toISOString() },
            now,
            null,
          );
          if (preview) previews[`${card.kanaId}\u0000${dim}`] = preview;
          facets.push({ dimension: dim, introduced: false });
        }
      }
      items.push({
        category: 'kana',
        kanaId: card.kanaId,
        glyph: item.glyph,
        romaji: item.romaji,
        script: item.script === 'hira' ? 'هیراگانا' : 'کاتاکانا',
        enrolledStation: card.enrolledStation,
        enrolledAt: card.enrolledAt,
        migrated: 'kanaMigratedAt' in card && (card as { kanaMigratedAt?: string }).kanaMigratedAt != null,
        facets,
        nextFocus: card.focusDimension,
        nextDueAt: nextDueMs === null ? null : new Date(nextDueMs).toISOString(),
        reviewCount: KANA_SRS_DIMENSIONS.reduce((n, d) => n + (card.dimensions[d]?.reps ?? 0), 0),
      });
    }
  } catch {
    // store unavailable — the empty list (the client shows the honest empty)
  }

  /* ROOT-FIX §۳ج: the VOCAB repository — the same honest pattern (real
   * cards, per-facet slices, server-resolved front/back previews, zero
   * writes). The tabs are server links (?tab=) so no client state is needed. */
  const vocabItems: VocabLibraryItem[] = [];
  const vocabPreviews: Record<string, VocabSrsReviewCard> = {};
  const vocabChapters = new Set<string>();
  /* WRITING-UX §7: the kanji-display choice rides the previews (the preview
   * IS the review card); the store being down keeps the default (ON). */
  let kanjiDisplayOn = true;
  try {
    const store = getVocabSrsStore();
    const now = new Date();
    const cards = await store.listCards(learnerId);
    /* REVIEW-UNIFY: the previews resolve with the learner's OWN FSRS profile
     * + Knowledge Registry view — the preview card IS the review card. */
    const [profile, learnerKanji, writingOn, speakingOn, kanjiDisplayResolved] = await Promise.all([
      getFsrsProfileStore()
        .get(learnerId)
        .catch(() => null),
      loadVocabLearnerKanji(learnerId),
      store.writingEnabled(learnerId),
      store.speakingEnabled(learnerId),
      store.kanjiDisplayEnabled(learnerId).catch(() => true),
    ]);
    kanjiDisplayOn = kanjiDisplayResolved;
    for (const card of cards) {
      for (const facet of VOCAB_SRS_FACETS) {
        const schedule = card.facets[facet];
        const preview = resolveVocabSrsCardWithContext(
          {
            wordId: card.wordId,
            facet,
            dueAt: schedule?.due.toISOString() ?? now.toISOString(),
            isFocus: card.focusFacet === facet,
            schedule: schedule ?? undefined,
          },
          { profile, learnerKanji, now },
        ).card;
        vocabPreviews[`${card.wordId}\u0000${facet}`] = preview;
      }
      const source = VOCAB_WORD_SOURCE.get(card.wordId);
      if (source) vocabChapters.add(source.chapter);
      /* REVIEW-STABILITY §3/§4: the personalized display form + the honest
       * producibility flags the six-tab preview needs (disabled WITH reason). */
      const content = vocabWordContent(card.wordId);
      const displayTerm = content
        ? resolveWordDisplayForm(
            content.term,
            wordReadingOf(content.term, content.termFurigana, content.readingKana),
            learnerKanji,
          ).form
        : card.wordId;
      vocabItems.push({
        category: 'vocab',
        wordId: card.wordId,
        displayTerm,
        writingAvailable: writingOn,
        speakingOff: !speakingOn,
        speakingNoAudio: speakingOn && !vocabWordAudioAvailable(card.wordId),
        chapter: source?.chapter ?? '',
        stations: source?.stations ?? [],
        enrolledStation: card.enrolledStation,
        enrolledAt: card.enrolledAt,
        facets: VOCAB_SRS_FACETS.map((facet) => {
          const schedule = card.facets[facet];
          return schedule
            ? {
                facet,
                introduced: true,
                isFocus: card.focusFacet === facet,
                stateLabel:
                  schedule.state === 0
                    ? 'تازه'
                    : schedule.state === 1
                      ? 'در حال یادگیری'
                      : schedule.state === 3
                        ? 'بازآموزی'
                        : 'تثبیت‌شده',
                state: Number(schedule.state),
                dueAt: schedule.due.toISOString(),
                reps: schedule.reps,
                lapses: schedule.lapses,
              }
            : { facet, introduced: false };
        }),
        nextFocus: card.focusFacet,
        nextDueAt: Object.values(card.facets)
          .filter((x): x is NonNullable<typeof x> => Boolean(x))
          .map((x) => x.due.getTime())
          .sort((a, b) => a - b)[0]
          ? new Date(
              Object.values(card.facets)
                .filter((x): x is NonNullable<typeof x> => Boolean(x))
                .map((x) => x.due.getTime())
                .sort((a, b) => a - b)[0]!,
            ).toISOString()
          : null,
        reviewCount: VOCAB_SRS_FACETS.reduce((n, f) => n + (card.facets[f]?.reps ?? 0), 0),
      });
    }
  } catch {
    // the empty list stays honest
  }

  const tab = (await searchParams).tab === 'vocab' ? 'vocab' : 'kana';
  const accountDoor = await resolveAccountDoor();

  const TABS = [
    { key: 'kana', label: fa.library.tabKana, active: tab === 'kana', href: '/library?tab=kana' },
    { key: 'vocab', label: fa.library.tabVocab, active: tab === 'vocab', href: '/library?tab=vocab' },
    { key: 'kanji', label: fa.library.tabKanji, active: false, href: null },
    { key: 'grammar', label: fa.library.tabGrammar, active: false, href: null },
    { key: 'phrases', label: fa.library.tabPhrases, active: false, href: null },
  ];

  return (
    <>
      <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active={null} reviewDueCount={0} />
      <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pb-16 pt-4 sm:pt-6">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h3 font-black text-indigo">{fa.library.title}</h1>
          <p className="hidden text-small text-ink-soft sm:block">{fa.library.lead}</p>
        </header>
        {/* ROOT-FIX §۳ج: the real category tabs — kana + vocab live; kanji/
            grammar/phrases render their honest به‌زودی state (no fake content). */}
        <nav aria-label={fa.library.tabsAria} className="mb-4 flex flex-wrap gap-2" data-library-tabs>
          {TABS.map((t) =>
            t.href ? (
              <Link
                key={t.key}
                href={t.href}
                prefetch={false}
                aria-current={t.active ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-caption font-bold transition-colors ${
                  t.active
                    ? 'bg-indigo text-paper'
                    : 'border border-ink-faint/50 bg-card text-ink-soft hover:border-indigo'
                }`}
              >
                {t.label}
              </Link>
            ) : (
              <span
                key={t.key}
                aria-disabled
                className="rounded-full border border-dashed border-ink-faint/40 px-4 py-1.5 text-caption font-bold text-ink-faint"
              >
                {t.label} — {fa.reviewHub.categoryComingSoon}
              </span>
            ),
          )}
        </nav>
        {/* SSR list seeds the client component's first render — the filters
            then re-query the read-only API. Previews are server-resolved. */}
        {tab === 'kana' ? (
          <KanaLibraryList initialItems={items} previews={previews} />
        ) : (
          <VocabLibraryList
            initialItems={vocabItems}
            previews={vocabPreviews}
            chapters={[...new Set([...vocabChapters].filter(Boolean))]}
            kanjiDisplayEnabled={kanjiDisplayOn}
          />
        )}
      </main>
    </>
  );
}
