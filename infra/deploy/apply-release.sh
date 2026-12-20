#!/usr/bin/env bash
# =============================================================================
# HANASO apply-release — the SSH-FREE VPS applier (KANA-REBUILD CP-6, 2026-12-13)
# =============================================================================
# Owner-run, PULL-based production applier for https://hanaso.ir.
# Consumes the verified release published by the GitHub Actions pipeline
# (production-deploy.yml -> GHCR image + GitHub Release manifest.json) and
# applies it on this server. It never builds anything (this 19GB 1-core host
# cannot fit builds — images are built by GitHub Actions) and it is never
# driven over SSH (the owner runs it from the admin terminal).
#
# FLOW (staged, fail-closed — mirrors update-hanaso.sh v3.0 discipline):
#   preflight -> manifest verify (digest + commit + version) -> align the
#   source clone to the pinned SHA -> .env + database backup -> image pull
#   with DIGEST verify -> switch HANASO_WEB_IMAGE in .env (so migrate runs
#   on the NEW image's migrations + seed) -> migrate (drizzle + seeds) ->
#   ops/sql (pinned commit, ON_ERROR_STOP) -> staged swap (web + worker) ->
#   tier-1 gate (local health, commit must equal target) -> auto-rollback
#   on tier-1 failure -> tier-2a gate (local ingress, real SNI) -> tier-2b
#   public probe (classified, NON-fatal: the shared front line is an
#   independent incident and never judges the deploy).
#
# INTEGRITY RULES
#   - The GitHub Release manifest is the single source of truth: its commit
#     and version must match the requested target EXACTLY, and the pulled
#     image's RepoDigest must equal the manifest digest before ANY change.
#   - No curl|bash: every applied file (compose, ops/sql, this script itself)
#     comes from a git commit — the script from the pipeline commit's worktree,
#     the target files from $SRC_DIR aligned to the pinned release commit.
#   - The production .env is never printed; only key names and image tags.
#
# USAGE (from a worktree of the pipeline commit that ships this script — the
#   TARGET release itself is the HANASO_TARGET_SHA below)
#   HANASO_TARGET_SHA=<40-hex release> HANASO_TARGET_VERSION=<label> \
#     bash /tmp/hanaso-apply/infra/deploy/apply-release.sh
#
# ENV OVERRIDES (all optional)
#   HANASO_SRC_DIR       source clone aligned to the target (default /opt/hanaso-src)
#   HANASO_DEPLOY_DIR    compose + .env dir (auto-discovered by default)
#   HANASO_RELEASE_TAG   GitHub Release tag (default v<version>)
#   HANASO_PUBLIC_BASE   public base URL (default https://hanaso.ir — the ONLY
#                        production domain; the retired kotodama front line
#                        must never be re-introduced here)
#   HANASO_FORCE         1 = re-apply even if already serving the target
#   HANASO_REPO_API      GitHub API base (default AbolfazlProg/hanaso, anonymous)
#
# EXIT CODES
#   0  applied, tier-1 + tier-2a green (tier-2b reported separately)
#   1  aborted BEFORE any server change (verify/backup/pull/migrate/sql failed)
#   2  tier-1 failed after the swap -> app rolled back automatically
#   3  applied + tier-1 green, tier-2a (local ingress) failed -> investigate
# =============================================================================
set -euo pipefail

TARGET_SHA="${HANASO_TARGET_SHA:-}"
TARGET_VERSION="${HANASO_TARGET_VERSION:-}"
RELEASE_TAG="${HANASO_RELEASE_TAG:-v${TARGET_VERSION}}"
SRC_DIR="${HANASO_SRC_DIR:-/opt/hanaso-src}"
PUBLIC_BASE="${HANASO_PUBLIC_BASE:-https://hanaso.ir}"
PUBLIC_HOST="$(printf '%s' "$PUBLIC_BASE" | sed 's#^https\?://##; s#[:/].*$##')"
FORCE="${HANASO_FORCE:-0}"
REPO_API="${HANASO_REPO_API:-https://api.github.com/repos/AbolfazlProg/hanaso}"
LOCAL_HEALTH="http://127.0.0.1:3100/api/health"
TS="$(date '+%Y%m%d-%H%M%S')"
MANIFEST_IMAGE=""
MANIFEST_DIGEST=""

log()    { printf '\n== [%s] %s\n' "$(date '+%H:%M:%S')" "$*"; }
warn()   { printf '   [!] %s\n' "$*"; }
report() { printf '\n== REPORT: %s\n' "$*"; }
die()    { printf '\n!! FATAL: %s\n\n' "$*" >&2; exit 1; }

