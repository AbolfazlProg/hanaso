import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Lock, Repeat2 } from 'lucide-react';
import { loadChapterBundle, chapterAccessStatus } from '@/modules/curriculum/server';
import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { getStationProgressStore } from '@/lib/poc/stores';
import { previewUnlockAll, unlockAllMode } from '@/lib/preview';
import { composeStationRunnerData } from '@/modules/curriculum/station-payload';
import { StationRunner } from '@/components/curriculum/station-runner';
import { ChapterLockedNotice } from '@/components/curriculum/chapter-locked-notice';
import { fa } from '@/messages/fa';
import { MixedFaJaText } from '@/components/curriculum/mixed-fa-ja-text';

/**
 * /learn/[chapter]/journey/[station] — TASK-LEARNING-01 page 4+5: the STATION
 * (lesson engine) page. One renderer for EVERY station type — the content drives
 * what renders (blocks in authored order); this page never special-cases types.
 * Answer keys are stripped server-side (SKL-013); grading round-trips the API.
 *
 * OFFLINE-FIRST CP-1 (2026-12-23): the payload composition moved into the ONE
 * shared composer (`composeStationRunnerData`) — the online page and the
 * offline lesson-pack API now compose the EXACT same answer-stripped payload,
 * byte-identical, never a parallel simplification.
 *
 * Issue #94 (Wave 3): deep links respect the chapter soft lock — a locked chapter
 * renders the SAME notice as the journey page (chapterAccessStatus, DD-117/120).
 *
 * TASK-HANASO-17:
 * - `?mode=review` — LESSON REPLAY (§۶): a completed lesson re-opens from the
 *   TOP with the full content (audio, exercises) and re-registers NOTHING —
 *   the map's «مرور» rows deep-link here.
 * - `?restart=1` — expired-resume restart (§۸): the walk starts from block 0
 *   with the neutral notice (the 7-day policy dropped the old anchor).
 * - the header's back link and the completion CTA both return to the map
 *   SECTION of this station (`?s=` — §۷ «بازگشت به همان مسیر و Section»).
 */
/** Progress-aware (chapter access store) — dynamic render. */
export const dynamic = 'force-dynamic';

