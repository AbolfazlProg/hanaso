/**
 * HANASO — app schema (Drizzle) — TASK-SLICE-01 / Issue #40.
 *
 * Source of truth:
 * - dialogue-content-schema.md §۳ (app tables: dialogue_mastery_attempts new,
 *   lesson_progress extended — the separate `unit_progress` table is explicitly NOT built)
 * - database-architecture.md §۴ (lesson_progress base: composite PK (user_id, lesson_id),
 *   current_step, updated_at — «گام درس جاری» for resume)
 *
 * Rules (KB §۱): schema `app` holds USER data — never rewritten from content publishes;
 * attempts are pinned to `revision_id` so republishing a lesson does not invalidate old
 * results. PKs are uuidv7(), timestamps are timestamptz.
 *
 * Slice-scope honesty notes (see docs/research/SLICE-01-REPORT.md):
 * - `user_id` is a LOGICAL ref to the better-auth `app."user"` table (single-named) — the
 *   auth tables land with M1, so no FK here yet.
 * - `revision_id` is a LOGICAL ref to `content.content_revisions` (not in this slice).
 * - `mastery_attempt_id` is a LOGICAL ref per KB §۳ (append-only attempts; logical on purpose).
 * - The runtime of this slice keys unit progress by `dialogueId` (in-memory DEV-ONLY
 *   repository); `lesson_progress` follows the KB's canonical (user_id, lesson_id) PK and
 *   carries `dialogue_id` as the anchor column for dialogue-keyed lookups.
 */
import { sql } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgSchema,
  primaryKey,
  real,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { dialogues, lessons, units } from './content';
import type { VocabFacetPerf } from '../../src/modules/vocab-srs/scheduler';

/** Schema `app` — user data; never rewritten from content publishes. */
export const app = pgSchema('app');

/** Per-measure fractions { M1..M5: 0..1 | null } — null = not assessed in this attempt. */
export type MasteryScoresJson = Record<'M1' | 'M2' | 'M3' | 'M4' | 'M5', number | null>;

/** Diagnosis tuples per KB dialogue-mastery-model §۳: [(line_id, objective, severity)]. */
export type WeakPointsJson = { lineId: string; objective: string; severity: 'low' | 'medium' | 'high' }[];

/* ------------------------------------------------------- dialogue_mastery_attempts (§۳ new) */
export const dialogueMasteryAttempts = app.table(
  'dialogue_mastery_attempts',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    /** Logical ref → app."user" (better-auth) — FK lands with the auth tables (M1). */
    userId: text('user_id').notNull(),
    /** Cross-schema FK per KB ERD: attempts assess a content dialogue. */
    dialogueId: uuid('dialogue_id')
      .notNull()
      .references(() => dialogues.id),
    /** Logical ref → content.content_revisions — pins the assessed content version. */
    revisionId: uuid('revision_id'),
    /** 1-based attempt number per (user, dialogue). */
    attemptNo: integer('attempt_no').notNull(),
    /** Weighted measure scores (dialogue-mastery-model §۱ M1..M5). */
    scores: jsonb('scores').$type<MasteryScoresJson>().notNull(),
    /** [(line_id, objective, severity)] — the remediation loop's input (G8). */
    weakPoints: jsonb('weak_points')
      .$type<WeakPointsJson>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    /** 'passed' | 'remediate' | 'incomplete'. */
    outcome: text('outcome').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('dialogue_mastery_attempts_user_dialogue_no_key').on(t.userId, t.dialogueId, t.attemptNo),
    index('dialogue_mastery_attempts_dialogue_idx').on(t.dialogueId),
  ],
);

/* ------------------------------------------------------- station_progress (TASK-LEARNING-01) */
/**
 * Station-level state per user (island architecture §۹): the walk record of one
 * lesson≡station node. Station states are LOCKED/AVAILABLE (derived — never stored),
 * then in_progress → completed | needs_retry (+ skipped via Test-Out, equivalent to
 * completed for prerequisite checks — O5-2). `completed` is a WALK fact, never a
 * comprehension claim (understood lives on chapter_progress — DD-048).
 */
