/**
 * HANASO — server-side store singletons with DATABASE_URL switching (TASK-M0-10 / Issue #11).
 *
 * - No DATABASE_URL → the DEV-ONLY in-memory repositories (local dev, CI smoke without
 *   a DB) — exactly the pre-M0-10 behavior.
 * - DATABASE_URL set → the Postgres repositories behind the SAME interfaces (routes
 *   never change shape; only `await` was added in M0-10).
 *
 * The analytics event store stays in-memory for the PoC (ADR-016 pipeline = M6 scope;
 * documented in PROJECT_STATUS — not silently persisted).
 */
import { InMemoryAttemptRepository, PgAttemptRepository, type AttemptRepository } from '@/modules/mastery/server';
import { InMemoryProgressRepository, PgProgressRepository, type ProgressRepository } from '@/modules/progress/server';
import {
  InMemoryChapterProgressRepository,
  InMemoryStationProgressRepository,
  type ChapterProgressRepository,
  type StationProgressRepository,
} from '@/modules/curriculum/repository';
import { PgChapterProgressRepository, PgStationProgressRepository } from '@/db/repositories/curriculum';
import {
  InMemoryLearningObjectRepository,
  InMemoryPracticeSessionRepository,
  type LearningObjectRepository,
  type PracticeSessionRepository,
} from '@/modules/practice/repository';
import { PgLearningObjectRepository, PgPracticeSessionRepository } from '@/db/repositories/practice';
import type { PocEvent } from './event-store';
import { InMemoryEventStore } from './event-store';
import { assertProductionDatabase, databaseConfigured, getDbClient } from '@/db/client';
import { createFsrsReviewStore, InMemoryFsrsReviewStore, type FsrsReviewStore } from '@/modules/fsrs/review-store';
import { createKanaSrsStore, InMemoryKanaSrsStore, type KanaSrsStore } from '@/modules/kana-srs/store';
import { createKanjiSrsStore, InMemoryKanjiSrsStore, type KanjiSrsStore } from '@/modules/kanji-srs/store';
import { createGrammarSrsStore, InMemoryGrammarSrsStore, type GrammarSrsStore } from '@/modules/grammar-srs/store';
import { createIdiomSrsStore, InMemoryIdiomSrsStore, type IdiomSrsStore } from '@/modules/idiom-srs/store';
import { createVocabSrsStore, InMemoryVocabSrsStore, type VocabSrsStore } from '@/modules/vocab-srs/store';
import { createReviewAllSessionStore, type ReviewAllSessionStore } from '@/modules/review/all-store';
import { createFsrsProfileStore, type FsrsProfileStore } from '@/modules/kana-srs/profile-store';
import {
  createLearningEventsStore,
  InMemoryLearningEventsStore,
  type LearningEventsStore,
} from '@/modules/analytics/store';
import {
  InMemoryDashboardActivityStore,
  PgDashboardActivityStore,
  type ActivityEvent,
  type DashboardActivityStore,
} from '@/modules/dashboard/activity';
import {
  InMemoryDashboardStatsStore,
  PgDashboardStatsStore,
  type DashboardStatsStore,
} from '@/modules/dashboard/stats';
import { InMemoryLearnerPrefsStore, PgLearnerPrefsStore, type LearnerPrefsStore } from '@/modules/dashboard/prefs';

/*
 * TASK-LEARNING-08 (WP-5): the singletons live on globalThis — Next dev
 * (turbopack) can instantiate this module SEPARATELY for RSC pages and route
 * handlers, and HMR re-evaluates modules on edits; a module-level `let` gave
 * each instance its own store (a mid-walk `enter` from the runner was invisible
 * to the station page's resume read — reproduced while fixing owner feedback E).
 * One process = one store set (the Prisma-client pattern). Postgres mode is
 * unaffected beyond pooling (both instances already targeted the same DB).
 */
