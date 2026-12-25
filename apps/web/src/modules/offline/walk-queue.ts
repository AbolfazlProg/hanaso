/**
 * HANASO — the offline LESSON walk-event queue (OFFLINE-FIRST CP-3,
 * 2026-12-23).
 *
 * The review queue's twin, built on the SAME rails (the pending-store law,
 * learner scoping, chronological replay, delete-only-after-2xx+ok) — ONE sync
 * architecture, no parallel engine. What queues:
 *  - `progress` — the offline walk's enter/progress anchors. The server
 *    treats them as IDEMPOTENT UPSERTS (StationState.currentBlock), so a
 *    replay can never double-apply: PG's station state converges to the
 *    walk's LAST position (the chronological replay's final write wins).
 *  - `grade` / `grade-block` — CP-3: an OFFLINE-graded answer (the pack's
 *    own answer key, the SAME pure grader). The replay re-grades
 *    authoritatively server-side; the clientWalkEventId dedupe table
 *    (app.station_client_events) makes each event count its attempt
 *    EXACTLY ONCE. Chronological order lands every grade BEFORE its
 *    station's `complete`, so the no_graded_answers guard passes.
 *  - `complete` — the offline walk's end (score + taskCompleted as the walk
 *    honestly earned them — the exercise verdicts were graded by the SAME
 *    pure law, provisional offline, authoritative on replay). The server's
 *    complete is idempotent (`already: true` on a re-complete) and guarded
 *    (prerequisites / no_graded_answers / the criterion) — a replay can
 *    never double-register a completion.
 *
 * Terminal states (the honest vocabulary):
 *  - `pending`  — replayable (the default);
 *  - `refused`  — the server answered a STRUCTURED 409/4xx (criterion,
 *    prerequisites): the event is KEPT (never silently deleted — the record
 *    of the attempt) but never re-fired; the sync surfaces it. This is the
 *    review law's spirit adapted: a structured refusal is a FINAL answer,
 *    not an outage.
 *
 * The idempotency law: each event carries a unique `id` (clientWalkEventId).
 * A re-enqueue with the same id OVERWRITES (never duplicates) — same-key
 * upsert, exactly like the review queue's clientReviewId.
 */
import { idbDelete, idbGetAllByScope, idbPut, scopedKey, WALK_STORE, LEGACY_SCOPE } from './idb';
import { fallbackScope } from './learner-scope';
import { notifySyncEnqueued } from './sync-scheduler';

export type WalkEventKind = 'progress' | 'grade' | 'grade-block' | 'complete';
export type WalkEventStatus = 'pending' | 'refused';

export interface WalkEventRecord {
  key: string;
  learnerId: string;
  /** clientWalkEventId — the unique idempotency key (a re-enqueue overwrites). */
  id: string;
  kind: WalkEventKind;
  chapterSlug: string;
  stationSlug: string;
  /** The verbatim action payload replayed to /api/curriculum/station. */
  body: Record<string, unknown>;
  /** Epoch ms — the chronological replay order. */
  at: number;
  status: WalkEventStatus;
  /** The structured refusal reason (only when status = refused). */
  refusedReason?: string;
}

