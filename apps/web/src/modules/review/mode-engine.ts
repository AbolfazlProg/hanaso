/**
 * HANASO — THE GENERIC REVIEW MODE ENGINE (owner mission 2026-12-14:
 * «اصلاح معماری اصلی Review و یکپارچه‌سازی Mode Selector با چرخهٔ FSRS»).
 *
 * THE ARCHITECTURAL LAW — ONE conceptual content item has ONE primary card,
 * ONE Review Item, ONE FSRS schedule. The recall METHODS (visual recognition,
 * listening, active recall, contextual retrieval, writing, speaking — whatever
 * a content type defines) are assessment modes OF that one card. FSRS decides
 * WHEN the item is reviewed; the Mode Selector decides WHICH method measures
 * it on that occasion. The two systems stay separate:
 *
 *   layer 1 — FSRS (`applyModeReview`): the four Anki buttons advance the
 *             item's SINGLE schedule. Every rating, whatever the mode,
 *             updates the SAME card. Again moves the card into Relearning —
 *             it never creates a new card or a new scheduler.
 *   layer 2 — Coverage + Adaptive Mode Selection (`predictNextMode`): the
 *             first cycle experiences every valid mode in the canonical
 *             order; afterwards the mode with the real weakness history is
 *             selected more often.
 *
 * THE QUEUE LAW — one queue entry per PRIMARY ITEM per due occasion. A display
 * carries exactly ONE active method; the next method is chosen for the NEXT
 * encounter after a RATING. The user is never forced through all methods
 * back-to-back: coverage turns respect the FSRS due gate (a New card is due
 * immediately, so the first turn happens right away; each rated turn then
 * waits for the item's own schedule to bring it back).
 *
 * THE WRITE LAW — only a graded retrieval (again/hard/good/easy) writes a
 * mode's performance row or moves the selection. A skip NEVER touches the
 * FSRS card, the mode stats, or the phase — the skipped item simply returns
 * (at the end of the same session) with the SAME method it was served with,
 * because the method is a pure function of the item's card state.
 *
 * GENERIC OVER THE CONTENT TYPE — this module knows nothing about words,
 * kana or kanji. A new content type (Vocabulary, Kana, Kanji, Grammar,
 * Expressions, Dialogue, …) is a thin adapter: its mode list in canonical
 * order, its labels, its validity gate (resolved at read time by the store),
 * its renderer — never a new scheduler, a new FSRS queue or a new session
 * engine.
 */