export default async function StationPage({
  params,
  searchParams,
}: {
  params: Promise<{ chapter: string; station: string }>;
  searchParams: Promise<{ mode?: string; restart?: string; block?: string }>;
}) {
  const { chapter: chapterSlug, station: stationSlug } = await params;
  const { mode, restart, block } = await searchParams;

  /* The composer is the single payload source — it loads/validates the
   * chapter bundle itself; a bad slug answers notFound the way the old
   * inline code did. */
  const data = composeStationRunnerData(chapterSlug, stationSlug, {
    replay: mode === 'review',
    restart: restart === '1',
    block,
  });
  if (!data) notFound();

  /*
   * The STUDY GATE (owner 2026-11-25): lists are open, READING is for
   * accounts. A guest gets the door (with this lesson as the return path)
   * before any content is composed — the page never ships lesson material
   * to a logged-out visitor. The owner's preview cookie passes (QA).
   */
  const studyAccess = await resolveStudyAccess();
  if (studyAccess.mode === 'guest') {
    return <StudyDoor next={`/learn/${chapterSlug}/journey/${stationSlug}`} />;
  }

  const bundleForGates = loadChapterBundle(chapterSlug);
  const chapter = bundleForGates.chapter;
  const station = chapter.stations.find((s) => s.slug === stationSlug)!;

  // #94: the station walk is gated exactly like the journey map.
  const learnerId = await resolveLearnerId();
  const access = await chapterAccessStatus(chapter, learnerId);
  if (access.locked) {
    return (
      <ChapterLockedNotice
        chapterTitleFa={chapter.titleFa}
        prerequisiteSlug={access.prerequisiteSlug}
        prerequisiteTitleFa={access.prerequisiteTitleFa}
      />
    );
  }

  /*
   * UX-AUDIT #137 (root C — the gate at ENTRY, not at the completion POST):
   * the station page refuses to SERVE a walk whose prerequisites are unmet —
   * the learner sees which lesson to finish first, before investing a single
   * step (the API entry gate enforces the same rule server-side for every
   * walk action; this notice is the UI face of that gate). The temporary
   * open mode keeps its bypass — one contract with the API.
   */
  const openMode = unlockAllMode() || (await previewUnlockAll());
  if (!openMode && station.prerequisites.length > 0) {
    const prereqStates = await getStationProgressStore().listForUnit(learnerId, station.prerequisites);
    const unmet = station.prerequisites.filter((slug) => {
      const st = prereqStates.find((s) => s.stationSlug === slug);
      return !st || st.status === 'in_progress';
    });
    if (unmet.length > 0) {
      const byTitle = new Map(chapter.stations.map((s) => [s.slug, s.titleFa]));
      const ordered = unmet
        .map((slug) => ({ slug, order: chapter.stations.find((s) => s.slug === slug)?.order ?? 0 }))
        .sort((a, b) => a.order - b.order);
      const first = ordered[0]!;
      return (
        <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
          <span
            aria-hidden
            className="grid size-16 place-items-center rounded-full border-2 border-dashed border-ink-faint text-ink-faint"
          >
            <Lock className="size-7" />
          </span>
          <h1 className="text-h2 font-black text-indigo">{fa.curriculum.stationLockedTitle}</h1>
          <p className="max-w-md text-body leading-[var(--leading-fa)] text-ink">
            این درس هنوز باز نشده — برای شروعش ابتدا «{byTitle.get(first.slug) ?? first.slug}» را کامل کن.
          </p>
          <Link
            href={`/learn/${chapterSlug}/journey/${first.slug}`}
            className="flex h-12 items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
          >
            {fa.curriculum.goPrerequisite}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </main>
      );
    }
  }

  return (
    /* TASK-LEARNING-09 §۳/§۴ — the lesson container grows with the screen:
     * phones stay compact (42rem), tablets get real horizontal room (50rem),
     * laptops 64rem, desktops cap at 72rem (≈1152px — the task's 1100–1250
     * band). The KanaCard is a @container, so ITS layout responds to the
     * actual card width, not to device names. */
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-6 md:max-w-[50rem] lg:max-w-[64rem] xl:max-w-[72rem]">
      <header className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-faint bg-paper/95 px-4 py-3 backdrop-blur">
        <Link
          href={data.mapHref}
          className="flex h-11 items-center gap-1 rounded-md border border-ink-faint px-3 text-small font-bold text-ink transition-colors hover:bg-surface-warm"
        >
          <ArrowRight aria-hidden className="size-4" />
          {fa.curriculum.backToJourney}
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-body font-black text-indigo">
            <MixedFaJaText text={data.stationTitleFa} />
          </h1>
          {/* JOURNEY-FIX 2026-11-23 §۱: the breadcrumb chapter title embeds a
              Japanese run — shared mixed-direction renderer, not raw text. */}
          <p className="truncate text-caption text-ink-soft">
            <MixedFaJaText text={data.chapterTitleFa} />
          </p>
        </div>
        {data.replayMode ? (
          /* TASK-HANASO-17 replay badge: full content, nothing re-registered. */
          <p className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-3 py-1 text-caption font-bold text-paper">
            <Repeat2 aria-hidden className="size-3.5" />
            {fa.curriculum.replayModeBadge}
          </p>
        ) : !data.station.core ? (
          <p className="rounded-full border border-ai px-3 py-1 text-caption text-ai">
            {fa.curriculum.stationOptional}
          </p>
        ) : null}
      </header>
      <div className="my-auto flex flex-col gap-6 py-8">
        <div className="flex flex-col gap-1">
          <p className="text-lead text-ink-soft">
            <MixedFaJaText text={data.stationObjectiveFa} />
          </p>
        </div>

        <StationRunner
          chapterSlug={data.chapterSlug}
          station={data.station}
          chapter={data.chapter}
          dialogueFirstListen={data.dialogueFirstListen}
          clientExercises={data.clientExercises}
          dialogueItemLabels={data.dialogueItemLabels}
          dialogue={data.dialogue}
          dialogueScene={data.dialogueScene}
          audioByLine={data.audioByLine}
          audioFallbackByLine={data.audioFallbackByLine}
          audioAvailable={data.audioAvailable}
          wordAudioByWord={data.wordAudioByWord}
          kanjiDataByKanjiId={data.kanjiDataByKanjiId}
          kanaAudioByKanaId={data.kanaAudioByKanaId}
          hostWordAudioByKanaId={data.hostWordAudioByKanaId}
          exampleAudioByWord={data.exampleAudioByWord}
          nextCoreStation={data.nextCoreStation}
          gateOpen={data.gateOpen}
          initialBlockId={data.initialBlockId}
          replayMode={data.replayMode}
          restartRequested={data.restartRequested}
          mapHref={data.mapHref}
          returnToStationHref={data.returnToStationHref}
          taughtKanaBeforeStation={data.taughtKanaBeforeStation}
        />
      </div>
    </main>
  );
}