# ---------------------------------------------------------------- 0) preflight
[ "$(id -u)" = 0 ] || warn "not running as root — docker access may fail"
for bin in git docker curl python3 bash; do
  command -v "$bin" >/dev/null 2>&1 || die "required tool missing: $bin"
done
docker compose version >/dev/null 2>&1 || die "docker compose v2 plugin missing"
[[ "$TARGET_SHA" =~ ^[0-9a-f]{40}$ ]] || die "HANASO_TARGET_SHA must be a 40-hex commit (got: '$TARGET_SHA')"
[ -n "$TARGET_VERSION" ] || die "HANASO_TARGET_VERSION is required"
case "$TARGET_VERSION" in
  '' | *[[:space:]]*) die "HANASO_TARGET_VERSION must not be empty or contain spaces" ;;
esac

# The applier runs from a git worktree of the PIPELINE commit (the commit that
# contains this script). The TARGET commit (the product release being applied)
# must exist in the same repository — the applier never reads any file from its
# own checkout except itself: ops/sql and the compose files are read from
# $SRC_DIR after it is aligned to the TARGET below.
REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
git -C "$REPO_ROOT" rev-parse --is-inside-work-tree >/dev/null 2>&1 \
  || die "script is not inside a git work tree: $REPO_ROOT"
SELF_SHA="$(git -C "$REPO_ROOT" rev-parse HEAD)"
git -C "$REPO_ROOT" cat-file -e "${TARGET_SHA}^{commit}" 2>/dev/null \
  || die "target commit ${TARGET_SHA:0:12} is not present in the applier's repository ($REPO_ROOT) — git fetch first, then re-run"
log "applier integrity OK — applier @ ${SELF_SHA:0:12} (pipeline commit), target @ ${TARGET_SHA:0:12} (release commit)"

# === deploy dir discovery ==============================================
discover_deploy_dir() {
  local d
  for d in "${HANASO_DEPLOY_DIR:-}" "$SRC_DIR/infra/deploy/learn-kotodama" /opt/hanaso /srv/hanaso; do
    d="${d%/}"
    [ -n "$d" ] || continue
    if [ -f "$d/docker-compose.shared-vps.yml" ] && [ -f "$d/.env" ] \
      && grep -q '^HANASO_WEB_IMAGE=' "$d/.env"; then
      printf '%s' "$d"
      return 0
    fi
  done
  return 1
}
DEPLOY_DIR="$(discover_deploy_dir)" \
  || die "no deploy dir found (docker-compose.shared-vps.yml + .env with HANASO_WEB_IMAGE) in the known locations"
cd "$DEPLOY_DIR"
COMPOSE="docker compose -f docker-compose.shared-vps.yml -f docker-compose.hanaso-ir-1core.yml --env-file .env"
mkdir -p update-history
PREV_IMAGE="$(grep '^HANASO_WEB_IMAGE=' .env | tail -1 | cut -d= -f2-)"
[ -n "$PREV_IMAGE" ] || die "could not read the current HANASO_WEB_IMAGE from $DEPLOY_DIR/.env"
log "deploy dir : $DEPLOY_DIR (compose: shared-vps + hanaso-ir-1core)"
echo "   current image: $PREV_IMAGE"
echo "   target       : $TARGET_VERSION @ ${TARGET_SHA:0:12}"
echo "   release tag  : $RELEASE_TAG"

# already serving the target?
if [ "$FORCE" != "1" ]; then
  H="$(curl -fsS -m 8 "$LOCAL_HEALTH" 2>/dev/null || true)"
  if printf '%s' "$H" | grep -q "\"commit\":\"$TARGET_SHA\"" \
    && printf '%s' "$H" | grep -q "\"version\":\"$TARGET_VERSION\""; then
    log "already running $TARGET_VERSION @ ${TARGET_SHA:0:12} — nothing to do (HANASO_FORCE=1 re-applies)"
    exit 0
  fi
fi

# === verify the release manifest (GitHub = source of truth) =================
log "VERIFY RELEASE MANIFEST — $RELEASE_TAG"
[ -e "$SRC_DIR/.git" ] || die "source clone not found at $SRC_DIR (set HANASO_SRC_DIR)"
REL_FILE="$(mktemp /tmp/hanaso-release.XXXXXX.json)"
MAN_FILE="$(mktemp /tmp/hanaso-manifest.XXXXXX.json)"
FIELDS_FILE="$(mktemp /tmp/hanaso-fields.XXXXXX.txt)"
cleanup_tmp() { rm -f "$REL_FILE" "$MAN_FILE" "$FIELDS_FILE"; }
trap cleanup_tmp EXIT
curl -fsS --max-time 30 "$REPO_API/releases/tags/$RELEASE_TAG" -o "$REL_FILE" \
  || die "GitHub Release $RELEASE_TAG unreachable — nothing changed"
