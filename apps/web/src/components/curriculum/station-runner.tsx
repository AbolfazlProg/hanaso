'use client';
/**
 * HANASO — StationRunner (TASK-LEARNING-01) — the LESSON ENGINE island.
 *
 * Walks a station's teaching blocks IN AUTHORED ORDER (order lives in data —
 * DATA-CONTRACT §۲). The station arrives PRE-STRIPPED from the RSC shell
 * (client-transport.ts — no answer keys cross the boundary); EVERY interaction
 * grades through /api/curriculum/station (bank exercises AND block interactions:
 * discovery / prediction / integrate replies — SKL-013).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpenText,
  CheckCircle2,
  CircleAlert,
  Ear,
  Eye,
  MessageCircleQuestion,
  Mic,
  Play,
  PlayCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { fa } from '@/messages/fa';
import { AizenSeal } from '@/components/curriculum/aizen-seal';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { invalidateLearnerJa } from '@/components/patterns/learner-ja-provider';
import { runAutoLessonDownload } from '@/modules/offline/lesson-auto';
import type { ClientExercise } from '@/modules/curriculum/grading';
import type { ClientStation, ClientTeachingBlock } from '@/modules/curriculum/client-transport';
import type { Chapter, Station } from '@/modules/curriculum/types';
import {
  blockResult,
  prevWalkStep,
  stationFinishScore,
  stepOfBlock,
  walkablePosition,
  walkableSteps,
  withBlockResult,
  isDialogueOpeningPair,
  isEmbeddedDialogueBlock,
  type BlockResults,
} from '@/modules/curriculum/station-walk';
import {
  clampStepIndex,
  clearWalkSnapshot,
  loadWalkSnapshot,
  saveWalkSnapshot,
  type ExerciseBlockProgress,
  type StationWalkSnapshot,
} from '@/modules/curriculum/walk-persistence';
import { enqueueWalkEvent } from '@/modules/offline/walk-queue';
import { gradeOfflineBlock, type OfflineAnswerKey, type OfflineBlockKey } from '@/modules/curriculum/grade-key';
import { notify } from '@/modules/notifications/emit';
import { clientLocalDayKey } from '@/modules/notifications/local-time';
import { SceneIntro } from '@/components/curriculum/scene-intro';
import { ASK_MAX_ATTEMPTS, askWrongCopy, useAskAutoAdvance } from '@/components/curriculum/ask-flow';
/* TASK-HANASO-17 §۸ — the same 7-day policy clocks the LOCAL walk snapshot
 * (never only localStorage AND never only the server — both layers agree). */
import { resumeFreshness } from '@/modules/curriculum/resume-policy';
import { JaBlock } from '@/components/patterns/ja-block';
import { MixedFaJaText } from './mixed-fa-ja-text';
import { NameKatakana } from '@/components/curriculum/name-katakana';
import { RealWorldBoard, WordWall } from '@/components/curriculum/realworld-board';
import { LineAudioButton } from './line-audio-button';
import { ExerciseSession } from './exercise-session';
import { InlineDialoguePlayer } from './inline-dialogue-player';
import { DialogueFocusLines } from './dialogue-focus-lines';
import { resolveDialogueFocus } from '@/modules/curriculum/dialogue-focus';
import type { CharacterRef, Dialogue } from '@/modules/dialogue';
import { WritingCanvas } from '@/components/writing/writing-canvas';
import { KanaCard, normalizeKanaStage, type KanaCardProgress, type KanaRelatedExample } from './kana-card';
import { KanjiCard, type KanjiCardData } from './kanji-card';
import { IdiomCard } from './idiom-card';
import { WordFormText } from '@/components/patterns/word-form-text';
import { SmartJaText } from '@/components/patterns/smart-ja-text';
import { KanjiWritingCard, type KanjiWritingEntry } from '@/components/curriculum/kanji-writing-card';
import { isKanjiChar } from '@/modules/curriculum/knowledge/reading-model';
import { ExampleAudioButton } from './example-audio-button';
import { KANA_ITEMS_BY_ID, KANA_ITEMS_BY_GLYPH } from '@/modules/curriculum/content/kana-items';
import { readabilityLabel } from '@/modules/curriculum/content/readability';
import { transliterateKanaToFa } from '@/modules/curriculum/content/translit-standard';
import { WordPronunciation } from '@/components/curriculum/word-pronunciation';
import { loadWritingCharData, writingAvailability } from '@/modules/writing';
import { getCachedAudio, preloadAudio } from '@/modules/audio/client-cache';

const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

/**
 * KANJI-WRITE-FIX 2026-11-23 §۲ — a kanji writing deck (the transport feeds it
 * ONE kanji per slide): the walk treats it like a kana-card — writing is a
 * REQUIRED interaction. The «ادامه» forward button is never offered on such a
 * slide; the card owns its CTA («شروع تمرین نوشتن») and auto-advances the walk
 * when the free-writing stage completes (onWritingDone — #117 §8 semantics,
 * now the kanji law too). Kana drill decks stay practice-layer (DD-106) with
 * the forward button — the kana side is the owner's reference, unchanged.
 */
function isKanjiWritingDeck(
  block: Extract<ClientTeachingBlock, { kind: 'writing-practice' }> | undefined | null,
): boolean {
  if (!block) return false;
  return (block.characters[0] ?? '').split('').some(isKanjiChar);
}

interface Line {
  id: string;
  /* SMART-RUBY §۲ — the transport carries the full DialogueToken (reading
   * included) from the dialogue bundle; the in-context snippets render the
   * learner-aware ruby off these readings. */
  tokens: { surface: string; reading?: string }[];
  fa: string;
  speaker: string;
}

/**
 * Owner order 2026-11-21 «مکالمه درون درس» — the full dialogue bundle for the
 * INLINE anchor-dialogue section (serializable RSC transport, resolved
 * server-side by the station page). Absent (older hosts / unit tests) → the
 * dialogue-player block degrades to the legacy standalone link — never a
 * broken player.
 */
interface DialogueSceneTransport {
  dialogueSlug: string;
  dialogue: Dialogue;
  characters: CharacterRef[];
  audio: {
    available: boolean;
    note?: string;
    audioSource?: 'voicevox' | 'placeholder';
    voiceCredits?: string[];
    entries: {
      lineId: string;
      voiceId: string;
      hash: string;
      files: { opus: string; m4a: string };
      bytes: number;
      durationMs?: number;
    }[];
  };
}

/** The stripped dialogue-player block type (client transport — SKL-013). */
type DialoguePlayerBlock = Extract<ClientTeachingBlock, { kind: 'dialogue-player' }>;

/* LESSON-UX PART1 2026-11-26: the grouped-opening-pair predicate now lives in
 * station-walk (the ONE definition — pair rendering, forward skip, back-skip,
 * id-addressed jumps and the honest rail math all read the same law, and it
 * excludes focused-line teaching blocks which keep their own step). */

export interface StationRunnerProps {
  chapterSlug: string;
  /** The stripped station (no answer material — server grades everything). */
  station: ClientStation;
  chapter: Pick<Chapter, 'words' | 'expressions' | 'idioms'>;
  /**
   * OFFLINE-FIRST CP-1: true when this runner renders from a local lesson
   * pack (the /learn/offline shell). The walk stays fully local (snapshots
   * own the position, no server anchor fetch, no enter/progress POSTs);
   * grading, hints and completion degrade HONESTLY — «نیازمند اتصال» — and
   * never fake a server registration (PART1-FIX-1's law stands: no escape
   * past an ungraded question, no offline completion). The real
   * queue-and-replay completion lands in CP-3.
   */
  offline?: boolean;
  /**
   * CP-3: the OFFLINE PACK's own answer key (the same-pack exception). Present
   * ONLY in the offline runner (the /learn/offline shell reads it from the
   * saved pack); the online page never passes it (SKL-013). With the key, an
   * offline answer is graded LOCALLY by the SAME pure grader the server runs,
   * shown as provisional, and queued (grade / grade-block walk events) for the
   * authoritative server re-grade on replay — the walk can complete offline.
   * Absent (pre-CP-3 packs): the honest v48 degradation stands.
   */
  offlineAnswerKey?: OfflineAnswerKey;
  /**
   * TASK-LEARNING-10 §6 — the next CORE station on the learning map after this
   * one (server-resolved from the real chapter data, same core-path ordering
   * the island map uses). Drives the completion CTA: present → «رفتن به
   * ایستگاه بعدی» deep-linked to it; null/absent → «ادامهٔ مسیر» to the island
   * map (the mastery gate has just opened there). Absent prop = the host has
   * no map context — the map CTA is the safe fallback.
   */
  nextCoreStation?: { slug: string; titleFa: string } | null;
  /**
   * Part-2 ط (G1 in the execution path): true when this station is the LAST
   * core one — the completion screen's primary CTA then leads STRAIGHT to the
   * chapter gate (/assessment) instead of the map hop.
   */
  gateOpen?: boolean;
  /**
   * Part-2 ط (the ?block= deep link): a validated block id the walk opens AT
   * (the anchor-dialogue CTA's return path). Pointer-only — it moves the step,
   * grants no progress; the ordinary resume machinery keeps everything else.
   */
  initialBlockId?: string;
  /**
   * TASK-HANASO-17 §۶ — LESSON REPLAY (`?mode=review`): the completed lesson
   * re-opens from the TOP with all content (slides, audio, exercises); the
   * runner re-registers NOTHING (no `complete` POST, no enrollment, no
   * rewards) — the completion record stays exactly as first earned.
   */
  replayMode?: boolean;
  /**
   * B2-REBUILD §E1 — TRUE only for the chapter's FIRST anchor station (the
   * «شکاف دانستن» first listen: Persian subtitle OFF + pinned). Every later
   * anchor (the unit-2 reconnect) is a TEACHING replay → subtitle ON.
   * Server-computed from the real chapter data; absent = false (the safe
   * default — a replay, never a pinned-off first listen).
   */
  dialogueFirstListen?: boolean;
  /**
   * TASK-HANASO-17 §۸ — expired-resume restart (`?restart=1`, from the Home
   * «شروع دوبارهٔ درس» CTA): any local/server resume pointer is dropped and
   * the walk starts at block 0 with the neutral notice.
   */
  restartRequested?: boolean;
  /**
   * TASK-HANASO-17 §۷ — the map deep-link (carries this station's `?s=`
   * section). Every exit (header back + the completion CTA) returns to the
   * SAME map section. Absent = the plain chapter map.
   */
  mapHref?: string;
  /**
   * TASK-HANASO-27 (F4 cross-station): practice-station exercises reference
   * teaching blocks of EARLIER stations. The host page resolves such a
   * blockId against the full chapter bundle and returns a journey href (or
   * null when unresolvable). Absent = every non-local F4 pointer stays inert
   * (the original #106 behavior for teach stations).
   */
  returnToStationHref?: Record<string, string>;
  /**
   * UX-AUDIT #141 — the kana glyphs taught by the walk BEFORE this station
   * (previous stations in chapter order, server-computed). Together with the
   * station's own kana-card blocks it drives the COMPUTED readability claims
   * of the example cards and the kana-card examples.
   */
  taughtKanaBeforeStation?: string[];
  clientExercises: Record<string, ClientExercise>;
  /**
   * ENGINE-REFORM §۳ (owner order 2026-11-22 «نمایش بخش منتخب مکالمه»): the
   * chapter-wide item label map (word/expression/grammar id → Persian label)
   * the focused-line teaching view uses for its «چه چیزی این خط می‌آموزد»
   * chips. Optional — absent renders the chips without labels. Computed by the
   * host page from the real chapter data (never hardcoded per lesson).
   */
  dialogueItemLabels?: Record<string, string>;
  dialogue: {
    lines: Line[];
    speakers: Record<string, string>;
  };
  /**
   * Owner order 2026-11-21 «مکالمه درون درس»: the FULL dialogue bundle for the
   * inline anchor-dialogue section (the first real section of the chapter's
   * first lesson). Absent → the dialogue-player block renders the legacy
   * standalone link (honest degradation, never a broken player).
   */
  dialogueScene?: DialogueSceneTransport;
  audioByLine: Record<string, string>;
  audioFallbackByLine?: Record<string, string>;
  audioAvailable: boolean;
  /**
   * Issue #103 (TASK-LEARNING-07): wordId → resolved INDEPENDENT word-audio URL pair
   * (wordAudio registry — DD-119, resolved server-side). Null/absent = honest
   * absence — NO audio control (AUDIO-UNIT 2026-11-23: never the line audio).
   */
  wordAudioByWord?: Record<string, { opus: string; m4a: string } | null>;
  /**
   * AUDIO-UNIT/KANJI 2026-11-23 §۲ — kanjiId → the resolved KanjiCard data
   * (facts from the N5 reference + anchor words with standalone audio).
   */
  kanjiDataByKanjiId?: Record<string, KanjiCardData | undefined>;
  /**
   * TASK-LEARNING-08 (WP-2/WP-3): kanaId → resolved PRE-GENERATED audio pair
   * (public/audio/kana registry — DD-081). Null = no committed asset yet; the
   * card hides the sound affordance honestly (owner feedback A).
   */
  kanaAudioByKanaId?: Record<string, { opus: string; m4a: string } | null>;
  /**
   * TASK-LEARNING-08 Addendum-3 §9: kanaId → the host word's OWN audio pair
   * (public/audio/hostwords registry). Null = not generated; the word card
   * hides its play control honestly.
   */
  hostWordAudioByKanaId?: Record<string, { opus: string; m4a: string } | null>;
  /**
   * TASK-LEARNING-08 Addendum-4 §7: example word → its OWN audio pair from the
   * SAME per-word registry (one asset per unique word — an example and a host
   * word that are the same word share the word's asset, never another word's).
   * Null = no committed asset; the example card hides its play control honestly
   * (never a dead button, never a neighboring character/word sound).
   */
  exampleAudioByWord?: Record<string, { opus: string; m4a: string } | null>;
}

/** Grading round-trip for one block interaction. */
async function gradeBlock(
  payload: {
    chapterSlug: string;
    stationSlug: string;
    blockId: string;
    stepIndex?: number;
    answer: { kind: string; optionId?: string; orderedIds?: string[]; chipOrder?: string[]; nameValue?: string };
  },
  offline = false,
  offlineKey?: OfflineBlockKey,
): Promise<{ correct: boolean; feedbackFa: string; provisional?: boolean } | null> {
  /* CP-3: OFFLINE + the pack's own key → the SAME pure comparator grades
   * locally, the verdict is marked provisional, and a grade-block walk event
   * is queued (clientWalkEventId dedupe — the server re-grades
   * authoritatively on replay, exactly once). Without a key (a pre-CP-3
   * pack) the honest v48 degradation stands (no fake verdict). */
  if (offline) {
    if (!offlineKey) return null;
    const local = gradeOfflineBlock(offlineKey, payload.answer);
    /* queue the grade-block event (a fresh id per answer attempt — each
     * attempt is its own event, unlike `complete`'s one-per-station law). */
    void enqueueWalkEvent({
      kind: 'grade-block',
      chapterSlug: payload.chapterSlug,
      stationSlug: payload.stationSlug,
      body: {
        action: 'grade-block',
        chapterSlug: payload.chapterSlug,
        stationSlug: payload.stationSlug,
        ...(payload.stepIndex !== undefined ? { stepIndex: payload.stepIndex } : {}),
        blockId: payload.blockId,
        answer: payload.answer,
      },
    }).catch(() => undefined);
    return { ...local, provisional: true };
  }
  try {
    const res = await fetch('/api/curriculum/station', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'grade-block', ...payload }),
    });
    const json = (await res.json()) as { data?: { outcome: { correct: boolean; feedbackFa: string } } };
    return json.data?.outcome ?? null;
  } catch {
    return null;
  }
}

/**
 * TASK-LEARNING-08 (WP-5) + TASK-LEARNING-10 §6: fetch the server-side walk
 * state for this station. Read from the SAME API the walk writes to — the
 * client fetch works identically in dev (route-handler store) and production
 * (Postgres), unlike an RSC prop (RSC and route handlers may read different
 * module instances in dev).
 *
 * TL-10 §6 adds the `completed` branch: a refresh (or a re-visit) of an
 * ALREADY-COMPLETED station re-renders its completion state instead of
 * silently restarting the walk — the owner's protection «از دست رفتن وضعیت
 * ایستگاه پس از Refresh».
 */
type ServerResume = { kind: 'anchor'; blockId: string } | { kind: 'completed' } | { kind: 'expired' } | null;
async function fetchServerResume(chapterSlug: string, stationSlug: string): Promise<ServerResume> {
  try {
    const res = await fetch(
      `/api/curriculum/station?chapter=${encodeURIComponent(chapterSlug)}&station=${encodeURIComponent(stationSlug)}`,
      { cache: 'no-store' },
    );
    const json = (await res.json()) as {
      data?: { state?: { status?: string; currentBlock?: string | null } | null; resumeExpired?: boolean };
    };
    const state = json.data?.state;
    if (state?.status === 'completed') return { kind: 'completed' };
    /* TASK-HANASO-17 §۸: the SERVER computed the 7-day expiry (source of
     * truth — multi-device consistent, §10). An expired anchor restores
     * NOTHING; the walk restarts from the top with the neutral notice. */
    if (json.data?.resumeExpired) return { kind: 'expired' };
    if (state && state.status === 'in_progress' && state.currentBlock) {
      return { kind: 'anchor', blockId: state.currentBlock };
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * TASK-LEARNING-08 (WP-5 — owner feedback E): fire-and-forget walk position sync
 * (station `enter`/`progress` actions). Keeps the SERVER-side resume anchor
 * (StationState.currentBlock) fresh on every block transition; never blocks the
 * walk on network state and never double-fires for the same step.
 */
async function syncWalkPosition(
  action: 'enter' | 'progress',
  payload: { chapterSlug: string; stationSlug: string; currentBlockId: string; stepIndex: number },
): Promise<void> {
  try {
    await fetch('/api/curriculum/station', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action, ...payload }),
      keepalive: action === 'progress', // survives a tab close mid-flight
    });
  } catch {
    /* offline: the LOCAL snapshot still carries the walk (mission §8.5) */
  }
}

/**
 * TASK-LEARNING-07 (DD-105/DD-111): record a handwriting practice summary.
 * Structured summary only — raw pen paths never leave the browser. Best-effort:
 * analytics must never break the practice flow.
 */
async function recordWritingPractice(payload: {
  chapterSlug: string;
  stationSlug: string;
  blockId?: string;
  character: string;
  mode: 'guided' | 'trace' | 'free';
  verdict: string;
  strokesTotal: number;
  strokesFirstTry: number;
  totalMistakes: number;
  hintsShown: number;
  completed: boolean;
  durationMs: number;
}): Promise<void> {
  try {
    await fetch('/api/curriculum/station', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'writing-practice', ...payload }),
    });
  } catch {
    /* honest best-effort — the practice verdict is already shown to the user */
  }
}

/* ------------------------------------------------------------------ TASK-HANASO-22 */

/**
 * TASK-HANASO-28 — richer HONEST achievements: still a pure function of the
 * station data (exported for unit tests), still max 3, still never claiming
 * mastery — but now derived from WHAT THE LESSON ACTUALLY CONTAINED:
 *  - readable real words unlocked by this lesson's example-set 'reading'
 *    items («حالا N واژهٔ واقعی تازه خواندنی شد») — the tangible progress;
 *  - the exercise TYPES practiced (kana sound↔shape↔word binding) — so a
 *    practice station no longer collapses into one generic chip.
 * Labels keep the Introduced/Practiced discipline (station-design §۳).
 */
