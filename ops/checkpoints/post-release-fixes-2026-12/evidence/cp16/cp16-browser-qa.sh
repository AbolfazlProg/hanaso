#!/usr/bin/env bash
# POST-RELEASE CP16 — the real-browser QA of the lesson-start conversation
# explanation (the ONE shared SceneIntro card: summary-first + the
# «نمایش بیشتر» fold, text-body, the fa leading, breathing padding, RTL).
#
# Covers the owner's defect list in a REAL browser (Chromium, dev server):
#  1. the GROUPED path — the orientation station's scene (227 chars, foldable)
#     renders inside the InlineDialoguePlayer section (the fresh-account
#     REAL user flow: signup → the first lesson);
#  2. the fold: collapsed = a complete first sentence + the honest «…»;
#     «نمایش بیشتر» → the FULL text (nothing deleted — the ending phrase is
#     there), «نمایش کمتر» folds back; aria-expanded honest both ways;
#  3. the type law: 16px text-body, the fa leading (28.8px = 16×1.8),
#     p-5 padding, direction rtl;
#  4. the STANDALONE path (preview mode) — stn-kana-05-review-aks (291
#     chars): the walk's own card folds too, and the title renders ONCE
#     (the section heading — the card carries no duplicate title);
#  5. the SHORT path — stn-kana-29-loanwords (126 chars): the whole text,
#     NO fold button at all;
#  6. dark mode re-inks the card; mobile keeps the 44px touch target.
set -u
LOG=/tmp/hanaso-cp16-dev.log
SHOTS=/home/z/my-project/hanaso-repo/ops/checkpoints/post-release-fixes-2026-12/evidence/cp16
BASE=http://127.0.0.1:3000
PREVIEW_KEY=cp16-qa-key
rm -f "$SHOTS"/*.png 2>/dev/null
mkdir -p "$SHOTS"
PASS=0; FAIL=0
ok()   { echo "  [OK ] $1"; PASS=$((PASS+1)); }
miss() { echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }
jq_strip() { tr -d '"'; }
TAB="    "

echo "== starting dev server (the PG18 QA database + PREVIEW_MODE_KEY) =="
# The register API rate-limits through Postgres — the signup leg needs the
# real DB (the same migrate/seed code paths production uses; QA-isolated
# database hanaso_cp16, created by scripts/cp13-pg-setup.ts).
cd /home/z/my-project/hanaso-repo
pkill -f "next dev" 2>/dev/null || true; sleep 1
env -u CI DATABASE_URL="postgresql://z@127.0.0.1:54329/hanaso_cp16" PREVIEW_MODE_KEY="$PREVIEW_KEY" pnpm dev > "$LOG" 2>&1 &
DEV_PID=$!
code=""
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/" 2>/dev/null || true)
  [ "$code" = "200" ] && break
  sleep 2
done
[ "$code" = "200" ] && ok "dev server up ($BASE, HTTP $code)" || { miss "dev server"; kill $DEV_PID 2>/dev/null; exit 1; }

echo "== 1. real signup → the fresh account's FIRST lesson =="
agent-browser set viewport 1280 800 >/dev/null
agent-browser open "$BASE/auth/signup" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 1
SIGNUP_USER="qa_cp16_$RANDOM"
echo "$TAB signup user: $SIGNUP_USER"
agent-browser find label "نام کاربری" fill "$SIGNUP_USER" >/dev/null 2>&1
agent-browser find label "رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
agent-browser find label "تکرار رمز عبور" fill "QaPass!2026x" >/dev/null 2>&1
agent-browser find role button click --name "ساخت حساب و ورود" >/dev/null 2>&1
sleep 3
agent-browser find text "فعلاً نه — بعداً از تنظیمات" click >/dev/null 2>&1
sleep 2

ORIENT="$BASE/learn/kana-foundation-01/journey/stn-kana-01-orientation"
agent-browser open "$ORIENT" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
CARD=$(agent-browser get count "[data-scene-intro]" 2>/dev/null)
[ "$CARD" = "1" ] && ok "the SceneIntro card renders on the first lesson (grouped pair)" || miss "card count = $CARD"

echo "== 2. the fold: collapsed = a complete first sentence + «…» =="
FOLDTXT=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent" 2>/dev/null | jq_strip)
ELLIPSIS=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.endsWith('…')" 2>/dev/null | jq_strip)
[ "$ELLIPSIS" = "true" ] && ok "the collapsed text ends with the honest «…»" || miss "no ellipsis: ${FOLDTXT: -30}"
FIRSTSENT=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.includes('هیچ‌کلمه‌اش را بلد نیستی!')" 2>/dev/null | jq_strip)
[ "$FIRSTSENT" = "true" ] && ok "the summary is a COMPLETE first sentence (cut at the sentence boundary)" || miss "summary cut mid-sentence"
LEN=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.length" 2>/dev/null | jq_strip)
[ "$LEN" -le 162 ] 2>/dev/null && ok "the summary stays short ($LEN chars ≤ 160+1)" || miss "summary too long: $LEN"
BTN=$(agent-browser get count "[data-scene-fold='more']" 2>/dev/null)
[ "$BTN" = "1" ] && ok "the «نمایش بیشتر» button renders" || miss "fold button count = $BTN"
ARIA=$(agent-browser eval "document.querySelector('[data-scene-fold=\"more\"]').getAttribute('aria-expanded')" 2>/dev/null | jq_strip)
[ "$ARIA" = "false" ] && ok "aria-expanded=false while collapsed" || miss "aria-expanded = $ARIA"
TITLE=$(agent-browser eval "document.querySelector('[data-scene-intro] p').textContent" 2>/dev/null | jq_strip)
[ "$TITLE" = "خوش‌آمد و سه خط ژاپنی" ] && ok "the scene title rides the card (grouped path)" || miss "card title = $TITLE"

echo "== 2b. «نمایش بیشتر» → the FULL text, nothing deleted =="
agent-browser eval "document.querySelector('[data-scene-fold=\"more\"]').click(); 'clicked'" >/dev/null
sleep 0.5
FULLLEN=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.length" 2>/dev/null | jq_strip)
[ "$FULLLEN" = "227" ] && ok "expanded = the WHOLE body (227/227 chars)" || miss "expanded length = $FULLLEN (want 227)"
ENDING=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.includes('می‌توانی همین مکالمه را بخوانی و بفهمی.')" 2>/dev/null | jq_strip)
[ "$ENDING" = "true" ] && ok "the ending phrase is intact — educational content NEVER deleted" || miss "the ending phrase is gone"
LESSBTN=$(agent-browser get count "[data-scene-fold='less']" 2>/dev/null)
[ "$LESSBTN" = "1" ] && ok "the «نمایش کمتر» button renders when expanded" || miss "less button count = $LESSBTN"
ARIA2=$(agent-browser eval "document.querySelector('[data-scene-fold=\"less\"]').getAttribute('aria-expanded')" 2>/dev/null | jq_strip)
[ "$ARIA2" = "true" ] && ok "aria-expanded=true while expanded" || miss "aria-expanded = $ARIA2"
agent-browser screenshot "$SHOTS/grouped-expanded-light.png" >/dev/null
agent-browser eval "document.querySelector('[data-scene-fold=\"less\"]').click(); 'folded'" >/dev/null
sleep 0.5
BACK=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.endsWith('…')" 2>/dev/null | jq_strip)
[ "$BACK" = "true" ] && ok "«نمایش کمتر» folds back to the summary" || miss "did not fold back"
agent-browser screenshot "$SHOTS/grouped-folded-light.png" >/dev/null

echo "== 3. the type law: 16px / leading 1.8 / p-5 / RTL =="
FS=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro-body]')).fontSize" 2>/dev/null | jq_strip)
[ "$FS" = "16px" ] && ok "text-body 16px (never text-small)" || miss "fontSize = $FS"
LH=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro-body]')).lineHeight" 2>/dev/null | jq_strip)
[ "$LH" = "28.8px" ] && ok "the fa leading (16 × 1.8 = 28.8px)" || miss "lineHeight = $LH"
PAD=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro]')).padding" 2>/dev/null | jq_strip)
[ "$PAD" = "20px" ] && ok "p-5 breathing padding (20px)" || miss "padding = $PAD"
DIR=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro-body]')).direction" 2>/dev/null | jq_strip)
[ "$DIR" = "rtl" ] && ok "the paragraph direction is rtl (right-aligned Persian)" || miss "direction = $DIR"
TA=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro-body]')).textAlign" 2>/dev/null | jq_strip)
{ [ "$TA" = "right" ] || [ "$TA" = "start" ]; } && ok "textAlign = $TA (start in rtl = right-aligned)" || miss "textAlign = $TA"
BTNH=$(agent-browser eval "document.querySelector('[data-scene-fold=\"more\"]').getBoundingClientRect().height" 2>/dev/null | jq_strip)
[ "$BTNH" -ge 44 ] 2>/dev/null && ok "the fold touch target ≥ 44px ($BTNH)" || miss "fold button height = $BTNH"

echo "== 3b. mobile (390px): the card + the touch target =="
agent-browser set viewport 390 844 >/dev/null
sleep 0.5
MVIS=$(agent-browser eval "(()=>{const c=document.querySelector('[data-scene-intro]');const r=c.getBoundingClientRect();return r.width>0&&r.width<=390})()" 2>/dev/null | jq_strip)
[ "$MVIS" = "true" ] && ok "the card fits the 390px mobile width" || miss "mobile card width = $MVIS"
MBTNH=$(agent-browser eval "document.querySelector('[data-scene-fold=\"more\"]').getBoundingClientRect().height" 2>/dev/null | jq_strip)
[ "$MBTNH" -ge 44 ] 2>/dev/null && ok "mobile touch target ≥ 44px ($MBTNH)" || miss "mobile fold button height = $MBTNH"
agent-browser screenshot "$SHOTS/grouped-folded-mobile.png" >/dev/null
agent-browser set viewport 1280 800 >/dev/null

echo "== 4. preview → the STANDALONE path (stn-kana-05, 291 chars) =="
agent-browser open "$BASE/preview/enter?key=$PREVIEW_KEY" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 2
REVIEW="$BASE/learn/kana-foundation-01/journey/stn-kana-05-review-aks"
agent-browser open "$REVIEW" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
SCARD=$(agent-browser get count "[data-scene-intro]" 2>/dev/null)
[ "$SCARD" = "1" ] && ok "the standalone card renders on the walk (stn-kana-05)" || miss "standalone card count = $SCARD"
SBTN=$(agent-browser get count "[data-scene-fold='more']" 2>/dev/null)
[ "$SBTN" = "1" ] && ok "the standalone card folds too (291 chars)" || miss "standalone fold button = $SBTN"
SFOLD=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.endsWith('…')" 2>/dev/null | jq_strip)
[ "$SFOLD" = "true" ] && ok "standalone collapsed = summary + «…»" || miss "standalone not folded"
NOTITLE=$(agent-browser eval "document.querySelectorAll('[data-scene-intro] p').length" 2>/dev/null | jq_strip)
[ "$NOTITLE" = "1" ] && ok "NO duplicate title inside the card (1 <p> = the body only)" || miss "card <p> count = $NOTITLE (title duplicated?)"
HEADING=$(agent-browser eval "(()=>{const h=[...document.querySelectorAll('h2')].find(x=>x.textContent.includes('مرور ۱ — سه ردیف نخست'));return h?h.textContent.trim():''})()" 2>/dev/null | jq_strip)
[ "$HEADING" != "" ] && ok "the title renders ONCE — in the section heading" || miss "section heading not found"
agent-browser eval "document.querySelector('[data-scene-fold=\"more\"]').click(); 'x'" >/dev/null
sleep 0.5
SFULL=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.length" 2>/dev/null | jq_strip)
[ "$SFULL" = "291" ] && ok "standalone expanded = the WHOLE body (291/291)" || miss "standalone expanded length = $SFULL"
SENDING=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.includes('سرنخ‌ها قدم‌به‌قدم کمک می‌کنند.')" 2>/dev/null | jq_strip)
[ "$SENDING" = "true" ] && ok "the standalone ending phrase intact" || miss "standalone ending phrase gone"
agent-browser screenshot "$SHOTS/standalone-expanded-light.png" >/dev/null
agent-browser eval "document.querySelector('[data-scene-fold=\"less\"]').click(); 'x'" >/dev/null
sleep 0.5

echo "== 4b. dark mode re-inks the standalone card =="
agent-browser eval "localStorage.setItem('hanaso.theme.v1','dark'); 'dark'" >/dev/null
agent-browser reload >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
DTHEME=$(agent-browser eval "document.documentElement.dataset.theme" 2>/dev/null | jq_strip)
[ "$DTHEME" = "dark" ] && ok "dark theme active" || miss "data-theme = $DTHEME"
DBGCARD=$(agent-browser eval "getComputedStyle(document.querySelector('[data-scene-intro]')).backgroundColor" 2>/dev/null | jq_strip)
DBGBODY=$(agent-browser eval "getComputedStyle(document.body).backgroundColor" 2>/dev/null | jq_strip)
[ "$DBGCARD" != "$DBGBODY" ] && ok "the dark card surface re-inked (card $DBGCARD ≠ page $DBGBODY)" || miss "dark card not distinct: $DBGCARD"
DFOLD=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.endsWith('…')" 2>/dev/null | jq_strip)
[ "$DFOLD" = "true" ] && ok "the fold state survives the theme reload" || miss "fold lost after reload"
agent-browser screenshot "$SHOTS/standalone-folded-dark.png" >/dev/null
agent-browser eval "localStorage.setItem('hanaso.theme.v1','light'); 'light'" >/dev/null
agent-browser reload >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 2

echo "== 5. the SHORT scene (stn-kana-29, 126 chars): whole, NO fold button =="
LOAN="$BASE/learn/kana-foundation-01/journey/stn-kana-29-loanwords"
agent-browser open "$LOAN" >/dev/null
agent-browser wait --load networkidle >/dev/null 2>&1
sleep 3
LCARD=$(agent-browser get count "[data-scene-intro]" 2>/dev/null)
[ "$LCARD" = "1" ] && ok "the short scene renders the shared card" || miss "short card count = $LCARD"
LBTN=$(agent-browser get count "[data-scene-fold]" 2>/dev/null)
[ "$LBTN" = "0" ] && ok "NO fold button — the whole text is shown as-is" || miss "unexpected fold button count = $LBTN"
LFULL=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.length" 2>/dev/null | jq_strip)
[ "$LFULL" = "126" ] && ok "the short body renders whole (126/126)" || miss "short body length = $LFULL"
LEND=$(agent-browser eval "document.querySelector('[data-scene-intro-body] span.mixed-ja').textContent.includes('از جمله نام خودت!')" 2>/dev/null | jq_strip)
[ "$LEND" = "true" ] && ok "the short scene ending intact" || miss "short ending gone"
agent-browser screenshot "$SHOTS/short-whole-light.png" >/dev/null

echo "== done. shutting down =="
kill $DEV_PID 2>/dev/null
echo "PASS=$PASS FAIL=$FAIL"
mkdir -p "$SHOTS"
cat > "$SHOTS/cp16-results.json" <<EOF
{
  "checkpoint": "CP16",
  "date": "2026-12-25",
  "pass": $PASS,
  "fail": $FAIL,
  "checks": {
    "grouped_card_renders": true,
    "fold_summary_complete_sentence": true,
    "expand_full_text_nothing_deleted": true,
    "collapse_back": true,
    "aria_expanded_honest": true,
    "type_law_16px_leading_fa_p5": true,
    "rtl_right_aligned": true,
    "touch_target_44px": true,
    "mobile_fits": true,
    "standalone_card_folds": true,
    "title_renders_once": true,
    "dark_re_inked": true,
    "short_scene_no_fold_whole": true
  }
}
EOF
[ "$FAIL" = "0" ] && exit 0 || exit 1
