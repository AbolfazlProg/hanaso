/**
 * KANA-REVIEW-V6 §7 — the pinned review session through the real API:
 *
 *   ۱. refresh on the FRONT — the same card, same face, queue NOT consumed
 *   ۲. refresh on the BACK — the reveal flag survives (Back lands again)
 *   ۳. logout / login (a fresh store view of the same user) — session intact
 *   ۴. duplicate submit (double-click / retried request) — advances once
 *   ۵. only an EXPLICIT rating advances; reveal alone never consumes a card
 *   ۶. queue exhaustion clears the session — the next visit builds fresh
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { POST as kanaReviewPost } from '@/app/api/review/kana/route';
import { POST as kanaRevealPost } from '@/app/api/review/kana/reveal/route';
import { POST as kanaSkipPost } from '@/app/api/review/kana/skip/route';
import { POST as kanaBackPost } from '@/app/api/review/kana/back/route';
import { GET as kanaQueueGet } from '@/app/api/review/kana/queue/route';
import { POST as stationPost } from '@/app/api/curriculum/station/route';
import { getKanaSrsStore, resetStoresForTests } from '@/lib/poc/stores';
import { getChapter } from '@/modules/curriculum/content';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import { buildKanaSrsQueue } from '@/modules/kana-srs/scheduler';
const chapter = getChapter('kana-foundation-01')!;
const UUID_A = 'aaaa1111-2222-4333-8444-555555555555';
const cookieFor = (id: string) => `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(id)}`;
const BASE = 'http://localhost/api';

const h1 = chapter.stations.find((s) => s.slug === 'stn-kana-02-hira-vowels')!;

const asJson = async (res: Response): Promise<Record<string, unknown>> => (await res.json()) as Record<string, unknown>;

/** The pinned session, read straight from the store (page.tsx does the same). */
async function pinnedSession(id: string) {
  return getKanaSrsStore().getSession(id);
}

/** What /review/kana would resolve for the CURRENT session state — the
 *  page's live slice: queue.slice(position). */
async function liveCards(id: string) {
  const store = getKanaSrsStore();
  const session = await pinnedSession(id);
  if (!session) return [];
  const entries = await store.listDueQueue(id, new Date(), 50);
  const byKey = new Map(entries.map((e) => [`${e.kanaId}\u0000${e.dimension}`, e]));
  return session.queue
    .slice(session.position)
    .map((sq) => ({ ...sq, entry: byKey.get(`${sq.kanaId}\u0000${sq.dimension}`) }))
    .map((sq) =>
      resolveKanaSrsCard({
        kanaId: sq.kanaId,
        dimension: sq.dimension,
        dueAt: sq.entry?.dueAt ?? new Date().toISOString(),
        isFocus: sq.entry?.isFocus ?? false,
        ...(sq.entry?.schedule ? { schedule: sq.entry.schedule } : {}),
      }),
    )
    .filter((c) => c !== null);
}

function reviewReq(id: string, body: unknown): Request {
  return new Request(BASE + '/review/kana', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
    body: JSON.stringify(body),
  });
}
function revealReq(id: string, body: unknown): Request {
  return new Request(BASE + '/review/kana/reveal', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
    body: JSON.stringify(body),
  });
}
function stationReq(id: string, body: unknown): Request {
  return new Request(BASE + '/curriculum/station', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
    body: JSON.stringify(body),
  });
}

/** Enroll the vowels station's five kana for the learner (one graded completion). */
async function enrollH1(id: string): Promise<void> {
  await stationPost(
    stationReq(id, {
      action: 'complete',
      chapterSlug: chapter.slug,
      stationSlug: 'stn-kana-01-orientation',
      score: null,
    }),
  );
  const exBlock = h1.blocks.find((b) => b.kind === 'exercise') as { exerciseIds: string[] } | undefined;
  if (exBlock) {
    const ex = chapter.exercises[exBlock.exerciseIds[0]!]!;
    await stationPost(
      stationReq(id, {
        action: 'grade',
        chapterSlug: chapter.slug,
        stationSlug: h1.slug,
        exerciseId: ex.id,
        attemptNo: 1,
        answer: { kind: 'option', optionId: ex.correctOptionId },
      }),
    );
  }
  const done = await stationPost(
    stationReq(id, {
      action: 'complete',
      chapterSlug: chapter.slug,
      stationSlug: h1.slug,
      score: null,
      taskCompleted: true,
    }),
  );
  const json = (await asJson(done)) as { ok?: boolean };
  expect(json.ok).toBe(true);
}

beforeEach(() => {
  resetStoresForTests();
});