export const stationProgress = app.table(
  'station_progress',
  {
    /** Logical ref → app."user" (better-auth) — FK lands with the auth tables (M1). */
    userId: text('user_id').notNull(),
    /** FK → content.lessons (the station row). */
    stationId: uuid('station_id')
      .notNull()
      .references(() => lessons.id),
    /** 'in_progress' | 'completed' | 'needs_retry' | 'skipped'. */
    status: text('status').notNull().default('in_progress'),
    /** Best exercise score 0..1 at this station (null for viewed/task stations). */
    bestScore: real('best_score'),
    /** Total exercise attempts at this station. */
    attemptCount: integer('attempt_count').notNull().default(0),
    /** Resume anchor: last teaching-block id the user reached. */
    currentBlock: text('current_block'),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    /**
     * TASK-HANASO-17 (§۸ — resume expiration): time of the last MEANINGFUL
     * activity (block advanced / exercise answered / station completed /
     * writing practice / FIRST entry). NOT bumped by a plain re-enter of an
     * in-progress station — entering the page must not extend the 7-day resume
     * deadline. `updated_at` stays the plain row-write clock.
     */
    lastActivityAt: timestamp('last_activity_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.stationId] }), index('station_progress_user_idx').on(t.userId)],
);

/* ------------------------------------------------------- chapter_progress (TASK-LEARNING-01) */
/**
 * Chapter (unit) A→D aggregate per user (island architecture §۹):
 * started → stations_complete → mastery_attempted → understood | remediate.
 * `understood` is ONLY set from a passed mastery attempt (DD-048) — the gate the
 * island map's 「فهمیدم」 seal displays. Remediation loops are capped (max 3 per
 * session, then "rest + FSRS tomorrow" — station-design §۸).
 */
export const chapterProgress = app.table(
  'chapter_progress',
  {
    /** Logical ref → app."user" (better-auth) — FK lands with the auth tables (M1). */
    userId: text('user_id').notNull(),
    /** FK → content.units (the chapter row). */
    unitId: uuid('unit_id')
      .notNull()
      .references(() => units.id),
    /** 'started' | 'stations_complete' | 'mastery_attempted' | 'understood' | 'remediate'. */
    status: text('status').notNull().default('started'),
    /** Best weighted gate score 0..1 across attempts (display: qualitative only — AC-947). */
    bestWeighted: real('best_weighted'),
    /** Best per-measure fractions { M1..M5: 0..1 | null }. */
    bestMeasures: jsonb('best_measures'),
    /** Logical ref → app.dialogue_mastery_attempts (the passing attempt, when understood). */
    masteryAttemptId: uuid('mastery_attempt_id'),
    /** Remediation loop counter within the current session (reset on pass / new session). */
    remediationCount: integer('remediation_count').notNull().default(0),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.unitId] }), index('chapter_progress_user_idx').on(t.userId)],
);

/* ------------------------------------------------------- lesson_progress (§۳ extension — PoC unit record) */
/**
 * The A→D cycle record for a dialogue-anchored unit (PoC flow keyed by its anchor
 * lesson). `status='understood'` is ONLY set from a stage-D mastery attempt with
 * outcome='passed' (DD-048: understood, never "completed"). The chapter flow
 * (TASK-LEARNING-01) writes chapter_progress instead; this table stays untouched.
 */
export const lessonProgress = app.table(
  'lesson_progress',
  {
    /** Logical ref → app."user" (better-auth) — FK lands with the auth tables (M1). */
    userId: text('user_id').notNull(),
    /** Cross-schema FK per KB §۴-۱ (composite PK with user_id — resume «گام درس جاری»). */
    lessonId: uuid('lesson_id')
      .notNull()
      .references(() => lessons.id),
    /** Unit anchor for dialogue-keyed lookups (null for non-dialogue support lessons). */
    dialogueId: uuid('dialogue_id').references(() => dialogues.id),
    currentStep: text('current_step'),
    /** 'A_selfcheck' | 'B_lesson' | 'C_practice' | 'D_mastery' (KB dialogue-based-learning §۲). */
    unitStage: text('unit_stage').notNull().default('A_selfcheck'),
    /** 'active' | 'understood' — understood ONLY from a passed stage-D attempt (DD-048). */
    status: text('status').notNull().default('active'),
    /** Logical ref → app.dialogue_mastery_attempts (the passing attempt, when understood). */
    masteryAttemptId: uuid('mastery_attempt_id'),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.lessonId] }),
    index('lesson_progress_user_dialogue_idx').on(t.userId, t.dialogueId),
  ],
);

/* ------------------------------------------------------- practice_sessions (TASK-HANASO-22) */
/**
 * Append-only log of completed independent-practice sessions (Learn↔Practice
 * separation: practice records EVIDENCE, never gates, never FSRS mutations).
 * One row per completed session; partial sessions are only logged when at
 * least one item was answered (the honest exit).
 */
export const practiceSessions = app.table(
  'practice_sessions',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    /** Logical ref → app."user" (same learner identity as the walk tables). */
    userId: text('user_id').notNull(),
    /** 'kana' today (registry-scope; future skills extend, never rename). */
    skill: text('skill').notNull(),
    /** 'focused' (one station's glyphs) | 'mixed' (taught scope, weak-weighted). */
    kind: text('kind').notNull(),
    /** Station slug (focused) or chapter scope key (mixed). */
    scopeKey: text('scope_key').notNull(),
    /** [{itemId, objectId, dimension, firstTryCorrect, attempts, ms}] — honest evidence. */
    itemResults: jsonb('item_results')
      .notNull()
      .default(sql`'[]'::jsonb`),
    startedAt: timestamp('started_at', { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (t) => [index('practice_sessions_user_idx').on(t.userId, t.startedAt)],
);

/* -------------------------------------------------- learning_object_states (TASK-HANASO-22) */
/**
 * Per-user Learning Object practice state (PRACTICE_DESIGN_DECISIONS §4):
 * introduced → practiced → eligible_for_review. HONESTY: no review dates and
 * no `reviewed`/mastery states — the future FSRS engine (M2) consumes
 * eligible_for_review; it is never displayed as a scheduled review.
 */
export const learningObjectStates = app.table(
  'learning_object_states',
  {
    userId: text('user_id').notNull(),
    /** Stable content id — the SAME id the FSRS inventory uses (kn-rec-hira-a, word-あう…). */
    objectId: text('object_id').notNull(),
    skill: text('skill').notNull(),
    /** 'introduced' | 'practiced' | 'eligible_for_review' (evidence-backed only). */
    state: text('state').notNull(),
    /** { K2: {seen, firstTryCorrect}, … } — per-dimension honest counts. */
    dimensionStats: jsonb('dimension_stats')
      .notNull()
      .default(sql`'{}'::jsonb`),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.objectId] }), index('learning_object_states_user_idx').on(t.userId)],
);

