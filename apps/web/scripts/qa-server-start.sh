#!/usr/bin/env bash
# start server (unlock mode arg $1) in background, keep alive, write pid
set -euo pipefail
MODE="${1:-0}"
cd /home/z/my-project/hanaso-repo/apps/web/.next/standalone/apps/web
DATABASE_URL="postgresql://postgres@127.0.0.1:5433/hanaso_runtime_qa" \
DIRECT_DATABASE_URL="postgresql://postgres@127.0.0.1:5433/hanaso_runtime_qa" \
HANASO_SESSION_SECRET="qa-runtime-secret-kana-rebuild-cp5" \
UNLOCK_ALL_MODE="$MODE" PORT=3111 HOSTNAME=127.0.0.1 \
setsid nohup node server.js > /tmp/qa-server.log 2>&1 &
echo $! > /tmp/qa-server.pid
for i in $(seq 1 40); do
  curl -fsS -m 2 http://127.0.0.1:3111/api/health >/dev/null 2>&1 && { echo "UP (mode $MODE)"; exit 0; }
  sleep 1
done
echo "FAILED"; tail -5 /tmp/qa-server.log; exit 1
