# LEARNER-QA-AUDIT 2026-12 — CHECKPOINT LOG

## CP0 — baseline (2026-12-29)

- Production `1.1.0-hanaso58-r02 @ a577dfc8` confirmed via /api/health.
- Branch `audit/learner-qa-2026-12` from main `3cfab667`.
- QA data on production recorded (read-only): qa_l02_cp2 (15 stations, 32+5 cards),
  qa_l02_review (1 station, 1+5 cards), three empty qa_v52/qa_owner accounts.
- Audit method: real Chromium (agent-browser) driving the production UI as a fresh learner;
  per slide the DOM text is captured, every exercise is answered wrong-then-right with the
  hint ladder read, a geometric bidi probe runs at 1280×900 and 390×844, screenshots are kept
  as evidence. Answer keys from the published module are used ONLY to drive the UI.

## CP1 (in progress) — Lesson 1 audit (2026-12-29)

- Walked with the real UI (desktop 1280 + mobile 390, screenshots per slide): stations 01–09,
  11–15 of Lesson 1 plus the review hub (`/review`, `/review/all`) as `qa_l03_learner`.
- Review/FSRS verified (read-only DB): 4 vocab cards enrolled by station 02 (watashi, san,
  daigaku, sensee); one «خوب» each → state Learning, stability 2.31, due +10 min, 4 revlogs;
  flip sends only `reveal` (no FSRS event); end-of-session shows the honest «جلوتر از موعد» state.
- Findings so far: 14 (3 P1, 4 P2, 7 P3) — see `LEARNER_QA_FINDINGS.json`. P1: Lesson 2 station
  titles are the author's objective sentences (28/30); この used for «این» in 29 Lesson-1
  strings; そうですか cloze shows «___か» without です and is duplicated.
- Walker tooling: `scripts/qa/{walk.mjs,step.js,batch.mjs,report.py,findings.py,build-docs.py}`
  (operator sandbox, not in the repo).

## CP1 — Lesson 1 audit complete (2026-12-30)

- Clean sequential re-walks (single browser session, no parallel load) of the stations whose first
  pass was incomplete: 16-grammar-kara, nationality-vs-origin, 17-practice, 09/18-integrate,
  23-kanji, kanji-kuni, opt-countries/jobs/review-desu/drill/idioms, plus 02-vocab, nationality,
  desune, 12-grammar-mo, reactions. Coverage: 31/31 stations, 124/124 exercises wrong-path captured.
- Audio checks (read-only): Lesson 2 dialogue «play» files are synthetic tones (ASR control on
  Lesson 1 succeeds) → L3-0017; the «فقط گوش کن» exercise play button is dead → L3-0016.
- Register: 20 findings (5 P1 · 7 P2 · 8 P3); register and audit draft rebuilt into docs/qa.
- Audit: L01 complete | 20 findings | 7 P2 | 5 P1 | 0 P0

## CP2 — Lesson 2 stations 01–10 (2026-12-30)

- Walked 03–10 sequentially (01–02 earlier); every slide read, every exercise wrong → hint → right.
- New findings: English slide titles (43 blocks), «هایلایت:» meta lines (58), fused scene romaji,
  untaught じゃありません (5 places), duplicated answer trays in station 09, fragment distractors,
  «دو قطعه» feedback for three tiles, redundant reading parentheses.
- Audit: L02 Stations 01–10 complete | 28 findings | 10 P2 | 7 P1 | 11 P3 | 0 P0

## CP3 — Lesson 2 stations 11–20 (2026-12-30)

- Walked 11–20 sequentially; every slide read, every exercise wrong → hint → right.
- New findings: hint that names the distinguishing particle (station 15), «شنیداری» label on text-only
  exercises, English body phrase «the politeness ladder» (station 17).
- Audit: L02 Stations 11–20 complete | 30 findings | 10 P2 | 7 P1 | 13 P3 | 0 P0

## CP4 — Lesson 2 stations 21–30 + chapter gate (2026-12-30)

- Walked 21–30 sequentially; every slide read, every exercise wrong → hint → right. The chapter
  gate (24 questions) was walked twice and every prompt/option/feedback captured.
- New findings: gate answer reveal (P1), gate copy/retry/feedback/counter, kanji writing practice
  missing in L2, blank markers, play-control state.