export function lessonAchievementsOf(
  station: {
    blocks: readonly { kind: string; examples?: { role: string }[]; exerciseIds?: string[] }[];
    type: string;
    objectiveCode?: string;
  },
  clientExercises?: Record<string, { type: string }>,
): string[] {
  const out: string[] = [];
  const blocks = station.blocks as readonly { kind: string; examples?: { role: string }[]; exerciseIds?: string[] }[];
  const kanaCards = blocks.filter((b) => b.kind === 'kana-card').length;
  const exerciseBlocks = blocks.filter((b) => b.kind === 'exercise');
  const writing = blocks.filter((b) => b.kind === 'writing-practice').length;
  const readingWords = blocks
    .filter((b) => b.kind === 'example-set')
    .flatMap((b) => b.examples ?? [])
    .filter((ex) => ex.role === 'reading').length;
  if ((station as { objectiveCode?: string }).objectiveCode === 'kana-realworld-reading') {
    out.push('واژه‌های واقعیِ ژاپنی را با دانش خودت خواندی');
  }
  if (readingWords > 0) {
    out.push(`حالا ${faNum(readingWords)} واژهٔ واقعیِ ژاپنی تازه خواندنی شد`);
  }
  if (kanaCards > 0) {
    out.push(`با ${faNum(kanaCards)} شکل جدید آشنا شدی`);
  }
  if (exerciseBlocks.length > 0) {
    /* the exercise-type fingerprint of THIS station's blocks — the kana
     * practice types get specific chips; anything else stays generic */
    const types = new Set<string>();
    for (const b of exerciseBlocks) {
      for (const id of b.exerciseIds ?? []) {
        const t = clientExercises?.[id]?.type;
        if (t) types.add(t);
      }
    }
    const before = out.length;
    if (types.has('kana-listening') && (types.has('kana-recognition') || types.has('kana-recall'))) {
      out.push('صدای کاناها را به شکل‌هایشان گره زدی');
    }
    if (types.has('kana-decode')) {
      out.push('واژه‌های واقعی را رمزگشایی کردی');
    }
    if (out.length === before) {
      out.push(`${faNum(exerciseBlocks.length)} دور تمرین یادگیری را کامل کردی`);
    }
  }
  if (writing > 0) {
    out.push('نوشتن دستی را تمرین کردی');
  }
  return out.slice(0, 3);
}

/** The persisted seal-sound mute (mission §7.3 — the effect can be silenced). */
const SEAL_SFX_KEY = 'hanaso.sfx.seal-muted';

