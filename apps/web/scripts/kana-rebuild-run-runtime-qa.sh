#!/usr/bin/env bash
# KANA REBUILD CP-5 — runtime QA in ONE process lifetime:
# fresh DB → standalone server → QA (normal) → kill HARD → server (unlock) → QA → teardown.
set -uo pipefail
WEB=/home/z/my-project/hanaso-repo/apps/web
export LD_LIBRARY_PATH=/tmp/pg18/usr/lib/x86_64-linux-gnu:/tmp/pg18/usr/lib/postgresql/18/lib
export PATH="/tmp/pg18/usr/lib/postgresql/18/bin:$PATH"
PGURL="postgresql://postgres@127.0.0.1:5433/hanaso_runtime_qa"
PORT=3111
FAIL=0

stop_server_hard () {
  # the standalone server RENAMES itself to "next-server" — kill BOTH names,
  # then verify the port actually went free (EADDRINUSE silently keeps the OLD
  # mode-0 server answering and poisons the unlock-mode run).
  pkill -f "node server.js" 2>/dev/null
  pkill -f "next-server" 2>/dev/null
  for i in $(seq 1 20); do
    ss -tln | grep -q ":${PORT} " || return 0
    sleep 1
  done
  echo "WARN: port ${PORT} still occupied after 20s"
}

echo "== staging fresh DB"
stop_server_hard
psql -h 127.0.0.1 -p 5433 -U postgres -d postgres -c "DROP DATABASE IF EXISTS hanaso_runtime_qa" >/dev/null 2>&1
psql -h 127.0.0.1 -p 5433 -U postgres -d postgres -c \
  "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname='hanaso_runtime_qa'" >/dev/null 2>&1
psql -h 127.0.0.1 -p 5433 -U postgres -d postgres -c "CREATE DATABASE hanaso_runtime_qa" >/dev/null
(cd "$WEB" && QA_URL="$PGURL" npx tsx --tsconfig tsconfig.json scripts/kana-rebuild-qa-seed.ts) | tail -1

run_qa () {
  local MODE="$1"
  echo
  echo "== server start (UNLOCK_ALL_MODE=${MODE})"
  stop_server_hard
  ( cd "$WEB/.next/standalone/apps/web" && \
    DATABASE_URL="$PGURL" DIRECT_DATABASE_URL="$PGURL" \
    HANASO_SESSION_SECRET="qa-runtime-secret-kana-rebuild-cp5" \
    UNLOCK_ALL_MODE="$MODE" PORT=$PORT HOSTNAME=127.0.0.1 \
    node server.js > /tmp/qa-server-${MODE}.log 2>&1 ) &
  local UP=0
  for i in $(seq 1 40); do
    if curl -fsS -m 2 "http://127.0.0.1:${PORT}/api/health" >/dev/null 2>&1; then UP=1; break; fi
    sleep 1
  done
  if [ "$UP" != 1 ]; then echo "SERVER NEVER CAME UP"; tail -10 /tmp/qa-server-${MODE}.log; stop_server_hard; return 2; fi
  echo "== QA run (UNLOCK_ALL_MODE=${MODE})"
  ( cd "$WEB" && QA_BASE="http://127.0.0.1:${PORT}" QA_UNLOCK="$MODE" timeout 300 node scripts/kana-rebuild-runtime-qa.mjs )
  local RC=$?
  stop_server_hard
  return $RC
}

run_qa 0 || FAIL=1
run_qa 1 || FAIL=1

psql -h 127.0.0.1 -p 5433 -U postgres -d postgres -c \
  "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname='hanaso_runtime_qa'" >/dev/null 2>&1
psql -h 127.0.0.1 -p 5433 -U postgres -d postgres -c "DROP DATABASE IF EXISTS hanaso_runtime_qa" >/dev/null 2>&1
if [ "$FAIL" = 0 ]; then echo "== RUNTIME QA COMPLETE: BOTH MODES PASSED"; else echo "== RUNTIME QA: FAILURES"; exit 1; fi
