# KANA REBUILD 2026-12 — CHECKPOINT LOG

Running log; newest at the bottom. Every stage: commit, push, test result,
decision, incident. After any session interruption, resume from the last entry.

---

## CP-1 · 2026-12-12 22:38 — content rebuild landed (commit 67c9974)

- Both chapters fully regenerated from the authoring pack via the sandbox
  pipeline; boundary contract applied; batch-3 audio (15 hostwords m4a+opus);
  legacy practice banks deleted; eqa-waivers updated; levels/glyph-budget
  re-pinned. Committed and pushed as `feat(content): kana ch01/01+ rebuild —
  boundary contract + batch-3 audio (CP-1)`.

## CP-2 · 2026-12-12 23:42 — test-suite migration (commit 25261b2)

- Full test suite migrated to the new chapters (unit files re-pinned to the new
  station/exercise ids; old-slug references remapped per MIGRATION-GUIDE).
- `ops/checkpoints/kana-rebuild-2026-12/MIGRATION-GUIDE.md` written (slug map,
  structure facts, rules of engagement).
- Known remaining at that moment: 2 integration-pg failures (below) — CI
  correctly red on them.

## 2026-12-12 23:43 — knowledge-registry release snapshot regenerated (787b6a9)

## 2026-12-12 23:48 — ops(sql) 0019 placeholder (a9ad177)

- `ops/sql/0019_kana_rebuild_progress_reset.sql` committed EMPTY as a
  placeholder — real SQL still owed (see CURRENT_STATE Next step 2).
- CI on a9ad177: unit 145/145 files green; integration-pg RED on exactly two
  tests:
  1. migrate-seed: lessons count expected 89, actual 91 (rebuild changed
     38+20 → 32+28 stations; 1+32+28+30 = 91).
  2. transaction-concurrency: FK violation on old station slug
     stn-kana-h1 (removed by the rebuild).

## CP-3 · 2026-12-13 ~08:00 — integration suite re-pinned + local PG staged

- Session recovered from GitHub (branch tip a9ad177) — NO work lost.
- Staged a portable PostgreSQL 18.7 in the sandbox (PGDG debs extracted
  user-space: postgresql-18 + client-18 + libpq5 + liburing2; pg_ctl on
  127.0.0.1:5433, trust auth, data dir /tmp/pg18data, socket /tmp/pg18sock).
- Test fixes (tests only — content frozen):
  - migrate-seed.spec.ts: lessons 89 → 91, comment documents the rebuild
    truth (1 anchor + 90 stations = 32+28+30).
  - transaction-concurrency.spec.ts: stn-kana-h1 → stn-kana-02-hira-vowels
    (same semantic station — the hiragana vowels station — new deterministic
    content id).
- Local verification, ALL GREEN on real PG 18.7:
  - integration-pg: 15 files, 99 passed + 1 conditional skip
  - unit: 145 files, 1594 tests passed
  - prettier --check / tsc --noEmit / eslint: clean
- CURRENT_STATE.md written; committing + pushing this checkpoint now.

## CP-4 · 2026-12-13 ~08:30 — 0019 progress-reset SQL written + proven

- CP-3 verified on GitHub Actions: ALL THREE CHECKS GREEN (compose smoke incl.
  pgbouncer + backup drill; format/lint/typecheck/test/integration-PG18/
  build/audit/smoke; GHCR image skipped as designed on branch builds).