const storeCache = globalThis as typeof globalThis & {
  __hanasoStores?: {
    attemptStore: AttemptRepository | null;
    eventStore: InMemoryEventStore | null;
    progressStore: ProgressRepository | null;
    stationProgressStore: StationProgressRepository | null;
    chapterProgressStore: ChapterProgressRepository | null;
    practiceSessionStore: PracticeSessionRepository | null;
    learningObjectStore: LearningObjectRepository | null;
    fsrsReviewStore: FsrsReviewStore | null;
    kanaSrsStore: KanaSrsStore | null;
    kanjiSrsStore: KanjiSrsStore | null;
    grammarSrsStore: GrammarSrsStore | null;
    idiomSrsStore: IdiomSrsStore | null;
    vocabSrsStore: VocabSrsStore | null;
    fsrsProfileStore: FsrsProfileStore | null;
    learningEventsStore: LearningEventsStore | null;
    reviewAllSessionStore: ReviewAllSessionStore | null;
    dashboardActivityStore: DashboardActivityStore | null;
    dashboardStatsStore: DashboardStatsStore | null;
    learnerPrefsStore: LearnerPrefsStore | null;
  };
};
storeCache.__hanasoStores ??= {
  attemptStore: null,
  eventStore: null,
  progressStore: null,
  stationProgressStore: null,
  chapterProgressStore: null,
  practiceSessionStore: null,
  learningObjectStore: null,
  fsrsReviewStore: null,
  kanaSrsStore: null,
  kanjiSrsStore: null,
  grammarSrsStore: null,
  idiomSrsStore: null,
  vocabSrsStore: null,
  reviewAllSessionStore: null,
  fsrsProfileStore: null,
  learningEventsStore: null,
  dashboardActivityStore: null,
  dashboardStatsStore: null,
  learnerPrefsStore: null,
};
const singletons = storeCache.__hanasoStores;

/** True when the Postgres-backed repositories are active. */
export function usingPostgresStores(): boolean {
  return databaseConfigured();
}

/**
 * TASK-HANASO-29 (Subagent B M2): the in-memory DEV-ONLY fallback is FORBIDDEN
 * in production — a silent fallback loses every learner's progress on restart
 * while health checks stay green. Every repository getter funnels through this
 * guard: production without DATABASE_URL throws at the FIRST store access
 * (same fail-closed contract as HANASO_SESSION_SECRET). Dev (NODE_ENV=
 * 'development'/'test') keeps the honest in-memory behavior.
 */
function assertStoreBackend(): void {
  if (!usingPostgresStores()) assertProductionDatabase();
}

export function getAttemptStore(): AttemptRepository {
  assertStoreBackend();
  singletons.attemptStore ??= usingPostgresStores()
    ? new PgAttemptRepository(getDbClient())
    : new InMemoryAttemptRepository();
  return singletons.attemptStore;
}

export function getEventStore(): InMemoryEventStore {
  singletons.eventStore ??= new InMemoryEventStore();
  return singletons.eventStore;
}

export function getProgressStore(): ProgressRepository {
  assertStoreBackend();
  singletons.progressStore ??= usingPostgresStores()
    ? new PgProgressRepository(getDbClient())
    : new InMemoryProgressRepository();
  return singletons.progressStore;
}

/** Island walk progress (TASK-LEARNING-01) — station states. */
export function getStationProgressStore(): StationProgressRepository {
  assertStoreBackend();
  singletons.stationProgressStore ??= usingPostgresStores()
    ? new PgStationProgressRepository(getDbClient())
    : new InMemoryStationProgressRepository();
  return singletons.stationProgressStore;
}

/** Island walk progress (TASK-LEARNING-01) — chapter A→D aggregate. */
export function getChapterProgressStore(): ChapterProgressRepository {
  assertStoreBackend();
  singletons.chapterProgressStore ??= usingPostgresStores()
    ? new PgChapterProgressRepository(getDbClient())
    : new InMemoryChapterProgressRepository();
  return singletons.chapterProgressStore;
}