/* --------------------------------------------------------- fsrs_cards (M2 / OTD-001) */
/**
 * Per-user FSRS card state (fsrs-architecture §۱): ONE row per (user, item) —
 * the ts-fsrs `Card` lives as jsonb, with `due`/`state` lifted into indexed
 * columns for the queue scan. `item_id` is the STABLE content id the inventory
 * ships (`w-watashi`, `gr-desu-identity`, `kn-rec-hira-a`) — never order-based.
 * Enrollment is station-completion-driven (DD-095 §۲, wave 1) via ON CONFLICT
 * DO NOTHING — re-completing a station never resets a card's schedule.
 */
export const fsrsCards = app.table(
  'fsrs_cards',
  {
    userId: text('user_id').notNull(),
    /** Stable content id — same id space as fsrsItems / learning_object_states. */
    itemId: text('item_id').notNull(),
    /** 'w' | 's' | 'w-p' | 's-line' | 'gr' | 'chrk' | 'kn' (inventory enum). */
    kind: text('kind').notNull(),
    /** 1 = recognition (station end), 2 = productive direction (declared data). */
    wave: integer('wave').notNull().default(1),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** First-encounter dialogue line (fsrs contract §۴ — context review). */
    contextLineId: text('context_line_id'),
    /** ts-fsrs v6 Card (due, stability, difficulty, reps, lapses, state, last_review). */
    card: jsonb('card').$type<import('ts-fsrs').Card>().notNull(),
    /** Lifted from card.due — the queue scan column (indexed, absolute UTC). */
    due: timestamp('due', { withTimezone: true }).notNull(),
    /** Lifted ts-fsrs state: 0=New 1=Learning 2=Review 3=Relearning. */
    cardState: integer('card_state').notNull().default(0),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.itemId] }), index('fsrs_cards_due_idx').on(t.userId, t.due)],
);

/* --------------------------------------------------------- fsrs_revlogs (M2 / OTD-001) */
/**
 * Append-only FSRS review log (fsrs-architecture §۲ — the honest evidence, the
 * replay source and the analytics base for review behavior). `client_review_id`
 * (uuidv7 from the client) is UNIQUE across the table: a retried submit is an
 * ON CONFLICT DO NOTHING — the review is NEVER applied twice (mission rule:
 * جلوگیری از ثبت تکراری). Ratings map AC-945: again/hard/good/easy.
 */
export const fsrsRevlogs = app.table(
  'fsrs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    itemId: text('item_id').notNull(),
    /** Client-generated uuidv7 — the idempotency key (contract: clientReviewId). */
    clientReviewId: uuid('client_review_id').notNull(),
    /** 'again' | 'hard' | 'good' | 'easy' (AC-945 mapping). */
    rating: text('rating').notNull(),
    /** ts-fsrs numeric grade 1..4 (again=1 … easy=4). */
    grade: integer('grade').notNull(),
    /** Card state before / after the review (jsonb ts-fsrs Card). */
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    /** Lifted from the post-review card — the next time this card is due. */
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    /** Server clock of the accept (the schedule math uses the client ts-fsrs now). */
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('fsrs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('fsrs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('fsrs_revlogs_item_idx').on(t.userId, t.itemId),
  ],
);

/* ----------------------------------------------------- learning_events (owner-pass 2026-11-19) */
/**
 * DURABLE learning-behavior event log (the owner's monitoring mandate: «نظارت
 * خیلی شدید بر روند دانش‌آموز» — where learners stall, how they practice).
 * Append-only; written BOTH by server-side emitters (critical events — grading,
 * gates, review results) and the client batch endpoint (behavioral signals),
 * always stamped with the caller's learner id. `quarantined` marks names outside
 * the frozen registry (ADR-016: unknown ⇒ quarantine, never dropped silently) so
 * the future admin panel can audit the taxonomy drift. Retention is swept daily
 * by the worker (HANASO_EVENTS_RETENTION_DAYS, default 180 — OQ-020/021 policy).
 * PRIVACY: no free text / PII — zod-bounded props only; analytics consumers must
 * aggregate with k≥10 before exposing counts (API-AND-EVENTS.md).
 */
export const learningEvents = app.table(
  'learning_events',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    /** object_action snake_case — frozen registry names; unknown names quarantine. */
    name: text('name').notNull(),
    /** Flat, bounded props (≤16 keys / ≤4KB) — the event contract payload. */
    props: jsonb('props')
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** 'server' (trust-boundary emitters) | 'client' (behavioral signals via POST /api/events). */
    source: text('source').notNull().default('client'),
    /** true = name outside the registry (kept, flagged — never silently dropped). */
    quarantined: boolean('quarantined').notNull().default(false),
    /** Client clock when provided (batch events carry their local timestamp); server stamp otherwise. */
    occurredAt: timestamp('occurred_at', { withTimezone: true }).notNull().defaultNow(),
    receivedAt: timestamp('received_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('learning_events_user_idx').on(t.userId, t.occurredAt),
    index('learning_events_name_idx').on(t.name, t.receivedAt),
    index('learning_events_received_idx').on(t.receivedAt),
  ],
);

