# CP1 — the owner's real-device push checklist

The infrastructure and every automatable test are DONE (engine, SW renewal,
server ownership, unit laws — 21 tests). **A real device is the final word.**
Nothing below is claimed working until you tick it. Each row is one short
action with the exact expected result.

## A) Android — Chrome browser (not installed)

| # | Action | Expected |
|---|--------|----------|
| A1 | Open `https://hanaso.ir/settings` in Chrome → اعلان‌ها | The «فعال‌سازی اعلان‌ها» button shows (no error state) |
| A2 | Tap it → allow the prompt | «اعلان‌ها فعال شدند.» + the green «اعلان‌ها برای این دستگاه فعال است.» |
| A3 | Tap «ارسال اعلان آزمایشی» | A real notification arrives while the page is OPEN (foreground), with the brand icon and the «شروع مرور» action |
| A4 | Close Chrome (swipe away), repeat the test send | The notification arrives in BACKGROUND; tapping it opens/focuses HANASO |
| A5 | Tap the «شروع مرور» action button on the notification | The app opens/focuses and routes to review |

## B) Android — installed PWA

| # | Action | Expected |
|---|--------|----------|
| B1 | Install via Chrome (افزودن به صفحه اصلی) → open the installed app | App opens standalone (no browser bar) |
| B2 | Settings → اعلان‌ها → فعال‌سازی | Same as A2 — success message + enabled state |
| B3 | Background test send (app closed) | Notification arrives with badge + vibration; the badge icon is the H |
| B4 | خاموش‌کردن اعلان‌ها → re-enable | Off: state returns to the enable button. Re-enable: works again immediately |

## C) iPhone/iPad — Safari browser (NOT installed) — the honest gate

| # | Action | Expected |
|---|--------|----------|
| C1 | Open settings in Safari → اعلان‌ها | The INSTALL-REQUIRED message shows: «در آیفون و آیپد، اعلان فقط داخل اپ نصب‌شدهٔ هاناسو کار می‌کند…» — and NO enable button |

## D) iPhone/iPad — installed PWA (iOS 16.4+)

| # | Action | Expected |
|---|--------|----------|
| D1 | Safari → Share → Add to Home Screen → open from the icon | App opens standalone |
| D2 | اعلان‌ها → فعال‌سازی → Allow | «اعلان‌ها فعال شدند.» — this exact case was the production bug («فعال‌سازی ناموفق بود»); the VAPID key is now preloaded so the iOS gesture window survives |
| D3 | Foreground test send | Notification appears in-app |
| D4 | Home screen (app closed) → test send from another device/browser | Lock-screen notification arrives; tapping opens the app |
| D5 | خاموش‌کردن اعلان‌ها → فعال‌سازی again | Cycle works (the subscription row is replaced, not duplicated) |

## E) Desktop — Chrome/Edge

| # | Action | Expected |
|---|--------|----------|
| E1 | Enable + test send | Notification bottom-right with icon + «شروع مرور» action |
| E2 | Leave it enabled overnight | A rotated/expired subscription silently renews (sw pushsubscriptionchange) — hard to observe; optional |

## F) The honest failure paths (any device)

| # | Action | Expected |
|---|--------|----------|
| F1 | Block notifications for the site in browser settings BEFORE enabling | «مجوز اعلان در تنظیمات مرورگر مسدود شده است…» |
| F2 | Airplane mode → tap فعال‌سازی | «ارتباط اینترنت قطع است…» |
| F3 | Reject the permission prompt when asked | «مجوز اعلان را رد کردی…» |

## Report back

Mark each row PASS/FAIL (+ a screenshot where it helps). Any FAIL row gets
the exact time + device + browser version — the failure kind is now logged
under its own name, so a FIX follows the same trace.