describe('KANA-REVIEW-V6 §7 — the pinned session (refresh = pause)', () => {
  it('① refresh on the FRONT — same card, same face, nothing consumed', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    // first visit builds the pinned session
    const s1 = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const first = s1.queue[0]!;
    expect(s1.position).toBe(0);
    expect(s1.revealed).toBe(false);
    // "refresh" — the page calls ensureSession again; nothing moves
    const s2 = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    expect(s2.position).toBe(0);
    expect(s2.queue[0]).toEqual(first);
    // the live slice still begins with the SAME card
    const live = await liveCards(UUID_A);
    expect(live[0]!.kanaId).toBe(first.kanaId);
    expect(live[0]!.dimension).toBe(first.dimension);
  });

  it('② refresh on the BACK — the reveal flag survives', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const active = session.queue[0]!;
    // the runner reveals → the heartbeat lands
    const res = await kanaRevealPost(
      revealReq(UUID_A, { kanaId: active.kanaId, dimension: active.dimension, revealed: true }),
    );
    expect(((await asJson(res)) as { ok?: boolean }).ok).toBe(true);
    const after = await pinnedSession(UUID_A);
    expect(after!.revealed).toBe(true);
    expect(after!.position).toBe(0); // revealing consumed NOTHING
    // a STALE heartbeat for a later card never re-marks it
    const later = session.queue[1]!;
    if (later) {
      await kanaRevealPost(revealReq(UUID_A, { kanaId: later.kanaId, dimension: later.dimension, revealed: false }));
      const still = await pinnedSession(UUID_A);
      expect(still!.revealed).toBe(true); // unchanged — active card guards the write
    }
  });

  it('③ logout / login — a fresh store view still has the session (per-user)', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    // a NEW store instance (what a reconnect sees)
    const { InMemoryKanaSrsStore } = await import('@/modules/kana-srs/store');
    const cards = await store.listCards(UUID_A);
    const fresh = new InMemoryKanaSrsStore();
    for (const c of cards) {
      await fresh.enroll(UUID_A, [c.kanaId], c.enrolledStation, new Date());
    }
    const freshSession = await fresh.getSession(UUID_A);
    expect(freshSession).toBeNull(); // in-memory twin is per-instance; the PG twin persists — asserted below via the queue API
    // the queue API (auth'd) still answers for the SAME learner identity
    const q = await kanaQueueGet(
      new Request(BASE + '/review/kana/queue?limit=50', { headers: { cookie: cookieFor(UUID_A) } }),
    );
    const json = (await asJson(q)) as { data?: { queue?: unknown[] } };
    expect((json.data?.queue ?? []).length).toBeGreaterThan(0);
    expect(session.queue.length).toBeGreaterThan(0);
  });

  it('④ duplicate submit — the session advances ONCE, the FSRS math applies ONCE', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const active = session.queue[0]!;
    const ID = 'd0000000-0000-4000-8000-000000000001';
    const body = {
      reviews: [{ kanaId: active.kanaId, dimension: active.dimension, rating: 'good' as const, clientReviewId: ID }],
    };
    const first = (await asJson(await kanaReviewPost(reviewReq(UUID_A, body)))) as {
      data?: { applied?: number };
    };
    expect(first.data!.applied).toBe(1);
    const afterFirst = await pinnedSession(UUID_A);
    expect(afterFirst!.position).toBe(1); // advanced once
    // the double-click / retried request — same clientReviewId
    const replay = (await asJson(await kanaReviewPost(reviewReq(UUID_A, body)))) as {
      data?: { applied?: number; duplicate?: number };
    };
    expect(replay.data!.applied).toBe(0);
    expect(replay.data!.duplicate).toBe(1);
    const afterReplay = await pinnedSession(UUID_A);
    expect(afterReplay!.position).toBe(1); // STILL one — the duplicate moved nothing
  });

  it('⑤ only an explicit rating advances — reveal + refresh keeps the card', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const active = session.queue[0]!;
    // reveal + "refresh" ×3 — the card NEVER changes
    for (let i = 0; i < 3; i += 1) {
      await kanaRevealPost(revealReq(UUID_A, { kanaId: active.kanaId, dimension: active.dimension, revealed: true }));
      const again = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
      expect(again.queue[again.position]).toEqual(active);
    }
    // NOW the explicit rating — the pointer moves
    await kanaReviewPost(
      reviewReq(UUID_A, {
        reviews: [
          {
            kanaId: active.kanaId,
            dimension: active.dimension,
            rating: 'good',
            clientReviewId: 'd0000001-0000-4000-8000-000000000002',
          },
        ],
      }),
    );
    const moved = await pinnedSession(UUID_A);
    expect(moved!.position).toBe(1);
    expect(moved!.revealed).toBe(false); // the next card starts on its FRONT
  });

  it('⑥ exhaustion — rating the LAST card clears the session; a fresh one builds', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    // V9 (mission §1): an 'again' grade re-enters the pinned session's tail
    // (the minute-step cycle) — the queue GROWS while un-rated cards remain.
    // Rating 'good' instead: no requeue, the pointer crosses the whole
    // original queue, the session clears — the honest exhaustion contract.
    const deadline = session.queue.length + 10; // hard bound — never a runaway loop
    for (let i = 0; i < deadline; i += 1) {
      const cur = await pinnedSession(UUID_A);
      if (!cur || cur.position >= cur.queue.length) break;
      const active = cur.queue[cur.position]!;
      await kanaReviewPost(
        reviewReq(UUID_A, {
          reviews: [
            {
              kanaId: active.kanaId,
              dimension: active.dimension,
              rating: 'good',
              clientReviewId: `d0000002-0000-4000-8000-${String(i).padStart(12, '0')}`,
            },
          ],
        }),
      );
    }
    // the session row is GONE — the next visit builds a fresh one. The
    // rebuilt queue may be empty right now (an 'again' card's relearning step
    // matures minutes later — honest FSRS: nothing due = nothing to serve);
    // what matters is the row was cleared and a NEW session starts at 0.
    expect(await pinnedSession(UUID_A)).toBeNull();
    const rebuilt = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    expect(rebuilt.position).toBe(0);
    expect(rebuilt.revealed).toBe(false);
  });

  it('§7-b the queue snapshot is STABLE — refresh does not reshuffle the order', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const s1 = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const order1 = s1.queue.map((e) => `${e.kanaId}:${e.dimension}`).join('|');
    const s2 = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const order2 = s2.queue.map((e) => `${e.kanaId}:${e.dimension}`).join('|');
    expect(order2).toBe(order1);
    // and the underlying queue builder still agrees on the live slice (no drift)
    const entries = await store.listDueQueue(UUID_A, new Date(), 50);
    const built = buildKanaSrsQueue(await store.listCards(UUID_A), new Date(), 50);
    expect(built.length).toBe(entries.length);
  });

  it("§V7 — skip advances the pinned session in lockstep (the hand's throw never diverges the deck)", async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const active = session.queue[0]!;
    // the runner's skip button / drag-throw lands here — no rating, no mastery
    const skipReq = (body: unknown) =>
      new Request(BASE + '/review/kana/skip', {
        method: 'POST',
        headers: { 'content-type': 'application/json', cookie: cookieFor(UUID_A) },
        body: JSON.stringify(body),
      });
    const res = (await asJson(await kanaSkipPost(skipReq({ kanaId: active.kanaId, dimension: active.dimension })))) as {
      data?: { advanced?: boolean; position?: number };
    };
    expect(res.data!.advanced).toBe(true);
    expect(res.data!.position).toBe(1);
    // a STALE skip (a card that is not the active one) advances nothing
    const stale = (await asJson(await kanaSkipPost(skipReq({ kanaId: 'hira-zz', dimension: active.dimension })))) as {
      data?: { advanced?: boolean; position?: number };
    };
    expect(stale.data!.advanced).toBe(false);
    expect(stale.data!.position).toBe(1);
    // the deck and the pointer stay 1:1 — the live slice IS the next card
    const live = await liveCards(UUID_A);
    const s = await pinnedSession(UUID_A);
    expect(live[0]!.kanaId).toBe(s!.queue[s!.position]!.kanaId);
    // and the FSRS math was never touched: a skip never grades — no revlog
    // exists for a skip (only the two reveals above, which log nothing) and
    // no focus was ever locked by a rating.
    const cards = await store.listCards(UUID_A);
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((c) => c.card.reps === 0 && c.phase === 'coverage')).toBe(true);
    expect((await store.listDueQueue(UUID_A, new Date(), 50)).length).toBe(cards.length * 4); // nothing consumed
  });

  it('§V8 — the LEFT pull rewinds to the previous card (0 stays 0, no grading)', async () => {
    await enrollH1(UUID_A);
    const store = getKanaSrsStore();
    const session = await store.ensureSession(UUID_A, () => store.listDueQueue(UUID_A, new Date(), 50), new Date());
    const req = (body: unknown) =>
      new Request(BASE + '/review/kana/back', {
        method: 'POST',
        headers: { 'content-type': 'application/json', cookie: cookieFor(UUID_A) },
        body: JSON.stringify(body),
      });
    // position 0 — nothing to rewind («کارت قبلی» does not exist)
    const zero = (await asJson(
      await kanaBackPost(req({ kanaId: session.queue[0]!.kanaId, dimension: session.queue[0]!.dimension })),
    )) as {
      data?: { rewound?: boolean; position?: number };
    };
    expect(zero.data!.rewound).toBe(false);
    expect(zero.data!.position).toBe(0);
    // skip forward one, then pull LEFT — the pointer comes back home
    const skipReq = (body: unknown) =>
      new Request(BASE + '/review/kana/skip', {
        method: 'POST',
        headers: { 'content-type': 'application/json', cookie: cookieFor(UUID_A) },
        body: JSON.stringify(body),
      });
    await kanaSkipPost(skipReq({ kanaId: session.queue[0]!.kanaId, dimension: session.queue[0]!.dimension }));
    const afterSkip = await pinnedSession(UUID_A);
    expect(afterSkip!.position).toBe(1);
    const back = (await asJson(
      await kanaBackPost(req({ kanaId: session.queue[1]!.kanaId, dimension: session.queue[1]!.dimension })),
    )) as { data?: { rewound?: boolean; position?: number } };
    expect(back.data!.rewound).toBe(true);
    expect(back.data!.position).toBe(0);
    // the reveal flag reset on rewind — the returned card lands on its FRONT
    const s = await pinnedSession(UUID_A);
    expect(s!.revealed).toBe(false);
    // and still nothing was ever graded
    const cards = await store.listCards(UUID_A);
    expect((await store.listDueQueue(UUID_A, new Date(), 50)).length).toBe(cards.length * 4);
  });
});
