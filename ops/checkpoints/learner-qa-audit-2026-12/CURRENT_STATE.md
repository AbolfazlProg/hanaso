# LEARNER-QA-AUDIT 2026-12 — CURRENT STATE

> Single source of truth for the mission «آزمون واقعی HANASO از دید زبان‌آموز».
> Read this file first, then CHECKPOINT_LOG.md. Findings live in
> `docs/qa/learner-qa-audit-2026-12/LEARNER_QA_AUDIT.md` (+ `LEARNER_QA_FINDINGS.json`).

## Mission (short)

Walk the real product in a real browser as a beginner learner: Lesson 1 N5 (reference +
regression: station 02, review items, completion, return to the path, review after the lesson,
card facets) and ALL 30 stations of Lesson 2 N5. Record every problem a learner can hit
(teaching quality, exercise clarity/answers, hints, feedback, prerequisites, Japanese
correctness, RTL/LTR rendering, Review/FSRS, general UX) in an Issue Register, fix by priority
(P0 → P3) with regression tests, re-test as a learner, release on the official path, verify.

## Baseline (CP0 — 2026-12-29)

- Production: `1.1.0-hanaso58-r02` @ `a577dfc8` (health endpoint; matches the previous report).
- Repo: main `3cfab667`; audit branch `audit/learner-qa-2026-12`.
- Operator sandbox was recycled before this mission: the local clone, the secrets file and the
  ops terminal driver were rebuilt (repo re-cloned; ops credential re-read from the uploaded
  handoff doc; GitHub token re-stored from the mission brief). Nothing on the server changed.
- QA accounts on production (read-only query): `qa_v52_3538`, `qa_v52_4724`, `qa_owner_chk1`
  (empty); `qa_l02_review` (1 completed station, 1 vocab + 5 fsrs cards); `qa_l02_cp2`
  (15 completed stations, 32 vocab + 5 fsrs cards). Their passwords were lost with the recycled
  secrets file → they cannot be logged into; their data is left untouched.
- Fresh learner identity for this audit: `qa_l03_learner` (registered through the public signup
  UI — test-only, clearly QA-named). Password only in the operator's secrets file.
- Audio: out of scope (no generation); its presentation is audited.

## Status

- [x] CP0 — baseline (production, repo, QA data, environment)
- [x] CP1 — Lesson 1 audit (all 31 stations walked end-to-end; station 02 in depth; review/FSRS; 20 findings so far)
- [x] CP2 — Lesson 2 stations 01–10 (walked; 28 findings so far)
- [x] CP3 — Lesson 2 stations 11–20 (walked; 30 findings so far)
- [x] CP4 — Lesson 2 stations 21–30 (+ chapter gate walked twice)
- [x] CP5 — register complete + prioritisation (audit closed)
- [x] CP6 — fix P0 (none in the register)
- [x] CP7 — fix P1 (7/7 fixed at the root, regression tests)
- [x] CP8 — fix P2/P3 (28/29 fixed; L3-0005 = owner decision)
- [x] CP9 — regression + learner re-test (automated; browser re-test runs on production in CP12)
- [ ] CP10 — PR + CI
- [ ] CP11 — production release
- [ ] CP12 — production verification + final report

## CP1 result (2026-12-30)

- Lesson 1 (`first-meeting-01`): **31/31 stations** walked in the real UI as `qa_l03_learner`
  (desktop 1280×900 + mobile 390×844 screenshots per slide, geometric bidi probe per slide).
  Wrong → hint → right path exercised on every exercise; kanji writing stepper (人, 国) completed
  with real mouse strokes; open-production stations exercised (self-assessed attempt + model answer).
- Review after Lesson 1: 48 due cards (33 vocab · 2 kanji · 6 grammar · 7 expressions); vocab,
  grammar and expression cards render with correct facets; flip = `reveal` only; grading moves FSRS.
- Findings: **20** (5 P1 · 7 P2 · 8 P3). Details in `LEARNER_QA_FINDINGS.json`.
- Sandbox recycle on 2026-12-30: repo re-cloned into the workspace (`work/hanaso`), ops secret and
  git credential re-created from the owner-supplied sources; the QA browser session survived.
- Next: CP2–CP4 (Lesson 2 stations 03–30, sequential single-session walks).

## CP4 result (2026-12-30)

- Lesson 2 stations 21–30 walked sequentially in the real UI as `qa_l03_learner` (21 numbers
  11–99, 22 counting people, 23 family-size question, 24 mixed practice, 25 transfer, 26 kanji 母,
  27 kanji 父, 28–30 optional); every slide read, every exercise wrong → hint → right. Notes in the
  audit tables.
