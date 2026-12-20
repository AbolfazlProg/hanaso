# PRODUCTION DOMAIN LAW 2026-12 — CHECKPOINT LOG

## CP-A · 2026-12-20 — the hanaso.ir domain law (Mission 1 complete)

1. **Found every active old-domain probe** (workflows + the VPS applier):
   production-verify.yml (the poll), production-deploy.yml (name + baseline
   probe + manifest `public_base`), preview-mode-toggle.yml (3 probes + a
   stale `127.0.0.1:3000` local fallback), apply-release.sh (PUBLIC_BASE
   default behind the tier-2a/tier-2b gates).
2. **Domain source audit**: GitHub Actions has 6 secrets (VPS credentials +
   PREVIEW_MODE_KEY + TTYD_BASIC) and 0 variables — the address was
   hardcoded in the four files, never in secrets/vars. Fixed at source;
   nothing to change in secret-land.
3. **Guard added** (the «محافظ اعتبارسنجی» order): production-verify.yml now
   (a) validates `$PRODUCTION_BASE` is exactly `https://hanaso.ir` and (b)
   greps ALL active workflows for `https://(learn\.)?kotodama\.ir` — a run
   fails closed if the retired front line sneaks back as a URL.
4. **Validated locally**: `bash -n` on apply-release.sh; YAML parse of all
   three workflows; the guard pattern dry-run — zero URL-form references
   left in `.github/workflows/` (only `infra/deploy/learn-kotodama` PATHS
   and historical prose remain, both intentional).
5. **Branch `ops/production-verify-hanaso-ir` @ `0032f93` pushed → PR #304 →
   CI run 50614342233 success → squash-merged as main `8f661e7c18ee`.**
6. **The fixed workflow RAN for real**: dispatch on main → run
   **50616399289 → SUCCESS**: domain law ✓, guard ✓
   (`guard OK — no active workflow references the retired domain as a URL`),
   poll of https://hanaso.ir ✓ → **`PUBLIC OK after 10s:
   {"ok":true,"version":"1.1.0-hanaso43-r01","commit":"e6347c9358ff…"}`**.
   The first PUBLIC OK this workflow has ever produced — on the REAL
   production domain.
7. Post-merge main CI (verify + compose smoke on 8f661e7): green.

No production data touched (workflow-only fix). The apply-release default
activates on the next release apply.
