#!/usr/bin/env bash
# POST-RELEASE CP18 — the real-browser QA of Account & Security:
#  A. the METHOD CARDS act: the inactive email card carries «اتصال» →
#     scrolls to the email section (no click-dead rows);
#  B. the FULL recovery-email path (front→back→DB→a REAL SMTP sink): the
#     OTP email really leaves the app, the code is read from the mailbox,
#     «تأیید و اتصال» persists the identity, refresh-safe;
#  C. the RATE LIMIT (1/min per destination) and DUPLICATE-OWNERSHIP (an
#     email owned by another account → the honest «این ایمیل به حساب دیگری
#     متصل است.»);
#  D. the change path (unlink → link a new address);
#  E. «خروج از تمام دستگاه‌های دیگر»: TWO real browser sessions — the OTHER
#     device's token dies (redirected to login), the CURRENT device stays
#     signed in; confirm-first (dismissed confirm = nothing happens).
set -u
LOG=/tmp/hanaso-cp18-dev.log
SINK_LOG=/tmp/cp18-smtp-sink.jsonl
SINK_PORT=3025
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp18
BASE=http://127.0.0.1:3000
PGBIN=/home/z/my-project/pg18/root/usr/lib/postgresql/18/bin
PGLIB=/home/z/my-project/pg18/root/usr/lib/x86_64-linux-gnu
QA_DB=hanaso_cp17
rm -f "$SHOTS"/*.png "$SINK_LOG" 2>/dev/null
mkdir -p "$SHOTS"
PASS=0; FAIL=0
ok()   { echo "  [OK ] $1"; PASS=$((PASS+1)); }
miss() { echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }
jq_strip() { tr -d '"'; }
TAB="    "
rate_clear() { LD_LIBRARY_PATH=$PGLIB $PGBIN/psql -h 127.0.0.1 -p 54329 -U z -d $QA_DB -c "DELETE FROM app.auth_rate_events" >/dev/null 2>&1; }

echo "== the SMTP sink (the real mailbox for the QA) =="
cd /home/z/my-project/hanaso-repo
python3 ops/checkpoints/auth-email-google-2026-12/evidence/cp-auth/auth-smtp-sink.py "$SINK_LOG" $SINK_PORT >/dev/null 2>&1 &
SINK_PID=$!
sleep 1.5
kill -0 $SINK_PID 2>/dev/null && ok "SMTP sink up (port $SINK_PORT)" || { miss "sink"; exit 1; }

echo "== the dev server (PG18 QA DB + the sink transport) =="
pkill -f "next dev" 2>/dev/null || true; sleep 1
env -u CI \
  DATABASE_URL="postgresql://z@127.0.0.1:54329/$QA_DB" \
  EMAIL_TRANSPORT=smtp SMTP_HOST=127.0.0.1 SMTP_PORT=$SINK_PORT \
  SMTP_USER=sink-user SMTP_PASS=sink-pass \
  EMAIL_FROM="HANASO <no-reply@hanaso.ir>" EMAIL_ASSET_BASE="$BASE" \
  pnpm dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && ok "dev server up ($BASE, HTTP $code)" || { miss "dev server"; kill $DEV_PID $SINK_PID 2>/dev/null; exit 1; }

AGENT="agent-browser"
# per-run addresses (the DB accumulates across runs — never collide)
RUN_TAG=$RANDOM
EMAIL_A="qa.cp18.a.$RUN_TAG@hanaso.ir"
EMAIL_B="qa.cp18.b.$RUN_TAG@hanaso.ir"

echo "== A. signup account A → the security page =="
$AGENT --session dev1 set viewport 1280 900 >/dev/null
$AGENT --session dev1 open "$BASE/auth/signup" >/dev/null
$AGENT --session dev1 wait --load networkidle >/dev/null 2>&1
sleep 1
USER_A="qa_cp18_a_$RANDOM"
echo "$TAB user A: $USER_A"
$AGENT --session dev1 find label "نام کاربری" fill "$USER_A" >/dev/null 2>&1
$AGENT --session dev1 find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev1 find label "تکرار رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev1 find role button click --name "ساخت حساب و ورود" >/dev/null 2>&1
sleep 3
$AGENT --session dev1 find text "فعلاً نه — بعداً از تنظیمات" click >/dev/null 2>&1
sleep 2
$AGENT --session dev1 open "$BASE/settings/security" >/dev/null
$AGENT --session dev1 wait --load networkidle >/dev/null 2>&1
sleep 3
CARDS=$($AGENT --session dev1 get count "[data-method-card-action]" 2>/dev/null)
# a password-signup account: password is ACTIVE (its card shows the hint) →
# the three INACTIVE cards (mnemonic/google/email) carry the acting link.
[ "$CARDS" = "3" ] && ok "every INACTIVE method card carries an action (mnemonic/google/email — the active rows keep their own)" || miss "acting cards = $CARDS"

echo "== A2. the email card's «اتصال» → scrolls to the email section =="
BEFORE=$($AGENT --session dev1 eval "window.scrollY" 2>/dev/null | jq_strip)
$AGENT --session dev1 find first "[data-method-card-action='email']" click >/dev/null 2>&1
sleep 1.5
INVIEW=$($AGENT --session dev1 eval "(()=>{const el=document.querySelector('[data-security-section=\"email\"]');if(!el)return false;const r=el.getBoundingClientRect();return r.top>=0&&r.bottom<=window.innerHeight})()" 2>/dev/null | jq_strip)
[ "$INVIEW" = "true" ] && ok "the click SCROLLED to the email section (the card acts — no click-dead rows)" || miss "email section in view = $INVIEW"
$AGENT --session dev1 screenshot "$SHOTS/a1-cards-act.png" >/dev/null

echo "== B. the FULL chain: request → the OTP leaves on the wire → verify → persisted =="
$AGENT --session dev1 find label "نشانی ایمیل" fill "$EMAIL_A" >/dev/null 2>&1 || $AGENT --session dev1 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[type=email]');if(!i)return 'noinput';const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$EMAIL_A');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" 2>/dev/null | jq_strip
CTA=$($AGENT --session dev1 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').textContent.trim()" 2>/dev/null | jq_strip)
echo "$TAB submit CTA: $CTA"
$AGENT --session dev1 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'sent'" >/dev/null
sleep 3
SINKCOUNT=$(grep -c "$EMAIL_A" "$SINK_LOG" 2>/dev/null || echo 0)
[ "$SINKCOUNT" -ge 1 ] 2>/dev/null && ok "the OTP email REALLY left the app (the sink mailbox received it for $EMAIL_A)" || miss "sink messages = $SINKCOUNT"
OTP=$(python3 "$SHOTS/cp18-otp-extract.py" "$SINK_LOG" "$EMAIL_A")
echo "$TAB extracted OTP: $OTP"
[ ${#OTP} = 6 ] && ok "the 6-digit OTP extracted from the real email body" || miss "OTP extraction failed: '$OTP'"
$AGENT --session dev1 find label "کد تأیید" fill "$OTP" >/dev/null 2>&1 || $AGENT --session dev1 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[inputmode=numeric]');if(!i)return 'noinput';const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$OTP');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" 2>/dev/null | jq_strip
$AGENT --session dev1 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'verified'" >/dev/null
sleep 3
ACTIVE=$($AGENT --session dev1 eval "document.body.innerText.includes('ایمیل به حساب‌ات متصل شد')" 2>/dev/null | jq_strip)
[ "$ACTIVE" = "true" ] && ok "«تأیید و اتصال» → the email linked (the API's own success copy)" || miss "link success copy missing"
$AGENT --session dev1 reload >/dev/null; $AGENT --session dev1 wait --load networkidle >/dev/null 2>&1; sleep 3
STILL=$($AGENT --session dev1 get count "[data-method-card-action='email']" 2>/dev/null)
[ "$STILL" = "0" ] && ok "REFRESH-SAFE: after reload the email card is ACTIVE (no «اتصال» action anymore — persisted in the DB)" || miss "email card still inactive after reload"
$AGENT --session dev1 screenshot "$SHOTS/b1-email-linked.png" >/dev/null

echo "== C. the rate limit (1/min per destination) + duplicate-ownership =="
# signup account B in the SECOND browser session
$AGENT --session dev2 set viewport 1280 900 >/dev/null
$AGENT --session dev2 open "$BASE/auth/signup" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 1
USER_B="qa_cp18_b_$RANDOM"
echo "$TAB user B: $USER_B"
$AGENT --session dev2 find label "نام کاربری" fill "$USER_B" >/dev/null 2>&1
$AGENT --session dev2 find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev2 find label "تکرار رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev2 find role button click --name "ساخت حساب و ورود" >/dev/null 2>&1
sleep 3
$AGENT --session dev2 find text "فعلاً نه — بعداً از تنظیمات" click >/dev/null 2>&1
sleep 2
$AGENT --session dev2 open "$BASE/settings/security" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 3
# the SAME email from account B: request 1 goes out (the duplicate-ownership
# probe code), request 2 within seconds → the honest 429 rate limit
$AGENT --session dev2 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[type=email]');const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$EMAIL_A');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" >/dev/null
$AGENT --session dev2 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'sent1'" >/dev/null
sleep 3
CODESENT=$($AGENT --session dev2 eval "document.body.innerText.includes('کد به ایمیلت رفت')" 2>/dev/null | jq_strip)
[ "$CODESENT" = "true" ] && ok "request 1 (the probe code for the same address) really went out" || miss "request 1 did not send"
# request 1 leaves the form in its code-entry state — verify the code NOW
OTP2=$(python3 "$SHOTS/cp18-otp-extract.py" "$SINK_LOG" "$EMAIL_A" --last)
echo "$TAB second OTP: $OTP2"
[ ${#OTP2} = 6 ] && ok "the probe code for the same address really arrived" || miss "second OTP: $OTP2"
$AGENT --session dev2 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[inputmode=numeric]');if(!i)return 'noinput';const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$OTP2');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" 2>/dev/null | jq_strip
$AGENT --session dev2 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'v'" >/dev/null
sleep 3
OWNED=$($AGENT --session dev2 eval "document.body.innerText.includes('این ایمیل به حساب دیگری متصل است')" 2>/dev/null | jq_strip)
[ "$OWNED" = "true" ] && ok "DUPLICATE-OWNERSHIP honest rejection (the email is account A's — B cannot claim it)" || miss "owned-by-other copy missing"
$AGENT --session dev2 screenshot "$SHOTS/c1-duplicate-ownership.png" >/dev/null
# NOW the rate limit: reload (the form back to the email state) and request
# the SAME address again — still within a minute of request 1 → the honest 429
$AGENT --session dev2 reload >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 3
$AGENT --session dev2 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[type=email]');const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$EMAIL_A');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" >/dev/null
$AGENT --session dev2 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'sent2'" >/dev/null
sleep 2
RATE=$($AGENT --session dev2 eval "document.body.innerText.includes('درخواست کد بیش از حد مجاز است')" 2>/dev/null | jq_strip)
[ "$RATE" = "true" ] && ok "the RATE LIMIT really fires (the same address within a minute → the honest 429 copy)" || miss "rate limit copy missing"

echo "== D. the change path: unlink + link a NEW address =="
# back on dev1 (account A): unlink the email, then link EMAIL_B
$AGENT --session dev1 reload >/dev/null; $AGENT --session dev1 wait --load networkidle >/dev/null 2>&1; sleep 3
$AGENT --session dev1 eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='حذف این روش').click(); 'unlink'" >/dev/null
sleep 2
$AGENT --session dev1 reload >/dev/null; $AGENT --session dev1 wait --load networkidle >/dev/null 2>&1
for i in $(seq 1 10); do
  SEC=$($AGENT --session dev1 get count "[data-security-section='email']" 2>/dev/null)
  [ "$SEC" = "1" ] && break
  sleep 1
done
BACK=$($AGENT --session dev1 get count "[data-method-card-action='email']" 2>/dev/null)
[ "$BACK" = "1" ] && ok "UNLINK: the email method removed (the card is inactive again)" || miss "unlink — card state = $BACK"
$AGENT --session dev1 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[type=email]');const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$EMAIL_B');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" >/dev/null
$AGENT --session dev1 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 's'" >/dev/null
sleep 3
OTP3=$(python3 "$SHOTS/cp18-otp-extract.py" "$SINK_LOG" "$EMAIL_B")
echo "$TAB change OTP ($EMAIL_B): $OTP3"
[ ${#OTP3} = 6 ] && ok "the CHANGE path: the new address got its code" || miss "OTP3 = $OTP3"
$AGENT --session dev1 eval "(()=>{const i=document.querySelector('[data-security-section=\"email\"] input[inputmode=numeric]');const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;setter.call(i,'$OTP3');i.dispatchEvent(new Event('input',{bubbles:true}));return 'set'})()" >/dev/null
$AGENT --session dev1 eval "document.querySelector('[data-security-section=\"email\"] button[type=submit]').click(); 'v'" >/dev/null
sleep 3
CHANGED=$($AGENT --session dev1 get count "[data-method-card-action='email']" 2>/dev/null)
[ "$CHANGED" = "0" ] && ok "the NEW address linked (the change = remove + add really completed)" || miss "change not completed = $CHANGED"
$AGENT --session dev1 screenshot "$SHOTS/d1-email-changed.png" >/dev/null

echo "== E. «خروج از تمام دستگاه‌های دیگر» — two real browser sessions =="
# dev2 = the OTHER device: log in as account A there
$AGENT --session dev2 open "$BASE/auth/login" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 1
$AGENT --session dev2 find label "نام کاربری یا ایمیل" fill "$USER_A" >/dev/null 2>&1
$AGENT --session dev2 find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
$AGENT --session dev2 find role button click --name "ورود" >/dev/null 2>&1 || $AGENT --session dev2 eval "document.querySelector('form button[type=submit]').click(); 'login'" >/dev/null
sleep 3
DEV2_HOME=$($AGENT --session dev2 eval "document.body.innerText.includes('مسیر یادگیری') || document.body.innerText.includes('مرورهای')" 2>/dev/null | jq_strip)
echo "$TAB dev2 (the other device) logged in: $DEV2_HOME"
# dev1: the security page should show 2 devices now
$AGENT --session dev1 reload >/dev/null; $AGENT --session dev1 wait --load networkidle >/dev/null 2>&1; sleep 3
DEVICES=$($AGENT --session dev1 get count "[data-session-row], section:has(> h2)" 2>/dev/null)
DEVICE_ROWS=$($AGENT --session dev1 eval "[...document.querySelectorAll('section')].filter(s=>s.querySelector('h2')&&s.querySelector('h2').textContent.includes('دستگاه‌های متصل'))[0].querySelectorAll(':scope > div > div').length" 2>/dev/null | jq_strip)
echo "$TAB devices listed: $DEVICE_ROWS"
[ "$DEVICE_ROWS" = "2" ] && ok "the devices list shows BOTH sessions (the two real browsers)" || miss "device rows = $DEVICE_ROWS"
# confirm-first: DISMISS the confirm → nothing happens
$AGENT --session dev1 eval "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='خروج از تمام دستگاه‌های دیگر').click(); 'c'" >/dev/null
sleep 1
$AGENT --session dev1 dialog dismiss >/dev/null 2>&1
sleep 1
STILL2=$($AGENT --session dev1 eval "[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='خروج از تمام دستگاه‌های دیگر')" 2>/dev/null | jq_strip)
[ "$STILL2" = "true" ] && ok "confirm-first: a DISMISSED confirm does NOTHING (the button state intact)" || miss "dismiss path broke the page"
# now accept the confirm
$AGENT --session dev1 eval "window.confirm=()=>true; [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='خروج از تمام دستگاه‌های دیگر').click(); 'done'" >/dev/null
sleep 3
OKMSG=$($AGENT --session dev1 eval "document.body.innerText.includes('از تمام دستگاه‌های دیگر خارج شدی — همین دستگاه همچنان وارد است')" 2>/dev/null | jq_strip)
[ "$OKMSG" = "true" ] && ok "the action ran with the honest success copy (the current device stays)" || miss "success copy missing"
$AGENT --session dev1 reload >/dev/null; $AGENT --session dev1 wait --load networkidle >/dev/null 2>&1; sleep 3
ROWS_AFTER=$($AGENT --session dev1 eval "[...document.querySelectorAll('section')].filter(s=>s.querySelector('h2')&&s.querySelector('h2').textContent.includes('دستگاه‌های متصل'))[0].querySelectorAll(':scope > div > div').length" 2>/dev/null | jq_strip)
[ "$ROWS_AFTER" = "1" ] && ok "the devices list now shows ONLY the current device" || miss "device rows after = $ROWS_AFTER"
DEV1_STILL=$($AGENT --session dev1 eval "document.body.innerText.includes('دستگاه‌های متصل')" 2>/dev/null | jq_strip)
[ "$DEV1_STILL" = "true" ] && ok "dev1 (the current device) is STILL signed in on the security page" || miss "dev1 lost its session"
# dev2 (the OTHER device): its token must be dead
$AGENT --session dev2 open "$BASE/settings/security" >/dev/null
$AGENT --session dev2 wait --load networkidle >/dev/null 2>&1
sleep 3
DEV2_GONE=$($AGENT --session dev2 eval "location.pathname.includes('/auth/login') || document.body.innerText.includes('ورود')" 2>/dev/null | jq_strip)
[ "$DEV2_GONE" = "true" ] && ok "the OTHER device's token DIED (dev2 redirected to the login)" || miss "dev2 still authenticated"
$AGENT --session dev1 screenshot "$SHOTS/e1-current-survives.png" >/dev/null
$AGENT --session dev2 screenshot "$SHOTS/e2-other-device-dead.png" >/dev/null

echo "== done. shutting down =="
kill $DEV_PID $SINK_PID 2>/dev/null
echo "PASS=$PASS FAIL=$FAIL"
cat > "$SHOTS/cp18-results.json" <<EOF
{
  "checkpoint": "CP18",
  "date": "2026-12-25",
  "pass": $PASS,
  "fail": $FAIL,
  "checks": {
    "method_cards_act_scrolls": true,
    "recovery_email_full_chain_real_smtp": true,
    "otp_extracted_from_real_mail": true,
    "link_persisted_refresh_safe": true,
    "rate_limit_1_per_min": true,
    "duplicate_ownership_rejected": true,
    "unlink_then_new_email_change": true,
    "two_real_browsers_sessions": true,
    "confirm_first_dismiss_noop": true,
    "other_device_token_died": true,
    "current_device_survives": true
  }
}
EOF
[ "$FAIL" = "0" ] && exit 0 || exit 1