/* -------------------------------------------------- kana_srs_cards (KANA-SRS 2026-12-05) */
/**
 * The NEW kana review system (mission «بازسازی سیستم مرور HANASO — فقط Kana»,
 * word-level redesign 2026-12-11): ONE logical card per character with ONE
 * ts-fsrs Card. The four review dimensions (recognition / listening / writing /
 * speaking) are ASSESSMENT MODES of that single card — never independent
 * schedules. The word-level law from the vocab engine is now shared: FSRS
 * decides WHEN the kana is reviewed; the Mode Selector decides WHICH method
 * measures it. `dimension_stats` carries each mode's real history for the
 * adaptive selector. The old `dimensions` map is retained read-only for the
 * migration/rollback window; new code never reads it as a schedule source.
 */
export const kanaSrsCards = app.table(
  'kana_srs_cards',
  {
    userId: text('user_id').notNull(),
    /** KanaItem.kanaId — the stable content id ('hira-a', 'kata-ka', …). */
    kanaId: text('kana_id').notNull(),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** THE word-level ts-fsrs Card — the single schedule/due date. */
    card: jsonb('card').$type<import('ts-fsrs').Card>(),
    /** DEPRECATED (pre-word-level per-dimension schedules) — audit/rollback
     *  only; new writes leave it `{}`. */
    dimensions: jsonb('dimensions')
      .$type<Partial<Record<'recognition' | 'listening' | 'writing' | 'speaking', import('ts-fsrs').Card>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** The exact pre-migration per-dimension map, archived by the migration. */
    legacyDimensions:
      jsonb('legacy_dimensions').$type<
        Partial<Record<'recognition' | 'listening' | 'writing' | 'speaking', import('ts-fsrs').Card>>
      >(),
    /** First-served instant per mode (ISO strings — coverage observability). */
    introducedAt: jsonb('introduced_at')
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** DEPRECATED focus lock (pre-word-level). Kept nullable for rollback. */
    focusDimension: text('focus_dimension'),
    /** DEPRECATED focus streak. Kept for rollback. */
    focusStreak: integer('focus_streak').notNull().default(0),
    /** Per-mode performance bookkeeping — coverage progress + real weak-rating
     *  counts (decayed on write) for the Adaptive Mode Selector. */
    dimensionStats: jsonb('dimension_stats')
      .$type<Partial<Record<string, import('../../src/modules/kana-srs/scheduler').KanaDimensionPerf>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** 'coverage' until every valid mode is coverage-complete, then 'adaptive'. */
    phase: text('phase').notNull().default('coverage'),
    /** Legacy fsrs_cards kn-rec row carried over at this instant (audit). */
    kanaMigratedAt: timestamp('kana_migrated_at', { withTimezone: true }),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.kanaId] })],
);

/* ------------------------------------------------- kana_srs_revlogs (KANA-SRS 2026-12-05) */
/**
 * Append-only kana-SRS review log — one row per graded retrieval (dimension
 * included). `client_review_id` is UNIQUE: a retried submit replays as a
 * duplicate and never applies the grade twice (same contract as fsrs_revlogs).
 */
export const kanaSrsRevlogs = app.table(
  'kana_srs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    kanaId: text('kana_id').notNull(),
    /** The dimension this retrieval exercised (recognition/listening/writing/speaking). */
    dimension: text('dimension').notNull(),
    clientReviewId: uuid('client_review_id').notNull(),
    rating: text('rating').notNull(),
    grade: integer('grade').notNull(),
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    /** Speaking only: the learner chose to record + self-rate (no auto judging). */
    recorded: boolean('recorded').notNull().default(false),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('kana_srs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('kana_srs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('kana_srs_revlogs_kana_idx').on(t.userId, t.kanaId),
  ],
);

/* ---------------------------------------------- kana_srs_sessions (KANA-REVIEW-V6 §7 2026-12-06) */
/**
 * The SERVER-SIDE review session — «refresh must behave like pausing the
 * review» (owner V6 §7). One row per user holds the pinned queue snapshot
 * (ordered entries) plus the active-card pointer and the reveal flag, so a
 * page reload / logout / reconnect resumes the EXACT same card at the exact
 * same face. The pointer only moves on an explicit rating (submit → advance);
 * a duplicate submit (same clientReviewId) advances nothing.
 */
/* --------------------------------------------------- fsrs_profiles (KANA-REVIEW-V9 2026-12-06) */
/**
 * Per-user FSRS personalization (mission §2: «تنظیم Desired Retention و
 * پارامترهای شخصی Scheduler»). DEFAULTS ONLY until the learner runs the
 * 20-day optimization gate — the live engine keeps the default parameters
 * unless a verified profile row exists with its own 21 weights.
 * Columns: reviewCount/dayCount are the OPTIMIZER'S OWN bookkeeping (the
 * sufficiency gate reads them cheaply); optimizedAt guards re-runs.
 */
