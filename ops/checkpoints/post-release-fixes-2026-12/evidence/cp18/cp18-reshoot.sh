#!/usr/bin/env bash
# POST-RELEASE CP18 — the VLM re-shoot: the success banner BEFORE the reload
# (it clears on reload — the first shoot missed it), each section scrolled
# into view. The DOM assertions all passed; only the captures were weak.
set -u
LOG=/tmp/hanaso-cp18b-dev.log
SINK_LOG=/tmp/cp18b-smtp-sink.jsonl
SINK_PORT=3026
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp18
BASE=http://127.0.0.1:3000
cd /home/z/my-project/hanaso-repo
pkill -f "next dev" 2>/dev/null || true; sleep 1
env -u CI \
  DATABASE_URL="postgresql://z@127.0.0.1:54329/hanaso_cp17" \
  pnpm dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && echo "server up" || { echo "server FAILED"; kill $DEV_PID; exit 1; }

AGENT="agent-browser"
# login account A (the run-3 user with EMAIL_B linked + only the current session)
$AGENT --session dev1 set viewport 1280 900 >/dev/null
$AGENT --session dev1 open "$BASE/auth/login" >/dev/null
$AGENT --session dev1 wait --load networkidle >/dev/null 2>&1
sleep 1
# the newest qa_cp18_a user
USER_A=$(LD_LIBRARY_PATH=/home/z/my-project/pg18/root/usr/lib/x86_64-linux-gnu /home/z/my-project/pg18/root/usr/lib/postgresql/18/bin/psql -h 127.0.0.1 -p 54329 -U z -d hanaso_cp17 -t -A -c "select username from app.users where username like 'qa_cp18_a%' order by created_at desc limit 1" 2>/dev/null)
echo "user A: $USER_A"
$AGENT --session dev1 find label "نام کاربری یا ایمیل" fill "$USER_A" >/dev/null 2>&1
$AGENT --session dev1 find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev1 eval "document.querySelector('form button[type=submit]').click(); 'login'" >/dev/null
sleep 3

# the second device session (so the other-devices action is meaningful)
$AGENT --session dev2 set viewport 1280 900 >/dev/null
$AGENT --session dev2 open "$BASE/auth/login" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 1
$AGENT --session dev2 find label "نام کاربری یا ایمیل" fill "$USER_A" >/dev/null 2>&1
$AGENT --session dev2 find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev2 eval "document.querySelector('form button[type=submit]').click(); 'login'" >/dev/null
sleep 3

$AGENT --session dev1 open "$BASE/settings/security" >/dev/null
$AGENT --session dev1 wait --load networkidle >/dev/null 2>&1
sleep 3

echo "== S1: the method cards (scrolled to the cards section) =="
$AGENT --session dev1 eval "(()=>{const rows=[...document.querySelectorAll('div')].filter(d=>d.textContent.trim()==='روش‌های ورود و بازیابی');rows[0]?.scrollIntoView({block:'start'});return 's'})()" >/dev/null
sleep 0.8
$AGENT --session dev1 screenshot "$SHOTS/vlm-s1-cards.png" >/dev/null

echo "== S2: the devices + the two logout buttons (scrolled) =="
$AGENT --session dev1 eval "[...document.querySelectorAll('h2')].find(h=>h.textContent.includes('دستگاه‌های متصل')).scrollIntoView({block:'center'})" >/dev/null
sleep 0.8
$AGENT --session dev1 screenshot "$SHOTS/vlm-s2-devices.png" >/dev/null

echo "== S3: the action → the success banner BEFORE any reload =="
$AGENT --session dev1 eval "window.confirm=()=>true; [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='خروج از تمام دستگاه‌های دیگر').click(); 'done'" >/dev/null
sleep 2
$AGENT --session dev1 eval "(()=>{const b=[...document.querySelectorAll('div')].find(d=>d.getAttribute('role')==='status');b?.scrollIntoView({block:'center'});return 's'})()" >/dev/null
sleep 0.5
$AGENT --session dev1 screenshot "$SHOTS/vlm-s3-banner.png" >/dev/null
DEV1_OK=$($AGENT --session dev1 eval "document.body.innerText.includes('از تمام دستگاه‌های دیگر خارج شدی — همین دستگاه همچنان وارد است')" 2>/dev/null | tr -d '"')
echo "banner present: $DEV1_OK"

echo "== S4: the other device is dead (its login redirect, scrolled) =="
$AGENT --session dev2 open "$BASE/settings/security" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 3
$AGENT --session dev2 eval "document.querySelector('main, form, body')?.scrollIntoView({block:'center'}); 's'" >/dev/null
sleep 0.5
$AGENT --session dev2 screenshot "$SHOTS/vlm-s4-other-dead.png" >/dev/null
DEV2_OK=$($AGENT --session dev2 eval "location.pathname" 2>/dev/null | tr -d '"')
echo "dev2 path: $DEV2_OK"

kill $DEV_PID 2>/dev/null
echo "re-shoot done"
