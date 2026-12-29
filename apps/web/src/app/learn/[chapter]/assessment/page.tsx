import { notFound } from 'next/navigation';
import { loadChapterBundle, chapterAccessStatus } from '@/modules/curriculum/server';
import { toClientExercise } from '@/modules/curriculum';
import { MasteryGate } from '@/components/curriculum/mastery-gate';
import { ChapterLockedNotice } from '@/components/curriculum/chapter-locked-notice';
import { resolveLearnerId } from '@/lib/learner/server';
import { resolveStudyAccess } from '@/lib/auth/study-gate';
import { StudyDoor } from '@/components/auth/study-door';
import { kanaAudioUrls } from '@/modules/audio/kana-audio';
import { hostWordAudioUrls } from '@/modules/audio/hostword-audio';
import { teachingAudioUrls, contentIdOfBinding } from '@/modules/audio/word-audio';
import { resolveExerciseAudioBinding } from '@/modules/curriculum/audio-contract';
import { fa } from '@/messages/fa';
import type { ClientExercise } from '@/modules/curriculum/grading';

/**
 * /learn/[chapter]/assessment — TASK-LEARNING-01 page 6: the mastery gate (stage D).
 * Bank payloads stripped of answers; grading is a server round-trip.
 *
 * TASK-HANASO-16: the chapter soft lock gates this route too — a locked
 * chapter's gate is not reachable by direct URL (#94 parity with every other
 * chapter route).
 *
 * TASK-HANASO-25 (BUG-001 — the audit's single Critical): the gate's
 * kana-listening items shipped with «به صدای پخش‌شده گوش کن» prompts and NO
 * sound — this page never attached promptAudio, unlike the journey station
 * page. The wiring below mirrors journey/[station]/page.tsx exactly: the
 * question's OWN sound for kana-listening/kana-recall (never for
 * recognition/decode — the sound equals the answer there), and the word
 * recording for rule-listening.
 */
export default async function AssessmentPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  let bundle;
  try {
    bundle = loadChapterBundle(slug);
  } catch {
    notFound();
  }
  const chapter = bundle!.chapter;

  // The STUDY GATE (owner 2026-11-25): the mastery gate is a reading surface.
  if ((await resolveStudyAccess()).mode === 'guest') {
    return <StudyDoor next={`/learn/${slug}/assessment`} chapterTitleFa={chapter.titleFa} />;
  }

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

  const gate = Object.values(chapter.exercises)
    .filter((e) => e.assessmentRole.startsWith('mastery_'))
    .map((ex) => {
      const ce = toClientExercise(ex);
      /*
       * TASK-HANASO-25 (BUG-001 + Round-1 C2): attach the question's own sound
       * ONLY where the gate client actually plays it — kana-listening (the
       * sound IS the question: auto-play + replay) and rule-listening (the
       * word recording; the written word is the answer and never crosses).
       * kana-recall is NOT attached here: MasteryGate has no recall-sound
       * panel (unlike exercise-session.tsx), so the URL would ride the RSC
       * payload unused. Recognition/decode are NEVER attached — the sound
       * equals the answer there (owner rule §3).
       */
      if (ex.type === 'kana-listening') {
        ce.promptAudio = kanaAudioUrls(`kn-${ex.targetConcept}`);
      }
      if (ex.type === 'rule-listening' && ex.promptJa) {
        ce.promptAudio = hostWordAudioUrls(ex.promptJa);
        ce.promptJa = undefined;
        ce.promptJaReading = undefined;
      }
      /*
       * AUDIO-UNIT 2026-11-23 §۱ — the structured word/sentence binding owns
       * the question's unit at the mastery gate too (ex-fm01-gate-m2-2: the
       * word's standalone asset, never the correction line). One unit per
       * question: audioLineRef drops when the binding is present. */
      const audioBinding = resolveExerciseAudioBinding(ex);
      if (
        audioBinding &&
        (audioBinding.unit === 'word' || audioBinding.unit === 'word-form' || audioBinding.unit === 'sentence')
      ) {
        const wordsById = new Map(chapter.words.map((w) => [w.id, w] as const));
        const contentId = contentIdOfBinding(audioBinding, wordsById);
        ce.promptAudio = contentId ? teachingAudioUrls(contentId) : null;
        ce.audioLineRef = undefined;
      }
      /* PART1-FIX-5: same answer-leak rule as the station page — a decode
       * question's Persian reading IS the answer; it never crosses pre-answer. */
      if (ex.type === 'kana-decode') {
        ce.promptJaReading = undefined;
      }
      /* LEARNER-QA L3-0032 (runtime guard, same law): a Japanese prompt that
       * carries the correct option's text is the answer, not the question — it
       * never crosses pre-answer (the Lesson-2 exit bank shipped every solved
       * sentence above its own options). */
      if (ce.promptJa && ex.options) {
        const answer = ex.options.find((o) => o.id === ex.correctOptionId)?.label?.trim();
        if (answer && ce.promptJa.includes(answer)) ce.promptJa = undefined;
      }
      return ce;
    });
  const audioByLine: Record<string, string> = {};
  for (const entry of bundle!.bundle.audio.entries) audioByLine[entry.lineId] = entry.files.opus;

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-2">
        <p className="text-caption text-ink-soft">{chapter.titleFa}</p>
        <h1 className="text-h2 font-black text-shu">{fa.curriculum.gateTitle}</h1>
      </header>
      <MasteryGate
        chapterSlug={chapter.slug}
        exercises={gate as ClientExercise[]}
        audioByLine={audioByLine}
        audioAvailable={bundle!.bundle.audio.available}
        stationTitles={Object.fromEntries(chapter.stations.map((s) => [s.slug, s.titleFa]))}
      />
    </main>
  );
}
