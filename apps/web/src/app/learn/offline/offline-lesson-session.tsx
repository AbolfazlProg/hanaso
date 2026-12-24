'use client';

/**
 * The /learn/offline client session — reads the pre-downloaded lesson pack
 * from IndexedDB and renders the SAME StationRunner (offline mode). The
 * runner's server round-trips degrade honestly offline; grading and
 * completion register when the learner is back online.
 */
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CloudOff } from 'lucide-react';

import { fa } from '@/messages/fa';
import { StationRunner } from '@/components/curriculum/station-runner';
import { readLessonPack, isLessonPackFresh, type LessonPackRecord } from '@/modules/offline/lessons';
import type { StationRunnerData } from '@/modules/curriculum/station-payload';

type LoadState = 'loading' | 'ready' | 'empty' | 'error';

function OfflineLessonSessionInner() {
  const params = useSearchParams();
  const chapterSlug = params.get('c') ?? '';
  const stationSlug = params.get('s') ?? '';

  const [state, setState] = useState<LoadState>('loading');
  const [pack, setPack] = useState<LessonPackRecord | null>(null);
  const [stale, setStale] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!chapterSlug || !stationSlug) {
        setState('empty');
        return;
      }
      try {
        const found = await readLessonPack(chapterSlug, stationSlug);
        if (cancelled) return;
        if (!found) {
          setState('empty');
          return;
        }
        setStale(!isLessonPackFresh(found));
        setPack(found);
        setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chapterSlug, stationSlug]);

  if (state === 'loading') {
    return (
      <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <p role="status" className="text-body text-ink-soft">
          {fa.common.loading}
        </p>
      </main>
    );
  }

  if (state !== 'ready' || !pack) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-5 px-4 py-16 text-center">
        <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-indigo-wash text-indigo">
          <CloudOff className="size-8" />
        </span>
        <h1 className="text-h2 font-black text-indigo">{fa.offlineLesson.emptyTitle}</h1>
        <p className="max-w-md text-body leading-[var(--leading-fa)] text-ink-soft">{fa.offlineLesson.emptyBody}</p>
        <Link
          href="/offline"
          className="flex h-12 items-center gap-2 rounded-md bg-indigo px-6 text-body font-bold text-paper transition-colors hover:bg-indigo-deep"
        >
          {fa.offlineLesson.backToHub}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </main>
    );
  }

  const data = pack.data as StationRunnerData;
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-6 md:max-w-[50rem] lg:max-w-[64rem] xl:max-w-[72rem]">
      <header className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-faint bg-paper/95 px-4 py-3 backdrop-blur">
        {/* Offline law: the back door returns to the OFFLINE HUB (the real
            map needs the server — it would dead-end in the offline shell). */}
        <Link
          href="/offline"
          className="flex h-11 items-center gap-1 rounded-md border border-ink-faint px-3 text-small font-bold text-ink transition-colors hover:bg-surface-warm"
        >
          <ArrowRight aria-hidden className="size-4" />
          {fa.offlineLesson.backToHub}
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-body font-black text-indigo">{data.stationTitleFa}</h1>
          <p className="truncate text-caption text-ink-soft">{data.chapterTitleFa}</p>
        </div>
        <p className="flex items-center gap-1.5 rounded-full border border-ai px-3 py-1 text-caption font-bold text-ai">
          <CloudOff aria-hidden className="size-3.5" />
          {fa.offlineLesson.modeBadge}
        </p>
      </header>
      {stale && (
        <p role="status" className="mt-3 rounded-md border border-warning/40 bg-card p-3 text-small text-ink">
          {fa.offlineLesson.staleNote}
        </p>
      )}
      <div className="my-auto flex flex-col gap-6 py-8">
        <p className="text-lead text-ink-soft">{data.stationObjectiveFa}</p>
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
          mapHref="/offline"
          returnToStationHref={data.returnToStationHref}
          taughtKanaBeforeStation={data.taughtKanaBeforeStation}
          offline
          offlineAnswerKey={pack.answerKey}
        />
      </div>
    </main>
  );
}

export function OfflineLessonSession() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-4 px-4 py-16 text-center">
          <p role="status" className="text-body text-ink-soft">
            {fa.common.loading}
          </p>
        </main>
      }
    >
      <OfflineLessonSessionInner />
    </Suspense>
  );
}