- Chapter gate (`/learn/n5-lesson-02/assessment`, 24 questions) walked twice (last option / first
  option); all 24 prompts, options and feedback captured (`qa-out/l02-gate-walk*.json`).
- Journey page before the gate: «۲۷ ایستگاه مسیر اصلی انجام شد» → gate unlocked (direct entry
  before completion returns the honest «دروازهٔ فهم هنوز بسته است»).
- New findings: gate shows the correct answer above the options on 24/24 questions (L3-0032, P1);
  gate intro promises listening questions but the bank has none (L3-0033); result screen has no
  retry action (L3-0034); duplicated correct-answer line (L3-0035); unlabeled answered counter
  (L3-0036); L2 kanji stations promise writing practice as plain text (L3-0037); blank markers
  (L3-0038); play-control state (L3-0039).
- Register after CP4: 36 findings (7 P1 · 13 P2 · 16 P3).
- Next: CP5 (register finalisation: merges, corrections, evidence check, priorities).

## CP5 result — audit closed (2026-12-30)

- Coverage: Lesson 1 31/31 stations · 124 exercises; Lesson 2 30/30 stations · 136 exercises;
  chapter gate 24 questions (twice); review hub after each lesson. Total 61 stations, 260 exercises.
- Final register: **36 findings — 0 P0 · 7 P1 · 13 P2 · 16 P3** (`LEARNER_QA_FINDINGS.json`).
  Reconciled with earlier checkpoints: 14 → 20 → 28 → 30 (+1) → 36; nothing dropped. Merges:
  L3-0014 + L3-0029 → L3-0004 (hint reveals the answer, 25 instances); L3-0016 withdrawn after a
  controlled re-test (the play button does play — a placeholder tone) and folded into L3-0017.
  L3-0030 raised P3 → P2 (49 text-only exercises labelled «شنیداری»).
- Evidence: `docs/qa/learner-qa-audit-2026-12/evidence/` (referenced screenshots, text captures
  archive, register source, audio check). No secrets, no learner data.
- Production untouched (read-only DB checks). QA data: `qa_l03_learner` only.
- Next: CP6 (P0: none) → CP7 P1 fixes with regression tests.

## CP6 — P0 remediation (2026-12-30)

- The register has no P0 finding → nothing to fix; recorded for traceability.

## CP7 — P1 remediation (2026-12-30)

- L3-0008 station titles: engine `titleFa` on the draft station + 30 authored headings (regenerated via the official pipeline).
- L3-0009 この→این: 35 Lesson-1 strings.
- L3-0013 そうですか cloze: blanks です; three verbatim duplicates (two found by the new regression test) became gist checks.
- L3-0017 honest audio: `/poc-audio/` entries never reach line controls; disabled control + honest note (no new audio generated).
- L3-0021/L3-0022: block titles never a goal id (hard compile guard C-TITLE-LEAK); «عبارت کلیدی» label.
- L3-0028: one answer tray per ordering exercise.
- L3-0032: gate answer-leak law (compile + runtime guard) — 24/24 items clean.
- Quality gate: typecheck ✓ · vitest 227 files / 2536 tests ✓ · eslint ✓ · EQA ✓ · production build ✓.

## CP8 — P2/P3 remediation (2026-12-30)

- Fixed (28): L3-0003, 0010, 0012, 0015, 0018, 0020, 0022*, 0023, 0025, 0030, 0031, 0037, 0004, 0006, 0007, 0011, 0019, 0024 (prompt), 0026, 0027, 0033–0036, 0038, 0039, 0001, 0002.
- Open (1): L3-0005 — two transliteration standards exist (`translit-standard.ts` vs `vocab-srs/pronunciation.ts`), each with its own tests; unifying is an owner decision.
- Lesson 2 regenerated through `build-n5l02-yaml.py` → `publish-n5l02.ts`; Lesson 1 content pack through `extract-chapter.ts` → `generate-pack.ts`.
- Next: CP9 learner re-test on a real build, CP10 PR + CI, CP11 release, CP12 production verification.

## CP9 — regression + learner re-test (2026-12-30)

- Full gate on the remediation branch: typecheck ✓ · vitest 227 files / 2538 tests ✓ (incl. 29 learner-QA regressions + 2 MasteryGate render contracts) · eslint ✓ · EQA ✓ · `next build` ✓.
- Component-level learner contract for the gate verified in jsdom (no answer above the options, honest intro copy, labelled counter, single «پاسخ درست» line, real «آزمون دوباره»); `/login` and `/signup` redirect verified on a local dev server (308).
- A logged-in local walk was not possible: authentication requires PostgreSQL and the sandbox has no database (stores fall back to memory, auth does not). The real-browser learner re-test therefore runs on production immediately after the release (CP12) — stated plainly here, not claimed as done.
- Next: CP10 PR + CI.
