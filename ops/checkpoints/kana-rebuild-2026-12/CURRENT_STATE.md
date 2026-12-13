# KANA REBUILD 2026-12 — CURRENT STATE

> Single source of truth for the kana-foundation-01 + kana-expansion-01 rebuild
> mission. If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step (CP-6, updated 2026-12-13 ~10:00)

1. (in flight) Merge the SSH-free deploy pipeline branch (`deploy/ssh-free-production`):
   production-deploy.yml (build -> GHCR SHA tag -> digest -> smoke -> GitHub Release
   manifest), production-verify.yml (public classified verdict),
   infra/deploy/apply-release.sh (VPS pull applier: manifest+digest verify ->
   backup -> migrate -> ops/sql -> staged swap -> tier gates -> auto-rollback),
   learn-kotodama README section 3. Owner directive 2026-12-13: SSH is
   FORBIDDEN. Front server 87.107.129.210 is down independently (app VPS
   45.135.242.140 healthy, tier-1 + tier-2a green).
2. Dispatch production-deploy.yml: target 0d771dc69fb7918b5bc098b913fc1c34b4e110d6,
   version 1.1.0-hanaso34-r01, apply_sql 0019_kana_rebuild_progress_reset.sql.
3. Apply on the VPS via the admin terminal (ttyd): worktree of the merged
   SHA -> apply-release.sh (no SSH, no curl|bash; digest-verified pull).
4. Post-apply QA: tier-1/2a evidence + content QA (both chapters, station
   walk, audio) via local ingress; dispatch production-verify.yml for the
   public verdict (expected DOWN until the front line is fixed - do NOT
   claim public QA).
5. CP-7 checkpoint + final report (station/exercise counts, rule order,
   SHA/CI/QA evidence).