ASSET_URL="$(HANASO_REL_FILE="$REL_FILE" python3 -c '
import json, os
d = json.load(open(os.environ["HANASO_REL_FILE"]))
for a in d.get("assets", []):
    if a["name"] == "manifest.json":
        print(a["browser_download_url"])
        break
')"
[ -n "$ASSET_URL" ] || die "Release $RELEASE_TAG has no manifest.json asset — nothing changed"
curl -fsSL --max-time 30 "$ASSET_URL" -o "$MAN_FILE" \
  || die "manifest.json download failed — nothing changed"
if ! HANASO_MAN_FILE="$MAN_FILE" HANASO_WANT_SHA="$TARGET_SHA" HANASO_WANT_VER="$TARGET_VERSION" \
  python3 -c '
import json, os
m = json.load(open(os.environ["HANASO_MAN_FILE"]))
want_sha = os.environ["HANASO_WANT_SHA"]
want_ver = os.environ["HANASO_WANT_VER"]
assert m.get("commit") == want_sha, "manifest commit mismatch: %r" % m.get("commit")
assert m.get("version") == want_ver, "manifest version mismatch: %r" % m.get("version")
digest = m.get("digest", "")
assert digest.startswith("sha256:") and len(digest) == 71, "bad digest: %r" % digest
print(m["image"])
print(digest)
print(",".join(m.get("apply_sql", [])))
' > "$FIELDS_FILE"; then
  die "manifest verification failed (commit/version/digest mismatch or unparsable) — nothing changed"
fi
{ read -r MANIFEST_IMAGE; read -r MANIFEST_DIGEST; read -r APPLY_SQL_LIST; } < "$FIELDS_FILE"
echo "   manifest image : $MANIFEST_IMAGE"
echo "   manifest digest: $MANIFEST_DIGEST"
echo "   ops/sql to apply: ${APPLY_SQL_LIST:-none}"
[ "$MANIFEST_IMAGE" = "ghcr.io/abolfazlprog/hanaso:$TARGET_SHA" ] \
  || die "manifest image is not the SHA-tagged product image ($MANIFEST_IMAGE) — refusing"

# === align the source clone to the pinned SHA (git = truth) ================
log "SOURCE CLONE — align $SRC_DIR to ${TARGET_SHA:0:12}"
if ! git -C "$SRC_DIR" cat-file -e "${TARGET_SHA}^{commit}" 2>/dev/null; then
  git -C "$SRC_DIR" fetch origin || die "git fetch failed — nothing changed"
fi
git -C "$SRC_DIR" cat-file -e "${TARGET_SHA}^{commit}" 2>/dev/null \
  || die "target commit not found in $SRC_DIR even after fetch — nothing changed"
if [ "$(git -C "$SRC_DIR" rev-parse HEAD)" != "$TARGET_SHA" ]; then
  if git -C "$SRC_DIR" status --porcelain --untracked-files=no | grep -q .; then
    die "$SRC_DIR has TRACKED local modifications — refusing to checkout. Inspect, commit or stash them first"
  fi
  git -C "$SRC_DIR" checkout --detach "$TARGET_SHA" >/dev/null \
    || die "checkout of $TARGET_SHA failed — nothing changed"
fi
echo "   $SRC_DIR @ $(git -C "$SRC_DIR" rev-parse --short HEAD) (pinned)"

# === backup (.env snapshot + verified database dump) =======================
log "BACKUP (.env + database)"
cp -p .env "update-history/${TS}.env"
echo "   .env -> update-history/${TS}.env"
BACKUP_OUT="$(${COMPOSE} exec -T -w /app -e BACKUP_DIR=/backups worker node apps/web/.tools/db-cli.mjs backup 2>&1)" \
  || die "database backup FAILED — aborting BEFORE any change: $BACKUP_OUT"
printf '%s' "$BACKUP_OUT" | grep -q '"ok":true' \
  || die "database backup not ok — aborting BEFORE any change: $BACKUP_OUT"
BACKUP_FILE="$(printf '%s' "$BACKUP_OUT" | python3 -c 'import json,sys; print(json.load(sys.stdin)["file"])' 2>/dev/null || true)"
BACKUP_BYTES="$(printf '%s' "$BACKUP_OUT" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("bytes",0))' 2>/dev/null || echo 0)"
[ -n "$BACKUP_FILE" ] && [ "${BACKUP_BYTES:-0}" -gt 1000 ] \
  || die "database backup looks empty (file/bytes) — aborting BEFORE any change"