function readSealSfxMuted(): boolean {
  try {
    return window.localStorage.getItem(SEAL_SFX_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * The muted-aware stamp sound (docs/research/AUDIO_CREDITS.md — CC0).
 * TASK-HANASO-28: dual-format contract — .opus first (smallest), .m4a as the
 * Safari/fallback; either failing (autoplay policy, offline, codec) degrades
 * silently to the visual ceremony.
 */
const SEAL_SFX_SOURCES = ['/audio/sfx/aizen-stamp.opus', '/audio/sfx/aizen-stamp.m4a'] as const;

function playSealStampSound() {
  try {
    if (readSealSfxMuted()) return;
    const el = new Audio(SEAL_SFX_SOURCES[0]);
    el.volume = 0.8;
    let failed = false;
    el.addEventListener('error', () => {
      if (failed) return; // both formats unavailable — visual ceremony only
      failed = true;
      const fallback = new Audio(SEAL_SFX_SOURCES[1]);
      fallback.volume = 0.8;
      const p2 = fallback.play();
      if (p2 && typeof p2.then === 'function') p2.catch(() => {});
    });
    const p = el.play();
    if (p && typeof p.then === 'function') p.catch(() => {});
  } catch {
    /* autoplay policy/offline — the ceremony is visual anyway */
  }
}

/**
 * TASK-HANASO-28: the stamp-sound MUTE UI is intentionally GONE
 * (HANASO-IR owner fix 2026-11-19, item 4 — no speaker icon beside the seal,
 * anywhere in the celebration composition). The persisted mute preference
 * (SEAL_SFX_KEY) is still honored by playSealStampSound for anyone who set it
 * before; the sound simply plays for everyone else, exactly once per fresh
 * completion.
 */
export function StationRunner(props: StationRunnerProps) {
  const {
    station,
    chapter,
    nextCoreStation,
    gateOpen = false,
    initialBlockId,
    replayMode = false,
    dialogueFirstListen = false,
    restartRequested = false,
    mapHref,
    returnToStationHref,
    taughtKanaBeforeStation,
    clientExercises,
    dialogueItemLabels,
    dialogue,
    dialogueScene,
    audioByLine,
    audioFallbackByLine,
    audioAvailable,
    wordAudioByWord,
    kanjiDataByKanjiId,
    kanaAudioByKanaId,
    hostWordAudioByKanaId,
    exampleAudioByWord,
    chapterSlug,
    offline = false,
    offlineAnswerKey,
  } = props;
  const router = useRouter();
  /*
   * WP-5 (owner feedback E): the walk starts at step 0 for SSR/hydration, then a
   * mount effect restores the persisted snapshot (localStorage first — it also
   * carries earned results + in-flight exercise positions; server anchor only as
   * a fallback). `restoreChecked` gates the first paint so the learner never sees
   * block 1 flash before jumping to the real position.
   */
  const [step, setStep] = useState(0);
  const [restoreChecked, setRestoreChecked] = useState(false);
  /**
   * CP-04 fix (TL-10 §6 gap): the server resume must settle before ANY walk
   * position is persisted. On a revisit of a COMPLETED station the persist
   * effect used to race the resume and plant a fresh step-0 snapshot, so the
   * NEXT refresh restored that empty walk instead of the completion panel —
   * the owner-reported bug, surviving TL-10's first fix from the second
   * refresh on (live-reproduced on production 2026-11-10, probe5: reload #1
   * panel ✓ → reload #2 walk restart ✗).
   */
  const [resumeSettled, setResumeSettled] = useState(false);
  const [resumedNotice, setResumedNotice] = useState(false);
  const [sessionScore, setSessionScore] = useState<number | null>(null);
  const [completing, setCompleting] = useState(false);
  const [completed, setCompleted] = useState(false);
  /**
   * TASK-HANASO-21 — the AIZEN seal's ceremonial stamp plays ONLY for a FRESH
   * completion response (200, not `already`). A revisit/refresh of a completed
   * station (the resume path sets `completed` without this flag) and a replay
   * end (no re-registration) render the seal SETTLED — the completion is a
   * persisted fact, never a re-run animation. This is the mission's seal
   * idempotency rule: «تازه‌سازی/مرور/تکرار = بدون انیمیشن دوباره».
   */
  const [freshCompletion, setFreshCompletion] = useState(false);
  /**
   * UX-AUDIT #135 (root D): the REAL FSRS enrollment result of THIS completion
   * (from the complete response) — drives the honest wrap-up line.
   */
  const [enrolledCount, setEnrolledCount] = useState<number | null>(null);

  /*
   * TASK-HANASO-22 — the lesson's HONEST achievements (max 3, derived from the
   * station's own blocks; labels stay Introduced/Practiced — completion is
   * never a mastery claim). Pure function of the station data, exported for
   * tests via lessonAchievementsOf below.
   */
  const lessonAchievements = useMemo(() => lessonAchievementsOf(station, clientExercises), [station, clientExercises]);

  /*
   * TASK-HANASO-22 — the stamp sound: ONLY on a FRESH completion (the seal's
   * own rule — a revisit/refresh/replay never re-stamps and never re-sounds),
   * timed to the ceremony's press moment (~42% of the stamp sequence), and
   * silenced by the persisted mute.
   */
  useEffect(() => {
    if (!freshCompletion) return;
    const t = setTimeout(() => playSealStampSound(), 600);
    return () => clearTimeout(t);
  }, [freshCompletion]);
  /**
   * TASK-HANASO-17 §۶ — the replay walk reached its end: a NON-interactive
   * end panel (message + ONE CTA back to the map section). Nothing was
   * POSTed; the panel is purely informational.
   */
  const [replayEnded, setReplayEnded] = useState(false);
  /**
   * TASK-HANASO-17 §۶ — «مرور دوباره» after the completion panel: the walk
   * re-runs locally in replay semantics (no second `complete` POST even when
   * the server row is already completed).
   */
  const [localReplay, setLocalReplay] = useState(false);
  /**
   * TASK-HANASO-17 §۸ — the neutral restart notice («از ابتدای درس شروع
   * می‌کنیم») shown when the 7-day policy dropped the resume pointer or the
   * Home CTA explicitly restarted the lesson. Behavioral-UX §۴: neutral tone,
   * no absence-shaming, no red numbers.
   */
  const [restartNotice, setRestartNotice] = useState(false);
  /**
   * TL-13 (A-3): an honest completion-failure notice + retry. The old flow
   * swallowed a failed/aborted `complete` POST (silent dead button + unhandled
   * rejection — live-reproduced by aborting the network). The score of the
   * failed attempt is kept so the retry re-submits exactly what was earned.
   *
   * TASK-HANASO-20 (BUG-004): when the server rejects with 409
   * `station/prerequisites_not_met` the failure is STRUCTURED — the learner
   * sees WHICH lessons must be completed first and gets a direct link to the
   * first unmet one. The generic retry stays only for network/5xx failures
   * (retrying a 409 without walking the prerequisites would loop forever).
   */
  const [completionFailed, setCompletionFailed] = useState(false);
  const completionFailedRef = useRef(false);
  const [completionFailure, setCompletionFailure] = useState<
    | { kind: 'prerequisites'; prerequisites: { slug: string; titleFa: string }[] }
    | { kind: 'criterion'; threshold: number | null; score: number | null }
    | { kind: 'offline' }
    | null
  >(null);
  /** OFFLINE-FIRST CP-1 — the walk finished offline: the honest pending panel
   *  (nothing registered; the local snapshot carries the walk back online). */
  const [offlineCompletion, setOfflineCompletion] = useState(false);
  /**
   * Issue #102: earned exercise results per block id — they live OUTSIDE the
   * current step, so stepping back (and forward again) never loses them. A
   * block with a recorded result renders the skip panel instead of re-grading.
   */
  const [blockResults, setBlockResults] = useState<BlockResults>({});
  /** WP-5: in-flight exercise positions per block id (survives refresh). */
  const [exerciseProgress, setExerciseProgress] = useState<Record<string, ExerciseBlockProgress>>({});
  /**
   * TASK-LEARNING-08 phase 2 (#117 §8/§10): kana-card v3 stage per block id —
   * writing is a REQUIRED part of the walk (the block gates forward movement
   * until its free-writing stage completes) and the stage survives refresh.
   */
  const [kanaCardStages, setKanaCardStages] = useState<Record<string, string>>({});

  /* ------- TASK-HANASO-CTA-01 §۴ — related usage examples per kana ---------
   * Each kana card's related usage examples = the station's example-set
   * entries whose Japanese word CONTAINS that glyph, in their authored
   * educational order. Computed ONCE per station (data-driven; no content
   * duplication, no new content structure — the walk's own example-set block
   * stays exactly where it is). */
  const relatedExamplesByKanaId = useMemo(() => {
    const map: Record<string, KanaRelatedExample[]> = {};
    for (const b of station.blocks) {
      if (b.kind !== 'example-set') continue;
      for (const ex of b.examples) {
        for (const ch of Array.from(new Set(ex.ja))) {
          const item = KANA_ITEMS_BY_GLYPH[ch];
          if (item) (map[item.kanaId] ??= []).push(ex);
        }
      }
    }
    return map;
  }, [station.blocks]);

  const blocks = station.blocks;

  /*
   * UX-AUDIT #141 — the taught-kana context of the walk: the glyphs taught by
   * previous stations (server data) + this station's kana-card blocks. The
   * readability claim of every example card is computed against the kana the
   * learner has ACTUALLY met by the current block — the claim can never run
   * ahead of the lesson again.
   */
  const stationKanaGlyphs = useMemo(
    () =>
      station.blocks
        .filter((b) => b.kind === 'kana-card')
        .map((b) => (b.kind === 'kana-card' ? KANA_ITEMS_BY_ID[(b as { kanaId: string }).kanaId]?.glyph : undefined))
        .filter((g): g is string => Boolean(g)),
    [station.blocks],
  );
  const taughtKanaByStationEnd = useMemo(
    () => [...new Set([...(taughtKanaBeforeStation ?? []), ...stationKanaGlyphs])],
    [taughtKanaBeforeStation, stationKanaGlyphs],
  );
  const taughtKanaUpTo = useCallback(
    (blockIndex: number) => {
      const out = new Set(taughtKanaBeforeStation ?? []);
      for (let i = 0; i < blockIndex && i < blocks.length; i += 1) {
        const b = blocks[i];
        if (b && b.kind === 'kana-card') {
          const g = KANA_ITEMS_BY_ID[(b as { kanaId: string }).kanaId]?.glyph;
          if (g) out.add(g);
        }
      }
      return [...out];
    },
    [blocks, taughtKanaBeforeStation],
  );

  const block = blocks[step];
  const lineById = useMemo(() => new Map(dialogue.lines.map((l) => [l.id, l])), [dialogue.lines]);

  /* ------- Addendum-3 §3/§10: targeted prefetch of the NEXT kana card -------
   * While the learner works on the current card (many seconds before the
   * walk auto-advances), the NEXT kana's stroke data and BOTH audio assets
   * are warmed — one element each, deduped, never a bulk preload — so the
   * transition shows no skeleton flash and no network round-trip. */
  const nextKanaBlock = useMemo(
    () => station.blocks.find((b, i) => b.kind === 'kana-card' && i > step),
    [station.blocks, step],
  );
  useEffect(() => {
    if (!nextKanaBlock || nextKanaBlock.kind !== 'kana-card') return;
    const item = KANA_ITEMS_BY_ID[nextKanaBlock.kanaId];
    if (!item) return;
    void writingAvailability(item.glyph).then((a) => {
      if (a.status === 'available') loadWritingCharData(item.glyph).catch(() => undefined);
    });
    const pair = kanaAudioByKanaId?.[nextKanaBlock.kanaId];
    if (pair) void preloadAudio(pair.opus);
    const hostPair = hostWordAudioByKanaId?.[nextKanaBlock.kanaId];
    if (hostPair) void preloadAudio(hostPair.opus);
  }, [nextKanaBlock, kanaAudioByKanaId, hostWordAudioByKanaId]);

  /* ------- Addendum-5 §5 — targeted preload of the NEXT example-set block's
   * word audio (bounded: only the words of the ONE upcoming example block;
   * deduped + LRU-bounded by the shared cache — never a bulk preload, never a
   * repeat download: the same asset plays from cache when the block arrives). */
  const nextExampleBlock = useMemo(
    () => station.blocks.find((b, i) => b.kind === 'example-set' && i > step),
    [station.blocks, step],
  );
  useEffect(() => {
    if (!nextExampleBlock || nextExampleBlock.kind !== 'example-set') return;
    for (const ex of nextExampleBlock.examples.slice(0, 6)) {
      const pair = exampleAudioByWord?.[ex.ja];
      if (pair) void preloadAudio(pair.opus);
    }
  }, [nextExampleBlock, exampleAudioByWord]);

  /* ---------------- WP-5: restore the persisted walk (once, after mount) ----
   *
   * TASK-HANASO-17 §۶/§۸ adds two honest pre-branches BEFORE any restore:
   *   · `restartRequested` (?restart=1, from the Home restart CTA): the local
   *     snapshot is DROPPED and the server anchor is IGNORED — the walk starts
   *     at block 0 with the neutral notice (the 7-day policy already dropped
   *     the anchor server-side; this enter re-clears it idempotently).
   *   · `replayMode` (?mode=review, from the map's review rows): a completed
   *     lesson re-opens from the TOP — a local snapshot WITH earned progress
   *     still restores (a deliberately half-finished REPLAY continues), but
   *     the server's `completed` record never walls the walk off.
   * Everything else is the exact TL-08/TL-10 behavior (snapshot first, then
   * the server anchor/completion as fallback and authority). */
  useEffect(() => {
    if (restoreChecked) return;
    setRestoreChecked(true);
    if (restartRequested) {
      // §۸ — the expired walk pointer is deliberately dropped, history intact.
      clearWalkSnapshot(chapterSlug, station.slug);
      setRestartNotice(true);
      window.setTimeout(() => setRestartNotice(false), 6000);
      /* OFFLINE-FIRST CP-1: no server round-trip offline — the local snapshot
       * law owns the walk; the completion verdict can only come from the
       * server (an offline fetch would fail fast and settle null anyway). */
      if (!offline) {
        void fetchServerResume(chapterSlug, station.slug)
          .then((resume) => {
            // only the server's completion record still matters after a restart
            // (the station may have been finished on another device meanwhile)
            if (resume?.kind === 'completed') setCompleted(true);
          })
          .finally(() => setResumeSettled(true));
      } else {
        setResumeSettled(true);
      }
      return;
    }
    let snapshot = loadWalkSnapshot(chapterSlug, station.slug);
    /* TASK-HANASO-17 §۸ — the LOCAL snapshot obeys the same 7-day TTL: an
     * expired snapshot restores nothing. The restart NOTICE is deferred until
     * the server resume settles: a FRESH server anchor (the learner was
     * active on another device) restores the walk instead — only a server
     * that agrees on the expiry (or has no anchor at all) shows the notice. */
    let localExpired = false;
    if (snapshot && resumeFreshness(snapshot.updatedAt, Date.now()) === 'expired') {
      clearWalkSnapshot(chapterSlug, station.slug);
      snapshot = null;
      localExpired = true;
    }
    if (snapshot) {
      /* LESSON-UX PART1: a stale snapshot saved BEFORE the pair-aware walk could
       * point at an embedded dialogue step — normalize it to its pair head so the
       * restore lands on the ONE grouped section (never a second player view). */
      const clamped = clampStepIndex(snapshot.stepIndex, blocks.length);
      const restored = isEmbeddedDialogueBlock(blocks, clamped) ? clamped - 1 : clamped;
      setStep(restored);
      setBlockResults(snapshot.blockResults ?? {});
      setExerciseProgress(snapshot.exerciseProgress ?? {});
      setKanaCardStages(snapshot.kanaCardStages ?? {});
      if (typeof snapshot.sessionScore === 'number') setSessionScore(snapshot.sessionScore);
      if (
        snapshot.stepIndex > 0 ||
        Object.keys(snapshot.blockResults ?? {}).length > 0 ||
        // TL-13 (A-8): in-flight exercise/kana progress is ALSO real resumed
        // work — the notice fired only for block-level moves before, leaving a
        // mid-question restore silent.
        Object.keys(snapshot.exerciseProgress ?? {}).length > 0 ||
        Object.keys(snapshot.kanaCardStages ?? {}).length > 0
      ) {
        setResumedNotice(true);
        window.setTimeout(() => setResumedNotice(false), 4000);
      }
      /* CP-04 fix (TL-10 §6 gap): DO NOT stop at the local snapshot. The
       * server resume below is consulted on EVERY mount now: a revisit of a
       * completed station could carry a PLANTED empty step-0 snapshot (see
       * resumeSettled above) or a review that never progressed — the server's
       * completion record is the truth and wins over an EMPTY walk. A
       * snapshot with EARNED progress keeps the walk (a deliberate mid-review
       * resume — the user left work in flight). */
    }
    // the server walk state is the honest fallback for the position (cleared
    // localStorage on the same browser; a different browser has a different
    // learner id and thus no claim on this walk) AND the authority on
    // completion.
    // TL-10 §6: `completed` → the station re-renders its completion state
    // (refresh/re-visit never loses it, and the walk never silently restarts).
    // OFFLINE-FIRST CP-1: offline there is no server to consult — the local
    // snapshot IS the walk (its 7-day TTL still applies above).
    const consultServer = !offline;
    if (consultServer) {
      void fetchServerResume(chapterSlug, station.slug)
        .then((resume) => {
          if (!resume) return;
          const emptyWalk =
            localExpired ||
            !snapshot ||
            (snapshot.stepIndex === 0 &&
              Object.keys(snapshot.blockResults ?? {}).length === 0 &&
              Object.keys(snapshot.exerciseProgress ?? {}).length === 0 &&
              Object.keys(snapshot.kanaCardStages ?? {}).length === 0);
          /* TASK-HANASO-17 §۶ — replay mode: the server's completion record is
           * expected here and must NOT wall off the replay walk; only a restart
           * or an EXPIRED anchor redirects the walk to block 0. */
          if (resume.kind === 'completed' && replayMode) {
            return;
          }
          if (resume.kind === 'expired') {
            /* §۸ — server-authoritative expiry: drop the local snapshot too and
             * restart from the top with the neutral notice (a snapshot that is
             * itself older than the TTL restores nothing). */
            const stale = !snapshot || resumeFreshness(snapshot.updatedAt, Date.now()) !== 'fresh' ? true : false;
            if (stale) {
              clearWalkSnapshot(chapterSlug, station.slug);
              setStep(0);
              setBlockResults({});
              setExerciseProgress({});
              setKanaCardStages({});
              setRestartNotice(true);
              window.setTimeout(() => setRestartNotice(false), 6000);
            }
            return;
          }
          if (resume.kind === 'completed') {
            if (emptyWalk) {
              setCompleted(true);
              // TL-13 (A-1): the walk rail/counter must tell the truth on a
              // completed station — the full walk is DONE, not «1 / n». The step
              // pointer moves to the last authored block (the rail renders
              // «n / n» with every segment filled).
              setStep(Math.max(0, blocks.length - 1));
              // heal a planted snapshot (also covers browsers that already
              // carry the stale step-0 snapshot from BEFORE this fix)
              clearWalkSnapshot(chapterSlug, station.slug);
            }
            return; // a snapshot WITH progress keeps its mid-review walk
          }
          if (snapshot) return; // a local walk exists — it owns the position
          const target = stepOfBlock(blocks, resume.blockId);
          if (target !== null && target > 0) {
            setStep(target);
            setResumedNotice(true);
            window.setTimeout(() => setResumedNotice(false), 4000);
            return;
          }
          if (localExpired) {
            // §۸: the local snapshot expired AND the server holds no usable
            // anchor — the neutral restart notice is now honest.
            setRestartNotice(true);
            window.setTimeout(() => setRestartNotice(false), 6000);
          }
        })
        .finally(() => setResumeSettled(true));
    } else {
      setResumeSettled(true);
    }
    /* Part-2 ط (?block= deep link): the validated block id from the URL moves
     * the walk pointer AFTER the restore machinery — it is the deepest
     * override (the anchor-dialogue CTA's return path), pointer-only. */
    if (initialBlockId) {
      const target = stepOfBlock(blocks, initialBlockId);
      if (target !== null) setStep(target);
    }
    // restore + fallback run exactly once per mount (deps limited on purpose;
    // replayMode/restartRequested/offline are per-mount URL props — stable for the
    // mount, and restoreChecked already guarantees a single execution).
  }, [replayMode, restartRequested, offline]);

  /* ---------------- WP-5: persist + sync on every meaningful transition ------ */
  const persistedRef = useRef<StationWalkSnapshot | null>(null);
  const syncStepRef = useRef(-1);
  useEffect(() => {
    if (!restoreChecked) return;
    /* CP-04 fix: never persist a walk position before the server resume has
     * settled (see resumeSettled) — this race planted the step-0 snapshot that
     * made the NEXT refresh of a completed station restart the walk. */
    if (!resumeSettled) return;
    if (completed || replayEnded || !block) return;
    const snapshot = {
      chapterSlug,
      stationSlug: station.slug,
      stepIndex: step,
      blockResults,
      exerciseProgress,
      kanaCardStages,
      sessionScore,
    };
    persistedRef.current = snapshot as StationWalkSnapshot;
    saveWalkSnapshot(snapshot);
    if (syncStepRef.current !== step) {
      syncStepRef.current = step;
      /* TASK-HANASO-21: the in-flight sync promise is RECORDED — the final
       * completion POST waits for it (pending progress is persisted BEFORE
       * `complete` fires; the mission's ordering rule). Never blocks the walk:
       * the await in finishSession is bounded and syncWalkPosition never
       * rejects (its own catch keeps the walk offline-safe).
       * OFFLINE-FIRST CP-1: offline the anchor write is SKIPPED — the local
       * snapshot (saved above, unconditionally) carries the walk; the online
       * resume flow refreshes the anchor when the learner is back. */
      /* OFFLINE-FIRST CP-1 → CP-3: offline the anchor write is QUEUED (never
       * fetched against a dead network). The queue is the walk-side twin of
       * the review pending store — replayed by the SAME engine on reconnect
       * (chronological; the server's enter/progress upserts make every replay
       * converge to the LAST position, exactly once). The local snapshot
       * (saved above, unconditionally) still owns the offline resume. */
      if (offline) {
        void enqueueWalkEvent({
          kind: 'progress',
          chapterSlug,
          stationSlug: station.slug,
          body: {
            action: step === 0 ? 'enter' : 'progress',
            chapterSlug,
            stationSlug: station.slug,
            currentBlockId: block.id,
            stepIndex: step,
          },
        }).catch(() => {
          /* storage refused — the local snapshot alone carries the walk; the
           * online re-entry re-fires the anchor (the pre-CP-3 law) */
        });
      } else {
        inFlightSyncRef.current = syncWalkPosition(step === 0 ? 'enter' : 'progress', {
          chapterSlug,
          stationSlug: station.slug,
          currentBlockId: block.id,
          stepIndex: step,
        });
      }
    }
  }, [restoreChecked, step, blockResults, exerciseProgress, kanaCardStages, sessionScore]);

  /** TASK-HANASO-21 — the latest in-flight walk-position sync (see above). */
  const inFlightSyncRef = useRef<Promise<void> | null>(null);

  /** TL-13 (A-3): the retry re-submits the LAST completion payload verbatim
   *  (score + taskCompleted flag — a viewed/task station retries identically). */
  const lastCompletionRef = useRef<{ score: number | null; taskCompleted: boolean }>({
    score: null,
    taskCompleted: false,
  });

  /** TASK-HANASO-21 — single-flight guard: two rapid completion activations
   *  (double-tap on the wrap-up «ادامه», retry while a POST is in flight) fire
   *  ONE request, never two concurrent `complete` POSTs. The server stays
   *  idempotent anyway (`already: true`); this makes the CLIENT honest too. */
  const completingRef = useRef(false);

  const finishSession = useCallback(
    async (score: number | null, taskCompleted = false) => {
      if (completingRef.current) return; // single flight (TASK-HANASO-21)
      completingRef.current = true;
      setSessionScore(score);
      lastCompletionRef.current = { score, taskCompleted };
      /*
       * TASK-HANASO-17 §۶ — REPLAY never re-registers: in replay mode (or a
       * local re-walk after the completion panel) the end is a NON-interactive
       * panel; the completion record, enrollments and rewards stay exactly as
       * first earned (the mission rule: «Completion اصلی دوباره ثبت نمی‌شود»).
       */
      if (replayMode || localReplay) {
        setReplayEnded(true);
        clearWalkSnapshot(chapterSlug, station.slug);
        completingRef.current = false;
        return;
      }
      /*
       * OFFLINE-FIRST CP-1 → CP-3: offline the completion is QUEUED, not
       * POSTed — no 3×transport retries against a dead network (the «no
       * infinite loading» law). The queued event carries the walk's honest
       * end state (score as earned, taskCompleted as walked — verdicts were
       * never invented offline, SKL-013); the sync engine replays it AFTER
       * this station's progress anchors (chronological order), the server's
       * complete is idempotent (`already: true` — a replay can never
       * double-register), and a structured 409 (prerequisites / criterion)
       * marks the event REFUSED (kept for the record, never re-fired).
       * PART1-FIX-1's law stands — nothing is faked as completed HERE: the
       * panel says the registration is PENDING, and only the server's 2xx
       * ever makes it real. */
      if (offline) {
        setSessionScore(score);
        completionFailedRef.current = true;
        setCompleting(false);
        setCompletionFailed(true);
        setCompletionFailure({ kind: 'offline' });
        setOfflineCompletion(true);
        void enqueueWalkEvent({
          kind: 'complete',
          chapterSlug,
          stationSlug: station.slug,
          body: {
            action: 'complete',
            chapterSlug,
            stationSlug: station.slug,
            score,
            taskCompleted,
          },
        }).catch(() => {
          /* storage refused — the pre-CP-3 law applies: re-enter online */
        });
        completingRef.current = false;
        return;
      }
      /* TASK-HANASO-21: the pending walk-position sync settles FIRST — the
       * completion is only sent after the last progress write (bounded by 3s:
       * a hanging save must never lock the completion itself; the server's
       * complete does not depend on the anchor, this is ordering insurance). */
      const pending = inFlightSyncRef.current;
      if (pending) {
        await Promise.race([pending, new Promise((resolve) => setTimeout(resolve, 3000))]);
      }
      setCompleting(true);
      // TL-13 (A-3): a retry clears the failure state up-front; it re-arms if
      // this attempt fails again.
      completionFailedRef.current = false;
      /*
       * PART1-FIX-1 (the m1 4×500 incident): the completion POST now carries a
       * BOUNDED AUTO-RETRY for transport-class failures ONLY (network error or
       * 5xx — including the server's structured 503 station/transient_failure).
       * 409 rejections (prerequisites / criterion / no_graded_answers) are
       * STRUCTURED answers, not outages — they surface immediately. The server
       * side is idempotent (`already: true` on a completed station) and the
       * walk completion is ONE all-or-nothing transaction, so a retry can never
       * double-register or half-register a completion.
       */
      const postCompletion = async (): Promise<Response | null> => {
        for (let attempt = 0; attempt < 3; attempt += 1) {
          if (attempt > 0) {
            // backoff before the automatic re-send (1.5s, then 3s)
            await new Promise((resolve) => setTimeout(resolve, attempt === 1 ? 1500 : 3000));
          }
          try {
            const res = await fetch('/api/curriculum/station', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({
                action: 'complete',
                chapterSlug,
                stationSlug: station.slug,
                score,
                taskCompleted,
              }),
            });
            if (!res.ok && res.status >= 500) throw new Error(`transient ${res.status}`);
            return res; // 200 / 4xx — both are FINAL answers (not outages)
          } catch {
            // transport failure of THIS attempt — retry while attempts remain
            if (attempt === 2) return null;
          }
        }
        return null;
      };
      try {
        const res = await postCompletion();
        if (res === null) throw new Error('transport unavailable');
        setCompleted(res.ok);
        if (res.ok) {
          /* REVIEW-STABILITY §3: a completed station may teach kanji the
           * learner's OLD vocab words render with — the learner-ja cache is
           * invalidated NOW so every subsequent review/library surface shows
           * the fresh display forms (per-request resolves need no server
           * invalidation; this is the client cache's only stale window). */
          invalidateLearnerJa();
          setCompletionFailed(false);
          setCompletionFailure(null);
          clearWalkSnapshot(chapterSlug, station.slug); // walk done — no stale resume
          /* TASK-HANASO-21 — the seal's ceremonial stamp fires ONLY on a FRESH
           * completion: an `already: true` (idempotent re-complete) settles the
           * seal without re-stamping — the completion is a persisted fact. */
          let already = false;
          let enrolledCount = 0;
          try {
            const body = (await res.clone().json()) as {
              data?: { already?: boolean; enrolledCount?: number };
            };
            already = body?.data?.already === true;
            enrolledCount = body?.data?.enrolledCount ?? 0;
          } catch {
            /* unparseable success body → treat as fresh (the 200 is the fact) */
          }
          setFreshCompletion(!already);
          /* POST-RELEASE CP13 — the station completion reaches the in-app
           * notification track ONLY on a FRESH completion (the seal's own
           * idempotency law: a revisit/refresh/replay never re-announces).
           * Day-scoped dedupe on the station — one announcement per station
           * per local day. */
          if (!already) {
            notify({
              category: 'lesson',
              title: fa.inAppNotifications.lessonTitle,
              body: fa.inAppNotifications.lessonBody(station.titleFa),
              action: { label: fa.inAppNotifications.lessonAction, href: '/learn' },
              dedupe: { key: `lesson:${chapterSlug}:${station.slug}`, scope: 'day', dayKey: clientLocalDayKey() },
            });
            /* PROD-REMAINING CP23 — a FRESH completion moved the frontier:
             * the auto engine downloads the NEXT five lessons right now
             * (fire-and-forget; the engine's mode/throttle/lock guards own
             * the rest). An `already: true` re-complete never re-fires —
             * the frontier did not move. */
            void runAutoLessonDownload('completion').catch(() => undefined);
          }
          /*
           * UX-AUDIT #135/#137 (root D — the wrap-up claim follows the REAL
           * operation): the completion panel states the enrollment fact FROM
           * the response — the count the server actually enrolled. A station
           * with no cards claims nothing (the old static «کارت‌ها ثبت شدند»
           * fired even for the welcome station with an empty inventory).
           */
          setEnrolledCount(enrolledCount);
        } else {
          // TL-13 (A-3): honest failure (409 criterion/prereq, 5xx, offline) — the
          // learner sees WHY nothing happened and can recover in place.
          // TASK-HANASO-20 (BUG-004): a 409 prerequisites rejection carries the
          // ordered prerequisite list in `error.details.prerequisites` — surface
          // it structurally so the panel links to the first unmet lesson.
          // TASK-HANASO-21: a 409 criterion rejection carries
          // `error.details.kind = 'criterion'` — the panel offers a redo of ONLY
          // the final exercise block (retrying the same score loops forever).
          completionFailedRef.current = true;
          setCompletionFailed(true);
          setCompletionFailure(null);
          try {
            const body = (await res.clone().json()) as {
              error?: {
                code?: string;
                details?: {
                  prerequisites?: { slug: string; titleFa?: string }[];
                  kind?: string;
                  threshold?: number | null;
                  score?: number | null;
                };
              };
            };
            if (
              res.status === 409 &&
              body?.error?.code === 'station/prerequisites_not_met' &&
              Array.isArray(body.error.details?.prerequisites) &&
              body.error.details.prerequisites.length > 0
            ) {
              setCompletionFailure({
                kind: 'prerequisites',
                prerequisites: body.error.details.prerequisites.map((p) => ({
                  slug: p.slug,
                  titleFa: p.titleFa ?? p.slug,
                })),
              });
            } else if (
              res.status === 409 &&
              body?.error?.code === 'station/completion_not_met' &&
              body.error.details?.kind === 'criterion'
            ) {
              setCompletionFailure({
                kind: 'criterion',
                threshold: body.error.details.threshold ?? null,
                score: body.error.details.score ?? null,
              });
            } else if (res.status === 409 && body?.error?.code === 'station/no_graded_answers') {
              /* TASK-HANASO-29 (M1): the server never saw a graded answer for
               * this station (e.g., a walk snapshot restored from another
               * browser profile). Same recovery as the criterion panel: redo
               * the final exercise block — the live session re-grades and the
               * completion then passes with a real server-witnessed answer. */
              setCompletionFailure({ kind: 'criterion', threshold: null, score: null });
            }
          } catch {
            /* unparseable body → generic failure path (retry) */
          }
        }
      } catch {
        // network error / abort — same honest path (never an unhandled rejection)
        completionFailedRef.current = true;
        setCompletionFailed(true);
      } finally {
        completingRef.current = false;
        setCompleting(false);
      }
    },
    [chapterSlug, station.slug, replayMode, localReplay],
  );

  /** TL-13 (A-3): the retry button re-submits the last earned payload. */
  const retryCompletion = useCallback(() => {
    const { score, taskCompleted } = lastCompletionRef.current;
    setOfflineCompletion(false);
    setCompletionFailure(null);
    void finishSession(score, taskCompleted);
  }, [finishSession]);

  /**
   * TASK-HANASO-21 — the criterion recovery path: redo ONLY the final exercise
   * block. The earned walk is kept (every earlier result, the position, the
   * snapshot) — only the LAST exercise block's result is dropped so its LIVE
   * session renders again (the skip panel is gone). A fresh pass then finishes
   * the station with the NEW score. This is the mission's «تلاش دوباره بدون
   * بازآموزی کل درس» guarantee — never a dead retry, never a full re-walk.
   */
  const retryFinalExercise = useCallback(() => {
    let idx = -1;
    for (let i = blocks.length - 1; i >= 0; i -= 1) {
      if (blocks[i]!.kind === 'exercise') {
        idx = i;
        break;
      }
    }
    if (idx < 0) return; // no exercise block to redo — the generic retry stays
    const blockId = blocks[idx]!.id;
    setCompletionFailed(false);
    setCompletionFailure(null);
    setBlockResults((r) => {
      if (!(blockId in r)) return r;
      const next = { ...r };
      delete next[blockId];
      return next;
    });
    setExerciseProgress((p) => {
      if (!(blockId in p)) return p;
      const next = { ...p };
      delete next[blockId];
      return next;
    });
    setStep(idx);
  }, [blocks]);

  const next = useCallback(() => {
    /*
     * Owner order 2026-11-21 «مکالمه درون درس» + LESSON-UX PART1: advancing FROM
     * the scene head of an inline dialogue-opening pair skips the embedded
     * dialogue-player block — its content is rendered INSIDE the scene's view;
     * the walk never parks on a duplicated section. (Navigation pointer only —
     * completion semantics, station prereqs and stored progress are untouched.)
     */
    if (isDialogueOpeningPair(blocks, step) && step + 2 <= blocks.length - 1) {
      setStep(step + 2);
      return;
    }
    if (step < blocks.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    if (station.completion.kind === 'viewed') {
      void finishSession(null);
    } else if (station.completion.kind === 'task_completed') {
      /* TASK-HANASO-22: the task is done (no pass/fail bar) — but the EARNED
       * exercise score still rides along for the honest bestScore record. */
      void finishSession(stationFinishScore(blocks, blockResults, sessionScore) ?? sessionScore, true);
    } else {
      // Issue #102: the LAST authored exercise block's earned result finishes the
      // station (a re-visited earlier block's skip must not overwrite it).
      void finishSession(stationFinishScore(blocks, blockResults, sessionScore) ?? 0);
    }
  }, [blockResults, blocks, finishSession, sessionScore, station.completion.kind, step]);

  /**
   * Issue #102 «مرحلهٔ قبل»: one block back — earned exercise results survive by
   * design (they live in blockResults, not in the rendered block component).
   * LESSON-UX PART1 2026-11-26: back-navigation is PAIR-AWARE — the hop over an
   * embedded dialogue block means «مرحلهٔ قبل» from the section AFTER the pair
   * returns to the grouped scene step, never to a second standalone player
   * (the owner-reported «مکالمه دو بار» bug).
   */
  const prev = useCallback(() => {
    setStep((s) => prevWalkStep(blocks, s));
  }, [blocks]);

  /* TL-10 §6: rapid navigation double-fire guard (completion CTA + F4 link). */
  const navLatchRef = useRef(false);

  /**
   * Issue #106 (F4): jump the walk back to the authored teaching block the
   * feedback ladder named (blocks render one-at-a-time, so "returning" = moving
   * the step pointer; an unresolvable id keeps the learner where they are).
   * TASK-HANASO-27: practice stations reference teaching blocks of EARLIER
   * stations (spiral review). Such an id cannot be a step jump inside this
   * station — the host page supplies `returnToStationHref` (resolved against
   * the full chapter bundle) and the learner gets a NAVIGATION to that station
   * instead. Unresolvable everywhere = keep the learner where they are (never
   * a dead button: the F4 button only renders when the runner can act).
   */
  const returnToStationHrefRef = useRef<Record<string, string> | undefined>(returnToStationHref);
  returnToStationHrefRef.current = returnToStationHref;
  const returnToBlock = useCallback(
    (blockId: string) => {
      const target = stepOfBlock(station.blocks, blockId);
      if (target !== null) {
        setStep(target);
        return;
      }
      const href = returnToStationHrefRef.current?.[blockId] ?? null;
      if (!href) return; // unresolvable everywhere — stay put
      if (navLatchRef.current) return;
      navLatchRef.current = true;
      router.push(href);
    },
    [station.blocks, router],
  );

  /*
   * TASK-HANASO-17 §۷ — the completion CTA is now ONE action with ONE
   * destination: «پایان درس و بازگشت به مسیر» back to the map SECTION that
   * holds this station (?s= deep-link from the host page). The next lesson is
   * SHOWN as a text line under the CTA («درس بعدی: …») — never auto-opened,
   * never a second CTA (owner §7: the learner decides whether to continue).
   */
  const completionTarget = useMemo(
    () =>
      /*
       * Part-2 ط (G1 in the execution path): completing the LAST core station
       * hands the walk directly to the chapter gate — the primary CTA IS the
       * gate («دروازهٔ فصل»), never a dead «دروازه در انتظار توست» that sends
       * the learner hunting for the assessment on the map.
       */
      gateOpen
        ? { href: `/learn/${chapterSlug}/assessment`, label: fa.curriculum.chapterGateCta }
        : {
            href: mapHref ?? `/learn/${chapterSlug}/journey`,
            label: fa.curriculum.ctaFinishStation,
          },
    [gateOpen, mapHref, chapterSlug],
  );

  const goCompletionDestination = useCallback(() => {
    if (navLatchRef.current) return;
    navLatchRef.current = true;
    router.push(completionTarget.href);
  }, [completionTarget.href, router]);

  /*
   * TL-10 §6 + TASK-HANASO-17 §۶: «مرور دوباره» — the tertiary text action
   * that re-walks a completed station from the top for practice. It restarts
   * the LOCAL walk only and flips the runner into REPLAY semantics: no
   * `complete` POST fires again (the server's completion record and rewards
   * stay exactly as first registered — `already: true` was never even needed).
   */
  const reviewWalkAgain = useCallback(() => {
    setCompleted(false);
    setReplayEnded(false);
    setLocalReplay(true);
    setStep(0);
    setBlockResults({});
    setExerciseProgress({});
    setKanaCardStages({});
    setSessionScore(null);
    setResumedNotice(false);
  }, []);

  /*
   * WP-5: the restore check runs on mount; until it settles, a one-line placeholder
   * prevents block 1 from flashing before the jump to the real position (also
   * keeps SSR markup and client hydration identical).
   */
  if (!restoreChecked) {
    return (
      <p className="text-small text-ink-soft" role="status">
        {fa.common.loading}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* TASK-HANASO-17 §۸ — the neutral restart notice (behavioral-UX §۴:
           no absence-shaming, no red numbers; the history is intact). */}
      {restartNotice && (
        <p
          role="status"
          className="flex items-start gap-2 rounded-md border border-ink-faint bg-surface-warm px-4 py-2 text-small leading-[var(--leading-fa)] text-ink"
          data-walk-restarted
        >
          <RotateCcw aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-soft" />
          <span>
            <b>{fa.curriculum.walkRestartedTitle}. </b>
            {fa.curriculum.walkRestartedBody}
          </span>
        </p>
      )}

      {/* WP-5 (owner feedback E): honest resume notice — the walk came back. */}
      {resumedNotice && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-md border border-ai/40 bg-indigo-wash/60 px-4 py-2 text-small text-ink"
          data-walk-resumed
        >
          <RotateCcw aria-hidden className="size-4 text-ai" />
          <span>
            <b>{fa.curriculum.walkResumedTitle}. </b>
            {fa.curriculum.walkResumedBody}
          </span>
        </p>
      )}

      {/* progress rail + step counter — LESSON-UX PART1: the rail counts the
          PARKABLE sections (the embedded dialogue halves render inside their
          scene step and never get their own segment), so «n / m» is the honest
          count of what the learner actually walks through. */}
      <div className="flex items-center gap-3">
        <div className="flex flex-1 items-center gap-1" aria-hidden>
          {walkableSteps(blocks).map((w) => (
            <span
              key={blocks[w]!.id}
              className={[
                'h-1.5 flex-1 rounded-full transition-colors',
                w < step ? 'bg-ai' : w === step ? 'bg-shu' : 'bg-surface-sunken',
              ].join(' ')}
            />
          ))}
        </div>
        <p className="shrink-0 text-caption text-ink-soft" aria-live="polite">
          {faNum(walkablePosition(blocks, step).current)} / {faNum(walkablePosition(blocks, step).total)}
        </p>
      </div>

      {/*
       * TL-10 §6: once the station is completed, the walk content RETIRES —
       * the completion panel is the one clear state (message + ONE CTA). No
       * half-alive walk buttons next to it (the «مرور دوباره» link brings the
       * walk back for practice).
       */}
      {!completed && !replayEnded && block && (
        <BlockView
          block={block}
          stationSlug={station.slug}
          chapterSlug={chapterSlug}
          chapter={chapter}
          clientExercises={clientExercises}
          dialogueItemLabels={dialogueItemLabels}
          lineById={lineById}
          speakers={dialogue.speakers}
          audioByLine={audioByLine}
          audioFallbackByLine={audioFallbackByLine}
          audioAvailable={audioAvailable}
          wordAudioByWord={wordAudioByWord}
          kanjiDataByKanjiId={kanjiDataByKanjiId}
          kanaAudioByKanaId={kanaAudioByKanaId}
          hostWordAudioByKanaId={hostWordAudioByKanaId}
          exampleAudioByWord={exampleAudioByWord}
          isLastBlock={step === blocks.length - 1}
          dialogueScene={dialogueScene}
          pairedScene={
            block.kind === 'dialogue-player' && blocks[step - 1]?.kind === 'scene'
              ? (blocks[step - 1] as { titleFa: string; bodyFa?: string })
              : null
          }
          embeddedDialogueBlock={isDialogueOpeningPair(blocks, step) ? (blocks[step + 1] as DialoguePlayerBlock) : null}
          /* JOURNEY-FIX 2026-11-23 §۴ + B2-REBUILD §E1 (subtitle policy —
           * data-driven, never a chapter hardcode): the chapter's FIRST
           * anchor station plays the first listen with the Persian subtitle
           * OFF + pinned off («شکاف دانستن» pure listening; the mid-playback
           * toggle stays available). The prop is server-computed (first
           * anchor ONLY) — the old `station.type === 'anchor'` heuristic
           * wrongly pinned the subtitle off on the unit-2 reconnect too;
           * every other dialogue block is a teaching replay → ON. */
          dialogueFirstListen={dialogueFirstListen}
          dialogueStartAtLine={
            block.kind === 'dialogue-player' && block.focusLineRefs.length > 0 ? block.focusLineRefs[0] : null
          }
          exerciseScore={block.kind === 'exercise' ? blockResult(blockResults, block.id) : null}
          exerciseInitialProgress={block.kind === 'exercise' ? exerciseProgress[block.id] : undefined}
          onExerciseProgress={(progress) => {
            if (block.kind !== 'exercise') return;
            setExerciseProgress((prev) => {
              const cur = prev[block.id];
              if (
                cur &&
                cur.index === progress.index &&
                cur.firstTryCorrect === progress.firstTryCorrect &&
                (cur.attemptNo ?? 1) === (progress.attemptNo ?? 1)
              ) {
                return prev;
              }
              return { ...prev, [block.id]: progress };
            });
          }}
          onReturnToBlock={returnToBlock}
          taughtKana={{ before: taughtKanaUpTo(step), byStationEnd: taughtKanaByStationEnd }}
          onDrillPick={(targetBlockId) => {
            const target = stepOfBlock(blocks, targetBlockId);
            if (target !== null) setStep(target);
          }}
          onDrillFinish={() => {
            setStep(blocks.length - 1);
          }}
          onNameDone={() => {
            // Part-2 و: the name built — the walk continues (or completes)
            if (step < blocks.length - 1) setStep((s) => s + 1);
            else if (station.completion.kind === 'task_completed') void finishSession(null, true);
            else void finishSession(null);
          }}
          kanaCardStage={block.kind === 'kana-card' ? normalizeKanaStage(kanaCardStages[block.id]) : undefined}
          kanjiWritingStages={kanaCardStages}
          onKanjiWritingProgress={(blockId, literal, stage) => {
            setKanaCardStages((prev) =>
              prev[`${blockId}:${literal}`] === stage ? prev : { ...prev, [`${blockId}:${literal}`]: stage },
            );
          }}
          relatedExamplesByKanaId={relatedExamplesByKanaId}
          offline={offline}
          offlineAnswerKey={offlineAnswerKey}
          onKanaProgress={(progress: { stage: string }) => {
            if (block.kind !== 'kana-card') return;
            setKanaCardStages((prev) =>
              prev[block.id] === progress.stage ? prev : { ...prev, [block.id]: progress.stage },
            );
          }}
          onWritingDone={() => {
            // #117 §8 + KANJI-WRITE-FIX §۲: the writing stage completed — the walk
            // continues. Serves BOTH kana cards and kanji writing slides.
            if (step < blocks.length - 1) setStep((s) => s + 1);
            else void finishSession(null);
          }}
          onExerciseDone={(score) => {
            if (block.kind === 'exercise') {
              setBlockResults((r) => withBlockResult(r, block.id, score));
              // the block is done — its in-flight position is no longer needed
              setExerciseProgress((prev) => {
                if (!(block.id in prev)) return prev;
                const next = { ...prev };
                delete next[block.id];
                return next;
              });
            }
            setSessionScore(score);
            if (step < blocks.length - 1) setStep((s) => s + 1);
            /* TASK-HANASO-22: task_completed stations — the exercise block finishing
             * IS the task; the score rides along for the RECORD (bestScore), never
             * as a pass/fail bar (Learn has no grading — the chapter gate judges). */
            else if (station.completion.kind === 'task_completed') void finishSession(score, true);
            else void finishSession(score);
          }}
          onSceneDone={() => {
            // INTEGRATE: the communicative task finished → complete the station
            if (step < blocks.length - 1) setStep((s) => s + 1);
            else void finishSession(null, true);
          }}
          /* POST-RELEASE CP17 — the block-ask kinds' forward motion (the
           * discovery/structured-input auto-advance + escape): the SAME
           * routing the walk's own «ادامه» uses (the block owns its flow). */
          onBlockAdvance={() => next()}
        />
      )}

      {/*
       * Action row (Issue #102 + #117 §8): «مرحلهٔ قبل» appears from the 2nd block
       * onward; the forward button keeps its exercise/scene exceptions AND the
       * writing gate (writing is required — no skipping past a kana card OR a
       * kanji writing slide by button until its free-writing stage completes;
       * the card owns its CTA and auto-advances via onWritingDone).
       * POST-RELEASE CP17 — the discovery/structured-input asks join the
       * exercise/scene exceptions: the block owns its own forward motion
       * (select → «بررسی» → auto-advance / the ladder-bound escape) — a walk
       * «ادامه» next to that automatic advance read as duplication.
       */}
      {!completed &&
        !replayEnded &&
        (step > 0 ||
          (block &&
            block.kind !== 'exercise' &&
            block.kind !== 'character-scene' &&
            block.kind !== 'kana-card' &&
            block.kind !== 'structured-input' &&
            block.kind !== 'guided-discovery' &&
            !isKanjiWritingDeck(block.kind === 'writing-practice' ? block : null))) && (
          <div className="flex items-center gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={prev}
                className="flex h-11 items-center gap-2 rounded-md border border-ink-faint bg-card px-5 text-body font-bold text-ink transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                <ArrowRight aria-hidden className="size-4" />
                {fa.curriculum.prevBlock}
              </button>
            )}
            {block &&
              block.kind !== 'exercise' &&
              block.kind !== 'character-scene' &&
              block.kind !== 'kana-card' &&
              block.kind !== 'structured-input' &&
              block.kind !== 'guided-discovery' &&
              !isKanjiWritingDeck(block.kind === 'writing-practice' ? block : null) && (
                <Button variant="primary" onClick={next} disabled={completing}>
                  {/* TL-10 §6/§7: a plain forward action — a status text is never
                 posed as a button, and a normal action is never red. */}
                  {fa.curriculum.continueBlock}
                  <ArrowLeft aria-hidden className="size-4" />
                </Button>
              )}
          </div>
        )}

      {/*
       * TASK-LEARNING-10 §6 — the completion panel, redesigned after the owner's
       * order: the success moment is a NON-INTERACTIVE status message
       * («این ایستگاه را با موفقیت پشت سر گذشتی!») followed by exactly ONE
       * primary CTA whose label names its real destination. The old flow had
       * a «ایستگاه تمام شد» BUTTON and then a second red «بازگشت به نقشه»
       * button — two sequential actions for one transition; both are gone.
       * The replay/review tertiary action stays a quiet text link (never a
       * second primary CTA), and the color is Aizen's primary indigo — red is
       * reserved for errors only (TL-10 §7 rule 9).
       *
       * TASK-HANASO-17 §۷ — the CTA now ALWAYS returns to the map section of
       * THIS station («پایان درس و بازگشت به مسیر» + ?s=) and the NEXT lesson
       * is a caption TEXT line under it — shown, never auto-opened, never a
       * second CTA (the old «رفتن به ایستگاه بعدی» deep-link is gone).
       */}
      {completed && !replayEnded && (
        <div
          role="status"
          aria-live="polite"
          data-station-complete
          className="flex flex-col gap-3 rounded-md border border-success bg-card p-5"
        >
          {/*
           * TASK-HANASO-21 — the AIZEN completion seal. The ceremonial stamp
           * (enter → descend → press → squash → ink halo → settle) plays ONLY
           * for a FRESH completion; a revisit/refresh renders it settled. It is
           * celebratory ART on paper — shu vermilion, the design system's
           * dedicated seal accent — never an interactive control (red stays
           * reserved for errors in controls; this is an impression, not a
           * button). Centered above the message: the fact lands first.
           */}
          {/*
           * TASK-HANASO-22 — the celebration stage: the seal is the CENTER of
           * attention (bigger frame + breathing room), with the lesson's honest
           * achievements as quiet chips beside the message — never a long dry
           * list, never a mastery claim (Introduced/Practiced only). The
           * licensed stamp sound (docs/research/AUDIO_CREDITS.md) fires ONCE
           * with the fresh ceremony's press moment and can be muted (persisted).
           */}
          {/*
           * TASK-HANASO-28 — the celebration stage, upgraded: a bigger frame
           * with the ink-ring breathing room, and NO sound control anywhere in
           * the stamp composition (HANASO-IR owner fix 2026-11-19, item 4 — the
           * speaker icon is REMOVED from beside the seal completely; the stamp
           * sound itself still honors the persisted mute preference). The seal
           * stamps ONLY on fresh completion; revisit/replay stays settled.
           * Spacing: generous padding above/below the frame so the seal never
           * touches the box edge or the message line.
           */}
          <span className="relative mx-auto block size-48 p-5 md:size-56 md:p-6" data-aizen-seal-frame>
            <AizenSeal animate={freshCompletion} label={fa.curriculum.sealLabel} className="h-full w-full" />
          </span>
          <p className="mt-2 flex items-center justify-center gap-2 text-body font-bold text-success">
            <CheckCircle2 aria-hidden className="size-5" />
            {fa.curriculum.stationCompletedMessage}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2" data-lesson-achievements>
            {lessonAchievements.map((a) => (
              <li
                key={a}
                className="flex items-center gap-1.5 rounded-full border border-shu/50 bg-surface-warm px-3 py-1 text-small text-ink"
              >
                <Award aria-hidden className="size-3.5 text-shu" />
                {a}
              </li>
            ))}
          </ul>
          {enrolledCount !== null && enrolledCount > 0 ? (
            /*
             * UX-AUDIT #135 — the data-driven review handoff: only when the
             * operation ACTUALLY enrolled cards, with the real count and a
             * real link to the runner (never a promise pointing at nothing).
             */
            <p className="flex flex-wrap items-center justify-center gap-2 text-small text-ink-soft" data-enrolled-note>
              <span>{fa.curriculum.reviewEnrolledLine(enrolledCount)}</span>
              <Link href="/review" className="text-ai font-bold underline underline-offset-4">
                {fa.curriculum.reviewOpenCta}
              </Link>
            </p>
          ) : null}
          <Button variant="primary" size="main" onClick={goCompletionDestination} className="w-fit">
            {completionTarget.label}
            <ArrowLeft aria-hidden className="size-4" />
          </Button>
          {nextCoreStation ? (
            <p className="text-caption text-ink-soft">{fa.curriculum.nextStationShown(nextCoreStation.titleFa)}</p>
          ) : null}
          <button
            type="button"
            onClick={reviewWalkAgain}
            className="flex w-fit items-center gap-1 text-small text-ai underline underline-offset-4"
          >
            <RotateCcw aria-hidden className="size-4" />
            {fa.curriculum.reviewStationAgain}
          </button>
        </div>
      )}

      {/*
       * TASK-HANASO-17 §۶ — the REPLAY end panel: the re-walk finished.
       * NON-interactive status + ONE CTA back to the same map section; a quiet
       * note explains that nothing was re-registered. A tertiary text link
       * replays the lesson once more from the top.
       */}
      {replayEnded && (
        <div
          role="status"
          aria-live="polite"
          data-replay-ended
          className="flex flex-col gap-3 rounded-md border-2 border-ink bg-card p-5"
        >
          <p className="flex items-center gap-2 text-body font-bold text-ink">
            <CheckCircle2 aria-hidden className="size-5" />
            {fa.curriculum.replayEndedMessage}
          </p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.curriculum.replayEndedNote}</p>
          <Button variant="primary" size="main" onClick={goCompletionDestination} className="w-fit">
            {completionTarget.label}
            <ArrowLeft aria-hidden className="size-4" />
          </Button>
          <button
            type="button"
            onClick={reviewWalkAgain}
            className="flex w-fit items-center gap-1 text-small text-ai underline underline-offset-4"
          >
            <RotateCcw aria-hidden className="size-4" />
            {fa.curriculum.replayAgain}
          </button>
        </div>
      )}
      {completing && !completed && <p className="text-small text-ink-soft">{fa.common.loading}</p>}

      {/*
       * TL-13 (A-3): the honest completion-failure notice. The complete POST
       * failed (offline / server error / criterion rejected) — the walk is NOT
       * lost (local + server anchors keep it), but the learner must know and
       * must have a one-click retry. Never a silent dead button again.
       */}
      {completionFailed && !completed && !completing && completionFailure?.kind === 'prerequisites' && (
        <div
          role="alert"
          data-completion-failed="prerequisites"
          className="flex flex-col gap-2 rounded-md border border-error bg-card p-4"
        >
          <p className="text-body font-bold text-error">{fa.curriculum.completionPrereqTitle}</p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.curriculum.completionPrereqBody}{' '}
            {completionFailure.prerequisites.map((p) => `«${p.titleFa}»`).join(' و ')}
          </p>
          {/* the FIRST unmet prerequisite in walk order — the recovery path out of
              the 409 (never a dead retry: retrying cannot walk the prerequisite).
              A NORMAL entry, not ?mode=review — the prerequisite must actually be
              walked and registered for the chain to unlock. */}
          <Link
            href={`/learn/${chapterSlug}/journey/${completionFailure.prerequisites[0]!.slug}`}
            className={cn(buttonVariants({ variant: 'primary' }), 'w-fit')}
          >
            {fa.curriculum.completionPrereqGo}: «{completionFailure.prerequisites[0]!.titleFa}»
            <ArrowLeft aria-hidden className="size-4" />
          </Link>
        </div>
      )}
      {/*
       * TASK-HANASO-21 — the CRITERION failure panel (409 completion_not_met):
       * the score of the final exercise block was honestly below the station's
       * bar. The recovery is a redo of ONLY that block — the earned walk (every
       * earlier result, the position) is kept, the block's result is dropped so
       * its LIVE session renders again, and a fresh pass finishes the station
       * with the new score. NEVER a same-score retry (that loops forever) and
       * never a full re-walk (the mission's no-relearn retry guarantee).
       */}
      {completionFailed && !completed && !completing && completionFailure?.kind === 'criterion' && (
        <div
          role="alert"
          data-completion-failed="criterion"
          data-testid="criterion-failure-panel"
          className="flex flex-col gap-2 rounded-md border border-error bg-card p-4"
        >
          <p className="text-body font-bold text-error">{fa.curriculum.completionCriterionTitle}</p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.curriculum.completionCriterionBody}
          </p>
          <button
            type="button"
            onClick={retryFinalExercise}
            data-testid="redo-final-exercise"
            className={cn(buttonVariants({ variant: 'primary' }), 'w-fit')}
          >
            <RotateCcw aria-hidden className="size-4" />
            {fa.curriculum.completionCriterionRedo}
          </button>
        </div>
      )}
      {/*
       * OFFLINE-FIRST CP-1 — the honest OFFLINE completion panel: the walk
       * finished, NOTHING registered (the server is the only registrar —
       * PART1-FIX-1's law), the local snapshot keeps the walk, and the
       * recovery is re-entering the lesson once online (the snapshot resumes;
       * the completion then registers for real). Positive tone — the study
       * time is real work, never an error state.
       */}
      {offlineCompletion && !completed && !completing && (
        <div
          role="status"
          data-completion-offline
          className="flex flex-col gap-2 rounded-md border border-ai bg-card p-4"
        >
          <p className="text-body font-bold text-ai">{fa.offlineLesson.completionPendingTitle}</p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">
            {fa.offlineLesson.completionPendingBody}
          </p>
        </div>
      )}
      {completionFailed && !completed && !completing && !completionFailure && (
        <div
          role="alert"
          data-completion-failed
          className="flex flex-col gap-2 rounded-md border border-error bg-card p-4"
        >
          <p className="text-body font-bold text-error">{fa.curriculum.completionFailedTitle}</p>
          <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.curriculum.completionFailedBody}</p>
          <button
            type="button"
            onClick={retryCompletion}
            className={cn(buttonVariants({ variant: 'primary' }), 'w-fit')}
          >
            <RotateCcw aria-hidden className="size-4" />
            {fa.curriculum.completionRetry}
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ block renderers */

/**
 * TASK-LEARNING-07 (DD-105/DD-111): writing-practice block — the owner-ordered
 * handwriting capability as a TEACHING-layer station block. One canvas with a
 * switchable target picker (small station sets) + optional confusable-pair
 * focus chips. Practice-layer only (never a mastery gate — DD-106): summaries
 * are recorded best-effort via the station API and raw pen paths never leave
 * the browser.
 */
function WritingPracticeBlock({
  block,
  chapterSlug,
  stationSlug,
}: {
  block: Extract<ClientTeachingBlock, { kind: 'writing-practice' }>;
  chapterSlug: string;
  stationSlug: string;
}) {
  /*
   * TASK-LEARNING-08 phase 2 (#117 §2): the drill keeps its character picker
   * (small station sets) but drops the mode tabs/toggles of the old panel —
   * one canvas, free writing with per-stroke feedback, an on-demand demo and
   * the same compact attribution. Practice-layer only (never a gate — DD-106).
   */
  const [activeChar, setActiveChar] = useState(block.characters[0] ?? '');
  const [demo, setDemo] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0);
  const [hintSignal, setHintSignal] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<import('@/modules/writing/engine').WritingAttemptState | null>(null);
  const attemptStartRef = useRef<number | null>(null);
  const attemptRef = useRef<import('@/modules/writing/engine').WritingAttemptState | null>(null);
  attemptRef.current = attempt;
  if (!activeChar) return null;
  const pairChars = (block.focusPairs ?? []).flatMap(([a, b]) => [a, b]);
  return (
    <section className="flex flex-col gap-4" aria-label={fa.curriculum.writingBlockTitle}>
      <h3 className="text-h3 font-bold">{fa.curriculum.writingBlockTitle}</h3>
      {block.instructionsFa ? (
        <p className="ja-instruct text-body leading-[var(--leading-fa)] text-ink-soft">
          <MixedFaJaText text={block.instructionsFa} />
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-small text-ink-faint">{fa.curriculum.writingPickChar}</span>
        {block.characters.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => {
              setActiveChar(ch);
              setDemo(false);
              setFeedback(null);
              setRestartSignal((n) => n + 1);
            }}
            aria-pressed={activeChar === ch}
            className={`min-h-11 min-w-11 rounded-md border-2 px-3 font-jp text-h3 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai ${
              activeChar === ch
                ? 'border-indigo bg-indigo text-paper'
                : 'border-ink-faint bg-card text-ink hover:bg-surface-warm'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-center">
        <WritingCanvas
          key={`${activeChar}-${demo}-${restartSignal}`}
          character={activeChar}
          mode={demo ? 'demo' : 'free'}
          restartSignal={restartSignal}
          hintSignal={hintSignal}
          onDemoDone={() => setDemo(false)}
          onJudgement={(j, state) => {
            setAttempt(state);
            setFeedback(j.feedbackFa);
            if ((j.judge === 'rejected' || j.judge === 'uncertain_retry') && state.missesOnStroke >= 2) {
              setHintSignal((n) => n + 1);
            }
          }}
          onAttemptComplete={(state) => {
            const started = attemptStartRef.current ?? Date.now();
            void recordWritingPractice({
              chapterSlug,
              stationSlug,
              blockId: block.id,
              character: activeChar,
              mode: 'free',
              verdict:
                state.totalMisses === 0
                  ? 'correct'
                  : state.assistedCount > 0
                    ? 'correct_with_hints'
                    : 'accepted_with_review',
              strokesTotal: state.history.length,
              strokesFirstTry: state.firstTry,
              totalMistakes: state.totalMisses,
              hintsShown: state.assistedCount,
              completed: true,
              durationMs: Date.now() - started,
            });
            setFeedback(fa.curriculum.kanaStageFreeDone);
          }}
        />
        <div className="w-full max-w-[20rem] space-y-3" dir="rtl">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                attemptStartRef.current = Date.now();
                setDemo((d) => !d);
                setFeedback(null);
              }}
              className="flex min-h-10 items-center gap-1 rounded-md border border-ai px-3 text-caption font-bold text-ai transition-colors hover:bg-indigo-wash"
            >
              <Play aria-hidden className="size-4" />
              {fa.curriculum.kanaStageDemoReplay}
            </button>
            {!demo ? (
              <>
                <button
                  type="button"
                  onClick={() => setHintSignal((n) => n + 1)}
                  className="min-h-10 rounded-md border border-ai px-3 text-caption font-bold text-ai transition-colors hover:bg-indigo-wash"
                >
                  {fa.curriculum.kanaStageHelpBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    attemptStartRef.current = Date.now();
                    setFeedback(null);
                    setRestartSignal((n) => n + 1);
                  }}
                  className="min-h-10 rounded-md border border-ink-faint bg-card px-3 text-caption font-bold text-ink transition-colors hover:bg-surface-warm"
                >
                  {fa.curriculum.kanaStageWriteAgain}
                </button>
              </>
            ) : null}
          </div>
          {feedback ? (
            <p
              role="status"
              aria-live="polite"
              className="rounded-md border border-shu/40 bg-surface-warm px-3 py-2 text-small leading-[var(--leading-fa)] text-ink"
            >
              {feedback}
            </p>
          ) : (
            <p className="text-small leading-[var(--leading-fa)] text-ink-soft">{fa.curriculum.writingPairNote}</p>
          )}
        </div>
      </div>
      {block.focusPairs && block.focusPairs.length > 0 ? (
        <div className="rounded-md border border-shu/40 bg-surface-warm p-4">
          <p className="text-small font-bold text-ink">{fa.curriculum.writingPairFocusTitle}</p>
          <p className="mt-1 text-small text-ink-soft">{fa.curriculum.writingPairNote}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pairChars.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setActiveChar(ch)}
                aria-pressed={activeChar === ch}
                className={`min-h-11 min-w-11 rounded-md border-2 px-3 font-jp text-h3 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai ${
                  activeChar === ch
                    ? 'border-shu bg-shu text-paper'
                    : 'border-ink-faint bg-card text-ink hover:bg-surface-warm'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function BlockView({
  block,
  stationSlug,
  chapterSlug,
  chapter,
  clientExercises,
  dialogueItemLabels,
  lineById,
  speakers,
  audioByLine,
  audioFallbackByLine,
  audioAvailable,
  wordAudioByWord,
  kanjiDataByKanjiId,
  kanaAudioByKanaId,
  hostWordAudioByKanaId,
  exampleAudioByWord,
  isLastBlock,
  dialogueScene,
  pairedScene,
  embeddedDialogueBlock,
  dialogueFirstListen,
  dialogueStartAtLine,
  exerciseScore,
  exerciseInitialProgress,
  onExerciseProgress,
  onReturnToBlock,
  onDrillPick,
  onDrillFinish,
  onNameDone,
  onExerciseDone,
  onSceneDone,
  onBlockAdvance,
  kanaCardStage,
  onKanaProgress,
  kanjiWritingStages,
  onKanjiWritingProgress,
  onWritingDone,
  relatedExamplesByKanaId,
  taughtKana,
  offline = false,
  offlineAnswerKey,
}: {
  block: ClientTeachingBlock;
  stationSlug: string;
  chapterSlug: string;
  chapter: Pick<Chapter, 'words' | 'expressions' | 'idioms'>;
  clientExercises: Record<string, ClientExercise>;
  /** ENGINE-REFORM §۳ — labels for the focused-line teaching view's teaches chips
   * (JOURNEY-FIX 2026-11-23 §۶: also threaded to the inline dialogue player —
   * the transcript's «teaches» chips render resolved labels, never raw ids). */
  dialogueItemLabels?: Record<string, string>;
  lineById: Map<string, Line>;
  speakers: Record<string, string>;
  audioByLine: Record<string, string>;
  audioFallbackByLine?: Record<string, string>;
  audioAvailable: boolean;
  /** Owner order 2026-11-21 — the full dialogue bundle (inline player). */
  dialogueScene?: DialogueSceneTransport;
  /** The scene block PAIRED with this dialogue-player block (grouped rendering). */
  pairedScene?: { titleFa: string; bodyFa?: string } | null;
  /** On a grouped scene block: the embedded dialogue-player block that follows. */
  embeddedDialogueBlock?: DialoguePlayerBlock | null;
  /* JOURNEY-FIX 2026-11-23 §۴: TRUE → the inline dialogue is the chapter's FIRST
   * listen (anchor station): Persian subtitle OFF + pinned off. FALSE (default)
   * → teaching replay: subtitle ON. */
  dialogueFirstListen?: boolean;
  /** A revisit dialogue block starts at its first focus line (null = from the top). */
  dialogueStartAtLine?: string | null;
  wordAudioByWord?: Record<string, { opus: string; m4a: string } | null>;
  /** AUDIO-UNIT/KANJI 2026-11-23 §۲ — resolved kanji-card data (facts from the
   * N5 reference + this chapter's anchor words with their standalone audio). */
  kanjiDataByKanjiId?: Record<string, KanjiCardData | undefined>;
  /** WP-2/WP-3: resolved kana audio pairs (kanaId → opus+m4a | null). */
  kanaAudioByKanaId?: Record<string, { opus: string; m4a: string } | null>;
  /** Addendum-3 §9: the host word's own audio pair (kanaId → opus+m4a | null). */
  hostWordAudioByKanaId?: Record<string, { opus: string; m4a: string } | null>;
  /** Addendum-4 §7: example word → its own audio pair (word → opus+m4a | null). */
  exampleAudioByWord?: Record<string, { opus: string; m4a: string } | null>;
  /** True on the last authored block (drives the skip-panel CTA label). */
  isLastBlock: boolean;
  /** OFFLINE-FIRST CP-1: the local-pack render mode (honest degrade of the
   *  server-graded surfaces; see StationRunnerProps.offline). */
  offline?: boolean;
  /** CP-3: the offline pack's answer key (threaded to the graded panels). */
  offlineAnswerKey?: OfflineAnswerKey;
  /**
   * Issue #102: the block's already-earned exercise score (null = not completed
   * yet — render the live ExerciseSession). Only meaningful for exercise blocks.
   */
  exerciseScore: number | null;
  /** WP-5 (owner feedback E): persisted in-flight position for this block.
   *  TL-13 (A-6): `attemptNo` restores the in-flight attempt number too. */
  exerciseInitialProgress?: { index: number; firstTryCorrect: number; attemptNo?: number };
  /** WP-5: question-transition reporter → the host persists the walk snapshot
   *  (TL-13 A-6: the attempt number rides along). */
  onExerciseProgress?: (progress: { index: number; firstTryCorrect: number; attemptNo?: number }) => void;
  /** Issue #106 (F4): host-owned «بازگشت به آموزش» jump handler. */
  onReturnToBlock?: (blockId: string) => void;
  /** Part-2 ز: the drill-menu mode pick — pointer jump to the pool's block. */
  onDrillPick?: (targetBlockId: string) => void;
  /** Part-2 ز: «پایان تمرین» — pointer jump to the wrap-up (honest finish). */
  onDrillFinish?: () => void;
  /** Part-2 و: the name-katakana build completed (required interaction — walk continues). */
  onNameDone: () => void;
  onExerciseDone: (score: number) => void;
  onSceneDone: () => void;
  /** POST-RELEASE CP17 — the walk's forward motion for the block-ask kinds
   * that own their own flow (the discovery/structured-input auto-advance +
   * the ladder-exhausted escape — exactly like the exercise blocks' own
   * onExerciseDone forward path). */
  onBlockAdvance: () => void;
  /** #117 §10: restored kana-card stage for this block (undefined = fresh). */
  kanaCardStage?: string;
  /** #117 §10: stage persistence reporter. */
  onKanaProgress?: (progress: { stage: string }) => void;
  /** SMART-RUBY §۴ — the raw block-stage map (kanji writing restores
      per `${blockId}:${literal}` — the same walk snapshot map). */
  kanjiWritingStages?: Record<string, string>;
  /** SMART-RUBY §۴ — kanji-writing stage persistence reporter. */
  onKanjiWritingProgress?: (blockId: string, literal: string, stage: string) => void;
  /** #117 §8 + KANJI-WRITE-FIX §۲ — fires when a REQUIRED writing deck (a kana
   * card or a kanji writing slide) completes its free-writing stage. */
  onWritingDone?: () => void;
  /** TASK-HANASO-CTA-01 §۴: kanaId → its related usage examples (station-wide). */
  relatedExamplesByKanaId?: Record<string, KanaRelatedExample[]>;
  /**
   * UX-AUDIT #141 — the kana taught up to THIS block's position + by this
   * station's end; drives the computed readability labels of the example
   * cards (example-set) and the kana-card example lists.
   */
  taughtKana?: { before: string[]; byStationEnd: string[] };
}) {
  switch (block.kind) {
    case 'scene': {
      /*
       * Owner order 2026-11-21 «مکالمه درون درس» + LESSON-UX PART1: a scene block
       * that opens an inline dialogue pair renders the conversation ITSELF — the
       * dialogue is the lesson's FIRST REAL SECTION, visible immediately on the
       * lesson page. No button, no navigation, no separate page: the compact scene
       * intro + prediction + the multi-speaker player are one section of THIS
       * lesson walk. JOURNEY-FIX 2026-11-23 §۴: the ANCHOR station's pair is the
       * first listen — subtitle OFF + pinned; teaching replays stay ON.
       * LESSON-UX PART1: the walk's own «ادامه» is the ONE forward action — the
       * player's redundant «پایان مشاهده» CTA is gone (owner order 2026-11-26).
       */
      if (embeddedDialogueBlock && dialogueScene) {
        return (
          <InlineDialoguePlayer
            chapterSlug={chapterSlug}
            stationSlug={stationSlug}
            scene={{ titleFa: block.titleFa, bodyFa: block.bodyFa ?? '' }}
            block={embeddedDialogueBlock}
            bundle={dialogueScene}
            firstListen={dialogueFirstListen === true}
            itemLabels={dialogueItemLabels}
            offline={offline}
          />
        );
      }
      /*
       * UX-AUDIT #142 (root B — no internal ids reach the learner): a scene
       * block's `conversationRef` resolves here through the walk's OWN
       * dialogue — the linked line renders as content (speaker + text +
       * translation). An unresolvable ref renders NOTHING (never the raw id
       * «اتصال به مکالمه: s-…» the draft anchor leaked).
       */
      const refBlock = block as { conversationRef?: string };
      const linkedLine = refBlock.conversationRef ? lineById.get(refBlock.conversationRef) : undefined;
      const linkedSpeaker = linkedLine ? (speakers[linkedLine.speaker] ?? linkedLine.speaker) : null;
      const linkedAudio = linkedLine ? (audioByLine[linkedLine.id] ?? '') : '';
      return (
        <section className="rounded-md border border-ink-faint bg-card p-5">
          <h2 className="flex items-center gap-2 text-h3 font-bold text-indigo">
            <Sparkles aria-hidden className="size-5" />
            <MixedFaJaText text={block.titleFa} />
          </h2>
          {/* POST-RELEASE CP16 — the ONE shared SceneIntro card for the
              lesson-start conversation explanation (summary-first + the
              «نمایش بیشتر» fold, text-body, the fa leading, breathing
              padding) — the same component the InlineDialoguePlayer uses. */}
          {block.bodyFa ? (
            <div className="mt-3">
              <SceneIntro titleFa="" bodyFa={block.bodyFa} />
            </div>
          ) : null}
          {linkedLine ? (
            <div className="mt-4 rounded-md bg-surface-warm p-4" data-conversation-link>
              <p className="text-caption text-ink-soft">{fa.curriculum.conversationLink}:</p>
              <p className="mt-1 text-caption font-bold text-ink">{linkedSpeaker}</p>
              <JaBlock className="mt-2 text-lead font-bold">{linkedLine.tokens.map((t) => t.surface).join('')}</JaBlock>
              <p className="mt-2 text-small leading-[var(--leading-fa)] text-ink-soft">
                <MixedFaJaText text={linkedLine.fa} />
              </p>
              {linkedAudio ? (
                <LineAudioButton
                  lineId={linkedLine.id}
                  audioUrl={linkedAudio}
                  audioUrlFallback={audioFallbackByLine?.[linkedLine.id]}
                  audioAvailable={audioAvailable}
                />
              ) : null}
            </div>
          ) : null}
        </section>
      );
    }

    case 'vocab-card': {
      const word = chapter.words.find((w) => w.id === block.wordId)!;
      const line = lineById.get(word.lineRef);
      // ENGINE-NEXTGEN W-D: the word's Persian transliteration is DERIVED by
      // the ONE locked standard (never hand-authored) — computed once here;
      // an uncovered glyph honestly omits the guide (never guesses).
      const derivedTranslit = transliterateKanaToFa(word.readingKana);
      const translitFa = derivedTranslit.errors.length === 0 ? derivedTranslit.fa : undefined;
      // Issue #103 (DD-119) + AUDIO-UNIT 2026-11-23 §۱: the word card plays the
      // word's OWN committed standalone audio — and when no committed asset
      // exists there is NO audio control at all (honest absence), NEVER the
      // dialogue-line audio as a substitute (owner rule: «اگر صوت مستقل واژه
      // وجود ندارد، آن را با صوت مکالمه جایگزین نکن؛ نبود صوت را صادقانه مشخص
      // کن تا فایل درست تولید شود» — EQA-13 AU-3 fails the build for a
      // required-but-missing word asset, so shipped content always resolves).
      const wordAudio = wordAudioByWord?.[word.id] ?? null;
      const useWordAudio = wordAudio !== null;
      const audioUrl = useWordAudio ? wordAudio.opus : '';
      const audioFallback = useWordAudio ? wordAudio.m4a : undefined;
      return (
        <section className="rounded-md border border-ink-faint bg-card p-5">
          {/* VOCAB-IMAGE (OWN-10): the authored local illustration — honest absence when none. */}
          {word.image ? (
            <img
              src={word.image}
              alt={word.imageAltFa ?? ''}
              loading="lazy"
              decoding="async"
              width={240}
              height={240}
              className="mb-4 h-auto max-h-48 w-auto rounded-md border border-ink-faint object-contain"
            />
          ) : null}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              {/*
               * Issue #105 (meaning-first): absolute beginners read Persian before
               * Japanese — the MEANING leads with the strongest type weight, the
               * term follows second with furigana (never hidden, just re-weighted).
               */}
              <p className="text-h2 font-black leading-tight text-ink">
                <MixedFaJaText text={word.meaningFa} />
              </p>
              {/* JOURNEY-FIX 2026-11-23 §۶ (JP text size): the studied term is
               * the WORD-HERO role — the shared --text-word-hero token
               * (28→37.6px, responsive) — not the 18px JP body size; the
               * furigana floor (max(0.5em,12px)) scales with it, so the
                 reading guides stay readable next to the hero term. */}
              {/* SMART-RUBY §۲ — the learner-aware furigana law on the word
                  hero: the word's own reading rides above the term until the
                  kanji AND the exhibited reading are taught to THIS learner
                  (completed stations only); then it hides by default and the
                  kanji becomes tap-to-inspect. */}
              {/* PRE-RELEASE 2026-12-19 — the SHARED word-display law (the
                  restored kana-until-taught law + the furigana toggle), the
                  same renderer as every review surface; it flips live when a
                  kanji station completes (the provider's invalidation). */}
              <JaBlock className="mt-2 text-word-hero font-bold leading-snug">
                <WordFormText
                  term={word.term}
                  readingKana={word.readingKana}
                  termFurigana={word.termFurigana}
                  surface="vocab-card"
                />
              </JaBlock>
              {/* ENGINE-NEXTGEN W-D: the dual pronunciation renders through
               * the ONE shared component (reading · romaji + the derived
               * Persian transliteration) — no inline per-surface habit. */}
              <WordPronunciation
                className="mt-1"
                readingKana={word.readingKana}
                romaji={word.romaji}
                translitFa={translitFa}
              />
            </div>
            {useWordAudio ? (
              <LineAudioButton
                lineId={word.id}
                audioUrl={audioUrl}
                audioUrlFallback={audioFallback}
                /* a resolved word asset is playable even when the dialogue-level
                   audio is still pending generation (bytes live in the registry) */
                audioAvailable
                label="پخش تلفظ واژه"
              />
            ) : (
              /* AUDIO-UNIT: no committed standalone asset → the honest absence
               * note (a real "sound pending" label — never the line-audio
               * substitution, never a dead button). */
              <span className="flex items-center gap-1.5 rounded-md border border-dashed border-ink-faint px-3 py-2 text-caption text-ink-soft">
                {fa.curriculum.wordAudioPending}
              </span>
            )}
          </div>
          {word.noteFa && (
            <p className="mt-2 flex items-start gap-2 text-small text-ink-soft">
              <BookOpenText aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>
                <b>{fa.curriculum.wordCardNote}: </b>
                <MixedFaJaText text={word.noteFa} />
              </span>
            </p>
          )}
          {line && (
            <div className="mt-4 rounded-md bg-surface-warm p-4">
              <p className="text-caption text-ink-soft">{fa.curriculum.inDialogue}:</p>
              {/* SMART-RUBY §۲ — the in-context line renders through the same
                  learner-aware law (its tokens carry authored readings). */}
              <JaBlock className="mt-2 text-body">
                {line.tokens.map((t, i) =>
                  t.reading && t.reading !== t.surface ? (
                    <SmartJaText key={i} tokens={[{ surface: t.surface, reading: t.reading }]} />
                  ) : (
                    <span
                      key={i}
                      className={
                        word.surfaceInLine && t.surface.includes(word.surfaceInLine.slice(0, 2))
                          ? 'rounded-sm bg-indigo-wash px-0.5 font-bold text-indigo'
                          : undefined
                      }
                    >
                      {t.surface}
                    </span>
                  ),
                )}
              </JaBlock>
              <p className="mt-2 text-small text-ink-soft">
                <MixedFaJaText text={line.fa} />
              </p>
            </div>
          )}
          {/* L02-QUALITY-REMEDIATION 2026-12: a word taught OUTSIDE the dialogue
              (objects, numbers, the family tree) carries its authored example
              sentence instead — the standard's one-example-per-word rule, the
              same box shape as the in-dialogue example. */}
          {!line && word.exampleJa && (
            <div className="mt-4 rounded-md bg-surface-warm p-4" data-vocab-example>
              <p className="text-caption text-ink-soft">{fa.curriculum.wordExample}:</p>
              <JaBlock className="mt-2 text-body">
                <SmartJaText
                  text={word.exampleJa}
                  tokens={
                    word.exampleReading && word.exampleReading !== word.exampleJa
                      ? [{ surface: word.exampleJa, reading: word.exampleReading }]
                      : undefined
                  }
                />
              </JaBlock>
              {word.exampleFa && (
                <p className="mt-2 text-small text-ink-soft">
                  <MixedFaJaText text={word.exampleFa} />
                </p>
              )}
            </div>
          )}
        </section>
      );
    }

    case 'kanji-card': {
      /*
       * AUDIO-UNIT/KANJI 2026-11-23 §۲ — the DEDICATED kanji teaching card
       * (K1+K2 of the kanji-interaction-blueprint): shape & meaning + the
       * anchor words the kanji rides inside (each with its OWN standalone
       * audio — D-0006: the reading lives inside the anchor words, never a
       * displayed on/kun list) + the authored teaching note. The data resolves
       * server-side from the N5 reference + the chapter's words.
       */
      const kanji = kanjiDataByKanjiId?.[block.kanjiId];
      if (!kanji) {
        return (
          <section className="rounded-md border border-danger/40 bg-card p-5">
            <p className="text-body text-ink">{fa.curriculum.kanjiCardMissing(block.kanjiId)}</p>
          </section>
        );
      }
      return <KanjiCard key={block.id} kanji={kanji} noteFa={block.noteFa} />;
    }

    case 'kana-card': {
      /*
       * TASK-LEARNING-08 (WP-2 — owner feedback A+C): the glyph card is now a
       * REAL TEACHING moment (KanaCard v2 — DD-121): sound-first + Persian
       * pronunciation + pair comparison + the writing engine INSIDE the card
       * (Observe → Trace → Free recall). Structure stays data-driven (DD-122).
       */
      const kana = KANA_ITEMS_BY_ID[block.kanaId];
      if (!kana) {
        return (
          <section className="rounded-md border border-danger/40 bg-card p-5">
            <p className="text-body text-ink">{fa.curriculum.kanaCardMissing(block.kanaId)}</p>
          </section>
        );
      }
      return (
        <KanaCard
          key={block.id}
          kana={kana}
          showRomaji={block.showRomaji}
          confusableNoteFa={block.confusableNoteFa}
          audioUrls={kanaAudioByKanaId?.[kana.kanaId] ?? null}
          wordAudioUrls={hostWordAudioByKanaId?.[kana.kanaId] ?? null}
          relatedExamples={relatedExamplesByKanaId?.[kana.kanaId]}
          exampleAudioByWord={exampleAudioByWord}
          taughtKana={taughtKana}
          initialProgress={kanaCardStage ? ({ stage: kanaCardStage } as KanaCardProgress) : undefined}
          onProgress={onKanaProgress}
          onWritingDone={onWritingDone}
          onWritingAttempt={(summary) => {
            void recordWritingPractice({
              chapterSlug,
              stationSlug,
              blockId: block.id,
              character: summary.character,
              mode: summary.mode,
              verdict: summary.verdict,
              strokesTotal: summary.strokesTotal,
              strokesFirstTry: summary.strokesFirstTry,
              totalMistakes: summary.totalMistakes,
              hintsShown: summary.hintsShown,
              completed: summary.completed,
              durationMs: summary.durationMs,
            });
          }}
        />
      );
    }

    case 'expression-card': {
      const expr = chapter.expressions.find((e) => e.id === block.expressionId)!;
      const line = lineById.get(expr.lineRef);
      return (
        <section className="rounded-md border border-ink-faint bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* SMART-RUBY §۲ — the expression rides the learner-aware law. */}
            <JaBlock className="text-h3 font-bold">
              <SmartJaText text={expr.ja} />
            </JaBlock>
            {line && (
              <LineAudioButton
                lineId={line.id}
                audioUrl={audioByLine[line.id] ?? ''}
                audioUrlFallback={audioFallbackByLine?.[line.id]}
                audioAvailable={audioAvailable}
              />
            )}
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md bg-surface-warm p-3">
              <dt className="text-caption text-ink-soft">کارکرد</dt>
              <dd className="mt-1 text-body">
                <MixedFaJaText text={expr.functionFa} />
              </dd>
            </div>
            <div className="rounded-md bg-surface-warm p-3">
              <dt className="text-caption text-ink-soft">رسمیت</dt>
              <dd className="mt-1 text-body">
                <MixedFaJaText text={expr.formalityFa} />
              </dd>
            </div>
            <div className="rounded-md bg-surface-warm p-3">
              <dt className="text-caption text-ink-soft">پاسخ متقابل</dt>
              <dd className="mt-1 text-body">
                <MixedFaJaText text={expr.replyFa} />
              </dd>
            </div>
            {expr.taarofNoteFa && (
              <div className="rounded-md border border-warning/40 bg-surface-warm p-3">
                <dt className="text-caption text-ink-soft">نکتهٔ تعارف</dt>
                <dd className="mt-1 text-small">
                  <MixedFaJaText text={expr.taarofNoteFa} />
                </dd>
              </div>
            )}
          </dl>
        </section>
      );
    }

    case 'idiom-card': {
      /* IDIOM-REVIEW 2026-12-19 §۶ — the DEDICATED idiom teaching card. The
         idiom resolves from the chapter's own idioms (content-as-code); its
         standalone audio resolves through the word-audio registry (honest
         absence when no committed asset exists). */
      const idiom = chapter.idioms?.find((i) => i.id === block.idiomId);
      if (!idiom) {
        return (
          <section className="rounded-md border border-danger/40 bg-card p-5">
            <p className="text-body text-ink">{fa.curriculum.kanjiCardMissing(block.idiomId)}</p>
          </section>
        );
      }
      const audio = wordAudioByWord?.[block.idiomId] ?? null;
      return <IdiomCard key={block.id} idiom={idiom} noteFa={block.noteFa} audio={audio} />;
    }

    case 'guided-discovery':
      return (
        <DiscoveryBlock
          block={block}
          stationSlug={stationSlug}
          chapterSlug={chapterSlug}
          lineById={lineById}
          audioByLine={audioByLine}
          audioFallbackByLine={audioFallbackByLine}
          audioAvailable={audioAvailable}
          onAdvance={onBlockAdvance}
          offline={offline}
          offlineAnswerKey={offlineAnswerKey}
        />
      );

    case 'structured-input':
      return (
        <DiscoveryBlock
          block={block}
          stationSlug={stationSlug}
          chapterSlug={chapterSlug}
          lineById={lineById}
          audioByLine={audioByLine}
          audioFallbackByLine={audioFallbackByLine}
          audioAvailable={audioAvailable}
          onAdvance={onBlockAdvance}
          offline={offline}
          offlineAnswerKey={offlineAnswerKey}
        />
      );

    case 'rule-card':
      return (
        <section className="rounded-md border-2 border-indigo bg-card p-5">
          {/* THE WORD LAW — the pattern display goes through the ONE shared
              renderer (kana-only patterns render as-is — the single legal
              form; a kanji pattern follows the taught-state law). */}
          {block.patternJa ? (
            <JaBlock className="text-h3 font-bold text-indigo">
              <WordFormText term={block.patternJa} surface="rule-card-pattern" />
            </JaBlock>
          ) : null}
          <h3 className="mt-2 text-body font-bold">
            <MixedFaJaText text={block.titleFa} />
          </h3>
          <p className="mt-3 text-body leading-[var(--leading-fa)]">
            <MixedFaJaText text={block.bodyFa} />
          </p>
          {block.structureTable && (
            <div className="mt-4 overflow-x-auto">
              {/* ENGINE-NEXTGEN W-B: ja-instruct floors the Japanese runs
                  inside these 14px cells at the JP body token (17px) —
                  grammar tables are STUDIED reading content, never meta. */}
              {/* B1-REBUILD 2026-11-26 §۳: a word-order pattern table renders
                  LTR (authored dir) so the Japanese sentence keeps its real
                  left-to-right order; comparison tables stay RTL (default). */}
              <table
                dir={block.structureTable.dir === 'ltr' ? 'ltr' : 'rtl'}
                className="w-full border-collapse text-small ja-instruct"
              >
                <thead>
                  <tr className="border-b border-ink-faint text-ink-soft">
                    {block.structureTable.headers.map((h) => (
                      <th key={h} className="px-3 py-2 text-start font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.structureTable.rows.map((row, i) => (
                    <tr key={i} className="border-b border-ink-faint/50">
                      {row.map((cell, j) => (
                        <td key={j} dir="auto" className="px-3 py-2">
                          <MixedFaJaText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {/* TASK-HANASO-20 (BUG-008): the listening column gets REAL audio —
              per-row play controls from the committed hostword registry; a row
              with no asset renders NO control (honest — the audit found this
              column text-only although the rule is inherently perceptual). */}
          {block.listenWords && block.listenWords.length > 0 && (
            <div data-rule-card-listen className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-small font-bold text-ink-soft">{fa.curriculum.listenColumnLabel}:</span>
              {block.listenWords.map((word, i) => {
                if (!word) return null;
                const urls = exampleAudioByWord?.[word] ?? null;
                if (!urls) return null;
                return <WordPlayChip key={`${block.id}-listen-${i}`} word={word} urls={urls} />;
              })}
              {block.listenNoteFa && (
                <span className="text-caption text-ink-faint">
                  <MixedFaJaText text={block.listenNoteFa} />
                </span>
              )}
            </div>
          )}
          {block.persianBridgeFa && (
            <p className="mt-4 flex items-start gap-2 rounded-md border-s-2 border-s-ai bg-surface-warm p-3 text-body">
              <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-ai" />
              <MixedFaJaText text={block.persianBridgeFa} />
            </p>
          )}
          {block.honestyLabelFa && (
            <p className="ja-instruct mt-2 text-caption text-ink-faint">
              <MixedFaJaText text={block.honestyLabelFa} />
            </p>
          )}
        </section>
      );

    case 'example-set':
      return (
        <section className="flex flex-col gap-3">
          <h3 className="text-h3 font-bold">{fa.curriculum.examplesTitle}</h3>
          {/* TASK-LEARNING-09 §۸ — the example cards flow into the same
              adaptive grid as the kana card's merged vocabulary section
              (1 → 2 → 3 columns by real width; no reserved empty columns). */}
          <div className="examples-grid">
            {block.examples.map((example) => (
              <article key={example.id} className="rounded-md border border-ink-faint bg-card p-4" data-example-card>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-ai px-3 py-1 text-caption text-ai">
                    {roleLabel(example.role)}
                  </span>
                  {example.lineRef && <span className="text-caption text-ink-soft">{fa.curriculum.inDialogue}</span>}
                </div>
                {/* Addendum-5 §6 — the WORD is the hero of the card: big, readable
                  Japanese with the play control right beside it (recognizable,
                  thumb-sized) — the audio is part of the example, not a footer
                  decoration. */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  {/* SMART-RUBY §۲ — examples ride the learner-aware law. */}
                  <JaBlock className="text-word-hero font-bold leading-snug text-ink">
                    <SmartJaText text={example.ja} />
                  </JaBlock>
                  {/* Addendum-4 §7 — every example word gets its OWN playable
                    audio (independent asset bound to THIS word; normal ⇄ slow
                    cycle like every other teaching sound). No asset → no
                    button (never dead, never misbound). */}
                  <ExampleAudioButton word={example.ja} urls={exampleAudioByWord?.[example.ja] ?? null} />
                </div>
                {/* Addendum-5 §6 — the Persian reading is BIG and bold, and the
                  meaning sits on its own visually separated line (reading ≠
                  translation — the learner should never conflate them). */}
                <p className="mt-2 border-b border-ink-faint/60 pb-2 text-h3 font-bold text-ink" dir="rtl">
                  <MixedFaJaText text={example.reading} />
                </p>
                <p className="mt-2 text-body leading-[var(--leading-fa)] text-ink-soft">
                  <MixedFaJaText text={example.fa} />
                </p>
                {/*
                 * UX-AUDIT #141 — the readability claim is COMPUTED from the
                 * kana taught up to this block (see readability.ts). An
                 * authored whyFa note (rare, non-claim) wins when present.
                 */}
                {(() => {
                  const label = readabilityLabel(example.ja, taughtKana?.before ?? [], taughtKana?.byStationEnd ?? []);
                  const note = example.whyFa?.trim() ? example.whyFa : label.textFa;
                  return note ? (
                    <p className="ja-instruct mt-1 text-small text-ink-soft" data-readability={label.kind}>
                      <MixedFaJaText text={note} />
                    </p>
                  ) : null;
                })()}
                {/* Addendum-5 §6 — a SHORT pronunciation guide, authored ONLY for
                  words with a real pronunciation point (mouth / lips / tongue /
                  airflow / how it differs from the nearest Persian sound) —
                  never a mechanical template on every card. Persian leads. */}
                {example.pronFa ? (
                  <div
                    className="mt-3 flex items-start gap-2 rounded-md border border-shu/40 bg-surface-warm p-3"
                    data-pron-guide
                  >
                    <Mic aria-hidden className="mt-1 size-4 shrink-0 text-shu-deep" />
                    <div>
                      <p className="text-small font-bold text-ink">{fa.curriculum.examplePronGuideTitle}</p>
                      <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink">
                        <MixedFaJaText text={example.pronFa} />
                      </p>
                    </div>
                  </div>
                ) : null}
                {example.selfExplainFa && (
                  <p className="mt-3 flex items-start gap-2 rounded-md bg-surface-warm p-3 text-small">
                    <MessageCircleQuestion aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-soft" />
                    <MixedFaJaText text={example.selfExplainFa} />
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case 'rule-prereq': {
      /* TL-14 — prerequisites slide: reactivation/first-look, receptive, free next. */
      return (
        <section className="rounded-md border-2 border-ai/50 bg-card p-5" data-rule-prereq>
          <h3 className="text-h3 font-bold">
            <MixedFaJaText text={block.titleFa} />
          </h3>
          <div className="examples-grid mt-3">
            {block.items.map((item, i) => {
              const glyphKana = item.glyph ? KANA_ITEMS_BY_GLYPH[item.glyph] : undefined;
              const urls = item.word
                ? (exampleAudioByWord?.[item.word] ?? null)
                : glyphKana
                  ? (kanaAudioByKanaId?.[glyphKana.kanaId] ?? null)
                  : null;
              return (
                <article
                  key={i}
                  className="rounded-md border border-ink-faint bg-card p-4"
                  data-prereq-item={item.glyph ?? item.word}
                  data-first-look={item.firstLook ? 'true' : undefined}
                >
                  {item.firstLook && (
                    <span className="rounded-full border border-warning/50 bg-surface-warm px-3 py-1 text-caption text-ink">
                      {fa.curriculum.rulePrereqFirstLook}
                    </span>
                  )}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <JaBlock className="text-word-hero-lg font-bold leading-snug text-ink">
                      {item.glyph ?? item.word}
                    </JaBlock>
                    <ExampleAudioButton word={item.word ?? item.glyph ?? ''} urls={urls} />
                  </div>
                  <p className="mt-2 border-b border-ink-faint/60 pb-2 text-h3 font-bold text-ink" dir="rtl">
                    <MixedFaJaText text={item.readingFa} />
                  </p>
                  {item.noteFa && (
                    <p className="mt-2 text-small leading-[var(--leading-fa)] text-ink-soft">
                      <MixedFaJaText text={item.noteFa} />
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      );
    }

    case 'rule-contrast':
      /* TL-14 — the live pair slide (audio A→B + beats + optional micro-question). */
      return (
        <RuleContrastBlock
          block={block}
          chapterSlug={chapterSlug}
          stationSlug={stationSlug}
          exampleAudioByWord={exampleAudioByWord}
          offline={offline}
        />
      );

    case 'rule-step': {
      /* TL-14 — ONE concept per slide (notice/explain) with optional predict ask. */
      const wordUrls = block.word ? (exampleAudioByWord?.[block.word.ja] ?? null) : null;
      return (
        <section
          className="rounded-md border-2 border-indigo/60 bg-card p-5"
          data-rule-step
          data-step-role={block.role}
        >
          <p className="flex items-center gap-2 text-caption text-ink-soft">
            {block.role === 'notice' ? (
              <Eye aria-hidden className="size-4" />
            ) : (
              <BookOpenText aria-hidden className="size-4" />
            )}
            {block.role === 'notice' ? fa.curriculum.ruleStepNoticeLabel : fa.curriculum.ruleStepExplainLabel}
          </p>
          {block.titleFa && (
            <h3 className="mt-2 text-h3 font-bold">
              <MixedFaJaText text={block.titleFa} />
            </h3>
          )}
          {block.word && (
            <div className="mt-3 rounded-md bg-surface-warm p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <HighlightedJa
                    ja={block.word.ja}
                    highlight={block.word.highlight}
                    className="text-word-hero font-bold leading-snug text-ink"
                  />
                  {block.word.beats != null && (
                    <div className="mt-2">
                      <BeatsDots beats={block.word.beats} label={fa.curriculum.ruleBeatsLabel} />
                    </div>
                  )}
                </div>
                <ExampleAudioButton word={block.word.ja} urls={wordUrls} />
              </div>
              <p className="mt-2 border-b border-ink-faint/60 pb-2 text-h3 font-bold text-ink" dir="rtl">
                {block.word.readingFa}
              </p>
              <p className="mt-2 text-body leading-[var(--leading-fa)] text-ink-soft">
                <MixedFaJaText text={block.word.fa} />
              </p>
            </div>
          )}
          <p className="mt-3 text-body leading-[var(--leading-fa)]">
            <MixedFaJaText text={block.bodyFa} />
          </p>
          {block.miniTable && <RuleTableView table={block.miniTable} dir={block.miniTable.dir} />}
          {block.ask && (
            <div className="mt-4">
              <MicroAskPanel
                chapterSlug={chapterSlug}
                stationSlug={stationSlug}
                blockId={block.id}
                ask={block.ask}
                offline={offline}
                offlineAnswerKey={offlineAnswerKey}
              />
            </div>
          )}
        </section>
      );
    }

    case 'writing-practice': {
      /* SMART-RUBY §۴ + KANJI-WRITE-FIX 2026-11-23 §۱/§۲ (owner order «هر کانجی
       * اسلاید مخصوص خودش، بدون دکمهٔ رد شدن»): a KANJI writing block renders
       * the staged kanji writing card — the kana-writing experience over the SAME
       * shared WritingCanvas/engine (auto intro teaching pass resting on the
       * finished glyph → the ONE confirm CTA → guided trace → free from memory
       * → the walk auto-advances; per-stroke narration, progress dots, hint
       * escalation, replay, restart; the anchor words with their own audio
       * beside the canvas). The transport feeds it ONE kanji per slide
       * (`wp-…@人`), so every kanji gets its own dedicated slide — the card keeps
       * its multi-kanji fallback for any un-split deck that slips through. The
       * deck is a REQUIRED interaction: no «ادامه» button, onWritingDone
       * continues the walk (#117 §8 semantics). Kana drill blocks keep their
       * drill host (TASK-LEARNING-07 DD-105/DD-111). */
      const isKanjiDeck = isKanjiWritingDeck(block);
      if (isKanjiDeck) {
        const entries: KanjiWritingEntry[] = block.characters.flatMap((ch) => {
          const data = Object.values(kanjiDataByKanjiId ?? {}).find((k) => k?.literal === ch);
          if (!data) return [];
          return [
            {
              literal: data.literal,
              meaningFa: data.meaningFa,
              strokeCount: data.strokeCount,
              kanjiId: data.kanjiId,
              anchors: data.anchors.map((a) => ({
                wordId: a.wordId,
                term: a.term,
                readingKana: a.readingKana,
                meaningFa: a.meaningFa,
                audio: a.audio,
              })),
            },
          ];
        });
        if (entries.length === block.characters.length) {
          return (
            <KanjiWritingCard
              key={block.id}
              blockId={block.id}
              chapterSlug={chapterSlug}
              stationSlug={stationSlug}
              characters={entries}
              instructionsFa={block.instructionsFa}
              initialStageByLiteral={kanjiWritingStages}
              onProgress={(literal, stage) => onKanjiWritingProgress?.(block.id, literal, stage)}
              onWritingDone={onWritingDone}
            />
          );
        }
      }
      /* practice-layer drill (kana) — the forward button stays available;
         summaries are recorded best-effort (never a gate). keyed per block: two
         writing decks that sit back-to-back (possible since the kanji split)
         never share drill state. */
      return <WritingPracticeBlock key={block.id} block={block} chapterSlug={chapterSlug} stationSlug={stationSlug} />;
    }

    case 'exercise': {
      const items = block.exerciseIds
        .map((id) => clientExercises[id])
        .filter((e): e is ClientExercise => e !== undefined);
      if (items.length === 0) return null;
      /*
       * Issue #102: a previously completed exercise block stays completed — the
       * earned result (exerciseScore) is offered as a skip panel, so walking back
       * and forward again never re-grades or re-requires the session.
       */
      if (exerciseScore != null) {
        return (
          <section className="flex flex-col gap-4 rounded-md border border-ink-faint bg-card p-5">
            <h3 className="flex items-center gap-2 text-h3 font-bold text-success">
              <CheckCircle2 aria-hidden className="size-5" />
              {fa.curriculum.exerciseAlreadyDoneTitle}
            </h3>
            <p className="text-body leading-[var(--leading-fa)] text-ink-soft">
              {fa.curriculum.exerciseAlreadyDoneBody}
            </p>
            <Button variant="primary" onClick={() => onExerciseDone(exerciseScore)} className="w-fit">
              {isLastBlock ? fa.curriculum.stationDone : fa.curriculum.continueBlock}
              <ArrowLeft aria-hidden className="size-4" />
            </Button>
          </section>
        );
      }
      return (
        <section className="rounded-md border border-ink-faint bg-card p-5">
          <ExerciseSession
            key={block.id}
            chapterSlug={chapterSlug}
            stationSlug={stationSlug}
            exercises={items}
            audioByLine={audioByLine}
            audioFallbackByLine={audioFallbackByLine}
            audioAvailable={audioAvailable}
            onSessionDone={(score) => onExerciseDone(score)}
            onReturnToBlock={onReturnToBlock}
            initialProgress={exerciseInitialProgress}
            onProgress={onExerciseProgress}
            offline={offline}
            offlineAnswerKey={offlineAnswerKey}
          />
        </section>
      );
    }

    case 'listening-task':
      return (
        <section className="rounded-md border border-ink-faint bg-card p-5">
          <h3 className="flex items-center gap-2 text-h3 font-bold text-indigo">
            <Ear aria-hidden className="size-5" />
            {/* B2 §D1 — station-authored copy first; the global default is
             * the fallback for blocks without authored text. */}
            {block.titleFa ?? fa.curriculum.listeningTaskTitle}
          </h3>
          <p className="ja-instruct mt-3 text-body text-ink-soft">
            <MixedFaJaText text={block.bodyFa ?? fa.curriculum.listeningTaskBody} />
          </p>
        </section>
      );

    case 'character-scene':
      return (
        <CharacterSceneBlock
          block={block}
          stationSlug={stationSlug}
          chapterSlug={chapterSlug}
          speakers={speakers}
          onSceneDone={onSceneDone}
          offline={offline}
          offlineAnswerKey={offlineAnswerKey}
        />
      );

    /*
     * LESSON-UX P2 #200 — the REAL-WORLD board (menu / signboard / postcard):
     * the decode-then-verify loop. Every written surface (items, leads, sides)
     * carries its OWN committed audio; every item is tappable — the tap
     * reveals the Persian reading (+ meaning on bare boards). Glossed panels
     * keep the bilingual-tourist clue visible from the start.
     */
    case 'realworld-board':
      return <RealWorldBoard key={block.id} block={block} audioByWord={exampleAudioByWord ?? {}} />;

    /* LESSON-UX P2 #200 — «کارت‌های واژهٔ تو»: the closing wall of the reading
     * sheet — every decoded word as a full card (shape + reading + meaning +
     * its own audio). */
    case 'word-wall':
      return <WordWall key={block.id} block={block} audioByWord={exampleAudioByWord ?? {}} />;

    /*
     * Part-2 ز — the OPTIONAL drill's mode picker: the learner chooses the
     * drill face and the walk POINTER jumps to that pool (the same
     * pointer-only semantics as the F4 return). «پایان تمرین» jumps to the
     * wrap-up so one chosen pool can honestly finish the optional station.
     */
    case 'drill-menu':
      return (
        <section className="flex flex-col gap-4 rounded-md border-2 border-ai bg-card p-5" data-drill-menu>
          <h3 className="text-h3 font-bold text-ink">
            <MixedFaJaText text={block.titleFa} />
          </h3>
          <p className="ja-instruct text-body leading-[var(--leading-fa)] text-ink-soft">
            <MixedFaJaText text={block.bodyFa} />
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {block.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-drill-option={opt.id}
                onClick={() => onDrillPick?.(opt.targetBlockId)}
                className="flex min-h-24 flex-col gap-1 rounded-md border-2 border-ink bg-paper p-4 text-start transition-colors hover:border-indigo hover:bg-indigo-wash"
              >
                <span className="text-body font-black text-indigo">
                  <MixedFaJaText text={opt.labelFa} />
                </span>
                <span className="text-small leading-[var(--leading-fa)] text-ink-soft">
                  <MixedFaJaText text={opt.bodyFa} />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            data-drill-finish
            onClick={() => onDrillFinish?.()}
            className="w-fit text-small text-ai underline underline-offset-4"
          >
            <MixedFaJaText text={block.finishLabelFa} />
          </button>
        </section>
      );

    /*
     * Part-2 و — the k13 NAME-KATAKANA capstone: the local engine (kana-name.ts)
     * suggests, the learner builds from the tray; the accepted answer is computed
     * at runtime from THEIR input — nothing crosses the wire. Required
     * interaction (like writing-practice): the walk continues on completion.
     * Practice-layer only — never a mastery gate (DD-106).
     */
    case 'name-katakana':
      return (
        <NameKatakana
          blockId={block.id}
          titleFa={block.titleFa}
          bodyFa={block.bodyFa}
          extrasCount={block.extrasCount}
          onNameDone={onNameDone}
        />
      );

    case 'wrap-up':
      return (
        <section className="rounded-md border-2 border-shu/60 bg-card p-5">
          <h3 className="text-h3 font-bold text-shu">
            <MixedFaJaText text={block.titleFa} />
          </h3>
          <ul className="mt-3 flex flex-col gap-2">
            {block.itemsFa.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-body">
                <CheckCircle2 aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <MixedFaJaText text={item} />
              </li>
            ))}
          </ul>
          {block.fsrsNoteFa && (
            <p className="mt-3 text-caption text-ink-soft">
              <MixedFaJaText text={block.fsrsNoteFa} />
            </p>
          )}
        </section>
      );

    case 'dialogue-player': {
      /*
       * Owner order 2026-11-21 «مکالمه درون درس»: the dialogue-player block is
       * the INLINE conversation of this lesson — the proven multi-speaker
       * player renders right here (the dialogue never feels like a separate
       * page). A replay block starts at its first focus line (no autoplay —
       * the learner's own play press). Absent bundle (older host) → the legacy
       * standalone link — the honest degradation, never a broken player.
       *
       * ENGINE-REFORM §۳ (owner order 2026-11-22 «نمایش بخش منتخب مکالمه»):
       * a `lineTeaching` block whose focus lines are a strict subset renders
       * the FOCUSED-LINE TEACHING VIEW instead — only the block's own lines
       * (speaker + image + translation + per-line audio + teaches), resolved
       * by the standard chapter-independent resolver. The whole conversation
       * NEVER ships to the focused component.
       */
      if (dialogueScene) {
        const focusView = resolveDialogueFocus(dialogueScene, block.focusLineRefs, block.lineTeaching);
        if (focusView.mode === 'focus') {
          return (
            <DialogueFocusLines
              lines={focusView.lines}
              audioByLine={audioByLine}
              audioFallbackByLine={audioFallbackByLine}
              audioAvailable={audioAvailable}
              itemLabels={dialogueItemLabels}
            />
          );
        }
      }
      if (dialogueScene) {
        return (
          <InlineDialoguePlayer
            chapterSlug={chapterSlug}
            stationSlug={stationSlug}
            scene={pairedScene ? { titleFa: pairedScene.titleFa, bodyFa: pairedScene.bodyFa ?? '' } : null}
            block={block}
            bundle={dialogueScene}
            firstListen={dialogueFirstListen === true}
            itemLabels={dialogueItemLabels}
            startAtLine={dialogueStartAtLine ?? null}
            offline={offline}
          />
        );
      }
      return (
        <section className="flex flex-col gap-3 rounded-md border-2 border-ai bg-card p-5">
          <h3 className="flex items-center gap-2 text-h3 font-bold text-ai">
            <PlayCircle aria-hidden className="size-5" />
            {fa.curriculum.replayDialogue}
          </h3>
          <p className="text-body text-ink-soft">{fa.curriculum.dialogueGoToListen}</p>
          <Link
            href={`/learn/${chapterSlug}/dialogue`}
            className={cn(buttonVariants({ variant: 'primary', size: 'main' }), 'w-fit')}
          >
            {fa.curriculum.replayDialogue}
            <ArrowLeft aria-hidden className="size-4" />
          </Link>
        </section>
      );
    }
  }
}

/* ---- guided discovery + structured input (server-graded choice) ---- */
/* ---------------- TASK-LEARNING-14 — slide-by-slide rule teaching ---------------- */

/** Mora beat dots — the visual analog of duration (research §۶: S11). */
function BeatsDots({ beats, label }: { beats: number; label: string }) {
  return (
    <p className="flex items-center gap-2" data-beats={beats}>
      <span className="flex items-center gap-1" aria-hidden>
        {Array.from({ length: beats }, (_, i) => (
          <span key={i} className="size-2.5 rounded-full bg-indigo" />
        ))}
      </span>
      <span className="text-caption text-ink-soft">
        {faNum(beats)} {label}
      </span>
    </p>
  );
}

/** Japanese word with the rule-bearing substrings visually emphasized. */
function HighlightedJa({ ja, highlight, className }: { ja: string; highlight: string[]; className?: string }) {
  const parts: { text: string; hl: boolean }[] = [];
  let rest = ja;
  while (rest.length > 0) {
    let best = -1;
    let bestLen = 0;
    for (const h of highlight) {
      const idx = rest.indexOf(h);
      if (idx >= 0 && (best === -1 || idx < best)) {
        best = idx;
        bestLen = h.length;
      }
    }
    if (best === -1) {
      parts.push({ text: rest, hl: false });
      break;
    }
    if (best > 0) parts.push({ text: rest.slice(0, best), hl: false });
    parts.push({ text: rest.slice(best, best + bestLen), hl: true });
    rest = rest.slice(best + bestLen);
  }
  return (
    <JaBlock className={className}>
      {parts.map((p, i) =>
        p.hl ? (
          <span key={i} className="rounded-sm bg-indigo-wash px-0.5 font-bold text-shu" data-rule-highlight>
            {p.text}
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </JaBlock>
  );
}

/** Shared structure-table renderer (rule-card + rule-step miniTable). */
function RuleTableView({
  table,
  dir,
}: {
  table: { headers: string[]; rows: string[][]; dir?: 'ltr' | 'rtl' };
  dir?: 'ltr' | 'rtl';
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      {/* B1-REBUILD 2026-11-26 §۳: word-order pattern tables render LTR. */}
      <table dir={dir === 'ltr' ? 'ltr' : 'rtl'} className="w-full border-collapse text-small">
        <thead>
          <tr className="border-b border-ink-faint text-ink-soft">
            {table.headers.map((h) => (
              <th key={h} className="px-3 py-2 text-start font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b border-ink-faint/50">
              {row.map((cell, j) => (
                <td key={j} dir="auto" className="px-3 py-2">
                  <MixedFaJaText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * TASK-HANASO-20 (BUG-008) — one row's audible representative in the rule-card
 * listening column: a compact play chip bound to THAT word's committed asset
 * (never another word's sound). Renders only when the caller has a resolved
 * URL pair — hiding is the honest state, decided by the caller.
 */
function WordPlayChip({ word, urls }: { word: string; urls: { opus: string; m4a: string } }) {
  const [playing, setPlaying] = useState(false);
  const play = useCallback(() => {
    const el = getCachedAudio(urls.opus);
    if (!el) return;
    try {
      el.pause();
      el.playbackRate = 1;
      el.currentTime = 0;
      el.onended = () => setPlaying(false);
      el.onerror = () => setPlaying(false);
      void el
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } catch {
      setPlaying(false);
    }
  }, [urls.opus]);
  return (
    <button
      type="button"
      onClick={play}
      disabled={playing}
      data-rule-card-listen-chip={word}
      className="flex h-9 items-center gap-1.5 rounded-md border border-ink-faint bg-card px-3 text-small font-bold text-ink transition-colors hover:bg-surface-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:opacity-60"
    >
      <Play aria-hidden className="size-3.5 text-ai" />
      <span dir="ltr" lang="ja">
        {word}
      </span>
    </button>
  );
}

/**
 * TL-14 — play word A then word B back-to-back (the live contrast moment:
 * the learner hears the pair as a pair, not as two isolated clicks).
 * Uses the shared cached Audio elements (no re-download); unmount stops the chain.
 */
function useSequentialWordPlay() {
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef(false);
  // leaving the slide (walk moved on) breaks the A→B chain
  useEffect(() => {
    return () => {
      stopRef.current = true;
    };
  }, []);
  const playBoth = useCallback(
    async (a: { opus: string; m4a: string } | null, b: { opus: string; m4a: string } | null) => {
      if (!a || !b || stopRef.current) return;
      stopRef.current = false;
      setPlaying(true);
      try {
        const elA = getCachedAudio(a.opus);
        if (elA) {
          elA.currentTime = 0;
          await elA.play().catch(() => undefined);
          await new Promise<void>((resolve) => {
            elA.onended = () => resolve();
            setTimeout(resolve, 4000);
          });
        }
        if (stopRef.current) return;
        await new Promise((r) => setTimeout(r, 550));
        if (stopRef.current) return;
        const elB = getCachedAudio(b.opus);
        if (elB) {
          elB.currentTime = 0;
          await elB.play().catch(() => undefined);
          await new Promise<void>((resolve) => {
            elB.onended = () => resolve();
            setTimeout(resolve, 4000);
          });
        }
      } finally {
        if (!stopRef.current) setPlaying(false);
      }
    },
    [],
  );
  return { playing, playBoth };
}

/** One side of a rule-contrast slide. */
function ContrastPanel({
  word,
  urls,
}: {
  word: { ja: string; readingFa: string; fa: string; highlight: string[]; beats: number };
  urls: { opus: string; m4a: string } | null;
}) {
  return (
    <article
      className="flex flex-col gap-2 rounded-md border border-ink-faint bg-card p-4"
      data-contrast-word={word.ja}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <HighlightedJa
          ja={word.ja}
          highlight={word.highlight}
          className="text-word-hero font-bold leading-snug text-ink"
        />
        <ExampleAudioButton word={word.ja} urls={urls} />
      </div>
      <BeatsDots beats={word.beats} label={fa.curriculum.ruleBeatsLabel} />
      <p className="border-b border-ink-faint/60 pb-2 text-h3 font-bold text-ink" dir="rtl">
        <MixedFaJaText text={word.readingFa} />
      </p>
      <p className="text-body leading-[var(--leading-fa)] text-ink-soft">
        <MixedFaJaText text={word.fa} />
      </p>
    </article>
  );
}

/**
 * TL-14 — the unscored micro-question (predict / notice-check) on a rule slide.
 * Same round-trip as DiscoveryBlock (grade-block, SKL-013); the reveal teaches
 * in BOTH outcomes (pretesting — a wrong guess still primes learning).
 */
function MicroAskPanel({
  chapterSlug,
  stationSlug,
  blockId,
  ask,
  offline = false,
  offlineAnswerKey,
}: {
  chapterSlug: string;
  stationSlug: string;
  blockId: string;
  ask: { questionFa: string; options: { id: string; label: string }[] };
  offline?: boolean;
  offlineAnswerKey?: OfflineAnswerKey;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<{ correct: boolean; feedbackFa: string; provisional?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  /** PART1-FIX-1: a transport failure must NOT lock the ask (the old
   * `outcome ?? {correct:false, …}` disabled every option with a fake wrong
   * answer and let «ادامه» carry the learner past an unregistered ask). The
   * ask stays open and re-answerable until the server actually registers it. */
  const [sendFailed, setSendFailed] = useState(false);

  const answer = async (optionId: string) => {
    setPicked(optionId);
    setBusy(true);
    setSendFailed(false);
    const result = await gradeBlock(
      {
        chapterSlug,
        stationSlug,
        blockId,
        answer: { kind: 'option', optionId },
      },
      offline,
      offlineAnswerKey?.blockKey[blockId],
    );
    if (result) setOutcome(result);
    else setSendFailed(true);
    setBusy(false);
  };

  return (
    <div className="rounded-md border border-ai/40 bg-surface-warm/60 p-4" data-micro-ask>
      <p className="flex items-start gap-2 text-body font-bold">
        <MessageCircleQuestion aria-hidden className="mt-1 size-4 shrink-0 text-ai" />
        <MixedFaJaText text={ask.questionFa} />
      </p>
      <div role="radiogroup" className="mt-3 flex flex-col gap-2">
        {ask.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={picked === opt.id}
            disabled={busy || (outcome !== null && !sendFailed)}
            onClick={() => void answer(opt.id)}
            className={[
              'min-h-11 rounded-md border px-4 py-3 text-start text-body transition-colors',
              picked === opt.id ? 'border-ai bg-indigo-wash font-bold' : 'border-ink-faint bg-card hover:border-ai',
            ].join(' ')}
          >
            <MixedFaJaText text={opt.label} />
          </button>
        ))}
      </div>
      {sendFailed && outcome === null && (
        <p role="alert" className="mt-3 rounded-md border border-error bg-card p-3 text-small text-ink">
          {offline ? fa.curriculum.gradingOfflineNote : fa.curriculum.gradingUnavailable}
        </p>
      )}
      {outcome && (
        <div role="status" aria-live="polite" className="mt-3 rounded-md bg-card p-3 text-body">
          <p className={outcome.correct ? 'font-bold text-success' : 'font-bold text-ink'}>
            {outcome.correct ? fa.curriculum.ruleAskGuessedCorrect : fa.curriculum.ruleAskGuessedWrong}
          </p>
          {outcome.feedbackFa && (
            <p className="mt-1 leading-[var(--leading-fa)]">
              <MixedFaJaText text={outcome.feedbackFa} />
            </p>
          )}
          {outcome.provisional && (
            <p className="mt-1 text-caption font-bold text-ai">{fa.curriculum.gradingOfflineProvisional}</p>
          )}
        </div>
      )}
    </div>
  );
}

/** TL-14 — the contrast slide block renderer. */
function RuleContrastBlock({
  block,
  chapterSlug,
  stationSlug,
  exampleAudioByWord,
  offline = false,
  offlineAnswerKey,
}: {
  block: Extract<ClientTeachingBlock, { kind: 'rule-contrast' }>;
  chapterSlug: string;
  stationSlug: string;
  exampleAudioByWord?: Record<string, { opus: string; m4a: string } | null>;
  offline?: boolean;
  offlineAnswerKey?: OfflineAnswerKey;
}) {
  const urlsA = exampleAudioByWord?.[block.a.ja] ?? null;
  const urlsB = exampleAudioByWord?.[block.b.ja] ?? null;
  const { playing, playBoth } = useSequentialWordPlay();
  return (
    <section className="flex flex-col gap-4" data-rule-contrast>
      {block.titleFa && (
        <h3 className="text-h3 font-bold">
          <MixedFaJaText text={block.titleFa} />
        </h3>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <ContrastPanel word={block.a} urls={urlsA} />
        <ContrastPanel word={block.b} urls={urlsB} />
      </div>
      {urlsA && urlsB && (
        <button
          type="button"
          onClick={() => void playBoth(urlsA, urlsB)}
          disabled={playing}
          className="flex h-11 w-fit items-center gap-2 rounded-md border-2 border-ai bg-card px-5 text-body font-bold text-ai transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:opacity-60"
          data-play-both
        >
          <Play aria-hidden className="size-4" />
          {playing ? fa.curriculum.ruleContrastPlaying : fa.curriculum.ruleContrastPlayBoth}
        </button>
      )}
      {block.ask && (
        <MicroAskPanel
          chapterSlug={chapterSlug}
          stationSlug={stationSlug}
          blockId={block.id}
          ask={block.ask}
          offline={offline}
          offlineAnswerKey={offlineAnswerKey}
        />
      )}
    </section>
  );
}

function DiscoveryBlock({
  block,
  stationSlug,
  chapterSlug,
  lineById,
  audioByLine,
  audioFallbackByLine,
  audioAvailable,
  onAdvance,
  offline = false,
  offlineAnswerKey,
}: {
  block:
    | Extract<ClientTeachingBlock, { kind: 'guided-discovery' }>
    | Extract<ClientTeachingBlock, { kind: 'structured-input' }>;
  stationSlug: string;
  chapterSlug: string;
  lineById: Map<string, Line>;
  audioByLine: Record<string, string>;
  audioFallbackByLine?: Record<string, string>;
  audioAvailable: boolean;
  /** POST-RELEASE CP17 — the walk's forward motion for the AUTO-ADVANCE /
   * the ladder-exhausted escape (the block owns its flow now, exactly like
   * ch1's exercise blocks — the walk's own «ادامه» no longer renders for
   * these kinds). */
  onAdvance: () => void;
  offline?: boolean;
  offlineAnswerKey?: OfflineAnswerKey;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<{ correct: boolean; feedbackFa: string; provisional?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  /** PART1-FIX-1: a transport failure keeps the question open (no fake verdict,
   * no lockout) — the answer must reach the server before the block advances. */
  const [sendFailed, setSendFailed] = useState(false);
  /* POST-RELEASE CP17 — ch1's ask law (the owner's order): selecting an
   * option NEVER submits (the old flow graded ON CLICK); «بررسی پاسخ"
   * confirms; correct = honest feedback + AUTO-ADVANCE; wrong = honest
   * verdict + retry (the ladder bound unlocks the «ادامه» escape). */
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongShown, setWrongShown] = useState(false);
  /* the wrong verdict's authored explain (the comparator returns it only on
   * the wrong path for structured-input) — kept for the panel while the
   * outcome itself clears so the pick re-enables (the retry law). */
  const [lastWrongFa, setLastWrongFa] = useState<string | null>(null);
  const { arm: armAutoAdvance } = useAskAutoAdvance(onAdvance);

  const check = async () => {
    if (picked === null || busy) return;
    setBusy(true);
    setSendFailed(false);
    const result = await gradeBlock(
      {
        chapterSlug,
        stationSlug,
        blockId: block.id,
        answer: { kind: 'option', optionId: picked },
      },
      offline,
      offlineAnswerKey?.blockKey[block.id],
    );
    if (result) {
      if (result.correct) {
        setOutcome(result);
        armAutoAdvance(wrongCount === 0);
      } else {
        /* the ask stays OPEN: the honest wrong verdict + the retry ladder —
         * the old flow locked the options after any outcome. */
        setOutcome(null);
        setLastWrongFa(result.feedbackFa || null);
        setWrongCount((n) => n + 1);
        setWrongShown(true);
      }
    } else setSendFailed(true);
    setBusy(false);
  };

  const displayLine = 'displayLineRef' in block ? lineById.get(block.displayLineRef) : undefined;
  const compareLine =
    'compareLineRef' in block && block.compareLineRef ? lineById.get(block.compareLineRef) : undefined;

  return (
    <section className="flex flex-col gap-4 rounded-md border border-ink-faint bg-card p-5">
      {(displayLine || compareLine) && (
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-caption text-ink-soft">
            <MessageCircleQuestion aria-hidden className="size-4" />
            به این خط‌ها نگاه کن:
          </p>
          {[displayLine, compareLine].filter(Boolean).map((l) => (
            <div key={l!.id} className="flex items-center gap-3 rounded-md bg-surface-warm p-3">
              <LineAudioButton
                lineId={l!.id}
                audioUrl={audioByLine[l!.id] ?? ''}
                audioUrlFallback={audioFallbackByLine?.[l!.id]}
                audioAvailable={audioAvailable}
              />
              <JaBlock className="text-body">
                {l!.tokens.map((t, i) => {
                  const hl =
                    'highlightSurfaces' in block && block.highlightSurfaces?.some((h) => t.surface.endsWith(h));
                  return (
                    <span key={i} className={hl ? 'rounded-sm bg-indigo-wash px-0.5 font-bold text-shu' : undefined}>
                      {t.surface}
                    </span>
                  );
                })}
              </JaBlock>
            </div>
          ))}
        </div>
      )}
      {'lineRef' in block && block.lineRef && !displayLine && (
        <p className="text-caption text-ink-soft">{fa.curriculum.inDialogue}</p>
      )}
      <p className="text-body font-bold">
        <MixedFaJaText text={block.questionFa} />
      </p>
      <div role="radiogroup" className="flex flex-col gap-2">
        {block.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={picked === opt.id}
            /* POST-RELEASE CP17 — the pick NEVER submits: the option only
             * SELECTS (the old flow graded ON CLICK); «بررسی پاسخ» below
             * confirms. Locked only while busy or after the CORRECT verdict
             * (the wrong path re-enables the pick — the retry law). */
            disabled={busy || outcome !== null}
            onClick={() => setPicked(opt.id)}
            className={[
              'min-h-11 rounded-md border px-4 py-3 text-start text-body transition-colors',
              picked === opt.id ? 'border-ai bg-indigo-wash font-bold' : 'border-ink-faint bg-card hover:border-ai',
            ].join(' ')}
          >
            <MixedFaJaText text={opt.label} />
          </button>
        ))}
      </div>
      {/* ch1's confirm step: select first, «بررسی پاسخ» second — the exact
       * button treatment ExerciseSession uses (disabled without a pick or
       * while grading). */}
      {!outcome && (
        <button
          type="button"
          onClick={() => void check()}
          disabled={picked === null || busy}
          data-discovery-check
          className="h-11 min-w-28 w-fit cursor-pointer rounded-md bg-indigo px-5 text-body font-bold text-paper transition-[background-color,translate] hover:bg-indigo-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai disabled:cursor-not-allowed disabled:opacity-45"
        >
          {fa.curriculum.checkAnswer}
        </button>
      )}
      {sendFailed && outcome === null && (
        <p role="alert" className="rounded-md border border-error bg-card p-3 text-small text-ink">
          {offline ? fa.curriculum.gradingOfflineNote : fa.curriculum.gradingUnavailable}
        </p>
      )}
      {/* the WRONG verdict + the retry ladder (ch1's law): the honest
          «نادرست» (never a silent lock), the authored explain, the retry
          button, and — at the ladder bound — the «ادامه» escape instead. */}
      {wrongShown && !outcome && (
        <div
          role="status"
          aria-live="polite"
          data-discovery-wrong={wrongCount}
          className="rounded-md border border-error/60 bg-card p-3"
        >
          <p className="flex items-center gap-1.5 text-body font-bold text-error">
            <CircleAlert aria-hidden className="size-4" />
            {fa.curriculum.incorrect}
          </p>
          {lastWrongFa && (
            <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">
              <MixedFaJaText text={lastWrongFa} />
            </p>
          )}
          <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">{askWrongCopy(wrongCount)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {wrongCount < ASK_MAX_ATTEMPTS ? (
              <button
                type="button"
                data-discovery-retry
                onClick={() => setWrongShown(false)}
                className="h-11 min-w-28 cursor-pointer rounded-md border border-ai px-5 text-body font-bold text-ai transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
              >
                {fa.curriculum.tryAgain}
              </button>
            ) : (
              <Button variant="primary" onClick={onAdvance} className="w-fit" data-discovery-escape>
                {fa.curriculum.continueBlock}
              </Button>
            )}
          </div>
        </div>
      )}
      {outcome && (
        <div
          role="status"
          aria-live="polite"
          data-discovery-correct
          className="rounded-md bg-surface-warm p-3 text-body"
        >
          {outcome.correct && <p className="font-bold text-success">{fa.curriculum.correct}</p>}
          {outcome.feedbackFa && (
            <p className="mt-1">
              <MixedFaJaText text={outcome.feedbackFa} />
            </p>
          )}
          {outcome.provisional && (
            <p className="mt-1 text-caption font-bold text-ai">{fa.curriculum.gradingOfflineProvisional}</p>
          )}
          {/* the AUTO-ADVANCE owns the forward motion (ch1's law — no manual
              «ادامه» next to an automatic advance). */}
        </div>
      )}
    </section>
  );
}

/* ---- character scene (INTEGRATE — server-graded replies) ---- */
function CharacterSceneBlock({
  block,
  stationSlug,
  chapterSlug,
  speakers,
  onSceneDone,
  offline = false,
  offlineAnswerKey,
}: {
  block: Extract<ClientTeachingBlock, { kind: 'character-scene' }>;
  stationSlug: string;
  chapterSlug: string;
  speakers: Record<string, string>;
  onSceneDone: () => void;
  offline?: boolean;
  offlineAnswerKey?: OfflineAnswerKey;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [reply, setReply] = useState<Record<number, { ok: boolean }>>({});
  const [built, setBuilt] = useState<string[]>([]);
  const [nameValue, setNameValue] = useState('');
  const [choice, setChoice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  /** PART1-FIX-1: a failed registration is NOT an answered step — the reply
   * stays open for a retry instead of advancing unregistered. */
  const [sendFailed, setSendFailed] = useState(false);
  /* POST-RELEASE CP17 — the ch1 ask law for the scene replies: the honest
   * per-step wrong verdict (NEVER «درست» for a wrong answer) + the retry
   * ladder bound. `wrong[stepIndex]` = graded wrong attempts so far (the
   * ladder count — never reset by the retry); `wrongShown` = the panel's
   * visibility (the «تلاش دوباره» clears it, exactly like ch1's retry). */
  const [wrong, setWrong] = useState<Record<number, number>>({});
  const [wrongShown, setWrongShown] = useState<Record<number, boolean>>({});
  const [provisional, setProvisional] = useState(false);
  const { arm: armAutoAdvance, cancel: cancelAutoAdvance } = useAskAutoAdvance(advance);

  const visible = block.steps.slice(0, stepIndex + 1);
  const current = block.steps[stepIndex];
  const replySpec = current?.userReply;
  /* POST-RELEASE CP17 — `finished` is gone: the answered gate is now the
   * ask's own law (correct = auto-advance; wrong = retry/escape inside the
   * ask panel; narration keeps its manual «ادامه»). */

  function advance() {
    cancelAutoAdvance();
    if (stepIndex < block.steps.length - 1) setStepIndex(stepIndex + 1);
    else onSceneDone();
  }

  const submitReply = async () => {
    if (!replySpec) return;
    setBusy(true);
    setSendFailed(false);
    let answer: { kind: string; optionId?: string; chipOrder?: string[]; nameValue?: string };
    if (replySpec.kind === 'choice') {
      answer = { kind: 'option', optionId: choice ?? '' };
    } else {
      answer = { kind: 'build', chipOrder: built, nameValue };
    }
    const result = await gradeBlock(
      {
        chapterSlug,
        stationSlug,
        blockId: block.id,
        stepIndex,
        answer,
      },
      offline,
      offlineAnswerKey?.blockKey[`${block.id}@${stepIndex}`],
    );
    /* PART1-FIX-1: on a transport failure the step is NOT marked answered —
     * the reply panel stays open (the «ادامه» gate needs a real registration). */
    if (result) {
      if (result.correct) {
        /* POST-RELEASE CP17 — ch1's law: a CORRECT reply = the honest
         * «درست» + AUTO-ADVANCE on the shared EXPERIENCE delay (a first-try
         * correct is quicker; a correct after retries holds the longer
         * read beat). No manual «ادامه» on the correct path — the system
         * advances, exactly like ExerciseSession. */
        setReply((r) => ({ ...r, [stepIndex]: { ok: true } }));
        armAutoAdvance((wrong[stepIndex] ?? 0) === 0);
      } else {
        /* WRONG: never «درست», never a closed ask — the honest verdict +
         * the retry ladder (the escape unlocks at the bound). */
        setWrong((w) => ({ ...w, [stepIndex]: (w[stepIndex] ?? 0) + 1 }));
        setWrongShown((s) => ({ ...s, [stepIndex]: true }));
      }
      setProvisional(result.provisional === true);
    } else setSendFailed(true);
    setBusy(false);
  };

  /* The ladder-exhausted escape (ch1's attempt-3 «ادامه»): the server saw
   * every graded attempt; the step is left answered-wrong and the walk
   * continues (SKL-013 keeps the key server-side — no faked reveal). */
  const escapeStep = () => {
    setReply((r) => (r[stepIndex] ? r : { ...r, [stepIndex]: { ok: false } }));
    advance();
  };

  return (
    <section className="flex flex-col gap-4" aria-label={fa.curriculum.yourTurn}>
      {visible.map((s, i) => {
        const isUser = s.speaker === 'user';
        const answered = reply[i];
        return (
          <article
            key={i}
            className={[
              'rounded-md border p-4',
              isUser ? 'border-ai bg-indigo-wash/40' : 'border-ink-faint bg-card',
            ].join(' ')}
          >
            <p className="text-caption font-bold text-ink-soft">
              {isUser ? fa.curriculum.yourTurn : (speakers[s.speaker] ?? s.speaker)}
            </p>
            <JaBlock className="mt-2 text-lead font-bold">
              {s.ja.split('___NAME___').map((part, j, arr) => (
                <span key={j}>
                  {part}
                  {j < arr.length - 1 && (
                    <span className="rounded-sm bg-shu/15 px-1 text-shu">{nameValue || '___'}</span>
                  )}
                </span>
              ))}
            </JaBlock>
            <p className="mt-2 text-small text-ink-soft" dir="auto">
              {s.fa.replace('___NAME___', nameValue || '…')}
            </p>

            {s.userReply && i === stepIndex && !answered && (
              <div className="mt-4 flex flex-col gap-3 border-t border-ink-faint pt-4">
                <p className="text-body font-bold">{s.userReply.promptFa}</p>
                {s.userReply.kind === 'choice' ? (
                  <div role="radiogroup" className="flex flex-col gap-2">
                    {(s.userReply.options ?? []).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={choice === opt.id}
                        onClick={() => setChoice(opt.id)}
                        className={[
                          'min-h-11 rounded-md border px-4 py-3 text-start text-body transition-colors',
                          choice === opt.id
                            ? 'border-ai bg-indigo-wash font-bold'
                            : 'border-ink-faint bg-card hover:border-ai',
                        ].join(' ')}
                      >
                        <MixedFaJaText text={opt.label} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div
                      className="flex min-h-12 flex-wrap items-center gap-2 rounded-md border border-dashed border-ink-faint bg-card p-3"
                      dir="ltr"
                      lang="ja"
                    >
                      {built.map((id) => {
                        const chip = (s.userReply!.chips ?? []).find((c) => c.id === id)!;
                        return chip.ja === '___NAME___' ? (
                          <input
                            key={id}
                            value={nameValue}
                            onChange={(e) => setNameValue(e.target.value)}
                            placeholder={fa.curriculum.typeYourName}
                            aria-label={fa.curriculum.typeYourName}
                            className="h-11 w-28 rounded-sm border border-ai bg-paper px-2 text-center text-body"
                            dir="auto"
                          />
                        ) : (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setBuilt((b) => b.filter((x) => x !== id))}
                            className="rounded-sm border border-ink-faint bg-surface-warm px-3 py-2 text-ja"
                          >
                            {chip.ja}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-2" dir="ltr" lang="ja">
                      {(s.userReply.chips ?? [])
                        .filter((c) => !built.includes(c.id))
                        .map((chip) => (
                          <button
                            key={chip.id}
                            type="button"
                            onClick={() => setBuilt((b) => [...b, chip.id])}
                            className="rounded-sm border border-ink-faint bg-card px-3 py-2 text-ja transition-colors hover:border-ai"
                          >
                            {/* B1-REBUILD 2026-11-26 §۲: same law as the
                             * exercise-session chips — the unplaced name tile
                             * shows the Persian label, never ___NAME___. */}
                            {chip.ja === '___NAME___' ? <span dir="auto">{fa.curriculum.nameChipLabel}</span> : chip.ja}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
                <Button
                  variant="primary"
                  onClick={submitReply}
                  disabled={
                    busy ||
                    (s.userReply.kind === 'choice' ? !choice : built.length !== (s.userReply.chips?.length ?? 0))
                  }
                  className="w-fit"
                >
                  {fa.curriculum.checkAnswer}
                </Button>
                {/* POST-RELEASE CP17 — the honest WRONG verdict + ch1's retry
                    ladder: NEVER «درست» for a wrong answer (the old render
                    showed the success line for every registered outcome);
                    the ask stays open — change the selection and «بررسی»
                    again; at the ladder bound the «ادامه» escape replaces the
                    retry (every attempt was server-registered). */}
                {wrongShown[i] && (
                  <div
                    role="status"
                    aria-live="polite"
                    data-scene-wrong={wrong[i] ?? 0}
                    className="rounded-md border border-error/60 bg-card p-3"
                  >
                    <p className="flex items-center gap-1.5 text-body font-bold text-error">
                      <CircleAlert aria-hidden className="size-4" />
                      {fa.curriculum.incorrect}
                    </p>
                    <p className="mt-1 text-small leading-[var(--leading-fa)] text-ink-soft">
                      {askWrongCopy(wrong[i] ?? 1)}
                    </p>
                    {provisional && (
                      <p className="mt-1 text-caption font-bold text-ai">{fa.curriculum.gradingOfflineProvisional}</p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      {(wrong[i] ?? 0) < ASK_MAX_ATTEMPTS ? (
                        <button
                          type="button"
                          data-scene-retry
                          onClick={() => setWrongShown((w) => ({ ...w, [i]: false }))}
                          className="h-11 min-w-28 cursor-pointer rounded-md border border-ai px-5 text-body font-bold text-ai transition-colors hover:bg-indigo-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ai"
                        >
                          {fa.curriculum.tryAgain}
                        </button>
                      ) : (
                        <Button variant="primary" onClick={escapeStep} className="w-fit" data-scene-escape>
                          {fa.curriculum.continueBlock}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
            {sendFailed && i === stepIndex && !answered && (
              <p role="alert" className="mt-3 rounded-md border border-error bg-card p-3 text-small text-ink">
                {offline ? fa.curriculum.gradingOfflineNote : fa.curriculum.gradingUnavailable}
              </p>
            )}
            {answered && answered.ok && (
              <p role="status" aria-live="polite" className="mt-3 flex items-center gap-1.5 text-body text-success">
                <CheckCircle2 aria-hidden className="size-4" />
                {fa.curriculum.correct}
                {provisional && i === stepIndex && (
                  <span className="text-caption font-bold text-ai"> — {fa.curriculum.gradingOfflineProvisional}</span>
                )}
              </p>
            )}
            {answered && !answered.ok && (
              /* the ESCAPED step keeps its honest wrong marker — the verdict
               * stays visible in the scene history (never «درست»). */
              <p role="status" className="mt-3 flex items-center gap-1.5 text-body font-bold text-ink-soft">
                <CircleAlert aria-hidden className="size-4" />
                {fa.curriculum.incorrect}
              </p>
            )}
          </article>
        );
      })}

      {/* ISSUE #147: a step WITHOUT a userReply (pure narration beat) keeps
          its manual «ادامه» — there is nothing to grade, so the button must
          render immediately (never a lock at a narration-only step).
          POST-RELEASE CP17 — ch1's law: after a CORRECT reply there is NO
          manual «ادامه» — the AUTO-ADVANCE owns the forward motion (a manual
          button next to an automatic advance read as duplication/confusion;
          a wrong reply keeps its own retry/escape inside the ask panel). The
          last step's advance() routes to onSceneDone() the same way. */}
      {!current?.userReply && (
        <Button variant="primary" onClick={advance} className="w-fit">
          {fa.curriculum.continueBlock}
        </Button>
      )}
    </section>
  );
}

function roleLabel(role: string): string {
  switch (role) {
    case 'anchor':
      return 'لنگر از مکالمه';
    case 'near':
      return 'هم‌قاب';
    case 'varied':
      return 'بافت جدید';
    case 'faded':
      return 'جای‌خالی';
    case 'reading':
      // TASK-LEARNING-06: reading-moment item (05A §۴) — a real word the learner
      // can now decode; label communicates the «حالا می‌توانی بخوانی» moment.
      return 'حالا می‌توانی بخوانی';
    default:
      return role;
  }
}

export type { Station };
