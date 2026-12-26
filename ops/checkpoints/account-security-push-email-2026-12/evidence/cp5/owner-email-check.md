# CP5 — the owner's real-inbox email check

The template is fixed and machine-verified (the logo asset now has even
28px/28px margins inside the navy band — at the email's 220px display size
that is 11px/11px, confirmed by pixel audit of a real Chromium render; the
OTP block, the copy-guidance line, and the Outlook width/height attributes
are in). **The final word is a real inbox** — after the release lands:

1. Trigger a code: settings → اعلان‌ها/امنیت → «ارسال کد» to your own Gmail.
2. Open it in Gmail (desktop web + the Android/iOS Gmail app).
3. Confirm: the logo's H + هاناسو lockup is FULLY visible — nothing cut at
   the top of the navy band, even breathing room above and below the glyph.
4. Confirm the 6 digits are clearly separated (not glued) and selecting
   them copies exactly 6 digits (no stray spaces).
5. Confirm the guidance line «برای کپی‌کردن، روی کد بزن و نگه‌دار…» is there.
6. Repeat once in Outlook desktop (the width/height attributes guard its
   resampler) and once in Apple Mail.
7. On the HANASO side: the code field now has a REAL «کپی کد» button
   (Clipboard API + fallback) — confirm it copies and shows «کپی شد.»

Any FAIL: the time + client + a screenshot — the geometry is now measured
in tests, so a regression is caught before it ships.
