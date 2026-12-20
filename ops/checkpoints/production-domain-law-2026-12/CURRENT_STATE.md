# PRODUCTION DOMAIN LAW 2026-12 — CURRENT STATE

> Mission 1 (owner order 2026-12-20): fix the `production-verify` scope —
> every live production check must target https://hanaso.ir only.

## Status: DONE + VERIFIED LIVE (2026-12-20)

- **The bug (root-caused)**: `production-verify` polled the RETIRED
  `learn.kotodama.ir` front line — dead (connection timeout) — while real
  production `https://hanaso.ir` served the target release. The last three
  runs on the old domain ended cancelled / cancelled / failure. The last
  release (`1.1.0-hanaso43-r01`, CP-6 of pre-release-review-fixes) could
  never get a public verdict through this workflow.
- **The fix** (PR #304, squash-merged as main `8f661e7c18ee`):
  - `production-verify.yml` — polls `$PRODUCTION_BASE` (**https://hanaso.ir**);
    a workflow-level DOMAIN LAW env validated in step 1 (anything ≠
    hanaso.ir fails the run; kotodama explicitly rejected); a guard step
    checks out the workflows and FAILS the run if ANY active workflow
    references the retired domain as a URL
    (`https://(learn\.)?kotodama\.ir`).
  - `production-deploy.yml` — the same domain law + pre-release public
    probe and the release manifest's `public_base` → https://hanaso.ir;
    workflow renamed `Production Deploy (hanaso.ir)`.
  - `preview-mode-toggle.yml` — all three public probes → hanaso.ir; the
    stale `127.0.0.1:3000` local fallback → **3100** (the real
    host-published port; the container's :3000 is never host-reachable).
  - `infra/deploy/apply-release.sh` — `HANASO_PUBLIC_BASE` default →
    https://hanaso.ir (tier-2a local-SNI gate now checks the REAL
    production vhost; tier-2b message updated). The deploy-dir discovery
    keeps `infra/deploy/learn-kotodama` — a repo PATH the VPS discovery
    depends on, not a domain check.
- **Domain source audit**: the address was NEVER in GitHub secrets/vars
  (6 secrets = credentials only; 0 variables) — it was hardcoded in the
  four files above, now fixed at source. No secret/variable needs
  changing. The legacy `update-hanaso.sh` (superseded, referenced by no
  workflow) and historical docs were intentionally left untouched.
- **Live verification — production-verify run `50616399289` (main,
  SUCCESS)**:
  - `Validate inputs + the production domain law` ✓
  - `Guard — no active workflow may probe the retired domain` ✓
    (`guard OK — no active workflow references the retired domain as a URL`)
  - `Poll the public route until it serves the target release` ✓ —
    **`PUBLIC OK after 10s: {"ok":true,"version":"1.1.0-hanaso43-r01",
    "commit":"e6347c9358ff9db04d678cab001a04f755f79e2f", …}`**
    (https://hanaso.ir/api/health).
  - Sandbox probes at fix time: hanaso.ir healthy / learn.kotodama.ir
    connection-timeout (the dead front line, confirmed from the sandbox).

## Notes for the next session

- The apply-release.sh fix takes effect on the NEXT release apply (the
  applier runs from a worktree of the pipeline commit — releases after
  8f661e7 pick it up automatically; the tier-2a gate will resolve
  hanaso.ir's vhost locally).
- CI on PR #304 itself: run 50614342233 (verify + compose smoke) — success.