- `ops/sql/0019_kana_rebuild_progress_reset.sql` — the REAL reset (was an empty
  placeholder since a9ad177). Scope = strictly the two rebuilt chapters, old
  AND new ids (unit ids are uuidv5 of the unchanged chapter slugs):
  station_progress (unit-join), chapter_progress (2 units),
  dialogue_mastery_attempts (kana-welcome-01 + kana-expansion-01 dialogues),
  lesson_progress, practice_sessions skill='kana', learning_object_states
  skill='kana', the whole kana SRS bank (cards/revlogs/sessions — the kana
  bank IS these chapters), fsrs kn-% cards + revlogs, vocab_srs rows
  enrolled from stn-kana-%/stn-kxp-%, review_all sessions with kana queue
  entries, + prune of the stale pre-rebuild content.lessons of the two
  units. Accumulating audit backups (CREATE IF NOT EXISTS + INSERT ON
  CONFLICT DO NOTHING) → re-run-safe; verification SELECT at the end.
  Found + fixed during testing: jsonb containment (`queue @> '[{"kind":
  "kana"}]'`) instead of a text LIKE — jsonb renders `"kind": "kana"` with
  spaces, a LIKE would silently match NOTHING.
- `ops/sql/0019_kana_rebuild_progress_reset_rollback.sql` — restores from the
  audit tables in FK order (lessons first).
- Derivation + proof scripts (committed for re-verification):
  - `apps/web/scripts/kana-rebuild-derive-ids.ts` — the 60 station/unit/
    dialogue uuidv5 ids straight from db/ids.ts + listChapters().
  - `apps/web/scripts/kana-rebuild-0019-itest.ts` — the honest integration
    test: fresh DB (91 lessons) + synthetic PRE-REBUILD state (old-slug
    lessons, old station_progress, kana SRS, kn- fsrs, kana-enrolled vocab,
    review_all queue with kana entries) + CONTROLS that must survive
    (fm01 station/chapter progress, vocab practice, w- fsrs card, fm01 vocab
    card). Result on real PG 18.7: **35/35 PASS** — reset works, controls
    untouched, re-run idempotent, rollback restores (95 lessons back).
- NEXT (CP-5): UNLOCK_ALL_MODE check + the two-chapter access QA on a real
  built app, then merge PR #286 → production pipeline.

## CP-5 · 2026-12-13 ~09:00 — content/registry QA + FULL RUNTIME QA both modes

- Content Validator (`validateChapter` + `validateChapterAgainstDialogue` with
  the REAL dialogue lines): **0 violations for all three bundled chapters**
  (kana-foundation-01, kana-expansion-01, first-meeting-01).
- Structure facts re-proven from the live content: ch01 = 32 stations (30
  core) + 567-exercise bank; kxp = 28 stations (26 core) + 254-exercise bank;
  kxp.prerequisiteChapterSlug = kana-foundation-01.
- Knowledge Registry validator suite: 12/12 pass. Kana integrity +
  visual-confusable guards: all pass.
- RUNTIME QA (production standalone build → real PG → real HTTP, automated in
  `scripts/kana-rebuild-run-runtime-qa.sh`):
  - NORMAL mode (UNLOCK_ALL_MODE off — the real pedagogical path):
    health, register, /learn lists both chapters, ch01 journey lists all 32
    stations, **kxp GATED behind ch01 (prereq wall, no station content)**,
    **all 32 ch01 station pages render**, station GET + complete POST +
    resume anchor verified, hostwords manifest 428 words + real opus/m4a
    bytes serve, kana audio serves. ALL PASSED.
  - UNLOCK mode (= current production env): kxp journey OPEN with all 28
    stations, **all 28 kxp station pages render** too. ALL PASSED.
- Debug finding fixed in the QA driver: the standalone server renames itself
  to `next-server` — killing by "node server.js" leaked the old process, the
  next server hit EADDRINUSE, and the mode-1 QA silently talked to the OLD
  mode-0 server (which is why kxp looked locked). The runner now kills by both
  names AND verifies the port actually freed.
- `pnpm build` (production, standalone) verified locally: BUILD_ID ok.
- NEXT (CP-6): CI green on CP-4/CP-5 → merge PR #286 → VPS backup + 0019 on
  production → GitHub Actions production deploy → post-deploy QA.

## CP-6 · 2026-12-13 ~10:30 — SSH-free deploy pipeline built (branch deploy/ssh-free-production)

