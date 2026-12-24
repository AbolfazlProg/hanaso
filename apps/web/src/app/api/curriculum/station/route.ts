import { NextResponse } from 'next/server';
import { z } from 'zod';
import { fail, ok } from '@/modules/shared';
import { getStationProgressStore } from '@/lib/poc/stores';
import { GUEST_LEARNER_ID, resolveLearnerIdFromRequest } from '@/lib/learner/server';
import { loadChapterBundle, isDraftChapter } from '@/modules/curriculum/server';
import { hasPreviewAccessFromRequest, unlockAllMode } from '@/lib/preview';
import {
  applyStationEvent,
  stationMeetsCompletion,
  gradeExerciseAnswer,
  redactExerciseAnswerKeys,
  findBlockAnswer,
  type ExerciseAnswerPayload,
} from '@/modules/curriculum';
/* KANJI-WRITE-FIX §۱ — the walk view of a station (kanji writing decks travel
 * as one slide per kanji): the resume anchor validates against it. */
import { splitKanjiWritingBlocks } from '@/modules/curriculum/client-transport';
import { KANA_ITEMS } from '@/modules/curriculum/content/kana-items';
import { kanaAudioUrls } from '@/modules/audio/kana-audio';
import { hostWordAudioUrls } from '@/modules/audio/hostword-audio';
import { recordLearningEvent } from '@/modules/curriculum/events';
import { listChapterCards, fsrsPort, grammarClustersOfStation } from '@/modules/fsrs/integration';
import { getFsrsReviewStore, getKanaSrsStore, getVocabSrsStore, getLearningEventsStore } from '@/lib/poc/stores';
import { isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';
import { resumeFreshness, parseActivityAt } from '@/modules/curriculum/resume-policy';
import { completeStationWalk } from '@/lib/poc/completions';
import type { StationState } from '@/modules/curriculum/types';
import type { Chapter } from '@/modules/curriculum/types';

/**
 * POST /api/curriculum/station — island station walk events (TASK-LEARNING-01).
 *
 * Three actions (server-graded — the answer key never reaches the client):
 * - `enter`: mark the station in_progress (resume anchor).
 * - `grade`: grade ONE exercise answer at the given attempt number → F-ladder
 *   feedback (reveal only at level 3) + server-side attempt counter.
 * - `complete`: mark the station completed — the SERVER re-checks the criterion
 *   (viewed / task / threshold) before flipping, then folds the chapter aggregate.
 *
 * DEV-ONLY auth note: userId resolves to the per-browser learner id
 * (hanaso_lid cookie — TASK-LEARNING-08/#109; minted by src/middleware.ts on
 * the first response, TASK-HANASO-20). A request with NO valid cookie resolves
 * to the read-only GUEST scope: every state-changing action below rejects it
 * (401 learner/no_identity) — never a shared account, never a silent write.
 */
export const dynamic = 'force-dynamic';

const answerSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('option'), optionId: z.string().min(1) }),
  z.object({ kind: z.literal('order'), orderedIds: z.array(z.string().min(1)).min(1) }),
  z.object({
    kind: z.literal('build'),
    chipOrder: z.array(z.string().min(1)).min(1),
    nameValue: z.string().optional(),
  }),
  /* HANASO-PEDAGOGICAL-STANDARD §3.7 — a real free-production attempt. */
  z.object({ kind: z.literal('text'), text: z.string().min(1).max(4000) }),
]);

const bodySchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('grade'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    exerciseId: z.string().min(1),
    attemptNo: z.number().int().min(1).max(3),
    answer: answerSchema,
  }),
  z.object({
    /** Block-interaction grading (guided-discovery / prediction / integrate replies):
     *  the SAME no-key-in-client rule as bank exercises — answers live only here. */
    action: z.literal('grade-block'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    blockId: z.string().min(1),
    stepIndex: z.number().int().min(0).optional(),
    answer: answerSchema,
  }),
  z.object({
    action: z.literal('enter'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    /** TASK-LEARNING-08 (WP-5): the block the walk is on (server resume anchor). */
    currentBlockId: z.string().min(1).optional(),
    stepIndex: z.number().int().min(0).optional(),
  }),
  z.object({
    /**
     * TASK-LEARNING-08 (WP-5 — owner feedback E): mid-walk position sync. Fired
     * on every block transition (NOT every answer — bounded write rate). Keeps
     * StationState.currentBlock fresh so a resume works even after a localStorage
     * clear on the same browser.
     */
    action: z.literal('progress'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    currentBlockId: z.string().min(1),
    stepIndex: z.number().int().min(0),
  }),
  z.object({
    action: z.literal('complete'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    /** Client-tracked session score (server-graded answers only) — clamped. */
    score: z.number().min(0).max(1).nullable().optional(),
    taskCompleted: z.boolean().optional(),
  }),
  z.object({
    /**
     * TASK-HANASO-25 (BUG-023 — the «سرنخ» no-op): fetch ONE exercise's F2 hint.
     * The hint ladder (f2HintFa) is authored teaching material — it never
     * crosses to the client pre-answer with the bank payload (answer-key
     * discipline), so the button must round-trip. Returns ONLY the hint text:
     * no options, no key, no rationale — nothing that grades an answer.
     * Read-only for the GUEST scope (identity rules unchanged). */
    action: z.literal('hint'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    exerciseId: z.string().min(1),
  }),
  z.object({
    /**
     * TASK-LEARNING-07 (DD-105/DD-111): handwriting practice record. The client
     * sends ONLY the structured summary (raw pen paths never leave the browser);
     * the character must belong to this station's writing content — a summary for
     * an arbitrary character is rejected (no fabricated practice records).
     *
     * CP4 (2026-12-24): `clientEventId` makes the record IDEMPOTENT — the
     * offline outbox replays the same operation verbatim, and a replay of an
     * already-recorded event answers `duplicate` instead of recording it
     * twice (the same law the review revlogs carry via clientReviewId).
     */
    action: z.literal('writing-practice'),
    chapterSlug: z.string().min(1),
    stationSlug: z.string().min(1),
    blockId: z.string().min(1).optional(),
    character: z.string().min(1),
    mode: z.enum(['guided', 'trace', 'free']),
    verdict: z.string().min(1).max(40),
    strokesTotal: z.number().int().min(0).max(64),
    strokesFirstTry: z.number().int().min(0).max(64),
    totalMistakes: z.number().int().min(0).max(999),
    hintsShown: z.number().int().min(0).max(999),
    completed: z.boolean(),
    durationMs: z.number().int().min(0).max(3_600_000),
    clientEventId: z.string().min(8).max(80).optional(),
  }),
]);

/**
 * TASK-LEARNING-10 §3 — authored Persian reading per kana id, derived from the
 * chapter's recognition exercises (their correct option label IS the authored
 * Persian reading — «»-stripped for a clean feedback display). First authored
 * label wins (stable order). Cached per chapter slug: the bank is static
 * in-process, so repeated grade calls never rescan it.
 */
const persianReadingCache = new Map<string, Map<string, string>>();
function persianReadingByKana(chapter: Chapter): Map<string, string> {
  const cached = persianReadingCache.get(chapter.slug);
  if (cached) return cached;
  const map = new Map<string, string>();
  for (const ex of Object.values(chapter.exercises)) {
    if (ex.type !== 'kana-recognition' || !ex.targetConcept || map.has(ex.targetConcept)) continue;
    const correct = ex.options?.find((o) => o.id === ex.correctOptionId);
    const label = correct?.label?.replace(/[«»]/g, '').trim();
    if (label) map.set(ex.targetConcept, label);
  }
  persianReadingCache.set(chapter.slug, map);
  return map;
}

export async function POST(req: Request) {
  /*
   * PART1-FIX-1 (evaluation criterion 8 / the h11/h12/p3/m1 500s): the route
   * body previously ran UNGUARDED — any transient store/DB failure (deadlock,
   * aborted tx, pool contention, PgBouncer timeout) escaped as Next's raw 500
   * with no contract, and the client could not tell it was safe to retry.
   * The handler is now wrapped: an unexpected failure returns a STRUCTURED
   * 503 with `retryable: true` and a Persian cause. Nothing is registered by
   * a failed call (grade = no write until the store succeeds; complete = one
   * all-or-nothing transaction; enter/progress = idempotent upserts) — so a
   * client retry can never duplicate a completion or forge progress.
   */
  try {
    return await handleStationPost(req);
  } catch (err) {
    console.error('[hanaso/station] unhandled station-API failure', err);
    return NextResponse.json(
      fail({
        code: 'station/transient_failure',
        message: 'ثبت عملیات با خطای موقت سرور روبه‌رو شد — هیچ عملیاتی ثبت نشده است؛ چند لحظه بعد دوباره تلاش کن.',
        details: { retryable: true },
      }),
      { status: 503, headers: { 'cache-control': 'no-store' } },
    );
  }
}

async function handleStationPost(req: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(fail({ code: 'station/invalid_json', message: 'body must be JSON' }), { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(fail({ code: 'station/validation_failed', message: parsed.error.message }), {
      status: 400,
    });
  }
  const payload = parsed.data;
  const userId = await resolveLearnerIdFromRequest(req);
  /*
   * TASK-HANASO-20 (BUG-001 remediation): a cookie-less client must never
   * write into a shared store. With the middleware every real request carries
   * a per-browser id; the GUEST scope only survives for bypassed paths and
   * direct handler calls — all POST actions here are state-changing, so a
   * uniform 401 with the Persian cause is the honest answer.
   */
  if (userId === GUEST_LEARNER_ID) {
    return NextResponse.json(
      fail({
        code: 'learner/no_identity',
        message: 'شناسهٔ زبان‌آموز یافت نشد — کوکی «hanaso_lid» باید توسط مرورگر پذیرفته شود.',
      }),
      { status: 401, headers: { 'cache-control': 'no-store' } },
    );
  }

  let bundle;
  try {
    bundle = loadChapterBundle(payload.chapterSlug);
  } catch (err) {
    return NextResponse.json(fail({ code: 'station/unknown_chapter', message: (err as Error).message }), {
      status: 404,
    });
  }
  // PREVIEW MODE (FINALIZATION): an UNPUBLISHED draft chapter is served through
  // loadChapterBundle for the owner's preview — for everyone else the walk API
  // must 404 it, or the direct-URL gate would be cosmetic (grading responses
  // would leak draft content to any learner id).
  // UX-AUDIT #142 (draft/published lifecycle): the draft gate is CLOSED again
  // even while the temporary site-wide unlock is on — UNLOCK_ALL opens the
  // PUBLISHED path for review; a draft is owner-preview content and requires
  // the preview cookie (whose pv- namespace also keeps the writes isolated).
  // A draft reached without it 404s — no access, no progress registration.
  if (isDraftChapter(payload.chapterSlug) && !hasPreviewAccessFromRequest(req)) {
    return NextResponse.json(fail({ code: 'station/unknown_chapter', message: 'unknown chapter' }), {
      status: 404,
    });
  }
  const station = bundle.chapter.stations.find((s) => s.slug === payload.stationSlug);
  if (!station) {
    return NextResponse.json(
      fail({ code: 'station/unknown_station', message: `unknown station: ${payload.stationSlug}` }),
      { status: 404 },
    );
  }

  /*
   * UX-AUDIT #137 (root C — the prereq gate moves to ENTRY): the prerequisite
   * check runs for every state-changing action (enter / progress / grade /
   * grade-block / hint / writing-practice) — a learner whose prerequisites are
   * unmet is stopped BEFORE walking twelve stages, not at the completion POST.
   * The complete action keeps its own check below (defense in depth — the
   * mission rule: the gate holds at entry AND at registration, server-side).
   *
   * UNLOCK/preview contract: the temporary open mode (owner-only site) and the
   * preview cookie bypass the gate here — and (same contract) the completion
   * gate below honours the SAME bypass, so an open-mode walk can never end in
   * the «قابل ثبت نیست» surprise (#137's exact report).
   */
  const store = getStationProgressStore();
  const openMode = unlockAllMode() || (await hasPreviewAccessFromRequest(req));
  if (!openMode && station.prerequisites.length > 0 && payload.action !== 'complete') {
    const prereqSlugs = station.prerequisites;
    const prereqStates = new Map((await store.listForUnit(userId, prereqSlugs)).map((s) => [s.stationSlug, s]));
    const unsatisfied = prereqSlugs.filter(
      (slug) => !prereqStates.has(slug) || prereqStates.get(slug)!.status === 'in_progress',
    );
    if (unsatisfied.length > 0) {
      const prerequisites = unsatisfied
        .map((slug) => {
          const st = bundle.chapter.stations.find((s) => s.slug === slug);
          return { slug, titleFa: st?.titleFa ?? slug, order: st?.order ?? Number.MAX_SAFE_INTEGER };
        })
        .sort((a, b) => a.order - b.order)
        .map(({ slug, titleFa }) => ({ slug, titleFa }));
      return NextResponse.json(
        fail({
          code: 'station/blocked_by_prereq',
          message: `این درس هنوز باز نشده — برای شروعش ابتدا باید «${prerequisites[0]?.titleFa ?? 'درس قبل'}» کامل شود.`,
          details: { prerequisites },
        }),
        { status: 409, headers: { 'cache-control': 'no-store' } },
      );
    }
  }

  if (payload.action === 'enter' || payload.action === 'progress') {
    const current = await store.get(userId, station.slug);
    const next = applyStationEvent(current ?? undefined, { type: 'station_entered', stationSlug: station.slug });
    // WP-5: keep the resume anchor (currentBlock) fresh — the walk position is
    // part of the stored state, not just the client's memory.
    // KANJI-WRITE-FIX §۱ (2026-11-23): the anchor is validated against the
    // WALK view of the station — the same engine law the client walk uses
    // (kanji writing decks travel as one slide per kanji, `${deckId}@${literal}`);
    // an authored (un-split) id still validates too.
    const walkBlocks = splitKanjiWritingBlocks(station).blocks;
    const anchorBlockId = 'currentBlockId' in payload ? payload.currentBlockId : undefined;
    const anchorValid =
      anchorBlockId !== undefined && walkBlocks.some((b) => b.id === anchorBlockId) ? anchorBlockId : undefined;
    const base = next ?? current;
    /*
     * TASK-HANASO-17 (§۸ — resume expiration, server-authoritative):
     * - a RE-enter of an existing in_progress row is NOT meaningful activity —
     *   no lastActivityAt in the payload (the repository PRESERVES the stored
     *   clock) so a refresh never extends the 7-day resume deadline;
     * - the FIRST entry of a row IS meaningful (the walk truly started);
     * - `progress` (a block transition) is always meaningful;
     * - an EXPIRED anchor is dropped HERE (idempotently — every device then
     *   sees the same honest state) and the response carries resumeExpired so
     *   the runner starts the walk from the top with the neutral notice.
     */
    const isFirstEntry = current === null;
    const resumeExpired =
      current?.status === 'in_progress' &&
      resumeFreshness(parseActivityAt(current.lastActivityAt), Date.now()) === 'expired';
    const nowIso = new Date().toISOString();
    const state = await store.upsert(userId, station.slug, {
      stationSlug: station.slug,
      status: base?.status ?? 'in_progress',
      bestScore: base?.bestScore ?? null,
      attemptCount: base?.attemptCount ?? 0,
      ...(base?.status === 'in_progress' && anchorValid && !resumeExpired ? { currentBlock: anchorValid } : {}),
      ...(resumeExpired ? { currentBlock: null } : {}),
      ...(payload.action === 'progress' || isFirstEntry ? { lastActivityAt: nowIso } : {}),
    });
    if (payload.action === 'enter') {
      recordLearningEvent(
        'station_entered',
        {
          chapter_id: payload.chapterSlug,
          station_id: station.slug,
          ...(station.core ? {} : { source: 'curious' as const }),
        },
        userId,
      );
    }
    return NextResponse.json(
      ok({ stationSlug: station.slug, state, ...(resumeExpired ? { resumeExpired: true } : {}) }),
      { headers: { 'cache-control': 'no-store' } },
    );
  }

  if (payload.action === 'hint') {
    /* TASK-HANASO-25 (BUG-023): the «سرنخ» button's server round-trip. The
     * exercise must be a PRACTICE item of THIS station (no cross-station
     * probing); the response carries the authored f2HintFa ONLY — the F2 hint
     * is the ladder's designed help tier (mnemonic/confusable redirect), it
     * never names the answer for recognition/decode items (the CP-03 leak
     * rewrite made sure of that at the content layer).
     *
     * B2-REBUILD §E2 (defense-in-depth): the hint goes through the SAME
     * pre-reveal key redaction as the grade verdict (redactExerciseAnswerKeys)
     * — an authored key inside an f2HintFa (the CP-03 class that slipped
     * through, because R3's engine-masking hid it from the CI check) must
     * never cross to the client pre-reveal from ANY surface. */
    const station = bundle.chapter.stations.find((s) => s.slug === payload.stationSlug);
    const exercise = bundle.chapter.exercises[payload.exerciseId];
    const inStation =
      station?.blocks?.some((b) => (b as { exerciseIds?: string[] }).exerciseIds?.includes(payload.exerciseId)) ??
      false;
    if (!exercise || exercise.assessmentRole !== 'practice' || !inStation) {
      return NextResponse.json(
        fail({ code: 'station/unknown_exercise', message: `unknown practice exercise: ${payload.exerciseId}` }),
        { status: 404 },
      );
    }
    return NextResponse.json(ok({ hintFa: redactExerciseAnswerKeys(exercise, exercise.feedback.f2HintFa) }), {
      headers: { 'cache-control': 'no-store' },
    });
  }

  if (payload.action === 'grade') {
    const exercise = bundle.chapter.exercises[payload.exerciseId];
    /*
     * TASK-HANASO-29 (Subagent A F2): grade must validate the SAME station
     * scope as hint — the exercise has to be a practice item of THIS station
     * (its blocks reference it). Before this, grading an exercise that
     * belonged to a DIFFERENT station of the same chapter was accepted and
     * its attempt counter landed on the posted station. Not a key leak (same
     * chapter), but a validation inconsistency between the two actions.
     */
    const inStation =
      station?.blocks?.some((b) => (b as { exerciseIds?: string[] }).exerciseIds?.includes(payload.exerciseId)) ??
      false;
    if (!exercise || exercise.assessmentRole !== 'practice' || !inStation) {
      return NextResponse.json(
        fail({ code: 'station/unknown_exercise', message: `unknown practice exercise: ${payload.exerciseId}` }),
        { status: 404 },
      );
    }
    const outcome = gradeExerciseAnswer(exercise, payload.answer as ExerciseAnswerPayload, payload.attemptNo);
    /*
     * TASK-HANASO-22 (owner feedback redesign): the answer's audio + reading
     * card attach ONLY to a CORRECT outcome or a REVEAL (ladder level ≥ 3 —
     * attempt 3, where the answer is intentionally shown). Attaching them at
     * the FIRST miss (the old behavior) leaked the correct answer immediately
     * — the exact spoiler the owner reported. A wrong F1/F2 attempt now gets
     * the statement/hint ONLY; the pronunciation stays hearable once the
     * learner has seen or found the answer (correct, or the F3 reveal).
     * Absent asset → no correctAudio (the client hides the control honestly).
     */
    const revealAnswer = outcome.correct || outcome.level >= 3;
    if (!revealAnswer) {
      /* F1/F2 miss: statement/hint only — no key material leaves the server. */
    } else if (
      exercise.type === 'kana-recognition' ||
      exercise.type === 'kana-recall' ||
      exercise.type === 'kana-listening'
    ) {
      const item = KANA_ITEMS.find((k) => k.kanaId === exercise.targetConcept);
      const urls = item ? kanaAudioUrls(`kn-${item.kanaId}`) : null;
      if (item && urls) outcome.correctAudio = { what: item.glyph, ...urls };
      /* TASK-LEARNING-10 §3 — the answer's reading (glyph + Persian + Latin)
       * for the integrated feedback panel. Persian reading = the authored
       * recognition label for that kana (exercise bank = single source of
       * truth; «»-stripped for a clean display). */
      if (item) {
        outcome.correctReading = {
          glyph: item.glyph,
          fa: persianReadingByKana(bundle.chapter).get(item.kanaId) ?? '',
          latin: item.romaji,
        };
      }
    } else if (exercise.type === 'kana-decode' && exercise.promptJa) {
      const urls = hostWordAudioUrls(exercise.promptJa);
      if (urls) outcome.correctAudio = { what: exercise.promptJa, ...urls };
      /*
       * PART1-FIX-5 (evaluation criterion 5 — the answer leak): the Persian
       * reading of a decode word previously crossed the RSC boundary with the
       * question payload and rendered ABOVE the options — the answer printed
       * above the answer (h4 «کووکوو», k8 «جووس», and every row decode item).
       * The station page now strips `promptJaReading` for kana-decode (never
       * crosses pre-answer), and the reveal attaches the reading HERE, where
       * it belongs: correct answer or F3, never before. Same shape as the
       * kana-recognition/recall/listening reading card above.
       */
      outcome.correctReading = {
        glyph: exercise.promptJa,
        fa: exercise.promptJaReading ?? '',
        latin: '',
      };
    } else if (exercise.type === 'rule-listening' && exercise.promptJa) {
      /* TL-13 (T1): the WORD recording is the question; the reveal carries the
       * word's own audio + its reading (glyph + Persian) — the word never
       * crossed the client boundary pre-answer (station page strips it). */
      const urls = hostWordAudioUrls(exercise.promptJa);
      if (urls) outcome.correctAudio = { what: exercise.promptJa, ...urls };
      outcome.correctReading = {
        glyph: exercise.promptJa,
        fa: exercise.promptJaReading ?? '',
        latin: '',
      };
    }
    await store.incrementAttempts(userId, station.slug);
    // TASK-LEARNING-06: analytics contract (in-memory store — pipeline = M6) +
    // weak-point signal when the F-ladder is exhausted (#106/F4).
    recordLearningEvent(
      'exercise_answered',
      {
        exercise_id: exercise.id,
        type: exercise.type,
        correct: outcome.correct,
        attempt_no: payload.attemptNo,
      },
      userId,
    );
    if (!outcome.correct && outcome.level >= 3) {
      recordLearningEvent(
        'exercise_weak_point',
        {
          exercise_id: exercise.id,
          station_id: station.slug,
          ...(exercise.referenceBlockId ? { reference_block_id: exercise.referenceBlockId } : {}),
        },
        userId,
      );
    }
    return NextResponse.json(ok({ outcome }), { headers: { 'cache-control': 'no-store' } });
  }

  if (payload.action === 'grade-block') {
    const found = findBlockAnswer(station, payload.blockId, payload.stepIndex);
    if (!found) {
      return NextResponse.json(
        fail({ code: 'station/unknown_block', message: `block ${payload.blockId} has no gradable answer` }),
        { status: 404 },
      );
    }
    let correct = false;
    if (found.blockKind === 'userReply') {
      const ans = payload.answer as ExerciseAnswerPayload;
      if (ans.kind === 'option' && found.correctOptionId) correct = ans.optionId === found.correctOptionId;
      if (ans.kind === 'build') {
        const orderOk =
          found.acceptedOrders?.some(
            (o) => o.length === ans.chipOrder.length && o.every((id, i) => ans.chipOrder[i] === id),
          ) ?? true;
        const nameOk = found.nameSlotChipId ? (ans.nameValue ?? '').trim().length > 0 : true;
        correct = orderOk && nameOk;
      }
    } else {
      correct = payload.answer.kind === 'option' && payload.answer.optionId === found.correctOptionId;
    }
    // Predictions are unscored warm-ups (COMPOSITION §۳-۲): the reveal is
    // educational in BOTH outcomes, so return it regardless of correctness
    // (TASK-LEARNING-02 — anchor prediction now server-graded).
    // TASK-LEARNING-14: rule-slide micro-questions (rule-step/rule-contrast ask)
    // follow the SAME prediction semantics — pretesting guesses are never
    // punished; the reveal teaches either way.
    const explainFa =
      found.blockKind === 'userReply'
        ? ''
        : found.blockKind === 'prediction' || found.blockKind === 'rule-slide-ask'
          ? found.explainFa
          : correct
            ? ''
            : found.explainFa;
    await store.incrementAttempts(userId, station.slug);
    return NextResponse.json(ok({ outcome: { correct, level: 0 as const, feedbackFa: explainFa } }), {
      headers: { 'cache-control': 'no-store' },
    });
  }

  if (payload.action === 'writing-practice') {
    /* CP4 — idempotent replay: the offline outbox resends the SAME operation
     * (same clientEventId) when connectivity returns; an event already
     * recorded answers `duplicate` and is never written twice (bounded
     * recent-events lookup — a replay always lands within a learner's last
     * few events, and a missing id simply records, as before). */
    if (payload.clientEventId) {
      try {
        const recent = await getLearningEventsStore().listForUser(userId, 100);
        const seen = recent.some(
          (e) =>
            e.name === 'writing_practice_completed' &&
            (e.props as { clientEventId?: unknown }).clientEventId === payload.clientEventId,
        );
        if (seen) {
          return NextResponse.json(ok({ recorded: true, duplicate: true }), {
            headers: { 'cache-control': 'no-store' },
          });
        }
      } catch {
        /* the lookup is an idempotency guard — an outage records (as before) */
      }
    }
    // Validate the practiced character belongs to THIS station's writing content:
    // a writing-practice block's characters / focus pairs, or a kana-card glyph
    // (registry id → glyph). Summaries for arbitrary characters are rejected —
    // no fabricated practice records.
    const stationGlyphs = new Set<string>();
    for (const b of station.blocks) {
      if (b.kind === 'writing-practice') {
        for (const ch of b.characters) stationGlyphs.add(ch);
        for (const pair of b.focusPairs ?? []) {
          stationGlyphs.add(pair[0]);
          stationGlyphs.add(pair[1]);
        }
      }
      if (b.kind === 'kana-card') {
        const item = KANA_ITEMS.find((k) => k.kanaId === b.kanaId);
        if (item) stationGlyphs.add(item.glyph);
      }
    }
    if (!stationGlyphs.has(payload.character)) {
      return NextResponse.json(
        fail({
          code: 'station/writing_char_not_in_station',
          message: `character "${payload.character}" is not part of this station's writing content`,
        }),
        { status: 422 },
      );
    }
    recordLearningEvent(
      'writing_practice_completed',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        character: payload.character,
        mode: payload.mode,
        verdict: payload.verdict,
        strokes_total: payload.strokesTotal,
        strokes_first_try: payload.strokesFirstTry,
        total_mistakes: payload.totalMistakes,
        hints_shown: payload.hintsShown,
        completed: payload.completed,
        duration_ms: payload.durationMs,
        /* CP4 — the replay-dedupe key rides the event itself */
        ...(payload.clientEventId ? { clientEventId: payload.clientEventId } : {}),
      },
      userId,
    );
    return NextResponse.json(ok({ recorded: true }), { headers: { 'cache-control': 'no-store' } });
  }

  // complete — the SERVER enforces the walk order (prerequisites), not just the UI
  const score = payload.score == null ? null : Math.max(0, Math.min(1, payload.score));
  const current = await store.get(userId, station.slug);
  if (current?.status === 'completed') {
    return NextResponse.json(ok({ stationSlug: station.slug, state: current, already: true }));
  }
  /*
   * UX-AUDIT #137: the completion gate shares the open-mode bypass with the
   * ENTRY gate — one contract in both directions. In normal mode the gate
   * holds (the learner never got this far — the entry gate already stopped
   * them); in the temporary open mode a walked station REGISTERS (no wasted
   * twelve-stage walk ends in «قابل ثبت نیست»).
   */
  const prereqSlugs = station.prerequisites;
  if (prereqSlugs.length > 0 && !openMode) {
    const prereqStates = new Map((await store.listForUnit(userId, prereqSlugs)).map((s) => [s.stationSlug, s]));
    const unsatisfied = prereqSlugs.filter(
      (slug) => !prereqStates.has(slug) || prereqStates.get(slug)!.status === 'in_progress',
    );
    if (unsatisfied.length > 0) {
      /*
       * TASK-HANASO-20 (BUG-004 remediation): the 409 now TELLS the learner what
       * is missing, in Persian, with the ordered prerequisite list (slug +
       * titleFa) in `details.prerequisites` so the client can link straight to
       * the first unmet lesson — never a bare "try again" dead end again.
       */
      const prerequisites = unsatisfied
        .map((slug) => {
          const st = bundle.chapter.stations.find((s) => s.slug === slug);
          return { slug, titleFa: st?.titleFa ?? slug, order: st?.order ?? Number.MAX_SAFE_INTEGER };
        })
        .sort((a, b) => a.order - b.order)
        .map(({ slug, titleFa }) => ({ slug, titleFa }));
      return NextResponse.json(
        fail({
          code: 'station/prerequisites_not_met',
          message: `برای ثبت این درس، ابتدا باید این درس‌ها کامل شوند: ${prerequisites
            .map((p) => `«${p.titleFa}»`)
            .join(' و ')}`,
          details: { prerequisites },
        }),
        { status: 409, headers: { 'cache-control': 'no-store' } },
      );
    }
  }
  /*
   * TASK-HANASO-29 (Subagent B M1): the completion score is client-attested —
   * the server must not accept a `task_completed` completion for a station that
   * carries exercise blocks unless the server actually SAW at least one graded
   * answer for it (attemptCount is incremented by the `grade` action only).
   * Scope today: no station uses `exercise_threshold` (score is never a gate in
   * production content), bestScore is a display-less record, and the chapter
   * mastery gate grades its own server-graded questions — so this guard closes
   * the remaining integrity gap (a tampered client completing a station with
   * exercises without answering anything) WITHOUT inventing a parallel
   * score-replay architecture. Stations without exercise blocks (pure
   * teaching/dialogue stations, e.g. chapter 2) are unaffected: their task is
   * not exercise-graded.
   */
  const exerciseBlockCount = station.blocks.filter((b) => b.kind === 'exercise').length;
  if (exerciseBlockCount > 0 && (current?.attemptCount ?? 0) === 0) {
    return NextResponse.json(
      fail({
        code: 'station/no_graded_answers',
        message:
          'برای ثبت پایان این درس، باید تمرین‌های آن را واقعاً انجام دهی — پاسخ‌های ثبت‌شده‌ای برای این ایستگاه یافت نشد.',
        details: { kind: 'criterion', criterion: station.completion, score, exerciseBlocks: exerciseBlockCount },
      }),
      { status: 409, headers: { 'cache-control': 'no-store' } },
    );
  }
  if (!stationMeetsCompletion(station, score, payload.taskCompleted ?? false)) {
    /*
     * TASK-HANASO-21 (the owner-observed completion failure): the old body was
     * an English technical string (`criterion not met (exercise_threshold;
     * score=0.6)`) the client could only show as a generic retry — and retrying
     * re-submits the SAME score forever. The rejection is now STRUCTURED (same
     * contract as the BUG-004 prerequisites payload): a Persian message that
     * names the bar and the earned score, plus `details.kind = 'criterion'`
     * with the threshold, so the runner offers the real recovery — redo ONLY
     * the final exercise block, never a dead retry and never a full re-walk.
     * The validation itself is unchanged: nothing is accepted that the server
     * criterion rejects.
     */
    const threshold = station.completion.kind === 'exercise_threshold' ? station.completion.threshold : null;
    const pct = (v: number) => `${Math.round(v * 100).toLocaleString('fa-IR')}٪`;
    return NextResponse.json(
      fail({
        code: 'station/completion_not_met',
        message:
          station.completion.kind === 'exercise_threshold' && threshold !== null && score !== null
            ? `برای ثبت پایان این درس، نمرهٔ تمرین پایانی باید دست‌کم ${pct(threshold)} باشد — نمرهٔ این دور: ${pct(score)}. بدون از دست رفتن پیشرفت، می‌توانی فقط تمرین پایانی را یک‌بار دیگر انجام دهی.`
            : station.completion.kind === 'task_completed'
              ? 'برای ثبت پایان این درس، باید تکلیف پایانی این درس کامل شود.'
              : 'شرط ثبت پایان این درس هنوز برقرار نشده است.',
        details: { kind: 'criterion', criterion: station.completion, score, threshold },
      }),
      { status: 409, headers: { 'cache-control': 'no-store' } },
    );
  }
  /*
   * TASK-HANASO-24 (BUG-036): station upsert + chapter-aggregate fold = ONE
   * transaction on Postgres — a mid-failure can no longer leave the station
   * completed while the chapter aggregate never flips to stations_complete.
   */
  const { station: state, chapter: chapterState } = await completeStationWalk({
    userId,
    chapterSlug: payload.chapterSlug,
    stationSlug: station.slug,
    stationState: {
      stationSlug: station.slug,
      status: 'completed',
      bestScore: score,
      attemptCount: current?.attemptCount ?? 0,
      currentBlock: null, // walk finished — no stale resume anchor
      lastActivityAt: new Date().toISOString(), // completion IS meaningful activity (HANASO-17 §۸)
    },
    coreSlugs: bundle.chapter.stations.filter((s) => s.core).map((s) => s.slug),
  });

  // TASK-LEARNING-06: analytics contract — completion + FSRS enrollment data.
  // Owner-pass 2026-11-19: enrollment is now REAL (app.fsrs_cards — the review
  // engine went live): the station's inventory cards (DD-095 §۲ — wave 1 at
  // station end) enroll idempotently; re-completing never resets schedules.
  recordLearningEvent(
    'station_completed',
    {
      chapter_id: payload.chapterSlug,
      station_id: station.slug,
      score,
    },
    userId,
  );
  /*
   * UX-AUDIT #135/#137 (root D — data-driven messaging): the completion
   * response carries the REAL enrollment outcome (how many cards actually
   * entered the FSRS queue + the station's inventory size). The client renders
   * the wrap-up claim FROM this data — a station with no cards claims nothing,
   * and the count is the true operation result, never a template.
   */
  let enrolledCount = 0;
  /* ROOT-FIX §7 (Issue #247) — a word's review engine is VOCAB-SRS (the
   * station's own vocab enroll below); the legacy w/s pair for the SAME word
   * must never enroll again — one completed station used to mint 3 review
   * tracks per word (w + s + vocab-srs = the «۲۴ نوبت» for 8 words). The
   * legacy deck keeps everything with no vocab-srs twin: chrk / s-line /
   * kn-disc. */
  /* ONE CARD PER ITEM (2026-12-14): the kj-rec/kj-wri legacy PAIR is
   * retired — the kanji engine enrolls the kanji's ONE review card instead
   * (below, from the station's kanji-card blocks). */
  /* GRAMMAR-REVIEW (2026-12-16): the legacy `gr` row is retired too — the
   * GRAMMAR engine enrolls the grammar's ONE review card (three faces)
   * instead (below, from the station's grammar clusters). The legacy
   * enrollment keeps every other single-card kind (chrk / s-line / kn-disc). */
  const stationCards = listChapterCards(bundle.chapter).filter(
    (c) =>
      c.enrollStationSlug === station.slug &&
      c.kind !== 'w' &&
      c.kind !== 's' &&
      c.kind !== 'kj-rec' &&
      c.kind !== 'kj-wri' &&
      c.kind !== 'gr',
  );
  const enrollTotal = stationCards.length;
  if (stationCards.length > 0) {
    try {
      const result = await getFsrsReviewStore().enroll(
        userId,
        stationCards.map((c) => ({
          itemId: c.itemId,
          kind: c.kind,
          wave: c.wave,
          enrollStationSlug: c.enrollStationSlug,
          contextLineId: c.sourceDialogueLineId,
        })),
        new Date(),
      );
      enrolledCount = result.enrolled.length;
    } catch (err) {
      // Enrollment failure must never fail a completed walk — the event keeps
      // the honest count so the engine can replay enrollments from the log.
      console.error('[hanaso/review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        /* ROOT-FIX §7 — the HONEST enrolled set (word w/s items no longer
         * enroll into the legacy deck; the words' own engine is VOCAB-SRS). */
        items: stationCards.map((c) => c.itemId),
        engine: fsrsPort.status === 'integrated' ? 'FSRS-6' : 'not-integrated',
        enrolled_count: enrolledCount,
      },
      userId,
    );
  }
  /*
   * GRAMMAR-SRS (GRAMMAR-REVIEW mission 2026-12-16 «یک گرامر، یک کارت اصلی،
   * یک FSRS، سه وجه»): completing a grammar/structure station enrolls each
   * taught grammar cluster's ONE review card — the three faces (recall /
   * translation / fill-blank) are modes of that card, never independent
   * schedules. Only clusters whose dossier content exists enroll (the
   * content-validity gate at read time is honest-absent for the rest).
   */
  let grammarEnrolled = 0;
  const stationGrammarIds = grammarClustersOfStation(bundle.chapter, station.slug).filter(
    (id, i, all) => all.indexOf(id) === i,
  );
  if (stationGrammarIds.length > 0) {
    try {
      const { getGrammarSrsStore } = await import('@/lib/poc/stores');
      const grammarResult = await getGrammarSrsStore().enroll(userId, stationGrammarIds, station.slug, new Date());
      grammarEnrolled = grammarResult.enrolled.length;
    } catch (err) {
      console.error('[hanaso/grammar-review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        items: stationGrammarIds,
        engine: 'GRAMMAR-SRS',
        enrolled_count: grammarEnrolled,
      },
      userId,
    );
  }
  /*
   * IDIOM-SRS (IDIOM-REVIEW mission 2026-12-19 «یک اصطلاح، یک Review Item، دو
   * وجه، یک FSRS»): completing the dedicated idiom station enrolls each taught
   * idiom's ONE review card — the two faces (ja-meaning / meaning-ja) are modes
   * of that card, never independent schedules. Only the station's OWN idiom-card
   * targets enroll (a word merely seen in dialogue enrolls nothing).
   */
  let idiomEnrolled = 0;
  const stationIdiomIds = station.blocks
    .flatMap((b) => (b.kind === 'idiom-card' ? [b.idiomId] : []))
    .filter((idiomId, i, all) => all.indexOf(idiomId) === i);
  if (station.type === 'idiom' && stationIdiomIds.length > 0) {
    try {
      const { getIdiomSrsStore } = await import('@/lib/poc/stores');
      const idiomResult = await getIdiomSrsStore().enroll(userId, stationIdiomIds, station.slug, new Date());
      idiomEnrolled = idiomResult.enrolled.length;
    } catch (err) {
      console.error('anaso/idiom-review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        items: stationIdiomIds,
        engine: 'IDIOM-SRS',
        enrolled_count: idiomEnrolled,
      },
      userId,
    );
  }
  /*
   * KANA-SRS (2026-12-05): the NEW kana review system enrolls its per-dimension
   * cards at the SAME moment — completing the station that teaches characters
   * creates their logical cards automatically (mission §4: «پس از آموزش واقعی
   * هر نویسه، کارت آن به‌صورت خودکار وارد مرحله یادگیری اولیه شود»). Only the
   * station's OWN kana (kana-card blocks) enroll — never untaught characters.
   * The legacy kn-rec enrollment above stays (history/audit) but the old queue
   * rows are retired by the kana queue's migration carry on first review visit.
   */
  /*
   * KANJI-SRS (2026-12-14 «یک کارت اصلی، یک FSRS»): completing a kanji
   * station enrolls each taught kanji's ONE review card — recognition first;
   * writing joins as a MODE once recognition has been graded (the two-phase
   * gate as a mode-validity law). The old kj-rec/kj-wri two-schedule pair is
   * retired (existing rows migrate via the unified backfill).
   */
  let kanjiEnrolled = 0;
  const stationKanjiIds = station.blocks
    .flatMap((b) => (b.kind === 'kanji-card' ? [b.kanjiId] : []))
    .filter((kanjiId, i, all) => all.indexOf(kanjiId) === i);
  if (station.type === 'kanji' && stationKanjiIds.length > 0) {
    try {
      const { getKanjiSrsStore } = await import('@/lib/poc/stores');
      const kanjiResult = await getKanjiSrsStore().enroll(userId, stationKanjiIds, station.slug, new Date());
      kanjiEnrolled = kanjiResult.enrolled.length;
    } catch (err) {
      console.error('[hanaso/kanji-review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        items: stationKanjiIds,
        engine: 'KANJI-SRS',
        enrolled_count: kanjiEnrolled,
      },
      userId,
    );
  }
  let kanaEnrolled = 0;
  const stationKanaIds = station.blocks
    .flatMap((b) => (b.kind === 'kana-card' ? [b.kanaId] : []))
    .filter((kanaId, i, all) => all.indexOf(kanaId) === i);
  if (station.type === 'kana' && stationKanaIds.length > 0) {
    try {
      const kanaResult = await getKanaSrsStore().enroll(userId, stationKanaIds, station.slug, new Date());
      kanaEnrolled = kanaResult.enrolled.length;
    } catch (err) {
      console.error('[hanaso/kana-review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        items: stationKanaIds,
        engine: 'KANA-SRS',
        enrolled_count: kanaEnrolled,
      },
      userId,
    );
  }
  /*
   * VOCAB-SRS (2026-12-07 — owner mission «پیاده‌سازی Review واژگان»): the
   * words the completed station REALLY taught (vocab-card blocks) enroll their
   * word-level review cards at the same moment the kana cards do. Admission rule =
   * the mission's §5: only words taught by a vocab-card in THIS station — a
   * word merely seen in the dialogue enrolls NOTHING. Idempotent: completing
   * again never resets schedules (onConflictDoNothing on (user, word)).
   */
  let vocabEnrolled = 0;
  const stationWordIds = station.blocks
    .flatMap((b) => (b.kind === 'vocab-card' && b.wordId ? [b.wordId] : []))
    .filter((id, i, all) => all.indexOf(id) === i);
  /* R4 SCOPE LAW (owner mission 2026-12-10 §۲): the word-review scope starts
   * at first-meeting-01. A chapter-01 station has no vocab-card blocks today;
   * the guard makes the law structural — a future content edit can never leak
   * kana-chapter words into the word engine. */
  if (stationWordIds.length > 0 && isVocabReviewChapter(payload.chapterSlug)) {
    try {
      const vocabResult = await getVocabSrsStore().enroll(userId, stationWordIds, station.slug, new Date());
      vocabEnrolled = vocabResult.enrolled.length;
    } catch (err) {
      console.error('[hanaso/vocab-review] enrollment failed', err);
    }
    recordLearningEvent(
      'fsrs_cards_enrolled',
      {
        chapter_id: payload.chapterSlug,
        station_id: station.slug,
        items: stationWordIds,
        engine: 'VOCAB-SRS',
        enrolled_count: vocabEnrolled,
      },
      userId,
    );
  }
  // Per-unit checkpoint event (T-79 grouping — the Ch02 unit / kana island moment).
  const unit = bundle.chapter.units?.find((u) => u.stationSlugs.includes(station.slug));
  if (unit) {
    const unitStates = await store.listForUnit(userId, unit.stationSlugs);
    const done = unitStates.filter((s) => s.status !== 'in_progress').length;
    recordLearningEvent(
      'unit_checkpoint_completed',
      {
        chapter_id: payload.chapterSlug,
        unit_id: unit.slug,
        stations_completed: done,
      },
      userId,
    );
  }

  /* The chapter fold itself runs INSIDE the service transaction. */

  return NextResponse.json(ok({ stationSlug: station.slug, state, chapterState, enrolledCount, enrollTotal }), {
    headers: { 'cache-control': 'no-store' },
  });
}

/** GET /api/curriculum/station?chapter=&station= — the stored state (resume anchor). */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const chapterSlug = url.searchParams.get('chapter');
  const stationSlug = url.searchParams.get('station');
  if (!chapterSlug || !stationSlug) {
    return NextResponse.json(fail({ code: 'station/missing_params', message: 'chapter & station required' }), {
      status: 400,
    });
  }
  const userId = await resolveLearnerIdFromRequest(req);
  const state: StationState | null = await getStationProgressStore().get(userId, stationSlug);
  /* TASK-HANASO-17 §۸: the server is the source of truth for resume expiry —
   * the client never decides alone (multi-device consistency, §10). */
  const resumeExpired =
    state?.status === 'in_progress' && resumeFreshness(parseActivityAt(state.lastActivityAt), Date.now()) === 'expired';
  return NextResponse.json(ok({ stationSlug, state, ...(resumeExpired ? { resumeExpired: true } : {}) }), {
    headers: { 'cache-control': 'no-store' },
  });
}