echo "   database -> hanaso-backups volume: $BACKUP_FILE (${BACKUP_BYTES} bytes, pg_dump -Fc, verified)"

PGUSER="$(docker exec hanaso-postgres printenv POSTGRES_USER)"
PGDB="$(docker exec hanaso-postgres printenv POSTGRES_DB)"
[ -n "$PGUSER" ] && [ -n "$PGDB" ] || die "could not read POSTGRES_USER/DB from hanaso-postgres"

# evidence row counts (harmless reads, recorded in the deploy log)
evidence_counts() { # $1 = label
  docker exec hanaso-postgres psql -U "$PGUSER" -d "$PGDB" -tAc \
    "select 'lessons='||(select count(*) from content.lessons)||' station_progress='||(select count(*) from app.station_progress)||' lesson_progress='||(select count(*) from app.lesson_progress)||' kana_srs_cards='||(select count(*) from app.kana_srs_cards)" \
    2>/dev/null | sed "s/^/   $1 counts: /" || warn "$1 counts: n/a"
}

# === pull the image + verify the digest (sha integrity gate) ==============
log "PULL + DIGEST VERIFY — $MANIFEST_IMAGE"
PULLED=0
for i in 1 2 3 4 5; do
  if docker pull "$MANIFEST_IMAGE"; then PULLED=1; break; fi
  warn "pull attempt $i failed — retrying in 45s"
  sleep 45
done
[ "$PULLED" = 1 ] || die "docker pull failed after retries — nothing changed"
REPO_DIGESTS="$(docker image inspect "$MANIFEST_IMAGE" --format '{{json .RepoDigests}}')"
case "$REPO_DIGESTS" in
  *"$MANIFEST_DIGEST"*) echo "   digest VERIFIED: $MANIFEST_DIGEST" ;;
  *) die "digest MISMATCH: image reports $REPO_DIGESTS but the manifest says $MANIFEST_DIGEST — nothing changed" ;;
esac
docker image inspect "$MANIFEST_IMAGE" --format '   image: {{.RepoTags}} size={{.Size}} arch={{.Architecture}}'
evidence_counts pre-deploy

# === switch the image tag BEFORE migrate (CRITICAL ORDER) =================
# The migrate one-shot runs from the compose image tag — it must run with the
# NEW image's drizzle migrations + content seed. The first production run
# learned this the hard way: with the tag still old, migrate seeded the OLD
# stations, 0019 pruned them as stale, and the swap brought an app whose
# chapters had no lesson rows (recovered by re-running migrate on the new tag;
# see CP-7). The web/worker CONTAINERS themselves only change at the swap
# below, so the running app is untouched while migrations run.
log "ENV — point HANASO_WEB_IMAGE at the release (migrate runs on the new tag)"
sed -i "s|^HANASO_WEB_IMAGE=.*|HANASO_WEB_IMAGE=${MANIFEST_IMAGE}|" .env
grep '^HANASO_WEB_IMAGE=' .env

# === migrate (drizzle + seeds — idempotent) =================================
log "MIGRATE (drizzle migrations + content seeds — idempotent, NEW image)"
set +e
MIGRATE_OUT="$(${COMPOSE} run --rm migrate 2>&1)"
MIGRATE_RC=$?
set -e
printf '%s\n' "$MIGRATE_OUT" | tail -5
[ "$MIGRATE_RC" = 0 ] \
  || { sed -i "s|^HANASO_WEB_IMAGE=.*|HANASO_WEB_IMAGE=${PREV_IMAGE}|" .env;
       die "migrate service failed (rc=$MIGRATE_RC) — env restored to the previous image; nothing was swapped; the previous web/worker still serve"; }

# === ops/sql (pinned commit only, ON_ERROR_STOP, before the swap) ===========
if [ -n "${APPLY_SQL_LIST:-}" ]; then
  IFS=','
  for SQL in $APPLY_SQL_LIST; do
    SQL="$(printf '%s' "$SQL" | xargs)"
    [ -n "$SQL" ] || continue
    SQL_FILE="$SRC_DIR/ops/sql/$SQL"
    [ -f "$SQL_FILE" ] || die "ops/sql/$SQL not found in the pinned commit — aborting BEFORE the swap"
    log "SQL — $SQL"
    if ! docker exec -i hanaso-postgres psql -U "$PGUSER" -d "$PGDB" -v ON_ERROR_STOP=1 \
      < "$SQL_FILE" 2>&1 | tail -24; then
      die "psql failed on $SQL (ON_ERROR_STOP) — aborting BEFORE the swap; nothing was swapped"
    fi
  done
  unset IFS
