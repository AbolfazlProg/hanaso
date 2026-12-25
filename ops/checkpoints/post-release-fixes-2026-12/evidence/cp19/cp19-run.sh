#!/usr/bin/env bash
# POST-RELEASE CP19 — the browser regression battery runner:
#  the SMTP sink (the real mailbox for t18) + the dev server (the PG18 QA
#  world hanaso_cp19 + the preview key for the fm01 replays) + the battery.
set -u
LOG=/tmp/hanaso-cp19-dev.log
SINK_LOG=/tmp/cp19-smtp-sink.jsonl
SINK_PORT=3025
BASE=http://127.0.0.1:3000
export CP19_SINK_LOG="$SINK_LOG"
export CP19_PREVIEW_KEY="cp19-qa-preview"
cd /home/z/my-project/hanaso-repo

echo "== the SMTP sink (the real mailbox for the recovery-email leg) =="
pkill -f auth-smtp-sink.py 2>/dev/null || true
rm -f "$SINK_LOG"
python3 ops/checkpoints/auth-email-google-2026-12/evidence/cp-auth/auth-smtp-sink.py "$SINK_LOG" $SINK_PORT >/dev/null 2>&1 &
SINK_PID=$!
sleep 1.5
kill -0 $SINK_PID 2>/dev/null && echo "  sink up (port $SINK_PORT)" || { echo "sink FAILED"; exit 1; }

echo "== the dev server (PG18 QA DB + preview key + the sink transport) =="
pkill -f "next dev" 2>/dev/null || true; sleep 1
env -u CI \
  DATABASE_URL="postgresql://z@127.0.0.1:54329/hanaso_cp19" \
  PREVIEW_MODE_KEY="$CP19_PREVIEW_KEY" \
  EMAIL_TRANSPORT=smtp SMTP_HOST=127.0.0.1 SMTP_PORT=$SINK_PORT \
  SMTP_USER=sink-user SMTP_PASS=sink-pass \
  EMAIL_FROM="HANASO <no-reply@hanaso.ir>" EMAIL_ASSET_BASE="$BASE" \
  pnpm --filter web dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && echo "  dev server up ($BASE)" || { echo "dev server FAILED"; tail -20 "$LOG"; kill $DEV_PID $SINK_PID 2>/dev/null; exit 1; }

echo "== the battery =="
python3 ops/checkpoints/post-release-fixes-2026-12/evidence/cp19/cp19-e2e-battery.py "$@"
RC=$?

echo "== shutting down =="
kill $DEV_PID $SINK_PID 2>/dev/null
exit $RC