import { createEmptyCard, fsrs, FSRS_PARAMETERS, Rating, type Card, type Grade } from '@/modules/fsrs';
import { engineFor, type FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';

/* ------------------------------------------------------ per-mode performance */

/** One mode's real performance bookkeeping. Every field derives from real
 *  graded retrievals — no synthetic mastery score, nothing shown as a score. */
export interface ModePerf {
  /** Graded at least once — the mode's first Coverage encounter happened. */
  covered: boolean;
  /** Times served inside the coverage cycle (before coverage completed). */
  coverageShown: number;
  /** Total graded encounters of this mode (coverage + adaptive). */
  timesSeen: number;
  /** Decayed counts of real weak ratings (half-life 14 days — recency rules). */
  againCount: number;
  hardCount: number;
  /** Consecutive hard ratings (resets on any non-hard). */
  hardStreak: number;
  lastRating: FsrsRating | null;
  lastReviewedAt: string | null;
  /** The last few ratings (max 5) — the improvement/persistence trend. */
  lastRatings: FsrsRating[];
}

export function emptyModePerf(): ModePerf {
  return {
    covered: false,
    coverageShown: 0,
    timesSeen: 0,
    againCount: 0,
    hardCount: 0,
    hardStreak: 0,
    lastRating: null,
    lastReviewedAt: null,
    lastRatings: [],
  };
}

/** The decay half-life (days) of weak-rating counts — «ضعف‌های اخیر مهم‌تر
 *  از ضعف‌های قدیمی و اصلاح‌شده باشند». */
export const MODE_WEAK_DECAY_HALF_LIFE_DAYS = 14;

/**
 * CP7 (2026-12-24) — THE LEARN-AHEAD LIMIT: Anki's default (20 minutes).
 * Learning (state 1) / Relearning (state 3) cards whose next step is due
 * within this window ENTER the review session even when not yet due —
 * when the runnable deck drains, the session serves them early instead of
 * ending (Anki's learn-ahead law; the old `dueMs > now → skip` gate is
 * exactly how a 10-minute Again card vanished from the live session).
 * Review-state (2) cards stay strictly due — the window is a LEARNING-band
 * law only, never an early-review law.
 */
export const LEARN_AHEAD_LIMIT_MS = 20 * 60 * 1000;

/** Normalize an old persisted perf row — never invents a rating, only fills
 *  structural defaults. */
export function normalizeModePerf(perf: Partial<ModePerf> | undefined): ModePerf {
  if (!perf) return emptyModePerf();
  const timesSeen = Math.max(0, perf.timesSeen ?? perf.coverageShown ?? (perf.covered ? 1 : 0));
  const coverageShown = Math.max(0, perf.coverageShown ?? (perf.covered ? 1 : 0));
  const lastRating = perf.lastRating ?? null;
  return {
    covered: perf.covered ?? timesSeen > 0,
    coverageShown,
    timesSeen,
    againCount: perf.againCount ?? 0,
    hardCount: perf.hardCount ?? 0,
    hardStreak: perf.hardStreak ?? 0,
    lastRating,
    lastReviewedAt: perf.lastReviewedAt ?? null,
    lastRatings: perf.lastRatings ?? (lastRating ? [lastRating] : []),
  };
}

/* ------------------------------------------------------------- the item core */

/** The mode part of ONE primary review item: ONE FSRS card + the per-mode
 *  bookkeeping. Modes never carry independent schedules. */
export interface ModeCore<M extends string> {
  /** THE single FSRS card — the one schedule and the one due date. */
  card: Card;
  /** Per-mode performance (jsonb-persistable). */
  modeStats: Partial<Record<M, ModePerf>>;
  /** First-served instant per mode (ISO strings — observability). */
  introducedAt: Partial<Record<M, string>>;
  /** 'coverage' while any valid mode is not coverage-complete, then
   *  'adaptive'. Denormalized observability — the queue DERIVES the phase. */
  phase: 'coverage' | 'adaptive';
  /** Resolved at read time by the store — never persisted, never guessed. */
  validModes?: readonly M[];
}

/** A mode's coverage is COMPLETE when it has had the mandatory first
 *  encounter AND either (a) a second encounter, or (b) a strong first rating
 *  (Good/Easy). A first Again/Hard earns exactly one mandatory second
 *  encounter — never more. */
export function modeCoverageComplete(perf: ModePerf | undefined): boolean {
  if (!perf) return false;
  const shown = Math.max(perf.coverageShown, perf.timesSeen);
  if (shown <= 0) return false;
  if (shown >= 2) return true;
  return perf.lastRating === 'good' || perf.lastRating === 'easy';
}

/** The item's derived phase over a mode set (defaults to the engine's own
 *  modes; the STORE always passes the real valid set). */
export function derivedPhase<M extends string>(
  core: Pick<ModeCore<M>, 'modeStats'>,
  modes: readonly M[],
): 'coverage' | 'adaptive' {
  if (modes.length === 0) return 'adaptive'; // nothing valid → nothing to cover
  for (const mode of modes) {
    if (!modeCoverageComplete(core.modeStats[mode])) return 'coverage';
  }
  return 'adaptive';
}

/** Create the mode part of the item's ONE review card (FSRS starts New — due
 *  immediately, so the first coverage turn happens right away). */
export function createModeCore<M extends string>(
  now: Date,
  validModes: readonly M[],
): Pick<ModeCore<M>, 'card' | 'modeStats' | 'introducedAt' | 'phase'> {
  return {
    card: createEmptyCard(now),
    modeStats: {},
    introducedAt: {},
    phase: derivedPhase({ modeStats: {} }, validModes),
  };
}

/** The incremental coverage migration: ensure every VALID mode has a
 *  performance row and a first-served instant. It never touches the FSRS
 *  card, never resets a due date, and is idempotent. */
export function ensureCoverageModes<M extends string>(
  core: ModeCore<M>,
  now: Date,
  validModes: readonly M[],
): { core: ModeCore<M>; added: M[] } {
  const added: M[] = [];
  let modeStats = core.modeStats;
  let introducedAt = core.introducedAt;
  for (const mode of validModes) {
    if (modeStats[mode]) continue;
    modeStats = { ...modeStats, [mode]: emptyModePerf() };
    introducedAt = { ...introducedAt, [mode]: now.toISOString() };
    added.push(mode);
  }
  if (added.length === 0) {
    return { core: { ...core, validModes, phase: derivedPhase(core, validModes) }, added };
  }
  const next: ModeCore<M> = {
    ...core,
    modeStats,
    introducedAt,
    validModes,
    phase: derivedPhase({ modeStats }, validModes),
  };
  return { core: next, added };
}

/* ------------------------------------------------------------- the FSRS write */

const GRADE_BY_RATING: Record<FsrsRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

function engine(profile?: FsrsProfile | null) {
  return profile ? engineFor(profile) : fsrs(FSRS_PARAMETERS);
}

/** Apply ONE graded retrieval: the item's FSRS card advances exactly once
 *  (FSRS is the interval engine, untouched by mode selection), the mode's
 *  performance row updates with the recency decay, and the phase re-derives.
 *  Again moves the card into Relearning — it never creates a second card. */
export function applyModeReview<M extends string>(
  core: ModeCore<M>,
  input: { mode: M; rating: FsrsRating; validModes?: readonly M[] },
  now: Date = new Date(),
  profile: FsrsProfile | null = null,
): { core: ModeCore<M>; dueAfter: string; stateAfter: number } {
  const engineInstance = engine(profile);
  const grade = GRADE_BY_RATING[input.rating];
  const { card: nextCard } = engineInstance.next(core.card, now, grade);

  const prev = normalizeModePerf(core.modeStats[input.mode]);
  const wasCoverageEncounter = !modeCoverageComplete(prev);
  const daysSince =
    prev.lastReviewedAt !== null ? Math.max(0, (now.getTime() - Date.parse(prev.lastReviewedAt)) / 86_400_000) : 0;
  const decay = Math.pow(2, -daysSince / MODE_WEAK_DECAY_HALF_LIFE_DAYS);
  const perf: ModePerf = {
    covered: true,
    coverageShown: prev.coverageShown + (wasCoverageEncounter ? 1 : 0),
    timesSeen: prev.timesSeen + 1,
    againCount: prev.againCount * decay + (input.rating === 'again' ? 1 : 0),
    hardCount: prev.hardCount * decay + (input.rating === 'hard' ? 1 : 0),
    hardStreak: input.rating === 'hard' ? prev.hardStreak + 1 : 0,
    lastRating: input.rating,
    lastReviewedAt: now.toISOString(),
    lastRatings: [...prev.lastRatings, input.rating].slice(-5),
  };
  const modeStats = { ...core.modeStats, [input.mode]: perf };
  const introducedAt = core.introducedAt[input.mode]
    ? core.introducedAt
    : { ...core.introducedAt, [input.mode]: now.toISOString() };
  const validModes = (input.validModes ?? core.validModes ?? (Object.keys(modeStats) as M[])) as readonly M[];

  const next: ModeCore<M> = {
    ...core,
    card: nextCard,
    modeStats,
    introducedAt,
    validModes,
    phase: derivedPhase({ modeStats }, validModes),
  };
  return { core: next, dueAfter: nextCard.due.toISOString(), stateAfter: Number(nextCard.state) };
}

/* --------------------------------------------------- adaptive mode selection */

/** The real-history weakness of one graded mode — the adaptive selection's
 *  core signal. Weak-rating counts, hard streaks and the last rating only.
 *  KANJI-REVIEW 2026-12-18 §۶ recalibration (the owner's graded ladder):
 *  Again raises the need MORE than Hard in EVERY state — the old weights
 *  tied a single-shot Again (2·1+2) with a single-shot Hard (1.5·1+1.5·1+1);
 *  the again weights now dominate in every configuration. */
export function modeWeakness<M extends string>(core: ModeCore<M>, mode: M): number {
  const perf = core.modeStats[mode];
  if (!perf) return 0;
  const bonus = perf.lastRating === 'again' ? 2.5 : perf.lastRating === 'hard' ? 1 : 0;
  return 2.5 * perf.againCount + 1.5 * perf.hardCount + 1.5 * perf.hardStreak + bonus;
}

function lastReviewedMs<M extends string>(core: ModeCore<M>, mode: M): number {
  const iso = core.modeStats[mode]?.lastReviewedAt;
  return iso ? Date.parse(iso) : Number.NEGATIVE_INFINITY;
}

/** The selection need of one mode — an INTERNAL priority, never a
 *  learner-facing score. It combines the real weakness, the recent trend,
 *  the mode's exposure, the recency of its last assessment, and a starvation
 *  guard so no valid mode is starved forever. */
export function modeSelectionNeed<M extends string>(core: ModeCore<M>, mode: M, now: Date = new Date()): number {
  const perf = normalizeModePerf(core.modeStats[mode]);
  let need = modeWeakness(core, mode);
  const lr = perf.lastRatings;
  if (lr.length >= 2) {
    const a = lr[lr.length - 2]!;
    const b = lr[lr.length - 1]!;
    const weak = (r: FsrsRating): boolean => r === 'again' || r === 'hard';
    if (weak(a) && weak(b))
      need += 1.5; // persistent weakness
    else if (weak(a) && !weak(b)) need -= 0.25; // improving — let it rest a little
  }
  const last = perf.lastReviewedAt ? Date.parse(perf.lastReviewedAt) : Number.NEGATIVE_INFINITY;
  const daysSince = Number.isFinite(last) ? Math.max(0, (now.getTime() - last) / 86_400_000) : Number.POSITIVE_INFINITY;
  if (Number.isFinite(daysSince)) need -= Math.max(0, 1 - daysSince / 2) * 0.25; // just-seen penalty
  need -= 0.2 * perf.timesSeen; // familiarity: do not over-test a known mode
  /* KANJI-REVIEW 2026-12-18 §۶ «Easy: کاهش بیشتر اولویت وجهی که کاربر بر آن
   * مسلط است» — the mastered relief: an Easy relief lowers the need further
   * than a Good (the graded ladder's bottom rung). */
  if (perf.lastRating === 'easy') need -= 0.5;
  if (!Number.isFinite(daysSince) || daysSince > 21) need += 0.75; // starvation guard
  return need;
}

/** Choose ONE mode for a due ADAPTIVE occasion. The rules, in order:
 *   1. a scheduled Learning/Relearning repeat may repeat the just-failed
 *      weak mode (the explicit Relearning exception);
 *   2. otherwise the highest-need mode wins;
 *   3. the just-served mode is not repeated immediately when another mode has
 *      a real weakness (anti-consecutive);
 *   4. a mode never wins three occasions in a row while another mode has any
 *      need — no permanent dominance;
 *   5. deterministic tie-breaks: canonical order, then the oldest assessment.
 *
 * `includeUnseen` (KANJI-REVIEW 2026-12-18 §۶): by default only modes with a
 * graded history are candidates. The kanji engine's coverage law ends after
 * the SECOND graded review — before every facet has been seen — so it passes
 * includeUnseen: a never-served facet stays a candidate whose need carries
 * the starvation guard (+0.75: `daysSince = ∞` in modeSelectionNeed) — no
 * facet is ever starved forever. Default false = the exact prior behavior
 * for every other engine. */
export function selectAdaptiveMode<M extends string>(
  core: ModeCore<M>,
  validModes: readonly M[],
  modeIndex: Record<M, number>,
  now: Date = new Date(),
  includeUnseen = false,
): M | null {
  const seen = validModes.filter((mode) => (core.modeStats[mode]?.timesSeen ?? 0) > 0);
  const candidates = includeUnseen ? [...validModes] : seen.length > 0 ? seen : [...validModes];
  if (candidates.length === 0) return null;

  const lastMode = candidates.reduce((best, mode) =>
    lastReviewedMs(core, mode) > lastReviewedMs(core, best) ? mode : best,
  );
  const lastPerf = core.modeStats[lastMode!];
  const lastWeak = lastPerf?.lastRating === 'again' || lastPerf?.lastRating === 'hard';
  const relearning = Number(core.card.state) === 1 || Number(core.card.state) === 3;
  if (relearning && lastWeak && lastMode) return lastMode;

  const scored = candidates
    .map((mode) => ({
      mode,
      need: modeSelectionNeed(core, mode, now),
      idx: modeIndex[mode],
      last: lastReviewedMs(core, mode),
    }))
    .sort((a, b) => b.need - a.need || a.idx - b.idx || a.last - b.last || (a.mode < b.mode ? -1 : 1));
  const top = scored[0]!;

  // (3) anti-consecutive: if the winner is the just-served mode and another
  // mode has a real weakness, give that mode the turn.
  if (top.mode === lastMode && scored.length > 1) {
    const alternative = scored.slice(1).find((s) => modeWeakness(core, s.mode) > 0);
    if (alternative) return alternative.mode;
  }
  // (4) no three-in-a-row: the two most recent modes both being the winner
  // means the winner has already repeated once — rotate to a real need.
  const recent = [...candidates]
    .sort((a, b) => lastReviewedMs(core, b) - lastReviewedMs(core, a) || modeIndex[a] - modeIndex[b])
    .slice(0, 2);
  if (recent.length === 2 && recent.every((m) => m === top.mode)) {
    const alternative = scored.slice(1).find((s) => modeWeakness(core, s.mode) > 0);
    if (alternative) return alternative.mode;
  }
  return top.mode;
}

/** Pick the single second-round coverage mode for a due occasion. The
 *  weakest / oldest-assessed incomplete mode goes first. */
function pickCoverageSecond<M extends string>(
  core: ModeCore<M>,
  modes: readonly M[],
  modeIndex: Record<M, number>,
  now: Date,
): M | null {
  return (
    [...modes].sort((a, b) => {
      const na = modeSelectionNeed(core, a, now);
      const nb = modeSelectionNeed(core, b, now);
      if (na !== nb) return nb - na;
      const la = lastReviewedMs(core, a);
      const lb = lastReviewedMs(core, b);
      if (la !== lb) return la - lb;
      return modeIndex[a] - modeIndex[b];
    })[0] ?? null
  );
}

/** THE RELEARNING EXCEPTION (mission §۳/§۴, 2026-12-14): a scheduled
 *  Learning/Relearning repeat whose most recent graded mode was weak repeats
 *  THAT mode on its minute step — before any coverage or adaptive choice.
 *  Exported (KANJI-REVIEW 2026-12-18 §۶) so the kanji engine's adaptive
 *  phase applies the identical exception without the generic coverage law. */
export function relearningRepeatMode<M extends string>(
  core: Pick<ModeCore<M>, 'card' | 'modeStats'>,
  validModes: readonly M[],
): M | null {
  const state = Number(core.card.state);
  if (state !== 1 && state !== 3) return null;
  const lastMode = validModes
    .filter((m) => core.modeStats[m]?.lastReviewedAt)
    .reduce<M | null>(
      (best, m) =>
        best === null ||
        Date.parse(core.modeStats[m]!.lastReviewedAt!) > Date.parse(core.modeStats[best]!.lastReviewedAt!)
          ? m
          : best,
      null,
    );
  const lastPerf = lastMode !== null ? core.modeStats[lastMode] : undefined;
  if (lastMode !== null && (lastPerf?.lastRating === 'again' || lastPerf?.lastRating === 'hard')) {
    return lastMode;
  }
  return null;
}

/** THE MODE SELECTOR — the single method the scheduler would serve NEXT for
 *  this item's current due occasion. Pure, deterministic (a refresh or a
 *  re-serve after a skip lands on the SAME method), never a promise. */
export function predictNextMode<M extends string>(
  core: ModeCore<M>,
  validModes: readonly M[],
  modeIndex: Record<M, number>,
  now: Date = new Date(),
): M | null {
  if (validModes.length === 0) return null;
  /* THE RELEARNING EXCEPTION FIRST (mission §۳/§۴: «Again ممکن است کارت را
   * وارد یادگیری مجدد کند») — extracted into `relearningRepeatMode` so the
   * kanji engine reuses the SAME exception in its adaptive phase without
   * inheriting the generic coverage cycle. Again re-enters the learning
   * cycle; it never creates a card or advances the selection to a
   * different method. */
  const repeat = relearningRepeatMode(core, validModes);
  if (repeat !== null) return repeat;
  const phase = derivedPhase(core, validModes);
  if (phase === 'coverage') {
    const firstRound = validModes.filter((m) => (core.modeStats[m]?.coverageShown ?? 0) === 0);
    if (firstRound.length > 0) return firstRound[0]!;
    const uncovered = validModes.filter((m) => !modeCoverageComplete(core.modeStats[m]));
    if (uncovered.length > 0) return pickCoverageSecond(core, uncovered, modeIndex, now);
  }
  return selectAdaptiveMode(core, validModes, modeIndex, now);
}

/* ------------------------------------------------------------------ the queue */

/** The session bands. `steps` = a Learning/Relearning repeat that is due now
 *  (or within the learn-ahead window — CP7); `coverage` = a coverage
 *  encounter; `adaptive` = a due item measured by the Mode Selector. */
export type ModeBand = 'steps' | 'coverage' | 'adaptive';
export type ModeQueueReason = 'coverage-first' | 'coverage-second' | 'adaptive';

/** One PRIMARY item's queue entry — the item's identity plus the ONE method
 *  its due occasion serves (chosen by the Mode Selector at build time; the
 *  method is NOT part of the queue/session identity). */
export interface ModeQueueEntry<M extends string> {
  id: string;
  mode: M;
  dueAt: string;
  isFocus: boolean;
  state: number;
  /** CP7: the entry entered through the learn-ahead window (a Learning/
   *  Relearning card whose step is still in the future — served early when
   *  the runnable deck drains, Anki's law). */
  early?: boolean;
  /** The item's ONE underlying FSRS Card. */
  schedule: Card;
  band: ModeBand;
  rank: number;
  weakness: number;
  reason: ModeQueueReason;
}

const MODE_BAND_ORDER: Record<ModeBand, number> = { steps: 0, coverage: 1, adaptive: 2 };

/** The scheduler's TOTAL order over queue entries — [band, rank]. Exported so
 *  the pinned-session reconcile and the unified Review All merge the SAME
 *  priority. */
export function modeBandPriority(e: { band?: ModeBand; rank?: number }): number[] {
  return [e.band !== undefined ? MODE_BAND_ORDER[e.band] : 9, e.rank ?? Number.MAX_SAFE_INTEGER];
}

/** Optional per-engine overrides for `buildModeQueue` — additive, all
 * defaulting to the generic behavior (KANJI-REVIEW 2026-12-18 §۶). An engine
 * whose coverage law differs from the generic per-mode cycle (the kanji
 * engine: the first TWO graded reviews rotate facets, adaptive from the
 * third) injects its own `predictMode`/`phaseOf`; every other engine keeps
 * the shipped behavior byte-for-byte. */
export interface ModeQueueOverrides<M extends string> {
  /** The single method this due occasion serves (default: predictNextMode). */
  predictMode?: (core: ModeCore<M>, validModes: readonly M[], modeIndex: Record<M, number>, now: Date) => M | null;
  /** The item's phase (default: derivedPhase). */
  phaseOf?: (core: ModeCore<M>, validModes: readonly M[]) => 'coverage' | 'adaptive';
  /** True when this occasion is a FIRST coverage round (default: coverageShown === 0). */
  firstRoundOf?: (core: ModeCore<M>, mode: M) => boolean;
}

/**
 * THE word-level due queue — ONE ENTRY PER PRIMARY ITEM.
 *
 * For every item: the FSRS due gate decides whether it is served at all (a New
 * card is due immediately, so its first coverage turn happens right away);
 * the Mode Selector picks the single method for this occasion (the next
 * uncovered mode during coverage, the weakness-ordered mode afterwards). A
 * Learning/Relearning item due now carries the `steps` band — its repeat may
 * repeat the just-failed weak mode (the Relearning exception).
 *
 * Ordering: due instant → band → canonical mode position → item id. There are
 * never two entries for one item in one build, so the same-item spreading of
 * the old multi-turn queues is structurally impossible.
 */
export function buildModeQueue<M extends string>(
  items: ReadonlyArray<{ id: string; core: ModeCore<M> }>,
  modes: readonly M[],
  modeIndex: Record<M, number>,
  now: Date,
  overrides: ModeQueueOverrides<M> = {},
): Array<ModeQueueEntry<M>> {
  const predict = overrides.predictMode ?? predictNextMode;
  const phaseOf = overrides.phaseOf ?? derivedPhase;
  const firstRoundOf = overrides.firstRoundOf ?? ((core, mode) => (core.modeStats[mode]?.coverageShown ?? 0) === 0);
  const entries: Array<ModeQueueEntry<M> & { dueMs: number; modeIdx: number }> = [];
  for (const { id, core } of items) {
    const valid = core.validModes ?? modes;
    if (valid.length === 0) continue;
    const dueMs = core.card.due.getTime();
    /* CP7 — the learning-loop band: state 1/3 cards whose step is due within
     * the learn-ahead window stay in the session (Anki's law — the runnable
     * deck drains, the learning card is served early). Everything else stays
     * strictly due: FSRS owns WHEN. */
    const state0 = Number(core.card.state);
    const learning0 = state0 === 1 || state0 === 3;
    if (dueMs > now.getTime() && !(learning0 && dueMs <= now.getTime() + LEARN_AHEAD_LIMIT_MS)) continue;
    const mode = predict(core, valid, modeIndex, now);
    if (!mode) continue;
    const state = Number(core.card.state);
    const learning = state === 1 || state === 3;
    const phase = phaseOf(core, valid);
    const firstRound = firstRoundOf(core, mode);
    const reason: ModeQueueReason =
      phase === 'coverage' ? (firstRound ? 'coverage-first' : 'coverage-second') : 'adaptive';
    entries.push({
      id,
      mode,
      dueAt: core.card.due.toISOString(),
      isFocus: modeWeakness(core, mode) > 0,
      state,
      schedule: core.card,
      band: learning ? 'steps' : phase,
      /* CP7: the learning-band member entered through the learn-ahead window
       * (its step is still in the future) — the runner can show the honest
       * early/waiting state. */
      early: dueMs > now.getTime(),
      rank: 0,
      weakness: modeWeakness(core, mode),
      reason,
      dueMs,
      modeIdx: modeIndex[mode],
    });
  }
  entries.sort(
    (a, b) =>
      a.dueMs - b.dueMs ||
      MODE_BAND_ORDER[a.band] - MODE_BAND_ORDER[b.band] ||
      a.modeIdx - b.modeIdx ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
  );
  return entries.map(({ dueMs: _dueMs, modeIdx: _modeIdx, ...rest }) => {
    void _dueMs;
    void _modeIdx;
    return rest;
  });
}