else
  log "SQL — none listed in the manifest"
fi
evidence_counts post-sql

# === staged swap + tier-1 gate (+ auto-rollback) ============================
roll_back() {
  trap - ERR
  echo
  echo "!! tier-1 gate FAILED — rolling the APP back to ${PREV_IMAGE} (database/data untouched)"
  sed -i "s|^HANASO_WEB_IMAGE=.*|HANASO_WEB_IMAGE=${PREV_IMAGE}|" .env
  ${COMPOSE} up -d web worker || true
  local i healthy=0
  for i in $(seq 1 30); do
    if curl -fsS -m 5 "$LOCAL_HEALTH" 2>/dev/null | grep -q '"ok":true'; then healthy=1; break; fi
    sleep 2
  done
  if [ "$healthy" = 1 ]; then
    report "APP-ROLLED-BACK — previous image healthy again: $PREV_IMAGE"
    echo "   NOTE: the ops/sql files applied above stay applied (they are idempotent);"
    echo "   the matching rollback files (ops/sql/*_rollback.sql) exist in the pinned commit"
  else
    report "APP-ROLLED-BACK but the previous image is NOT healthy either — investigate NOW"
  fi
  exit 2
}

log "SWAP web+worker -> $MANIFEST_IMAGE (env already switched before migrate)"
grep '^HANASO_WEB_IMAGE=' .env
${COMPOSE} up -d web worker

log "TIER-1 GATE — local app health (commit must equal the target)"
trap roll_back ERR
TIER1=0
for i in $(seq 1 30); do
  H="$(curl -fsS -m 5 "$LOCAL_HEALTH" 2>/dev/null || true)"
  if printf '%s' "$H" | grep -q '"ok":true' \
    && printf '%s' "$H" | grep -q "\"commit\":\"$TARGET_SHA\"" \
    && printf '%s' "$H" | grep -q "\"version\":\"$TARGET_VERSION\""; then
    echo "   tier-1 OK after ~$((i * 10))s: $(printf '%s' "$H" | head -c 220)"
    TIER1=1
    break
  fi
  sleep 10
done
[ "$TIER1" = 1 ] || roll_back
trap - ERR

# === tier-2a (local ingress, real SNI) + tier-2b (public, classified) =======
log "TIER-2A GATE — local ingress with real SNI (no DNS/NAT)"
TIER2A=0
for i in 1 2 3 4 5; do
  H="$(curl -sk -m 10 --resolve "${PUBLIC_HOST}:443:127.0.0.1" "https://${PUBLIC_HOST}/api/health" 2>/dev/null || true)"
  if printf '%s' "$H" | grep -q "\"commit\":\"$TARGET_SHA\""; then
    echo "   tier-2a OK: local nginx vhost serves ${TARGET_SHA:0:12}"
    TIER2A=1
    break
  fi
  sleep 10
done
if [ "$TIER2A" != 1 ]; then
  report "TIER-2A FAILED — app healthy on :3100 but the local vhost did not serve the target. The swap itself is DONE; investigate nginx on this host"
  exit 3
fi

log "TIER-2B — public self-probe (classified, NON-fatal)"
PUB="$(curl -fsS -m 15 "$PUBLIC_BASE/api/health" 2>&1 || true)"
if printf '%s' "$PUB" | grep -q "\"commit\":\"$TARGET_SHA\""; then
  echo "   tier-2b OK: $PUBLIC_BASE serves ${TARGET_SHA:0:12}"
else
  echo "   tier-2b DOWN: $PUBLIC_BASE unreachable / wrong commit (last: $(printf '%s' "$PUB" | head -c 120))"
  echo "   -> an unreachable hanaso.ir front line is an INDEPENDENT incident and does NOT"
  echo "      judge this deploy. Public verdict workflow: production-verify.yml"
fi

# light hygiene: dangling layers only (tagged images stay for rollback)
docker image prune -f >/dev/null 2>&1 || true
echo "   disk: $(df -h / | tail -1 | awk '{print $4 " free"}')"

report "APPLIED $TARGET_VERSION @ ${TARGET_SHA:0:12} (digest $MANIFEST_DIGEST)"
echo "   previous image (kept for rollback): $PREV_IMAGE"
echo "   next: dispatch production-verify.yml for the public-route verdict"
exit 0