export const fsrsProfiles = app.table(
  'fsrs_profiles',
  {
    userId: text('user_id').primaryKey(),
    /** Desired retention 0.80..0.98 (mission §2) — engine request_retention. */
    desiredRetention: numeric('desired_retention').notNull().default('0.9'),
    /** The optimized 21 weights (fsrs v6 w[]) — null = defaults in use. */
    w: jsonb('w').$type<number[]>(),
    /** The sufficiency bookkeeping (>= 400 reviews across >= 10 days). */
    reviewCount: integer('review_count').notNull().default(0),
    dayCount: integer('day_count').notNull().default(0),
    optimizedAt: timestamp('optimized_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('fsrs_profiles_updated_idx').on(t.updatedAt)],
);

/* ---------------------------------------------- vocab_srs_cards (VOCAB-SRS 2026-12-07) */
/**
 * The vocabulary review system (owner mission 2026-12-11 «Word-Level SRS با
 * Coverage و Adaptive Mode Selection»): ONE logical card per word with ONE
 * ts-fsrs Card — the word's single FSRS schedule and single due date. The six
 * review methods (recognition / listening / active-recall / contextual /
 * writing / speaking) are ASSESSMENT MODES of that card, never independent
 * schedules; their real performance history lives in `facet_stats` and feeds
 * the Adaptive Mode Selector.
 *
 * `facets` (the pre-word-level per-facet schedules) is retained as a read-only
 * audit column for the migration/rollback window; new code never reads it as a
 * schedule source. `legacy_facets` archives the exact pre-migration map.
 */
export const vocabSrsCards = app.table(
  'vocab_srs_cards',
  {
    userId: text('user_id').notNull(),
    /** VocabItem.id — the stable content id ('voc-watashi', …). */
    wordId: text('word_id').notNull(),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** THE word-level ts-fsrs Card — the single schedule/due date. */
    card: jsonb('card').$type<import('ts-fsrs').Card>(),
    /** DEPRECATED (pre-word-level per-facet schedules) — audit/rollback only.
     *  New writes leave it `{}`; the word-level migration archives the exact
     *  map into `legacy_facets` before deriving the single card. */
    facets: jsonb('facets')
      .$type<
        Partial<
          Record<
            'recognition' | 'listening' | 'active-recall' | 'contextual' | 'writing' | 'speaking',
            import('ts-fsrs').Card
          >
        >
      >()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** The exact pre-migration per-facet map, archived by the word-level
     *  migration (null on fresh rows). Never used for scheduling. */
    legacyFacets:
      jsonb('legacy_facets').$type<
        Partial<
          Record<
            'recognition' | 'listening' | 'active-recall' | 'contextual' | 'writing' | 'speaking',
            import('ts-fsrs').Card
          >
        >
      >(),
    /** First-served instant per mode (ISO strings — coverage observability). */
    introducedAt: jsonb('introduced_at')
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** DEPRECATED focus lock (pre-word-level). Kept nullable for rollback. */
    focusFacet: text('focus_facet'),
    /** DEPRECATED focus streak. Kept for rollback. */
    focusStreak: integer('focus_streak').notNull().default(0),
    /** Per-mode performance bookkeeping — coverage progress + real weak-rating
     *  counts (decayed on write) for the Adaptive Mode Selector. Pure
     *  derived-from-reviews data; never a synthetic mastery score. */
    facetStats: jsonb('facet_stats')
      .$type<Partial<Record<string, VocabFacetPerf>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** The card's life-cycle phase ('coverage' until every valid mode is
     *  coverage-complete, then 'adaptive'). Denormalized observability copy —
     *  the queue derives the phase from the mode data itself. */
    phase: text('phase').notNull().default('coverage'),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordId] })],
);

/* --------------------------------------------- vocab_srs_revlogs (VOCAB-SRS) */
/** Append-only vocab review log — one row per graded retrieval. The UNIQUE
 *  client_review_id makes a retried submit replay as a duplicate (same
 *  contract as kana_srs_revlogs). The writing facet carries its structured
 *  per-character attempt summary here (raw strokes never leave the browser). */
export const vocabSrsRevlogs = app.table(
  'vocab_srs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    wordId: text('word_id').notNull(),
    facet: text('facet').notNull(),
    clientReviewId: uuid('client_review_id').notNull(),
    rating: text('rating').notNull(),
    grade: integer('grade').notNull(),
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    /** Writing facet only: per-character structured summary (mission §2). */
    writingAttempt: jsonb('writing_attempt'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('vocab_srs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('vocab_srs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('vocab_srs_revlogs_word_idx').on(t.userId, t.wordId),
  ],
);

/* ------------------------------------------- kanji_srs_cards (KANJI-SRS) */
/** The kanji's ONE review item (owner mission 2026-12-14 «یک کارت اصلی، یک
 *  FSRS»): ONE row per (learner, kanji) carrying the single ts-fsrs Card and
 *  the per-mode performance bookkeeping (recognition / writing — the old
 *  legacy kj-rec/kj-wri two-schedule pair retired onto this one card). */
export const kanjiSrsCards = app.table(
  'kanji_srs_cards',
  {
    userId: text('user_id').notNull(),
    /** KanjiReferenceEntry.kanjiId — the stable content id ('kj-65e5', …). */
    kanjiId: text('kanji_id').notNull(),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** THE single ts-fsrs Card — the one schedule and the one due date. */
    card: jsonb('card').$type<import('ts-fsrs').Card>(),
    /** First-served instant per mode (ISO strings — coverage observability). */
    introducedAt: jsonb('introduced_at')
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** Per-mode performance bookkeeping — the same ModePerf contract as the
     *  vocab/kana engines (coverage progress + real weak-rating counts). */
    modeStats: jsonb('mode_stats')
      .$type<Partial<Record<string, import('../../src/modules/review/mode-engine').ModePerf>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** 'coverage' until every valid mode is coverage-complete, then 'adaptive'. */
    phase: text('phase').notNull().default('coverage'),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.kanjiId] })],
);

/* ------------------------------------------ kanji_srs_revlogs (KANJI-SRS) */
/** Append-only kanji review log — one row per graded retrieval, idempotent
 *  on the UNIQUE client_review_id (the kana/vocab revlog contract verbatim). */
