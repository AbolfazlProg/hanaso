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
import { KANA_SRS_DIMENSIONS, predictNextDimension, weaknessOf as kanaWeaknessOf } from '@/modules/kana-srs/scheduler';
import { predictNextFacet, VOCAB_SRS_FACETS, weaknessOf as vocabWeaknessOf } from '@/modules/vocab-srs/scheduler';
import { KANA_ITEMS_BY_ID } from '@/modules/curriculum/content/kana-items';
import { SiteNav, resolveAccountDoor } from '@/components/site-nav';
import { KanaLibraryList, type LibraryItem } from './kana-library-list';
import { VocabLibraryList, type VocabLibraryItem } from './vocab-library-list';
import { GenericLibraryList } from './generic-library-list';
import { LIBRARY_TABS, loadLibraryCategories, type LibraryTabKey } from '@/modules/review/library-categories';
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
 * PRE-RELEASE 2026-12-19 — the registry-driven Repository: the tabs, the
 * counts and the generic browse lists come from the REAL review engines
 * (library-categories.ts), so kanji / grammar / idioms / phrases are first
 * class citizens of the Repository — one source of truth, no «به‌زودی» for
 * anything that is actually implemented, and a future engine joins with a
 * single registry entry.
 */
export const dynamic = 'force-dynamic';

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  if ((await resolveStudyAccess()).mode === 'guest') {
    const accountDoor = await resolveAccountDoor();
    return (
      <>
        <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active={null} reviewDueCount={0} />
        <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 pb-nav-safe pt-10 md:pb-24">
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
      const nextFocus = predictNextDimension(card, now);
      const facets = [];
      for (const dim of KANA_SRS_DIMENSIONS) {
        // resolve the TEMPLATE preview with the KANA's single FSRS card
        const preview = resolveKanaSrsCard(
          {
            kanaId: card.kanaId,
            dimension: dim,
            isFocus: kanaWeaknessOf(card, dim) > 0,
            dueAt: card.card.due.toISOString(),
            schedule: {
              state: Number(card.card.state),
              stability: card.card.stability,
              difficulty: card.card.difficulty,
              due: card.card.due,
              ...(card.card.last_review ? { last_review: card.card.last_review } : {}),
              reps: card.card.reps,
              lapses: card.card.lapses,
            },
          },
          now,
          null,
        );
        if (preview) previews[`${card.kanaId}\u0000${dim}`] = preview;
        facets.push({
          dimension: dim,
          introduced: true,
          isFocus: kanaWeaknessOf(card, dim) > 0,
        });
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
        nextFocus,
        nextDueAt: card.card.due.toISOString(),
        reviewCount: card.card.reps,
      });
    }
  } catch {
    // store unavailable — the empty list (the client shows the honest empty)
  }

  /* ROOT-FIX §۳ج: the VOCAB repository — the same honest pattern (real
   * cards, per-mode slices, server-resolved front/back previews, zero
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
      const valid = card.validFacets ?? VOCAB_SRS_FACETS;
      const nextFocus = predictNextFacet(card, now);
      for (const facet of VOCAB_SRS_FACETS) {
        const preview = resolveVocabSrsCardWithContext(
          {
            wordId: card.wordId,
            facet,
            dueAt: card.card.due.toISOString(),
            isFocus: nextFocus === facet,
            schedule: card.card,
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
      const wordState = Number(card.card.state);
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
        facets: VOCAB_SRS_FACETS.map((facet) =>
          valid.includes(facet)
            ? {
                facet,
                introduced: true,
                isFocus: vocabWeaknessOf(card, facet) > 0,
                stateLabel:
                  wordState === 0
                    ? 'تازه'
                    : wordState === 1
                      ? 'در حال یادگیری'
                      : wordState === 3
                        ? 'بازآموزی'
                        : 'تثبیت‌شده',
                state: wordState,
                dueAt: card.card.due.toISOString(),
                reps: card.facetStats[facet]?.timesSeen ?? 0,
                lapses: card.card.lapses,
              }
            : { facet, introduced: false },
        ),
        nextFocus,
        nextDueAt: card.card.due.toISOString(),
        reviewCount: card.card.reps,
      });
    }
  } catch {
    // the empty list stays honest
  }

  /* PRE-RELEASE 2026-12-19 — the REGISTRY-DRIVEN tabs: the list comes from
   * the real review engines (LIBRARY_TABS), every implemented category
   * renders with its TRUE count (the same stores Review All reads), and the
   * hardcoded «به‌زودی» tabs are gone (a category that is genuinely not
   * implemented would say so — none is, today). */
  const categories = await loadLibraryCategories(learnerId);
  const countByKey = new Map(categories.map((c) => [c.key, c.count]));
  const itemsByKey = new Map(categories.map((c) => [c.key, c.items]));
  const requested = (await searchParams).tab as LibraryTabKey | undefined;
  /* LEARNER-QA L3-0020: without an explicit tab the repository opens on the
   * learner's FIRST POPULATED category — the fixed «kana» default showed a
   * learner with 93 word cards an empty kana list («موردی … پیدا نشد»). */
  const requestedValid = LIBRARY_TABS.some((t) => t.key === requested);
  const firstPopulated = LIBRARY_TABS.find((t) => (countByKey.get(t.key) ?? 0) > 0)?.key;
  const tab: LibraryTabKey = requestedValid ? requested! : (firstPopulated ?? 'kana');
  const accountDoor = await resolveAccountDoor();

  const TABS = LIBRARY_TABS.map((t) => ({
    key: t.key,
    label: t.label,
    active: tab === t.key,
    href: `/library?tab=${t.key}`,
    count: countByKey.get(t.key) ?? 0,
  }));

  return (
    <>
      <SiteNav accountHref={accountDoor.href} accountLabel={accountDoor.label} active={null} reviewDueCount={0} />
      <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pb-nav-safe pt-4 sm:pt-6 md:pb-16">
        <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-h3 font-black text-indigo">{fa.library.title}</h1>
          <p className="hidden text-small text-ink-soft sm:block">{fa.library.lead}</p>
        </header>
        {/* the registry-driven tabs — every IMPLEMENTED category, with its
            TRUE card count from the engine's own store. */}
        <nav aria-label={fa.library.tabsAria} className="mb-4 flex flex-wrap gap-2" data-library-tabs>
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              prefetch={false}
              aria-current={t.active ? 'page' : undefined}
              data-library-tab={t.key}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-caption font-bold transition-colors ${
                t.active
                  ? 'bg-indigo text-paper'
                  : 'border border-ink-faint/50 bg-card text-ink-soft hover:border-indigo'
              }`}
            >
              {t.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-micro ${t.active ? 'bg-paper text-indigo-deep' : 'bg-surface-warm text-ink-faint'}`}
                data-library-tab-count={t.key}
              >
                {new Intl.NumberFormat('fa-IR').format(t.count)}
              </span>
            </Link>
          ))}
        </nav>
        {/* SSR list seeds the client component's first render — the filters
            then re-query the read-only API. Previews are server-resolved. */}
        {tab === 'kana' ? (
          <KanaLibraryList initialItems={items} previews={previews} />
        ) : tab === 'vocab' ? (
          <>
            <VocabLibraryList
              initialItems={vocabItems}
              previews={vocabPreviews}
              chapters={[...new Set([...vocabChapters].filter(Boolean))]}
              kanjiDisplayEnabled={kanjiDisplayOn}
            />
            {/* CP8 — the two-label law: the old «عبارت‌ها» tab's single-word
                rows (はい، いいえ…) are واژه — they browse under THIS tab as
                their own honest section (generic rows, the same read-only
                list). Nothing is dropped, nothing mislabeled. */}
            {(itemsByKey.get('vocab') ?? []).length > 0 ? (
              <section className="mt-6 flex flex-col gap-2" data-library-lesson-words>
                <h2 className="text-body font-black text-indigo">{fa.library.lessonWordsSection}</h2>
                <GenericLibraryList items={itemsByKey.get('vocab') ?? []} categoryKey="lesson-words" />
              </section>
            ) : null}
          </>
        ) : (
          /* the shared generic browse list — one component, every engine. */
          <GenericLibraryList items={itemsByKey.get(tab) ?? []} categoryKey={tab} />
        )}
      </main>
    </>
  );
}