- Owner directive (2026-12-13): SSH is FORBIDDEN for deployment; all builds/tests/
  file+image generation in GitHub Actions; GHCR output tagged with the exact commit
  SHA; VPS pulls verified output via HTTPS only; image pulls verified by digest;
  no curl|bash; front server 87.107.129.210 is down as an INDEPENDENT incident
  (app VPS 45.135.242.140 healthy: tier-1 ok:true @25a2373, tier-2a local SNI ok).
- The old production-deploy.yml SSH path FAILED (run 49089637765, step "SSH — run the
  pinned staged updater": SSH server broken). Production remains at 25a2373 (#284).
- New pipeline on `deploy/ssh-free-production`:
  - .github/workflows/production-deploy.yml REWRITTEN: validate 40-hex sha+version →
    public baseline probe (non-fatal) → checkout pinned SHA → buildx push
    ghcr.io/abolfazlprog/hanaso:<sha> (immutable) → digest record → smoke boot of the
    pushed image → refuse duplicate release tags → GitHub Release v<version> with
    manifest.json asset (image, sha256 digest, commit, version, apply_sql list).
    NO SSH anywhere; contents:write + packages:write only.
  - .github/workflows/production-verify.yml (new): public-route verdict workflow,
    classified (PUBLIC OK / PUBLIC DOWN — front-line failure is never reported as a
    deploy failure; app tier judged by apply-release.sh gates instead).
  - infra/deploy/apply-release.sh (new, versioned applier — runs from a worktree of
    the pinned commit, no curl|bash): release-manifest verify (commit+version+
    digest must match exactly) → align /opt/hanaso-src clone to the SHA → .env
    snapshot + verified pg_dump backup → docker pull with RepoDigest==manifest
    digest gate → migrate → ops/sql from the pinned commit with ON_ERROR_STOP →
    staged swap web+worker → tier-1 gate (commit must equal target; auto-rollback
    on failure) → tier-2a local SNI gate (exit 3 on fail, no rollback) → tier-2b
    public probe (classified, non-fatal) → dangling-layer prune + report.
    Exit codes: 0 ok / 1 aborted-before-change / 2 tier-1 rollback / 3 tier-2a.
  - infra/deploy/learn-kotodama/README.md §3 rewritten for the new canonical flow;
    the old SSH+local-build path documented as superseded.
- Verified before shipping: bash -n + shellcheck clean; evidence tables confirmed
  live on production (content.lessons, app.station_progress, app.lesson_progress,
  app.kana_srs_cards); .env untracked (checkout-safe); GHCR package exists (VPS
  pulled 25a2373 from it on Dec 12); VPS /root/.docker/config.json has ghcr auth.
- NEXT (still CP-6): merge this branch → dispatch production-deploy.yml for
  0d771dc69fb7918b5bc098b913fc1c34b4e110d6 @ 1.1.0-hanaso34-r01 with apply_sql
  0019_kana_rebuild_progress_reset.sql → apply via the admin terminal → QA.

## CP-6 · 2026-12-13 ~10:40 — SSH-free pipeline shipped + release built + applied

- PR #287 (squash 1d9db85): production-deploy.yml rewritten SSH-FREE (build on
  GHA → GHCR immutable full-SHA tag → sha256 digest → smoke boot of the pushed
  image → GitHub Release manifest.json, public anonymous HTTPS; the runner
  never touches the VPS), production-verify.yml (public verdict, classified so
  the down front line is never misreported as a deploy failure), and
  infra/deploy/apply-release.sh (owner-run VPS applier: manifest+digest verify
  → align source clone → .env+pg_dump backup → digest-gated docker pull →
  migrate → ops/sql pinned-commit ON_ERROR_STOP → staged swap → tier-1 gate
  w/ auto-rollback → tier-2a local SNI gate → classified non-fatal tier-2b).
  learn-kotodama README §3 documents the new canonical flow. CI green.