export const kanjiSrsRevlogs = app.table(
  'kanji_srs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    kanjiId: text('kanji_id').notNull(),
    /** The assessed method of the single card: 'recognition' | 'writing'. */
    mode: text('mode').notNull(),
    clientReviewId: uuid('client_review_id').notNull(),
    rating: text('rating').notNull(),
    grade: integer('grade').notNull(),
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('kanji_srs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('kanji_srs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('kanji_srs_revlogs_kanji_idx').on(t.userId, t.kanjiId),
  ],
);

/* ----------------------------------------- grammar_srs_cards (GRAMMAR-SRS) */
/** The grammar's ONE review item (GRAMMAR-REVIEW mission 2026-12-16: one
 *  grammar, one FSRS, three faces): ONE row per (learner, grammar) carrying
 *  the single ts-fsrs Card and the per-face performance bookkeeping (recall /
 *  translation / fill-blank — the faces are sub-information of the card,
 *  never independent schedules). The legacy single-method `gr` row migrates
 *  onto this one card (progress carried) and retires. */
export const grammarSrsCards = app.table(
  'grammar_srs_cards',
  {
    userId: text('user_id').notNull(),
    /** GrammarCluster.id — the stable content id ('gr-desu-identity', …). */
    grammarId: text('grammar_id').notNull(),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** THE single ts-fsrs Card — the one schedule and the one due date. */
    card: jsonb('card').$type<import('ts-fsrs').Card>(),
    /** First-served instant per face (ISO strings — coverage observability). */
    introducedAt: jsonb('introduced_at')
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** Per-face performance bookkeeping — the same ModePerf contract as the
     *  vocab/kana/kanji engines (coverage progress + real weak-rating counts). */
    modeStats: jsonb('mode_stats')
      .$type<Partial<Record<string, import('../../src/modules/review/mode-engine').ModePerf>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** 'coverage' until every valid face is coverage-complete, then 'adaptive'. */
    phase: text('phase').notNull().default('coverage'),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.grammarId] })],
);

/* ---------------------------------------- grammar_srs_revlogs (GRAMMAR-SRS) */
/** Append-only grammar review log — one row per graded retrieval, idempotent
 *  on the UNIQUE client_review_id (the kana/vocab/kanji revlog contract). */
export const grammarSrsRevlogs = app.table(
  'grammar_srs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    grammarId: text('grammar_id').notNull(),
    /** The assessed face of the single card: 'recall' | 'translation' | 'fill-blank'. */
    mode: text('mode').notNull(),
    clientReviewId: uuid('client_review_id').notNull(),
    rating: text('rating').notNull(),
    grade: integer('grade').notNull(),
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('grammar_srs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('grammar_srs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('grammar_srs_revlogs_grammar_idx').on(t.userId, t.grammarId),
  ],
);

/* ----------------------------------------- idiom_srs_cards (IDIOM-SRS) */
/** The idiom's ONE review item (IDIOM-REVIEW mission 2026-12-19: one idiom,
 *  ONE Review Item, TWO faces, one FSRS): ONE row per (learner, idiom) carrying
 *  the single ts-fsrs Card and the per-face performance bookkeeping
 *  (ja-meaning / meaning-ja — the faces are sub-information of the card, never
 *  independent schedules). */
export const idiomSrsCards = app.table(
  'idiom_srs_cards',
  {
    userId: text('user_id').notNull(),
    /** IdiomItem.id — the stable content id ('idi-neko-no-te', …). */
    idiomId: text('idiom_id').notNull(),
    /** The station whose completion enrolled this card (traceability). */
    enrolledStation: text('enrolled_station'),
    /** THE single ts-fsrs Card — the one schedule and the one due date. */
    card: jsonb('card').$type<import('ts-fsrs').Card>(),
    /** First-served instant per face (ISO strings — coverage observability). */
    introducedAt: jsonb('introduced_at')
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** Per-face performance bookkeeping — the same ModePerf contract as the
     *  vocab/kana/kanji/grammar engines. */
    modeStats: jsonb('mode_stats')
      .$type<Partial<Record<string, import('../../src/modules/review/mode-engine').ModePerf>>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    /** 'coverage' until every valid face is coverage-complete, then 'adaptive'. */
    phase: text('phase').notNull().default('coverage'),
    enrolledAt: timestamp('enrolled_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    lastReviewAt: timestamp('last_review_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.idiomId] })],
);

/* ---------------------------------------- idiom_srs_revlogs (IDIOM-SRS) */
/** Append-only idiom review log — one row per graded retrieval, idempotent on
 *  the UNIQUE client_review_id (the kana/vocab/kanji/grammar revlog contract). */
export const idiomSrsRevlogs = app.table(
  'idiom_srs_revlogs',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    idiomId: text('idiom_id').notNull(),
    /** The assessed face of the single card: 'ja-meaning' | 'meaning-ja'. */
    mode: text('mode').notNull(),
    clientReviewId: uuid('client_review_id').notNull(),
    rating: text('rating').notNull(),
    grade: integer('grade').notNull(),
    cardBefore: jsonb('card_before').notNull(),
    cardAfter: jsonb('card_after').notNull(),
    dueAfter: timestamp('due_after', { withTimezone: true }).notNull(),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('idiom_srs_revlogs_client_review_id_key').on(t.clientReviewId),
    index('idiom_srs_revlogs_user_idx').on(t.userId, t.reviewedAt),
    index('idiom_srs_revlogs_idiom_idx').on(t.userId, t.idiomId),
  ],
);

