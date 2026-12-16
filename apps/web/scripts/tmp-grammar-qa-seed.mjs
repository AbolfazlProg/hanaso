#!/usr/bin/env node
/**
 * GRAMMAR-REVIEW CP-2 — QA seeding: a preview learner completes the WHOLE
 * FM01 chapter through the REAL station API (graded correctly, answer key
 * from the h21 e2e dump) — the grammar cards enroll through the real
 * grammar/structure station path.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = process.env.QA_BASE ?? 'http://127.0.0.1:3100';
const KEY = '/tmp/h21-e2e-key.json';
const key = JSON.parse(readFileSync(KEY, 'utf8'));

let cookie = '';
const jar = new Map(); // name → {value, path, domain}
function absorb(res) {
  // collect EVERY set-cookie (the preview cookie + the session id)
  const raw = res.headers.getSetCookie?.() ?? [];
  for (const sc of raw) {
    const [pair, ...attrs] = sc.split(';');
    const eq = pair.indexOf('=');
    const name = pair.slice(0, eq).trim();
    const value = pair.slice(eq + 1);
    let path = '/';
    let httpOnly = false;
    for (const a of attrs) {
      const t = a.trim().toLowerCase();
      if (t.startsWith('path=')) path = a.trim().slice(5);
      if (t === 'httponly') httpOnly = true;
    }
    jar.set(name, { value, path, httpOnly });
  }
  const sc = res.headers.get('set-cookie');
  if (sc) cookie = sc.split(';')[0];
}
function cookieHeader() {
  return [...jar.entries()].map(([n, c]) => `${n}=${c.value}`).join('; ');
}
async function post(path, body) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: BASE, cookie: cookieHeader() },
    body: JSON.stringify(body),
  });
  absorb(res);
  return res;
}

const answerOf = (q) => {
  if (q.answerKind === 'option') return { kind: 'option', optionId: q.correctOptionId };
  if (q.answerKind === 'order') return { kind: 'order', orderedIds: q.correctOrder ?? [] };
  if (q.answerKind === 'build') return { kind: 'build', chipOrder: q.acceptedChipOrder ?? [] };
  return { kind: 'option', optionId: q.correctOptionId };
};

const CH = 'first-meeting-01';
const main = async () => {
  // 1) the preview learner cookie (no registration — the QA path). Manual
  //    redirect: the 302's set-cookie must be absorbed before following.
  const enter = await fetch(`${BASE}/preview/enter?key=qa-preview-key`, { redirect: 'manual' });
  absorb(enter);
  console.log('preview enter:', enter.status, 'cookies so far:', [...jar.keys()].join(', '));

  // 2) walk the FM01 stations in the key's order — grade + complete
  const stations = key.stations.filter((s) => s.slug.startsWith('stn-fm01'));
  console.log('fm01 stations:', stations.length);
  let completed = 0;
  let failed = [];
  for (const st of stations) {
    await post('/api/curriculum/station', {
      action: 'enter',
      chapterSlug: CH,
      stationSlug: st.slug,
    });
    for (const b of st.blocks ?? []) {
      for (const q of b.questions ?? []) {
        if (!q.correctOptionId && q.answerKind === 'option') continue; // unresolvable — skip
        const res = await post('/api/curriculum/station', {
          action: 'grade',
          chapterSlug: CH,
          stationSlug: st.slug,
          exerciseId: q.id,
          attemptNo: 1,
          answer: answerOf(q),
        });
        const j = await res.json().catch(() => ({}));
        if (!j?.correct && q.answerKind !== 'text') {
          failed.push(`${st.slug}/${q.id}`);
        }
      }
    }
    const done = await post('/api/curriculum/station', {
      action: 'complete',
      chapterSlug: CH,
      stationSlug: st.slug,
      taskCompleted: true,
      score: 1,
    });
    if (done.status === 200) completed += 1;
    else {
      const t = await done.text();
      failed.push(`${st.slug} COMPLETE ${done.status}: ${t.slice(0, 120)}`);
    }
  }
  console.log('completed:', completed, '/', stations.length);
  if (failed.length > 0) console.log('failures:', failed.slice(0, 8));

  // 3) the review hub visit fires the backfill (grammar cards enroll)
  const hub = await fetch(`${BASE}/review`, { headers: { cookie: cookieHeader() } });
  console.log('hub visit:', hub.status);
  await new Promise((r) => setTimeout(r, 2000));

  // 4) the hub API stats — the grammar category must now be alive
  const statsRes = await fetch(`${BASE}/api/review/stats`, { headers: { cookie } });
  const stats = await statsRes.json().catch(() => null);
  const g = stats?.data?.stats?.grammar ?? stats?.data?.grammar;
  console.log('grammar stats:', JSON.stringify(g));

  writeFileSync(
    '/tmp/qa-grammar-cookie.txt',
    JSON.stringify(
      [...jar.entries()].map(([name, c]) => ({ name, ...c })),
      null,
      1,
    ),
  );
  console.log('SEED DONE — cookies saved:', [...jar.keys()].join(', '));
};
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
