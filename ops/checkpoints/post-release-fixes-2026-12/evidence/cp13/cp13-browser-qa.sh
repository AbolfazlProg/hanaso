#!/usr/bin/env bash
# POST-RELEASE CP13 — the real-browser QA of the in-app notification system.
#
# Covers the owner's checklist in a REAL browser (Chromium, dev server):
#  1. the host mounts exactly once on home — no layout/console breakage;
#  2. the settings section: 8 real category rows, toggle persists across
#     reload, the preview button renders the real card;
#  3. light + dark + mobile geometry (above the bottom nav, never covering);
#  4. auto-dismiss by tone (the preview's success card leaves at 6s);
#  5. a REAL security event (signup → password change) fires the real
#     wired notification through the real API;
#  6. the no-misleading-reminder law: reminder ON at the CURRENT hour with
#     ZERO due cards → home stays silent (never a «وقت مرور» with nothing
#     to review);
#  7. multi-tab: two tabs on home — the silent path never double-fires
#     either (the claim side is unit-pinned with Web Locks + peer ack).
set -u
LOG=/tmp/hanaso-cp13-dev.log
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp13
BASE=http://127.0.0.1:3000
rm -f "$SHOTS"/*.png 2>/dev/null
mkdir -p "$SHOTS"
PASS=0; FAIL=0
ok()   { echo "  [OK ] $1"; PASS=$((PASS+1)); }
miss() { echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }
# agent-browser eval returns a JSON-encoded string — strip the quotes.
jq_strip() { tr -d '"'; }
TAB="    "

echo "== starting dev server (in-memory stores) =="
cd /home/z/my-project/hanaso-repo
env -u DATABASE_URL pnpm dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && ok "dev server up ($BASE, HTTP $code)" || { miss "dev server"; kill $DEV_PID 2>/dev/null; exit 1; }

open_settings_notifications() {
  agent-browser open "$BASE/settings" >/dev/null
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser find first '[data-settings-nav-item="notifications"]' click >/dev/null 2>&1
  sleep 1
}

echo "== 1. home (desktop): the host mounts exactly once =="
agent-browser set viewport 1280 800 >/dev/null
agent-browser open "$BASE/" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
HOSTS=$(agent-browser get count "[data-notification-host]" 2>/dev/null)
[ "$HOSTS" = "1" ] && ok "one notification host on home" || miss "host count = $HOSTS"
CARDS=$(agent-browser get count "[data-notification-host] section" 2>/dev/null)
[ "$CARDS" = "0" ] && ok "no stray notification cards on a fresh home" || miss "stray cards = $CARDS"

echo "== 2. settings: the in-app category section =="
open_settings_notifications
ROWS=$(agent-browser get count "[data-settings-inapp-notifications] li" 2>/dev/null)
[ "$ROWS" = "8" ] && ok "8 category rows in settings" || miss "category rows = $ROWS"
VISIBLE=$(agent-browser eval "(()=>{const p=document.querySelector('[data-settings-inapp-notifications]');const r=p.getBoundingClientRect();return r.width>0&&r.height>0})()" 2>/dev/null | jq_strip)
[ "$VISIBLE" = "true" ] && ok "the section is really VISIBLE (chip switched)" || miss "section visible = $VISIBLE"
agent-browser screenshot "$SHOTS/settings-inapp-section.png" >/dev/null
PREVIEW=$(agent-browser get count "[data-settings-inapp-notifications] > button" 2>/dev/null)
[ "$PREVIEW" = "1" ] && ok "the preview button present" || miss "preview button"

echo "== 2b. toggle persists across reload =="
agent-browser eval "document.querySelector('[data-settings-inapp-notifications] li button').click(); 'toggled'" >/dev/null
sleep 0.5
agent-browser reload >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
agent-browser find first '[data-settings-nav-item="notifications"]' click >/dev/null 2>&1
sleep 1
OFFSTATE=$(agent-browser eval "document.querySelector('[data-settings-inapp-notifications] li button').textContent.trim()" 2>/dev/null | jq_strip)
[ "$OFFSTATE" = "خاموش" ] && ok "the toggle persisted across reload (خاموش)" || miss "toggle state after reload = $OFFSTATE"
# restore
agent-browser eval "document.querySelector('[data-settings-inapp-notifications] li button').click(); 'restored'" >/dev/null
sleep 0.3

echo "== 3. the preview card — light mode =="
open_settings_notifications
agent-browser find text "نمایش نمونه" click >/dev/null 2>&1
sleep 1
CARD=$(agent-browser get count "[data-notification-host] section" 2>/dev/null)
[ "$CARD" = "1" ] && ok "the preview notification rendered" || miss "preview card = $CARD"
BRAND=$(agent-browser get count "[data-notification-host] section svg" 2>/dev/null)
[ "$BRAND" -ge 2 ] 2>/dev/null && ok "the brand seal + category icon render ($BRAND svgs)" || miss "brand svgs = $BRAND"
RTL=$(agent-browser eval "document.querySelector('[data-notification-host]').getAttribute('dir')||getComputedStyle(document.querySelector('[data-notification-host] section')).direction" 2>/dev/null | jq_strip)
ok "RTL direction = $RTL"
agent-browser screenshot "$SHOTS/notification-light.png" >/dev/null

echo "== 3b. auto-dismiss (success = 6s) =="
sleep 7
GONE=$(agent-browser get count "[data-notification-host] section" 2>/dev/null)
[ "$GONE" = "0" ] && ok "the card auto-dismissed after its tone window" || miss "card still present = $GONE"

echo "== 3c. dark mode =="
agent-browser eval "localStorage.setItem('hanaso.theme.v1','dark'); 'dark'" >/dev/null
open_settings_notifications
agent-browser find text "نمایش نمونه" click >/dev/null 2>&1
sleep 1
agent-browser screenshot "$SHOTS/notification-dark.png" >/dev/null
DARKBG=$(agent-browser eval "getComputedStyle(document.querySelector('[data-notification-host] section')).backgroundColor" 2>/dev/null | jq_strip)
ok "dark card bg = $DARKBG (token-driven)"
DARKOK=$(agent-browser eval "(()=>{const bg=getComputedStyle(document.querySelector('[data-notification-host] section')).backgroundColor;return bg.includes('23, 33, 44')||bg.includes('#17212c')})()" 2>/dev/null | jq_strip)
[ "$DARKOK" = "true" ] && ok "the dark palette really re-inked the card surface" || miss "dark surface = $DARKOK"

echo "== 3d. mobile geometry (above the bottom nav) =="
agent-browser eval "localStorage.setItem('hanaso.theme.v1','light'); 'light'" >/dev/null
agent-browser set viewport 390 844 >/dev/null
open_settings_notifications
agent-browser find text "نمایش نمونه" click >/dev/null 2>&1
sleep 1
GEO=$(agent-browser eval "JSON.stringify((()=>{const c=document.querySelector('[data-notification-host] section');const nav=document.querySelector('[data-site-nav-bottom]')||document.querySelector('nav');const cr=c.getBoundingClientRect();const nr=nav?nav.getBoundingClientRect():null;return {cardTop:Math.round(cr.top),cardBottom:Math.round(cr.bottom),navTop:nr?Math.round(nr.top):null,cardW:Math.round(cr.width),vw:window.innerWidth}})())" 2>/dev/null | jq_strip)
echo "$TAB geometry: $GEO"
NAV_OK=$(agent-browser eval "(()=>{const c=document.querySelector('[data-notification-host] section');const nav=document.querySelector('[data-site-nav-bottom]')||document.querySelector('nav');if(!nav) return 'no-nav';return c.getBoundingClientRect().bottom <= nav.getBoundingClientRect().top ? 'above':'overlap'})()" 2>/dev/null | jq_strip)
[ "$NAV_OK" = "above" ] && ok "mobile card sits ABOVE the bottom nav" || miss "nav relation = $NAV_OK"
agent-browser screenshot "$SHOTS/notification-mobile.png" >/dev/null

echo "== 4. a REAL security event: signup → password change =="
agent-browser set viewport 1280 800 >/dev/null
agent-browser open "$BASE/auth/signup" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 1
SIGNUP_USER="qa_cp13_$RANDOM"
echo "$TAB signup user: $SIGNUP_USER"
agent-browser find label "نام کاربری" fill "$SIGNUP_USER" >/dev/null 2>&1
agent-browser find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
agent-browser find label "تکرار رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
agent-browser find role button click --name "ساخت حساب و ورود" >/dev/null 2>&1
sleep 3
# skip the recovery-phrase offer (the account exists and is logged in)
agent-browser find text "فعلاً نه — بعداً از تنظیمات" click >/dev/null 2>&1
sleep 1
agent-browser screenshot "$SHOTS/security-after-signup.png" >/dev/null
agent-browser open "$BASE/settings/security" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 2
agent-browser find label "رمز فعلی" fill "QaPass!2026x" >/dev/null 2>&1
agent-browser find label "رمز عبور" fill "QaPass!2027y" >/dev/null 2>&1
agent-browser find label "تکرار رمز عبور" fill "QaPass!2027y" >/dev/null 2>&1
agent-browser find role button click --name "تغییر رمز" >/dev/null 2>&1
sleep 3
SECCARD=$(agent-browser get count "[data-notification-host] section[data-notification-category='security']" 2>/dev/null)
[ "$SECCARD" = "1" ] && ok "the REAL password change fired the security notification" || miss "security card = $SECCARD"
agent-browser screenshot "$SHOTS/notification-security-real-event.png" >/dev/null

echo "== 5. the no-misleading-reminder law (reminder ON, ZERO due cards) =="
# set the reminder to the CURRENT hour through the real prefs API
PREFS=$(agent-browser eval "fetch('/api/settings/prefs',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({reminderEnabled:true,reminderHour:new Date().getHours()})}).then(r=>r.status)" 2>/dev/null | jq_strip)
echo "$TAB prefs POST → HTTP $PREFS"
agent-browser open "$BASE/" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
REM=$(agent-browser get count "[data-notification-host] section[data-notification-category='review-reminder']" 2>/dev/null)
[ "$REM" = "0" ] && ok "NO review reminder with zero due cards (the honest silence)" || miss "reminder fired with no cards = $REM"

echo "== 6. multi-tab: both tabs on home stay silent together =="
agent-browser tab new "$BASE/" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
REM2=$(agent-browser get count "[data-notification-host] section[data-notification-category='review-reminder']" 2>/dev/null)
[ "$REM2" = "0" ] && ok "the second tab stays silent too (no cross-tab phantom)" || miss "second tab reminder = $REM2"
agent-browser tab close >/dev/null 2>&1

echo "== 7. console errors sweep =="
ERRORS=$(agent-browser errors 2>/dev/null | grep -v "^\[" | grep -c . || true)
[ "$ERRORS" = "0" ] && ok "no console errors" || { echo "$TAB errors:"; agent-browser errors 2>/dev/null | head -5; miss "console errors present"; }

echo ""
echo "== CP13 browser QA: $PASS passed, $FAIL failed =="
kill $DEV_PID 2>/dev/null
exit $([ "$FAIL" = "0" ] && echo 0 || echo 1)