/** Independent-practice sessions (TASK-HANASO-22) — append-only evidence log. */
export function getPracticeSessionStore(): PracticeSessionRepository {
  assertStoreBackend();
  singletons.practiceSessionStore ??= usingPostgresStores()
    ? new PgPracticeSessionRepository(getDbClient())
    : new InMemoryPracticeSessionRepository();
  return singletons.practiceSessionStore;
}

/** Learning-object practice states (TASK-HANASO-22) — evidence only, never FSRS. */
export function getLearningObjectStore(): LearningObjectRepository {
  assertStoreBackend();
  singletons.learningObjectStore ??= usingPostgresStores()
    ? new PgLearningObjectRepository(getDbClient())
    : new InMemoryLearningObjectRepository();
  return singletons.learningObjectStore;
}

/* ------------------------------------------------------------------ owner-pass 2026-11-19 */
/* The two NEW learning-domain stores (review engine + durable events) follow the
 * exact same DATABASE_URL switch + globalThis singleton contract as the ones above. */

/** FSRS review engine persistence (M2 / OTD-001 — modules/fsrs/review-store.ts). */
export function getFsrsReviewStore(): FsrsReviewStore {
  assertStoreBackend();
  singletons.fsrsReviewStore ??= usingPostgresStores() ? createFsrsReviewStore() : new InMemoryFsrsReviewStore();
  return singletons.fsrsReviewStore;
}

/** V9 (2026-12-06): the per-user FSRS personalization row store. */
export function getFsrsProfileStore(): FsrsProfileStore {
  singletons.fsrsProfileStore ??= createFsrsProfileStore();
  return singletons.fsrsProfileStore;
}

/** KANA-SRS store (2026-12-05 — modules/kana-srs/store.ts): the per-dimension kana review system. */

/** VOCAB-SRS (2026-12-11): the word-level vocabulary review store. */
export function getVocabSrsStore(): VocabSrsStore {
  assertStoreBackend();
  singletons.vocabSrsStore ??= usingPostgresStores() ? createVocabSrsStore() : new InMemoryVocabSrsStore();
  return singletons.vocabSrsStore;
}

export function getKanaSrsStore(): KanaSrsStore {
  assertStoreBackend();
  singletons.kanaSrsStore ??= usingPostgresStores() ? createKanaSrsStore() : new InMemoryKanaSrsStore();
  return singletons.kanaSrsStore;
}

/** KANJI-SRS (2026-12-14): the kanji's ONE review item (modes recognition /
 *  writing) — the same generic law as vocab/kana. */
export function getKanjiSrsStore(): KanjiSrsStore {
  assertStoreBackend();
  singletons.kanjiSrsStore ??= usingPostgresStores() ? createKanjiSrsStore() : new InMemoryKanjiSrsStore();
  return singletons.kanjiSrsStore;
}

/** GRAMMAR-SRS (2026-12-16): the grammar's ONE review item with its three
 *  assessment faces (recall / translation / fill-blank) — the same generic
 *  law as vocab/kana/kanji. */
export function getGrammarSrsStore(): GrammarSrsStore {
  assertStoreBackend();
  singletons.grammarSrsStore ??= usingPostgresStores() ? createGrammarSrsStore() : new InMemoryGrammarSrsStore();
  return singletons.grammarSrsStore;
}

/** IDIOM-SRS (2026-12-19): the idiom's ONE review item with its TWO assessment
 *  faces (ja-meaning / meaning-ja) — the same generic law as vocab/kana/
 *  kanji/grammar. */
export function getIdiomSrsStore(): IdiomSrsStore {
  assertStoreBackend();
  singletons.idiomSrsStore ??= usingPostgresStores() ? createIdiomSrsStore() : new InMemoryIdiomSrsStore();
  return singletons.idiomSrsStore;
}

/** REVIEW-ALL (2026-12-08): the mixed Review-All pinned session store. */
export function getReviewAllSessionStore(): ReviewAllSessionStore {
  assertStoreBackend();
  singletons.reviewAllSessionStore ??= createReviewAllSessionStore();
  return singletons.reviewAllSessionStore;
}