- PR #286 closed with a comment (its content had landed on main via the
  direct push of 0d771dc — CI green on that commit).
- Production deploy workflow dispatched for 0d771dc69… @ 1.1.0-hanaso34-r01,
  apply_sql 0019: run 49096506275 ALL GREEN. Release
  v1.1.0-hanaso34-r01 published with manifest.json
  (digest sha256:d46fb5fbbf92c8398af76e9589eafcb0454508312b82a0474692772af204ab8c).
- First apply attempt caught two applier bugs (staging did its job):
  1. the applier worktree was created at the TARGET commit which predates the
     script → PR #288 (54708b7): applier runs from the PIPELINE commit,
     target only needs to exist in the repo.
  2. browser_download_url 302-redirects → curl without -L wrote an empty
     manifest → PR #289 (ba953d2).
- VPS prep via the admin terminal: docker builder cache pruned + the Dec-11
  image (9f764a4) removed (re-pullable from GHCR) → 3.2G free for the pull.

## CP-7 · 2026-12-13 ~11:05 — APPLIED on production + full QA + honest public verdict

- Apply run 2 (/tmp/hanaso-apply-run2.log on the VPS, applier @ ba953d2,
  target 0d771dc69): manifest verified → source clone aligned → .env snapshot
  update-history/20261213-103734.env + verified pg_dump backup
  hanaso-2026-12-13-10-37-38.dump (322,810 B) → image pulled, digest VERIFIED
  → migrate → 0019 applied (progress tables cleared: 52 station_progress,
  264 kana_srs_cards, 150 learning_objects, 58 stale lessons; fm01 controls
  untouched) → staged swap → tier-1 OK (~20s) → tier-2a OK (local SNI) →
  tier-2b DOWN (front line, classified non-fatal) → APPLIED.
- INCIDENT (root-caused + fixed + recovered): the first apply ran migrate
  while .env still pointed at the OLD image, so the seed was the OLD station
  set; 0019 then correctly pruned them as stale → both kana chapters had 0
  lesson rows right after the swap. Recovered by re-running the compose
  migrate one-shot with .env already on the new tag (idempotent upsert):
  content.lessons per unit = fm01 30 / kana-foundation-01 32 /
  kana-expansion-01 28 (+60 kana station rows, anchor present). Fixed for
  every future run in this same PR batch: apply-release.sh now switches
  HANASO_WEB_IMAGE BEFORE migrate (with env restore on migrate failure).
- Production QA through the local ingress (scripts/kana-prod-qa v3, log on
  the VPS): health = 1.1.0-hanaso34-r01 @ 0d771dc69 ✓; register ✓; /learn
  references both chapters ✓; ch01 journey 32 nodes (30 core, first
  stn-kana-01-orientation, last stn-kana-32-drill) ✓; kxp journey 28 nodes
  (26 core, stn-kxp-01-readiness…stn-kxp-28-drill) ✓; kxp open per
  UNLOCK_ALL_MODE=1 (owner open-production directive #282; the prerequisite
  wall itself was proven in CP-5 normal-mode QA); station pages render with
  real content (orientation / long-vowel / kxp readiness) ✓; audio: hostwords
  manifest 428 entries + opus bytes match + kana audio serves ✓; write path
  roundtrip: register → orientation complete (viewed) → grade
  ex-kana-h1-rec-hira-a (correct, feedback + audio) → complete with
  taskCompleted → journey shows 2/30 completed, next stn-kana-03-hira-ka ✓;
  anti-forgery guards correctly REJECT answer-less and task-less completes ✓.
- production-verify.yml run 49100593750: PUBLIC DOWN — honest verdict, the
  front line (87.107.129.210) is an independent incident; no public QA
  success is claimed (owner directive). App tier fully verified via
  tier-1/2a.
- Final report: ops/checkpoints/kana-rebuild-2026-12/FINAL-REPORT.fa.md.
