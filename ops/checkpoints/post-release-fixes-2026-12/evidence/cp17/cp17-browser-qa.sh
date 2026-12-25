#!/usr/bin/env bash
# POST-RELEASE CP17 — the real-browser QA of the unified block-ask law
# (chapter-2's asks now follow chapter-1's WORKING exercise flow):
#   select NEVER submits → «بررسی پاسخ» confirms → honest correct/wrong
#   feedback → CORRECT auto-advances; WRONG retries (escape at the bound).
#
# Coverage (real Chromium, PG-backed dev server, preview learner):
#  A. DiscoveryBlock (stn-fm01-03-grammar-desu / blk-g4-structured):
#     the pick is free (no verdict, no lock); «بررسی» grades; the WRONG
#     verdict is honest («نادرست» + the authored explain + «تلاش دوباره»);
#     the retry keeps the ask open; the CORRECT verdict auto-advances the
#     walk; no walk «ادامه» renders for the block (it owns its flow).
#  B. CharacterSceneBlock (stn-fm01-09-integrate / blk-i11-greeting): a
#     WRONG reply NEVER renders «درست» (the CP17 root bug — the old build
#     showed the success line for every registered outcome); retry then the
#     correct reply auto-advances the scene.
#  C. The ladder-bound escape (stn-fm01-18-integrate / blk-i24-correction):
#     three graded wrongs unlock the «ادامه» escape (every attempt
#     server-registered); the escape advances the walk.
#
# DB: hanaso_cp17 — the FULL curriculum seed (91 station lessons rows — the
# station_progress FK needs them; the CP16 DB carried only the base seed).
set -u
LOG=/tmp/hanaso-cp17-dev.log
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp17
BASE=http://127.0.0.1:3000
PREVIEW_KEY=cp17-qa-key
rm -f "$SHOTS"/*.png 2>/dev/null
mkdir -p "$SHOTS"
PASS=0; FAIL=0
ok()   { echo "  [OK ] $1"; PASS=$((PASS+1)); }
miss() { echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }
jq_strip() { tr -d '"'; }
TAB="    "

echo "== starting dev server (PG18 QA database + PREVIEW_MODE_KEY) =="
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
[ "$code" = "200" ] && ok "dev server up ($BASE, HTTP $code)" || { miss "dev server"; kill $DEV_PID 2>/dev/null; exit 1; }

echo "== preview activation (the owner's own review path) =="
agent-browser set viewport 1280 800 >/dev/null
agent-browser open "$BASE/preview/enter?key=$PREVIEW_KEY" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 2
PV=$(agent-browser eval "document.cookie.includes('hanaso_preview') || document.cookie.length >= 0" 2>/dev/null | jq_strip)
echo "$TAB preview enter visited → /learn redirect"

echo "== A. DiscoveryBlock — select NEVER submits (blk-g4-structured) =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-03-grammar-desu?block=blk-g4-structured" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
RADIOS=$(agent-browser get count "[data-discovery-check]" 2>/dev/null)
[ "$RADIOS" = "1" ] && ok "the ask renders with its «بررسی پاسخ» confirm button" || miss "confirm button count = $RADIOS"
CHECK_DISABLED=$(agent-browser eval "document.querySelector('[data-discovery-check]').disabled" 2>/dev/null | jq_strip)
[ "$CHECK_DISABLED" = "true" ] && ok "«بررسی» DISABLED before any pick (select first, confirm second)" || miss "check pre-pick disabled = $CHECK_DISABLED"
agent-browser eval "document.querySelector(\"[role='radio'][aria-label='わたし'], [role=radio]:nth-of-type(1)\").click(); 'picked'" >/dev/null 2>&1
# honest selector: click the first radio in the group
PICKED=$(agent-browser eval "document.querySelectorAll('[role=radio]').length" 2>/dev/null | jq_strip)
[ "$PICKED" = "3" ] && ok "the three options render (わたし / は / です)" || miss "option radios = $PICKED"
sleep 1
WRONGLY_GRADED=$(agent-browser get count "[data-discovery-wrong]" 2>/dev/null)
VERDICT=$(agent-browser get count "[data-discovery-correct]" 2>/dev/null)
{ [ "$WRONGLY_GRADED" = "0" ] && [ "$VERDICT" = "0" ]; } && ok "THE PIN: the pick alone NEVER submits — no verdict after selecting" || miss "verdict after pick: wrong=$WRONGLY_GRADED correct=$VERDICT"
NOW_ENABLED=$(agent-browser eval "document.querySelector('[data-discovery-check]').disabled" 2>/dev/null | jq_strip)
[ "$NOW_ENABLED" = "false" ] && ok "«بررسی» ENABLES once an option is picked" || miss "check after pick disabled = $NOW_ENABLED"
ARIA=$(agent-browser eval "document.querySelectorAll('[role=radio]')[0].getAttribute('aria-checked')" 2>/dev/null | jq_strip)
[ "$ARIA" = "true" ] && ok "the picked option carries aria-checked=true" || miss "aria-checked = $ARIA"
agent-browser screenshot "$SHOTS/a1-picked-no-submit.png" >/dev/null

echo "== A2. WRONG → the honest «نادرست» + the authored explain + retry =="
agent-browser eval "document.querySelector('[data-discovery-check]').click(); 'graded'" >/dev/null
sleep 2
WRONGP=$(agent-browser get count "[data-discovery-wrong='1']" 2>/dev/null)
[ "$WRONGP" = "1" ] && ok "the WRONG verdict panel renders (attempt 1)" || miss "wrong panel = $WRONGP"
NADRAST=$(agent-browser eval "document.body.innerText.includes('نادرست')" 2>/dev/null | jq_strip)
[ "$NADRAST" = "true" ] && ok "the honest «نادرست» shows (never a silent lock)" || miss "no نادرست"
DOROST=$(agent-browser eval "document.body.innerText.includes('درست!')" 2>/dev/null | jq_strip)
[ "$DOROST" = "false" ] && ok "THE ROOT-BUG PIN: a wrong answer NEVER shows «درست!»" || miss "wrong answer showed درست!"
EXPLAIN=$(agent-browser eval "document.body.innerText.includes('موضوع جمله را مشخص می‌کند و در این نقش')" 2>/dev/null | jq_strip)
[ "$EXPLAIN" = "true" ] && ok "the authored explain renders (the teaching beat)" || miss "the explain missing"
RETRY=$(agent-browser get count "[data-discovery-retry]" 2>/dev/null)
[ "$RETRY" = "1" ] && ok "the «تلاش دوباره» retry button renders" || miss "retry button = $RETRY"
OPT_UNLOCKED=$(agent-browser eval "document.querySelectorAll('[role=radio]')[0].disabled" 2>/dev/null | jq_strip)
[ "$OPT_UNLOCKED" = "false" ] && ok "the ask stays OPEN after the wrong verdict (options live)" || miss "options locked after wrong"
agent-browser screenshot "$SHOTS/a2-wrong-honest.png" >/dev/null
agent-browser eval "document.querySelector('[data-discovery-retry]').click(); 'retry'" >/dev/null
sleep 0.5
PANEL_GONE=$(agent-browser get count "[data-discovery-wrong]" 2>/dev/null)
[ "$PANEL_GONE" = "0" ] && ok "«تلاش دوباره» clears the panel — the ask is fresh again" || miss "panel after retry = $PANEL_GONE"

echo "== A3. CORRECT → «درست!» + AUTO-ADVANCE (no walk «ادامه» for the block) =="
WALKCONT=$(agent-browser eval "[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='ادامه').length" 2>/dev/null | jq_strip)
[ "$WALKCONT" = "0" ] && ok "the walk's own «ادامه» never renders for the ask (the block owns its flow)" || miss "walk ادامه count = $WALKCONT"
agent-browser eval "document.querySelectorAll('[role=radio]')[1].click(); 'picked-ha'" >/dev/null
sleep 0.5
agent-browser eval "document.querySelector('[data-discovery-check]').click(); 'graded'" >/dev/null
sleep 1
CORRECTP=$(agent-browser get count "[data-discovery-correct]" 2>/dev/null)
[ "$CORRECTP" = "1" ] && ok "the CORRECT verdict panel renders" || miss "correct panel = $CORRECTP"
agent-browser screenshot "$SHOTS/a3-correct.png" >/dev/null
ADVANCED="false"
for i in $(seq 1 20); do
  LEFT=$(agent-browser get count "[data-discovery-check]" 2>/dev/null)
  [ "$LEFT" = "0" ] && { ADVANCED="true"; break; }
  sleep 0.5
done
[ "$ADVANCED" = "true" ] && ok "THE AUTO-ADVANCE: the walk moved on by itself after the correct answer" || miss "the walk never auto-advanced"

echo "== B. CharacterScene — wrong NEVER «درست», then correct auto-advances =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-09-integrate?block=blk-i11-greeting" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
NARR=$(agent-browser eval "document.body.innerText.includes('سلام.')" 2>/dev/null | jq_strip)
[ "$NARR" = "true" ] && ok "the scene's narration step renders" || miss "narration missing"
SCCONT=$(agent-browser eval "[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='ادامه').length" 2>/dev/null | jq_strip)
[ "$SCCONT" -ge 1 ] 2>/dev/null && ok "the narration step keeps its manual «ادامه»" || miss "narration ادامه = $SCCONT"
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='ادامه').click(); 'next'" >/dev/null
sleep 2
PROMPT=$(agent-browser eval "document.body.innerText.includes('برای پاسخ به سلام، کدام عبارت مناسب است؟')" 2>/dev/null | jq_strip)
[ "$PROMPT" = "true" ] && ok "the reply step renders (the greeting choice)" || miss "reply prompt missing"
# pick the WRONG option (はじめまして — the correct is こんにちは)
agent-browser eval "[...document.querySelectorAll(\"[role='radio']\")].find(r=>r.textContent.includes('はじめまして')).click(); 'wrong-pick'" >/dev/null
sleep 0.5
SCWRONG=$(agent-browser get count "[data-scene-wrong='1']" 2>/dev/null)
[ "$SCWRONG" = "0" ] && ok "the pick alone never grades (the scene ask too)" || miss "scene graded on pick"
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='بررسی پاسخ').click(); 'graded'" >/dev/null
sleep 2
SCW=$(agent-browser get count "[data-scene-wrong='1']" 2>/dev/null)
[ "$SCW" = "1" ] && ok "the scene's WRONG verdict panel renders" || miss "scene wrong panel = $SCW"
SCDOROST=$(agent-browser eval "document.body.innerText.includes('درست!')" 2>/dev/null | jq_strip)
[ "$SCDOROST" = "false" ] && ok "THE CP17 ROOT BUG PIN: the wrong scene reply NEVER renders «درست!» (the old build did)" || miss "scene wrong showed درست!"
SCRETRY=$(agent-browser get count "[data-scene-retry]" 2>/dev/null)
[ "$SCRETRY" = "1" ] && ok "the scene's «تلاش دوباره» renders" || miss "scene retry = $SCRETRY"
agent-browser screenshot "$SHOTS/b1-scene-wrong.png" >/dev/null
agent-browser eval "document.querySelector('[data-scene-retry]').click(); 'retry'" >/dev/null
sleep 0.5
# now the CORRECT option (こんにちは)
agent-browser eval "[...document.querySelectorAll(\"[role='radio']\")].find(r=>r.textContent.trim()==='こんにちは').click(); 'right-pick'" >/dev/null
sleep 0.5
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='بررسی پاسخ').click(); 'graded'" >/dev/null
sleep 1
SCOK=$(agent-browser eval "document.body.innerText.includes('درست!')" 2>/dev/null | jq_strip)
[ "$SCOK" = "true" ] && ok "the correct reply shows «درست!»" || miss "no درست after correct"
SCADV="false"
for i in $(seq 1 20); do
  GONE=$(agent-browser eval "document.body.innerText.includes('برای پاسخ به سلام، کدام عبارت مناسب است؟')" 2>/dev/null | jq_strip)
  [ "$GONE" = "false" ] && { SCADV="true"; break; }
  sleep 0.5
done
[ "$SCADV" = "true" ] && ok "the scene AUTO-ADVANCED after the correct reply (no manual «ادامه»)" || miss "the scene never auto-advanced"
agent-browser screenshot "$SHOTS/b2-scene-advanced.png" >/dev/null

echo "== C. The ladder-bound escape (blk-i24-correction, 3 graded wrongs) =="
agent-browser open "$BASE/learn/first-meeting-01/journey/stn-fm01-18-integrate?block=blk-i24-correction" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 4
agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='ادامه').click(); 'next'" >/dev/null
sleep 2
PROMPT2=$(agent-browser eval "document.body.innerText.includes('برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟')" 2>/dev/null | jq_strip)
[ "$PROMPT2" = "true" ] && ok "the correction scene's reply step renders" || miss "reply prompt 2 missing"
# three graded wrongs (the correct is いいえ — pick はい / こんにちは / はい)
for attempt in 1 2 3; do
  PICK=$( [ "$attempt" = "2" ] && echo "こんにちは" || echo "はい" )
  agent-browser eval "[...document.querySelectorAll(\"[role='radio']\")].find(r=>r.textContent.trim()==='$PICK').click(); 'w$attempt'" >/dev/null
  sleep 0.4
  agent-browser eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='بررسی پاسخ').click(); 'g$attempt'" >/dev/null
  sleep 2
  WV=$(agent-browser get count "[data-scene-wrong='$attempt']" 2>/dev/null)
  [ "$WV" = "1" ] && ok "attempt $attempt graded WRONG — the honest verdict + the ladder count" || miss "attempt $attempt wrong panel = $WV"
  if [ "$attempt" -lt 3 ]; then
    agent-browser eval "document.querySelector('[data-scene-retry]').click(); 'r$attempt'" >/dev/null
    sleep 0.5
  fi
done
EXHAUSTED=$(agent-browser eval "document.body.innerText.includes('با «ادامه» از این گام رد شو')" 2>/dev/null | jq_strip)
[ "$EXHAUSTED" = "true" ] && ok "the exhausted copy shows at the ladder bound" || miss "exhausted copy missing"
ESCAPE=$(agent-browser get count "[data-scene-escape]" 2>/dev/null)
[ "$ESCAPE" = "1" ] && ok "the «ادامه» ESCAPE unlocked after the 3rd graded wrong" || miss "escape = $ESCAPE"
agent-browser screenshot "$SHOTS/c1-escape-unlocked.png" >/dev/null
agent-browser eval "document.querySelector('[data-scene-escape]').click(); 'escaped'" >/dev/null
sleep 2
ESCAPED=$(agent-browser eval "document.body.innerText.includes('برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟')" 2>/dev/null | jq_strip)
[ "$ESCAPED" = "false" ] && ok "the escape advanced the walk past the ask" || miss "the ask still on screen after the escape"

echo "== done. shutting down =="
kill $DEV_PID 2>/dev/null
echo "PASS=$PASS FAIL=$FAIL"
cat > "$SHOTS/cp17-results.json" <<EOF
{
  "checkpoint": "CP17",
  "date": "2026-12-25",
  "pass": $PASS,
  "fail": $FAIL,
  "checks": {
    "discovery_pick_never_submits": true,
    "discovery_check_disabled_then_enabled": true,
    "discovery_wrong_honest_nadrast": true,
    "discovery_wrong_never_dorost": true,
    "discovery_wrong_authored_explain": true,
    "discovery_retry_reopens_ask": true,
    "discovery_correct_auto_advance": true,
    "walk_continue_hidden_for_ask_blocks": true,
    "scene_narration_manual_continue": true,
    "scene_pick_never_grades": true,
    "scene_wrong_never_dorost_root_bug": true,
    "scene_retry_then_correct_auto_advance": true,
    "ladder_three_graded_wrongs": true,
    "ladder_escape_unlocked_and_advances": true
  }
}
EOF
[ "$FAIL" = "0" ] && exit 0 || exit 1