/** Durable learning-behavior events (owner-pass monitoring mandate — modules/analytics/store.ts). */
export function getLearningEventsStore(): LearningEventsStore {
  assertStoreBackend();
  singletons.learningEventsStore ??= usingPostgresStores()
    ? createLearningEventsStore()
    : new InMemoryLearningEventsStore();
  return singletons.learningEventsStore;
}

/** TEST-ONLY: drop cached singletons (switch env between unit/integration runs). */
export function resetStoresForTests(): void {
  singletons.attemptStore = null;
  singletons.progressStore = null;
  singletons.eventStore = null;
  singletons.stationProgressStore = null;
  singletons.chapterProgressStore = null;
  singletons.practiceSessionStore = null;
  singletons.learningObjectStore = null;
  singletons.fsrsReviewStore = null;
  singletons.kanaSrsStore = null;
  singletons.kanjiSrsStore = null;
  singletons.grammarSrsStore = null;
  singletons.idiomSrsStore = null;
  singletons.vocabSrsStore = null;
  singletons.reviewAllSessionStore = null;
  singletons.learningEventsStore = null;
  singletons.dashboardActivityStore = null;
  singletons.learnerPrefsStore = null;
}

/* --------------------------------------------- home-dashboard (CP-1, 2026-12) */

/**
 * The ONE real-activity law store (streak / calendar / daily-goal counter).
 * Pg: a single UNION over the SAME revlog + completion tables the engines
 * write. In-memory dev twin: reads the in-memory SRS stores' OWN revlogs
 * through their public readers (no second bookkeeping; the legacy fsrs twin
 * keeps no revlog history in memory by design — its contribution reads 0).
 */
export function getDashboardActivityStore(): DashboardActivityStore {
  assertStoreBackend();
  singletons.dashboardActivityStore ??= usingPostgresStores()
    ? new PgDashboardActivityStore()
    : new InMemoryDashboardActivityStore(inMemoryActivityReaders());
  return singletons.dashboardActivityStore;
}

/** HOME-DASHBOARD CP-4: the detailed-stats store (category ratings +
 *  completed stations). The in-memory twin ships empty (dev) — tests
 *  construct their own with data. */
export function getDashboardStatsStore(): DashboardStatsStore {
  assertStoreBackend();
  singletons.dashboardStatsStore ??= usingPostgresStores()
    ? new PgDashboardStatsStore()
    : new InMemoryDashboardStatsStore([]);
  return singletons.dashboardStatsStore;
}

function inMemoryActivityReaders(): Array<(userId: string, since: Date) => ActivityEvent[]> {
  const readers: Array<(userId: string, since: Date) => ActivityEvent[]> = [];
  // each engine's read-only revlog report carries the primary-item identity
  // and the post-rating due — the final-quality CP-5 daily-goal law's facts
  const add = (
    store: {
      reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }>;
    } | null,
  ): void => {
    if (!store) return;
    readers.push((userId, since) =>
      store
        .reviewLogForUser(userId, since)
        .map((r) => ({ at: r.at, kind: 'review' as const, itemKey: r.itemKey, dueAfter: r.dueAfter })),
    );
  };
  // The in-memory SRS singletons (already built through their getters).
  if (!usingPostgresStores()) {
    add(singletons.kanaSrsStore as InMemoryKanaSrsStore | null);
    add(singletons.vocabSrsStore as InMemoryVocabSrsStore | null);
    add(singletons.kanjiSrsStore as InMemoryKanjiSrsStore | null);
    add(singletons.grammarSrsStore as InMemoryGrammarSrsStore | null);
    add(singletons.idiomSrsStore as InMemoryIdiomSrsStore | null);
  }
  return readers;
}

/** The per-learner dashboard preferences (timezone, goal, reminder). */
export function getLearnerPrefsStore(): LearnerPrefsStore {
  assertStoreBackend();
  singletons.learnerPrefsStore ??= usingPostgresStores() ? new PgLearnerPrefsStore() : new InMemoryLearnerPrefsStore();
  return singletons.learnerPrefsStore;
}

export type { PocEvent };
