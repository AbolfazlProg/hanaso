/**
 * KANJI-ADAPTIVE-SRS e2e fast-forward (the b3-unlock pattern): registers a
 * fresh account, then topologically completes every prerequisite station
 * up to and including the two DEDICATED KANJI STATIONS (stn-fm01-23-kanji
 * and stn-fm01-kanji-kuni) via the REAL station API — so the browser walk
 * opens /review/kanji with two enrolled kanji cards and their anchor words
 * honestly taught (§۴: the learner gate).
 *
 * Run from the repo root:  npx tsx scripts/b3-qc/kanji-e2e-unlock.ts
 */
import { getChapter } from '../../apps/web/src/modules/curriculum/content';

const BASE = process.env.E2E_BASE ?? 'http://localhost:3100';
const API = `${BASE}/api/curriculum/station`;

interface Node {
  ch: string;
  slug: string;
  prereqs: string[];
  exId?: string;
  answer?: unknown;
}

async function main(): Promise<void> {
  /* 1 — register a fresh account (the session cookie rides the response) */
  const username = `kanji_e2e_${Date.now().toString(36)}`;
  const reg = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: BASE },
    body: JSON.stringify({ username, password: 'Kanji-E2e-Pass-2026' }),
  });
  if (!reg.ok) throw new Error(`register failed: ${reg.status} ${await reg.text()}`);
  const setCookie = reg.headers.get('set-cookie') ?? '';
  const cookie = setCookie.split(';')[0]!;
  console.log(`registered: ${username} (cookie len ${cookie.length})`);

  /* 2 — the station graph up to the two kanji stations */
  const CHAPTERS = ['first-meeting-01'];
  const TARGETS = new Set(['stn-fm01-23-kanji', 'stn-fm01-kanji-kuni']);
  const nodes: Node[] = [];
  const bySlug = new Map<string, Node>();
  for (const ch of CHAPTERS) {
    const chapter = getChapter(ch);
    for (const stn of chapter.stations) {
      const n: Node = { ch, slug: stn.slug, prereqs: [...stn.prerequisites] };
      const exercises = chapter.exercises as Record<
        string,
        { options?: { id: string }[]; chunks?: { id: string }[]; chips?: { id: string }[] }
      >;
      for (const b of stn.blocks as { kind: string; exerciseIds?: string[] }[]) {
        if (n.exId || b.kind !== 'exercise' || !b.exerciseIds) continue;
        for (const id of b.exerciseIds) {
          const ex = exercises[id];
          if (!ex) continue;
          if (ex.options && ex.options.length > 0) {
            n.exId = id;
            n.answer = { kind: 'option', optionId: ex.options[0]!.id };
            break;
          }
          if (ex.chunks && ex.chunks.length > 0) {
            n.exId = id;
            n.answer = { kind: 'order', orderedIds: ex.chunks.map((c) => c.id) };
            break;
          }
          if (ex.chips && ex.chips.length > 0) {
            n.exId = id;
            n.answer = { kind: 'build', chipOrder: ex.chips.map((c) => c.id) };
            break;
          }
          // open-production text attempt (the station route accepts them)
          n.exId = id;
          n.answer = { kind: 'text', text: 'e2e-open-production-attempt' };
          break;
        }
      }
      nodes.push(n);
      bySlug.set(stn.slug, n);
    }
  }

  /* topological pass over the transitive prerequisites of the targets */
  const needed = new Set<string>();
  const visit = (slug: string): void => {
    if (needed.has(slug)) return;
    needed.add(slug);
    const n = bySlug.get(slug);
    if (!n) return; // a prereq outside this chapter (already complete or n/a)
    for (const p of n.prereqs) visit(p);
  };
  for (const t of TARGETS) visit(t);

  const done = new Set<string>();
  const seq: Node[] = [];
  let progress = true;
  while (progress) {
    progress = false;
    for (const n of nodes) {
      if (done.has(n.slug) || !needed.has(n.slug)) continue;
      if (n.prereqs.every((p) => !bySlug.has(p) || done.has(p))) {
        seq.push(n);
        done.add(n.slug);
        progress = true;
      }
    }
  }
  const missing = [...needed].filter((s) => !done.has(s));
  if (missing.length > 0) console.log(`outside-scope prereqs (skipped): ${missing.join(', ')}`);

  const headers = { 'content-type': 'application/json', origin: BASE, cookie };
  let fails = 0;
  for (const r of seq) {
    await fetch(API, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'enter', chapterSlug: r.ch, stationSlug: r.slug }),
    });
    if (r.exId) {
      const res = await fetch(API, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          action: 'grade',
          chapterSlug: r.ch,
          stationSlug: r.slug,
          exerciseId: r.exId,
          attemptNo: 1,
          answer: r.answer ?? { kind: 'option', optionId: 'none' },
        }),
      });
      if (!res.ok) {
        fails += 1;
        console.log(`${r.slug}: GRADE ${res.status} ${(await res.text()).slice(0, 220)}`);
      }
    }
    const res = await fetch(API, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'complete', chapterSlug: r.ch, stationSlug: r.slug, taskCompleted: true }),
    });
    if (!res.ok) {
      fails += 1;
      console.log(`${r.slug}: COMPLETE ${res.status} ${(await res.text()).slice(0, 220)}`);
    }
  }
  console.log(`completed ${seq.length} stations (fails: ${fails})`);
  console.log(`COOKIE=${cookie}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
