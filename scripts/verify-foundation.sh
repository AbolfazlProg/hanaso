#!/usr/bin/env bash
# HANASO verify-foundation — ALL local quality gates with real evidence (quality-gates skill).
# Exit non-zero on the first failing gate. Run before every PR (Definition of Done §1).
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==== [1/9] install (frozen) ===="
command -v pnpm >/dev/null 2>&1 || { echo "pnpm 12.16.1 required (npm i -g pnpm@12.16.1)" >&2; exit 1; }
pnpm install --frozen-lockfile

echo "==== [2/9] format:check ===="
pnpm format:check

echo "==== [3/9] lint ===="
pnpm lint

echo "==== [4/9] stylelint (RTL logical gate — TASK-M0-09 AC-1) ===="
pnpm --filter web lint:css

echo "==== [5/9] typecheck ===="
pnpm typecheck

echo "==== [6/9] unit tests ===="
pnpm test

# 6b (optional): real-PostgreSQL integration suite — runs when TEST_DATABASE_URL points
# at a PostgreSQL 18 (CI always provides one; local dev needs a running instance).
# pg_dump presence alone is NOT enough (PR #74 review r3/S3): an older client would
# silently skip the drill's 5 tests while the gate still prints "integration tests".
if [ -n "${TEST_DATABASE_URL:-}" ] && command -v pg_dump >/dev/null 2>&1; then
  PGDUMP_MAJOR="$(pg_dump --version 2>/dev/null | sed -n 's/^pg_dump (PostgreSQL) \([0-9][0-9]*\).*/\1/p')"
  if [ -n "${PGDUMP_MAJOR}" ] && [ "${PGDUMP_MAJOR}" -ge 18 ]; then
    echo "==== [6b/9] integration tests (real PostgreSQL, pg_dump ${PGDUMP_MAJOR}) ===="
    pnpm --filter web test:integration
  else
    echo "==== [6b/9] integration tests: SKIP (pg_dump major '${PGDUMP_MAJOR:-unknown}' < 18 — the drill would silently skip) ===="
  fi
else
  echo "==== [6b/9] integration tests: SKIP (no TEST_DATABASE_URL or pg_dump on PATH) ===="
fi

echo "==== [7/9] build ===="
pnpm build

echo "==== [7b/9] font budget (spike M0-07 §۶-۲) ===="
pnpm --filter web check:fonts

echo "==== [8/9] smoke (production standalone server, no DATABASE_URL) ===="
# Production-faithful: run the standalone server (same as the Docker image CMD).
# OWNER-ADMIN-PANEL (2026-12-27): this step now asserts the SAME honest
# no-DATABASE_URL contract as the CI smoke step (.github/workflows/ci.yml —
# the HANASO-PRODUCTION-REMEDIATION alignment). The local script had drifted:
# it ran scripts/smoke.sh (the WITH-DB VPS/preview contract: /api/ready
# ok:true) against the no-DB standalone server, which TASK-HANASO-29
# deliberately made answer an honest 503 — so local verify was red on main
# while CI was green. The with-DB contract stays covered by the integration
# suite + the live /api/ready check on the VPS.
# (same as the CI step: an EPHEMERAL per-run secret satisfies the CP-07a
# production boot guard — no real secret is used or exposed anywhere)
SMOKE_SECRET="$(openssl rand -hex 32)"
env -u DATABASE_URL PORT=3100 HOSTNAME=127.0.0.1 HANASO_SESSION_SECRET="$SMOKE_SECRET" node apps/web/.next/standalone/apps/web/server.js &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true' EXIT
READY=0
for i in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:3100/api/health >/dev/null 2>&1; then READY=1; break; fi
  sleep 1
done
if [ "$READY" -ne 1 ]; then
  echo "server did not become healthy on :3100 within 30s (check for a stale process holding the port)" >&2
  exit 1
fi

# /api/health → ok:true (boot proof)
health=$(curl -fsS http://127.0.0.1:3100/api/health)
echo "health: ${health}"
echo "${health}" | grep -q '"ok":true' || { echo "SMOKE FAIL: /api/health not ok" >&2; exit 1; }
echo "${health}" | grep -q '"service":"hanaso-web"' || { echo "SMOKE FAIL: /api/health wrong service" >&2; exit 1; }

# /api/ready → the honest 503 refusal (production never calls a DB-less process ready)
READY_CODE=$(curl -s -o /tmp/verify-ready.json -w '%{http_code}' http://127.0.0.1:3100/api/ready)
if [ "$READY_CODE" != "503" ]; then
  echo "SMOKE FAIL: /api/ready expected the honest 503 without DATABASE_URL, got ${READY_CODE}" >&2
  exit 1
fi
grep -q '"ok":false' /tmp/verify-ready.json || { echo "SMOKE FAIL: /api/ready body must be ok:false" >&2; cat /tmp/verify-ready.json >&2; exit 1; }
echo "ready: honest 503 ok:false (no DATABASE_URL — as designed)"

# / → the CP-8 skeleton-shell law (500 = legacy refusal also passes)
HOME_CODE=$(curl -s -o /tmp/verify-home.html -w '%{http_code}' http://127.0.0.1:3100/)
case "$HOME_CODE" in
  500)
    echo "home: honest legacy 500 (full refusal)"
    ;;
  200)
    grep -q 'در حال بارگذاری…' /tmp/verify-home.html || { echo "SMOKE FAIL: home 200 without DATABASE_URL must be the CP-8 skeleton shell" >&2; exit 1; }
    if grep -q 'قدم بعدیِ امروز آماده است' /tmp/verify-home.html; then
      echo "SMOKE FAIL: home served REAL home data without DATABASE_URL (the DEV-STORE regression)" >&2
      exit 1
    fi
    echo "home: honest CP-8 skeleton shell (200), no home data"
    ;;
  *)
    echo "SMOKE FAIL: home without DATABASE_URL must be 500 (legacy) or 200 (CP-8 skeleton shell), got ${HOME_CODE}" >&2
    exit 1
    ;;
esac
kill $SERVER_PID 2>/dev/null || true
echo "smoke: ALL GREEN"

echo "==== [9/9] secret scan ===="
if git ls-files -z \
  | xargs -0 grep -InE '(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)' \
  -- 2>/dev/null; then
  echo "SECRET SCAN FAILED" >&2
  exit 1
fi
echo "secret scan: clean"

echo "==== ALL GATES GREEN ===="
