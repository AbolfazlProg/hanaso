#!/usr/bin/env bash
# POST-RELEASE CP17 — focused screenshot re-shoot for the VLM pass:
# the same four states, each scrolled INTO VIEW before the capture (the
# first shoot clipped the verdict panels at the viewport bottom — the DOM
# assertions all passed; only the captures were unreadable).
set -u
LOG=/tmp/hanaso-cp17b-dev.log
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp17
BASE=http://127.0.0.1:3000
PREVIEW_KEY=cp17-qa-key
cd /home/z/my-project/hanaso-repo
pkill -f "next dev" 2>/dev/null || true; sleep 1
env -u CI DATABASE_URL="postgresql://z@127.0.0.1:54329/hanaso_cp17" PREVIEW_MODE_KEY="$PREVIEW_KEY" pnpm dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && echo "server up" || { echo "server FAILED"; kill $DEV_PID; exit 1; }

agent-browser set viewport 1280 900 >/dev/null
agent-browser open "$BASE/preview/enter?key=$PREVIEW_KEY" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 2

echo "== S1: structured ask, picked, NO verdict =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-03-grammar-desu?block=blk-g4-structured" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
agent-browser eval "document.querySelectorAll('[role=radio]')[0].click(); 'picked'" >/dev/null
sleep 1
agent-browser eval "document.querySelector('[data-discovery-check]').scrollIntoView({block:'center'}); 'scrolled'" >/dev/null
sleep 0.5
agent-browser screenshot "$SHOTS/vlm-s1-picked-no-verdict.png" >/dev/null
echo "S1 done"

echo "== S2: structured WRONG verdict (نادرست + explain + retry) =="
agent-browser eval "document.querySelector('[data-discovery-check]').click(); 'graded'" >/dev/null
sleep 2
agent-browser eval "document.querySelector('[data-discovery-wrong]').scrollIntoView({block:'center'}); 'scrolled'" >/dev/null
sleep 0.5
agent-browser screenshot "$SHOTS/vlm-s2-wrong-verdict.png" >/dev/null
echo "S2 done"

echo "== S3: scene WRONG verdict — never درست =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-09-integrate?block=blk-i11-greeting" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='ادامه').click(); 'next'" >/dev/null
sleep 2
agent-browser eval "[...document.querySelectorAll(\"[role='radio']\")].find(r=>r.textContent.includes('はじめまして')).click(); 'wrong-pick'" >/dev/null
sleep 0.5
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='بررسی پاسخ').click(); 'graded'" >/dev/null
sleep 2
agent-browser eval "document.querySelector('[data-scene-wrong]').scrollIntoView({block:'center'}); 'scrolled'" >/dev/null
sleep 0.5
agent-browser screenshot "$SHOTS/vlm-s3-scene-wrong.png" >/dev/null
echo "S3 done"

echo "== S4: ladder-exhausted escape =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-18-integrate?block=blk-i24-correction" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='ادامه').click(); 'next'" >/dev/null
sleep 2
for attempt in 1 2 3; do
  PICK=$( [ "$attempt" = "2" ] && echo "こんにちは" || echo "はい" )
  agent-browser eval "[...document.querySelectorAll(\"[role='radio']\")].find(r=>r.textContent.trim()==='$PICK').click(); 'w$attempt'" >/dev/null
  sleep 0.4
  agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='بررسی پاسخ').click(); 'g$attempt'" >/dev/null
  sleep 2
  if [ "$attempt" -lt 3 ]; then
    agent-browser eval "document.querySelector('[data-scene-retry]').click(); 'r$attempt'" >/dev/null
    sleep 0.5
  fi
done
agent-browser eval "document.querySelector('[data-scene-escape]').scrollIntoView({block:'center'}); 'scrolled'" >/dev/null
sleep 0.5
agent-browser screenshot "$SHOTS/vlm-s4-escape.png" >/dev/null
echo "S4 done"

kill $DEV_PID 2>/dev/null
echo "re-shoot complete"