- Audit: L02 Stations 21–30 + gate complete | 36 findings | 13 P2 | 7 P1 | 16 P3 | 0 P0

## CP5 — Final Audit Register (2026-12-30)

- Register finalised: 36 findings (7 P1 · 13 P2 · 16 P3 · 0 P0); duplicates merged (L3-0014,
  L3-0029 → L3-0004; L3-0016 → L3-0017 after re-test), priorities confirmed (L3-0030 → P2),
  every evidence path verified, evidence copied into `docs/qa/…/evidence/`.
- Coverage totals: 61 stations, 260 exercises, 24 gate questions, 2 review sessions.

Audit: Lesson 1 + Lesson 2 + gate complete | 36 findings | 13 P2 | 7 P1 | 16 P3 | 0 P0

## CP6 — P0 Remediation (2026-12-30)

- No P0 finding exists in the register; nothing to fix.

## CP7 — P1 Remediation (2026-12-30)

- All 7 P1 findings fixed at the root with regression tests (`tests/unit/learner-qa-regression.test.ts`).
- Gate: typecheck, 2536 unit tests, eslint, EQA and the production build are green.

## CP8 — P2/P3 Remediation (2026-12-30)

- 28 of 29 P2/P3 findings fixed; L3-0005 left open for an owner decision (two transliteration standards).
- Content regenerated only through the official pipelines; no hand-edited generated file.

Remediation: 35 fixed | 7 P1 | 13 P2 (1 open) | 16 P3 | 0 P0

## CP9 — Regression + Learner Re-test (2026-12-30)

- Gate green: typecheck, 2538 unit tests, eslint, EQA, production build. Gate render contract + redirects verified locally.
- Logged-in browser re-test deferred to production (no database in the sandbox for local auth).

Regression: 2538 tests green | 31 learner-QA cases | browser re-test → CP12

## CP10 — PR + CI (2026-12-29)

- PR #337 (`audit/learner-qa-2026-12`, squash → `88174e0e`): CI green — format, lint, typecheck, unit + integration
  (PG18), build, audit, smoke, compose smoke.
- PR #338 (`audit/learner-qa-2026-12-followup`, squash → `85127f04`): CI run 52632390704 green.
- PR #339 (`fix/learner-qa-cloze-single-blank`, squash → `80c07071`): CI green.

PR + CI: #337 + #338 + #339 merged | CI green on all | 42 findings | 41 fixed | 1 open (owner decision)

## CP11 — Production release (2026-12-29)

- `1.1.0-hanaso59-r01` @ `88174e0e` — deploy run 52622482385, apply log `/tmp/hanaso-apply-h59-r01.log`
  (`REPORT: APPLIED …`, digest `sha256:444f6347…`), verify run 52623627691 green.
- `1.1.0-hanaso59-r02` @ `85127f04` — deploy run 52633846703, apply log `/tmp/hanaso-apply-h59-r02.log`
  (`REPORT: APPLIED …`, digest `sha256:1ed363f6…`), verify run 52635660004 green; rollback image `88174e0e` kept.
- `1.1.0-hanaso59-r03` @ `80c07071` — deploy run 52640368630, apply log `/tmp/hanaso-apply-h59-r03.log`
  (`REPORT: APPLIED …`, digest `sha256:932e0c99…`), verify run 52641630975 green; rollback image `85127f04` kept.
- Official path only (GitHub → GHCR → VPS via ttyd). No SSH deploy, no SQL, no data reset; production DB read-only.

Release: 1.1.0-hanaso59-r01 + r02 + r03 live | health serves the released commit | verify workflows green

## CP12 — Production verification (2026-12-29/30)

- Real-browser re-test after r01 (19 stations, 81 exercises, gate, library, review hub, redirects) and after r02
  (gate, stations 03/07/19/23/25/28, review hub). Findings L3-0019, L3-0040…L3-0045 verified on r02
  (L3-0041's last single-width blank → verified on r03).
- New findings recorded honestly (6 + 1 ineffective fix); register 42 findings, 41 fixed, 1 open (L3-0005).

Audit: Lesson 1 (31 stations) + Lesson 2 (30 stations) + gate (24 q) | 42 findings | 15 P2 | 7 P1 | 20 P3 | 0 P0 | fixed 41 | open 1 (owner decision)