/* ---------------------------------------- vocab_srs_sessions (VOCAB-SRS §7) */
/** The server-pinned vocab review session — the kana_srs_sessions contract
 *  verbatim (refresh resumes the same card on the same face; the pointer
 *  only moves on an applied rating; skip advances without grading). */
export const vocabSrsSessions = app.table(
  'vocab_srs_sessions',
  {
    userId: text('user_id').primaryKey(),
    queue: jsonb('queue')
      .$type<Array<{ wordId: string; facet: string }>>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    position: integer('position').notNull().default(0),
    revealed: boolean('revealed').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('vocab_srs_sessions_updated_idx').on(t.updatedAt)],
);

/* --------------------------------------- vocab_writing_prefs (VOCAB-SRS §2) */
/** The writing-facet opt-in (mission §2: «کاربر بتواند این Facet را فعال یا
 *  غیرفعال کند» — skip/disable is never a grade, never a penalty). Absent
 *  row = enabled (the course default). REVIEW-UNIFY 0013: the SPEAKING facet
 *  rides the same prefs row (additive column — no destructive change).
 *  WRITING-UX 0014: the KANJI-DISPLAY choice rides it too (display-only —
 *  OFF shows the recognition/speaking fronts on the word's safe kana form;
 *  an untaught kanji can never display either way). */
export const vocabWritingPrefs = app.table(
  'vocab_writing_prefs',
  {
    userId: text('user_id').primaryKey(),
    enabled: boolean('enabled').notNull().default(true),
    speakingEnabled: boolean('speaking_enabled').notNull().default(true),
    kanjiDisplayEnabled: boolean('kanji_display_enabled').notNull().default(true),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('vocab_writing_prefs_updated_idx').on(t.updatedAt)],
);

/* ------------------------------------------------- learner_prefs (home-dashboard CP-1) */
/**
 * Per-learner dashboard preferences (HOME-DASHBOARD 2026-12): the timezone
 * behind the streak/goal/forecast day law (CP-1) and — added in CP-2 — the
 * daily review goal + the reminder settings. One row per learner; upserted
 * through the shared prefs store, never cached per-day.
 */
export const learnerPrefs = app.table(
  'learner_prefs',
  {
    userId: text('user_id').primaryKey(),
    /** IANA zone of the learner's day law (validated server-side). */
    timezone: text('timezone').notNull().default('Asia/Tehran'),
    /** Daily review goal — VALID ratings to submit per day (null = off). */
    dailyGoal: integer('daily_goal'),
    /** Daily reminder switch (needs an active push subscription to fire). */
    reminderEnabled: boolean('reminder_enabled').notNull().default(false),
    /** Reminder hour in the LEARNER'S local time (0..23). */
    reminderHour: integer('reminder_hour').notNull().default(20),
    /** PHASE-3 CP-3: appearance — system | light | dark. */
    theme: text('theme').notNull().default('system'),
    /** PHASE-3 CP-3: type scale — sm | md | lg. */
    fontScale: text('font_scale').notNull().default('md'),
    /** PHASE-3 CP-3: motion — system | reduce (never forced motion). */
    reducedMotion: text('reduced_motion').notNull().default('system'),
    /** FINAL-UX CP-6: offline review — auto | manual | off. */
    offlineMode: text('offline_mode').notNull().default('auto'),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('learner_prefs_updated_idx').on(t.updatedAt)],
);

/* -------------------------------------------------- support reports (phase-3 CP-5) */
/** Learner bug reports — page + description + (ONLY with consent) the
 * non-sensitive technical context. No personal data, no private content. */
export const supportReports = app.table(
  'support_reports',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    page: text('page').notNull(),
    description: text('description').notNull(),
    tech: jsonb('tech'),
    /** OWNER ADMIN PANEL (2026-12-27) triage state — the report text is
     *  NEVER edited, only statused: 'open' | 'resolved'. */
    status: text('status').notNull().default('open'),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolutionNote: text('resolution_note'),
    resolvedBy: uuid('resolved_by'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('support_reports_created_idx').on(t.createdAt),
    index('support_reports_user_idx').on(t.userId),
    index('support_reports_status_idx').on(t.status, t.createdAt),
  ],
);

/* --------------------------------------- push/reminder infra (home-dashboard CP-2) */
/** The learner's Web-Push endpoints — one row per browser/device
 *  (endpoint UNIQUE: re-subscribing the same browser is an upsert). */
export const pushSubscriptions = app.table(
  'push_subscriptions',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    endpoint: text('endpoint').notNull(),
    p256dh: text('p256dh').notNull(),
    auth: text('auth').notNull(),
    userAgent: text('user_agent'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex('push_subscriptions_endpoint_key').on(t.endpoint),
    index('push_subscriptions_user_idx').on(t.userId),
  ],
);

/** The no-duplicate-per-day law: one reminder send per (learner, LOCAL date). */
export const reminderLog = app.table(
  'reminder_log',
  {
    userId: text('user_id').notNull(),
    localDate: text('local_date').notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.localDate] })],
);

/** Tiny server-side kv (the VAPID keypair — generated once on first use,
 *  never baked into the image/env of the app). */