export interface WalkSyncResult {
  sent: number;
  failed: number;
  refused: number;
  remaining: number;
  offline: boolean;
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Queue one walk event (same id → overwrite, never a duplicate row).
 *
 * The COMPLETE dedup law (found live in the CP-3 forced test): the walk-end
 * panel's «ادامه» can re-fire `finishSession` — every re-fire would enqueue
 * ANOTHER complete event. The server's `already: true` makes every replay
 * safe, but the queue still holds ONE pending complete per station: a new
 * complete for the SAME (learner, chapter, station) REUSES the existing
 * pending event's id (the upsert overwrites it, never duplicates).
 */
export async function enqueueWalkEvent(
  event: Omit<WalkEventRecord, 'key' | 'learnerId' | 'id' | 'at' | 'status'> & {
    id?: string;
    at?: number;
  },
): Promise<WalkEventRecord> {
  const learnerId = fallbackScope();
  let id = event.id ?? uuid();
  if (event.kind === 'complete' && !event.id) {
    const existing = (await listWalkEvents(learnerId).catch(() => [] as WalkEventRecord[])).find(
      (e) =>
        e.kind === 'complete' &&
        e.status === 'pending' &&
        e.chapterSlug === event.chapterSlug &&
        e.stationSlug === event.stationSlug,
    );
    if (existing) id = existing.id; // ONE pending completion per station
  }
  const record: WalkEventRecord = {
    ...event,
    key: '',
    learnerId,
    id,
    at: event.at ?? Date.now(),
    status: 'pending',
  };
  record.key = scopedKey(learnerId, record.id);
  await idbPut(WALK_STORE, record);
  /* CP-4: the enqueue registers the Background Sync tag (the closed-page
   * replay path); the foreground triggers own the open-page path. */
  notifySyncEnqueued();
  return record;
}

/** The learner's replayable events in chronological order (refused excluded). */
export async function pendingWalkEvents(learnerId?: string | null): Promise<WalkEventRecord[]> {
  const scope = learnerId ?? fallbackScope();
  const own = await idbGetAllByScope<WalkEventRecord>(WALK_STORE, scope);
  const legacy = scope === LEGACY_SCOPE ? [] : await idbGetAllByScope<WalkEventRecord>(WALK_STORE, LEGACY_SCOPE);
  return [...own, ...legacy].filter((e) => e.status !== 'refused').sort((a, b) => a.at - b.at);
}

/** ALL the learner's walk events (any status — the UI's honest count). */
export async function listWalkEvents(learnerId?: string | null): Promise<WalkEventRecord[]> {
  const scope = learnerId ?? fallbackScope();
  const own = await idbGetAllByScope<WalkEventRecord>(WALK_STORE, scope);
  const legacy = scope === LEGACY_SCOPE ? [] : await idbGetAllByScope<WalkEventRecord>(WALK_STORE, LEGACY_SCOPE);
  return [...own, ...legacy].sort((a, b) => a.at - b.at);
}

export async function walkEventCount(learnerId?: string | null): Promise<number> {
  return (await listWalkEvents(learnerId)).filter((e) => e.status !== 'refused').length;
}

/** Delete ONLY after a 2xx + ok (the review queue's law, verbatim). */
export async function removeWalkEvent(id: string, learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  await idbDelete(WALK_STORE, scopedKey(scope, id));
}

/** A structured refusal — the event is KEPT (never deleted) but never re-fired. */
export async function markWalkEventRefused(id: string, reason: string, learnerId?: string | null): Promise<void> {
  const scope = learnerId ?? fallbackScope();
  const events = await listWalkEvents(scope);
  const found = events.find((e) => e.id === id);
  if (!found || found.status === 'refused') return;
  await idbPut(WALK_STORE, { ...found, status: 'refused', refusedReason: reason });
}

/**
 * The walk-side snapshot reconciliation: after a completion registers, the
 * station's walk snapshot (the localStorage resume key) is stale by
 * definition — the walk is DONE server-side. Clearing it here keeps a later
 * online visit from resuming a completed walk.
 */
function clearWalkSnapshotFor(chapterSlug: string, stationSlug: string): void {
  try {
    if (typeof window === 'undefined') return;
    const learnerId = fallbackScope();
    window.localStorage.removeItem(`hanaso.walk.v1.${learnerId}.${chapterSlug}.${stationSlug}`);
  } catch {
    /* the snapshot is best-effort; the server anchor is the truth */
  }
}

/**
 * Replay the walk events (the seven-step contract's walk half):
 *  1. connection check (navigator.onLine — the engine only calls this online,
 *     the check is the contract's own first step);
 *  2. read IndexedDB (chronological);
 *  3. send IN ORDER (progress anchors converge to the last write; the
 *     complete rides its station's last anchor);
 *  4. the server's own idempotency (upserts + `already: true`) answers —
 *     a replay can never double-apply;
 *  5. the response is read (2xx + ok = applied or idempotent duplicate);
 *  6. reconciliation: a registered `complete` clears the walk snapshot;
 *  7. ONLY THEN is the event deleted (a failed/refused send keeps it).
 */
export async function syncWalkEvents(): Promise<WalkSyncResult> {
  let events: WalkEventRecord[];
  try {
    events = await pendingWalkEvents();
  } catch {
    return { sent: 0, failed: 0, refused: 0, remaining: 0, offline: false };
  }
  if (events.length === 0) {
    return { sent: 0, failed: 0, refused: 0, remaining: 0, offline: false };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { sent: 0, failed: 0, refused: 0, remaining: events.length, offline: true };
  }

  let sent = 0;
  let failed = 0;
  let refused = 0;
  let completedConfirmed = 0; // CP23: the frontier only moves on a server-confirmed completion
  for (const event of events) {
    try {
      const res = await fetch('/api/curriculum/station', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...event.body, clientWalkEventId: event.id }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: { code?: string } } | null;
      if (res.ok && json?.ok) {
        /* applied OR an idempotent duplicate — the event is spent. */
        await removeWalkEvent(event.id, event.learnerId).catch(() => undefined);
        sent += 1;
        if (event.kind === 'complete') {
          clearWalkSnapshotFor(event.chapterSlug, event.stationSlug);
          completedConfirmed += 1;
        }
      } else if (res.status >= 400 && res.status < 500 && json && !json.ok) {
        /* a STRUCTURED refusal (409 prerequisites/criterion, 4xx validation):
         * PG's final answer. The event is kept for the record, never re-fired. */
        await markWalkEventRefused(event.id, json.error?.code ?? `http-${res.status}`, event.learnerId).catch(
          () => undefined,
        );
        refused += 1;
      } else {
        /* 5xx / unparseable — an outage, not an answer: retry next sync. */
        failed += 1;
      }
    } catch {
      failed += 1; // network dropped mid-sync — the event stays queued
    }
  }
  const remaining = await walkEventCount();
  /* PROD-REMAINING CP23 — a confirmed offline completion just moved the
   * server's frontier: the auto engine downloads the NEXT five lessons
   * (fire-and-forget; the engine's own mode/throttle/lock guards own the
   * rest — a refused/offline pass is an honest skip, never an error). */
  if (completedConfirmed > 0) {
    void import('./lesson-auto')
      .then(({ runAutoLessonDownload }) => runAutoLessonDownload('walk-sync'))
      .catch(() => undefined);
  }
  return { sent, failed, refused, remaining, offline: false };
}
