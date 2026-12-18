/**
 * KANA REBUILD CP-5 — RUNTIME QA against the real production build.
 *
 * Exercises the REAL learner surface: chapter index, both journeys, all
 * station pages (with a REAL registered account — the study gate requires
 * one), the station completion API, and the audio CDN paths.
 *
 * Usage: QA_BASE=... QA_UNLOCK=0|1 node scripts/kana-rebuild-runtime-qa.mjs
 * (expects the standalone server ALREADY RUNNING — see run-runtime-qa.sh)
 */
const BASE = process.env.QA_BASE ?? 'http://127.0.0.1:3111';
const UNLOCK = process.env.QA_UNLOCK === '1';

let failures = 0;
let cookie = '';
function check(label, ok, detail = '') {
  if (!ok) failures += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);
}

function absorb(res) {
  const sc = res.headers.get('set-cookie');
  if (sc) cookie = sc.split(';')[0];
}

async function get(path) {
  const res = await fetch(BASE + path, { redirect: 'manual', headers: { cookie } });
  absorb(res);
  return res;
}

async function post(path, body, origin = true) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(origin ? { origin: BASE } : {}),
      cookie,
    },
    body: JSON.stringify(body),
  });
  absorb(res);
  return res;
}

const CH01 = 'kana-foundation-01';
const KXP = 'kana-expansion-01';

async function main() {
  // ——— 0) health ———
  const health = await get('/api/health');
  check('GET /api/health → 200', health.status === 200);
  const hj = await health.json().catch(() => ({}));
  check('health ok:true', hj.ok === true);

  // ——— 0b) a REAL account (the study gate: guests browse lists, only
  // accounts read stations) — unique per run so re-runs never collide ———
  const uname = `qa_kana_${Date.now().toString(36)}`;
  const reg = await post('/api/auth/register', { username: uname, password: 'Qa!Kana#2026-12-Rebuild' });
  const regJ = await reg.json().catch(() => ({}));
  check(
    'register account → 2xx ok',
    reg.status >= 200 && reg.status < 300 && regJ?.ok !== false,
    `status=${reg.status} ${JSON.stringify(regJ).slice(0, 100)}`,
  );

  // ——— 1) the learn index ———
  const learn = await get('/learn');
  const learnHtml = await learn.text();
  check('GET /learn → 200', learn.status === 200);
  check('/learn lists both chapters', learnHtml.includes(CH01) && learnHtml.includes(KXP));

  // ——— 2) ch01 journey: all 32 stations visible ———
  const j1 = await get(`/learn/${CH01}/journey`);
  const j1Html = await j1.text();
  check(`GET /learn/${CH01}/journey → 200`, j1.status === 200);
  const j1Slugs = [...new Set(j1Html.match(/stn-kana-\d+-[a-z-]+/g) ?? [])];
  check(`journey lists all 32 ch01 stations`, j1Slugs.length === 32, `found ${j1Slugs.length}`);

  // ——— 3) the kxp chapter gate ———
  const jk = await get(`/learn/${KXP}/journey`);
  const jkHtml = await jk.text();
  check(`GET /learn/${KXP}/journey → 200`, jk.status === 200);
  const jkSlugs = [...new Set(jkHtml.match(/stn-kxp-\d+-[a-z-]+/g) ?? [])];
  if (UNLOCK) {
    check('UNLOCK mode: kxp journey OPEN — stations visible', jkSlugs.length === 28, `found ${jkSlugs.length}`);
  } else {
    check(
      'NORMAL mode: kxp journey GATED (fresh learner hits the prereq wall — no station content)',
      jkSlugs.length === 0 && jkHtml.includes('قفل'),
    );
  }

  // ——— 4) EVERY station page of the reachable chapters renders ———
  async function walkStationPages(chapterSlug, slugs, expect) {
    let ok = 0;
    const bad = [];
    for (const slug of slugs) {
      const r = await get(`/learn/${chapterSlug}/journey/${slug}`);
      const html = await r.text();
      const good = r.status === 200 && html.length > 5000 && !html.includes('Application error');
      if (good) ok += 1;
      else bad.push(`${slug}:${r.status}:${html.length}`);
    }
    check(
      `all ${expect} ${chapterSlug} station pages render (200, real content)`,
      ok === expect && slugs.length === expect,
      `ok=${ok}/${slugs.length}${bad.length ? ' bad: ' + bad.slice(0, 3).join(' | ') : ''}`,
    );
  }
  await walkStationPages(CH01, j1Slugs, 32);
  if (UNLOCK) await walkStationPages(KXP, jkSlugs, 28);

  // ——— 5) the station API: resume anchor + a real completion ———
  const st = await get(`/api/curriculum/station?chapter=${CH01}&station=stn-kana-01-orientation`);
  check('GET station state → 200', st.status === 200);
  const stj = await st.json().catch(() => ({}));
  check(
    'station state shape ok',
    stj?.data?.state === null || stj?.data?.state?.stationSlug,
    JSON.stringify(stj).slice(0, 100),
  );

  const done = await post('/api/curriculum/station', {
    action: 'complete',
    chapterSlug: CH01,
    stationSlug: 'stn-kana-01-orientation',
    taskCompleted: true,
  });
  const doneJ = await done.json().catch(() => ({}));
  check(
    'POST station completion → recorded',
    done.status === 200 && doneJ?.ok === true,
    JSON.stringify(doneJ).slice(0, 140),
  );

  const st2 = await get(`/api/curriculum/station?chapter=${CH01}&station=stn-kana-01-orientation`);
  const st2j = await st2.json().catch(() => ({}));
  check(
    'resume anchor now reads the completed state',
    st2j?.data?.state?.status === 'completed',
    JSON.stringify(st2j?.data?.state ?? {}).slice(0, 100),
  );

  // ——— 6) audio paths serve ———
  const manifest = await get('/audio/hostwords/manifest.json');
  check('hostwords audio manifest → 200', manifest.status === 200);
  const mj = await manifest.json().catch(() => null);
  const first = mj?.entries ? Object.values(mj.entries)[0] : null;
  check('manifest carries entries', !!first, first ? `${Object.keys(mj.entries).length} words` : 'none');
  if (first?.file) {
    for (const ext of ['opus', 'm4a']) {
      const a = await get(`/audio/hostwords/${first.file}.${ext}`);
      check(
        `audio serves: /audio/hostwords/${first.file}.${ext}`,
        a.status === 200 && Number(a.headers.get('content-length') ?? 0) > 1000,
      );
    }
  }
  const kanaAudio = await get('/audio/kana/kn-hira-a.opus');
  check('kana audio serves: /audio/kana/kn-hira-a.opus', kanaAudio.status === 200);

  console.log(
    `\nRUNTIME QA ${UNLOCK ? '(unlock mode)' : '(normal mode)'}: ${failures === 0 ? 'ALL PASSED' : failures + ' FAILURES'}`,
  );
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