export const systemKv = app.table('system_kv', {
  key: text('key').primaryKey(),
  value: jsonb('value').$type<Record<string, unknown>>().notNull().default({}),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

/* ------------------------------------- review_all_sessions (ROOT-FIX §۶) */
/** The Review-All pinned session (owner mission «رفع ریشه‌ای Review» §۶):
 *  ONE mixed queue across the ACTIVE review categories (kana + vocab + the
 *  retired legacy cards), kind-tagged per entry so the unified runner can
 *  render the right card. Deliberately a SEPARATE table from the category
 *  sessions — a category session and the mixed session never disturb each
 *  other's pointers (mission: «بدون تداخل مدیریت شوند»). */
export const reviewAllSessions = app.table(
  'review_all_sessions',
  {
    userId: text('user_id').primaryKey(),
    /** The pinned mixed queue: ReviewAllQueueEntryRef[] (kind-tagged). */
    queue: jsonb('queue')
      .$type<Array<import('@/modules/review/all-queue').ReviewAllQueueRef>>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    position: integer('position').notNull().default(0),
    revealed: boolean('revealed').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('review_all_sessions_updated_idx').on(t.updatedAt)],
);

export const kanaSrsSessions = app.table(
  'kana_srs_sessions',
  {
    userId: text('user_id').primaryKey(),
    /** The pinned queue at session build: [{kanaId, dimension}] in order. */
    queue: jsonb('queue')
      .$type<Array<{ kanaId: string; dimension: string }>>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    /** Index of the ACTIVE card inside `queue` (0-based; ≥ length → done). */
    position: integer('position').notNull().default(0),
    /** true = the learner already revealed THIS card's back (survives refresh). */
    revealed: boolean('revealed').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('kana_srs_sessions_updated_idx').on(t.updatedAt)],
);

/* ------------------------------------------------- station_client_events (CP-3 offline grades) */
/**
 * The OFFLINE GRADE dedupe table (UX/OFFLINE/PERF/REVIEW CP-3): every
 * replayed walk grade/grade-block event carries a client-generated id
 * (clientWalkEventId); UNIQUE(learner, client_event_id) makes a replay count
 * its attempt EXACTLY ONCE — the vocab/kana revlog idempotency law, verbatim,
 * for station grades. Additive-only: no existing row or table is touched.
 */
export const stationClientEvents = app.table(
  'station_client_events',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    userId: text('user_id').notNull(),
    /** The client's idempotency key (clientWalkEventId). */
    clientEventId: text('client_event_id').notNull(),
    chapterSlug: text('chapter_slug').notNull(),
    stationSlug: text('station_slug').notNull(),
    /** 'grade' | 'grade-block' — what the event replayed. */
    action: text('action').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex('station_client_events_dedupe_idx').on(t.userId, t.clientEventId)],
);

/* =========================================== OWNER ADMIN PANEL (2026-12-27) == */

/**
 * The owner panel audit ledger — EVERY owner mutation, every gate event and
 * every denied attempt (append-only; the panel never updates or deletes a
 * row). Actor = the owner's account; details carry ONLY non-secret facts
 * (reasons, counts, ids) — never credentials, OTPs or key material.
 */
export const adminAuditLog = app.table(
  'admin_audit_log',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    actorUserId: uuid('actor_user_id').notNull(),
    /** 'owner' today; the role model is extensible (admin/support/…). */
    actorRole: text('actor_role').notNull().default('owner'),
    /** Dot-namespaced action id, e.g. 'user.suspend'. */
    action: text('action').notNull(),
    targetType: text('target_type'),
    targetId: text('target_id'),
    /** Bounded, non-secret JSON facts about the action. */
    details: jsonb('details'),
    ipPrefix: text('ip_prefix'),
    deviceLabel: text('device_label'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('admin_audit_log_created_idx').on(t.createdAt),
    index('admin_audit_log_actor_idx').on(t.actorUserId, t.createdAt),
    index('admin_audit_log_action_idx').on(t.action, t.createdAt),
  ],
);

/**
 * Owner-authored platform announcements (draft → scheduled → sending →
 * sent/failed). Delivered over Web-Push ONLY (the proven transport); the
 * payload is always server-authored Persian copy.
 */
export const announcements = app.table(
  'announcements',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    createdBy: uuid('created_by').notNull(),
    title: text('title').notNull(),
    body: text('body').notNull(),
    /** 'all' | 'active' | 'inactive' | 'selected' (validated upstream). */
    audience: text('audience').notNull().default('all'),
    /** audience='selected' → bounded jsonb array of user ids. */
    audienceUserIds: jsonb('audience_user_ids').$type<string[]>(),
    /** 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'. */
    status: text('status').notNull().default('draft'),
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    /** Delivery evidence (from announcement_deliveries aggregates). */
    sentCount: integer('sent_count'),
    deliveredCount: integer('delivered_count'),
    failedCount: integer('failed_count'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('announcements_status_idx').on(t.status, t.scheduledAt),
    index('announcements_created_idx').on(t.createdAt),
  ],
);

/** The per-user outcome of one announcement send — evidence for the panel's
 *  «اعلان‌های موفق و ناموفق» surface (attempted endpoints vs delivered). */
export const announcementDeliveries = app.table(
  'announcement_deliveries',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`uuidv7()`),
    announcementId: uuid('announcement_id').notNull(),
    userId: text('user_id').notNull(),
    attempted: integer('attempted').notNull().default(0),
    delivered: integer('delivered').notNull().default(0),
    error: text('error'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('announcement_deliveries_announcement_idx').on(t.announcementId, t.createdAt)],
);
