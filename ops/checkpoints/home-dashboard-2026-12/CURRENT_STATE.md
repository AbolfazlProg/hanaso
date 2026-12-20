# HOME DASHBOARD COMPLETION 2026-12 — CURRENT STATE

> Single source of truth for the home-dashboard completion mission (owner
> order 2026-12-20). If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Prepare HANASO for the public opening by completing the home dashboard's
remaining features — NOTHING rebuilt that already works:

1. Learning Streak + Progress Summary (CP-1)
2. Daily Goal + Reminders & Notifications (CP-2 — real web-push, pg-boss)
3. Upcoming Reviews Forecast — real FSRS dues (CP-3)
4. Detailed Statistics page /stats (CP-4)
5. Final home design — RTL, cream/navy, mobile+desktop (CP-5)
6. Integrated audit + browser QA matrix (CP-6)

Every CP: tests → independent commit → push (checkpoint law).

## Baseline (CP-0 investigation, 2026-12-20)

- Branch: `feat/home-dashboard` (from main @ 9b6c308 = release
  `1.1.0-hanaso43-r01`, PR #303 merged, production hanaso.ir healthy).
- Home (`app/page.tsx`, RSC force-dynamic): greeting + date line →
  RecoveryNudge → primary CTA card (6 states via `modules/home`) →
  optional next-lesson card → review-today card (REAL count from
  `resolveReviewStats`) → path strip (current chapter + core-completed) →
  one-line honest stats. `backfillReviewEnrollments` runs on load.
- `resolveReviewStats` (`modules/review/stats.ts`): THE one stats source —
  7 categories (kana/vocab/legacy/kanji/grammar/idiom/phrases) ×
  {dueCards (PRIMARY items), dueTurns (facet slots), overdueTurns, newTurns,
  learningTurns, cardsTotal, todayReviewed}, totalDue, sessionRemaining;
  shared day boundary 04:00 Asia/Tehran (`reviewDayStart`).
- FSRS engines: kana/vocab (facets+dimensions), kanji (3 modes), grammar,
  idiom (2 facets) + legacy fsrs — each with its own `*_srs_revlogs` table
  (`user_id`, `rating`, `reviewed_at`); `fsrs_revlogs` for legacy.
- Real-activity sources (streak/goal law): revlog rows are ONLY written on
  actual Again/Hard/Good/Easy submissions (skip/refresh never write);
  `station_progress` rows with `status='completed'` + `completed_at`.
- Worker: pg-boss (`worker/main.ts`), 4 crons (backup/db-verify/
  events-retention/auth-sweep), `useListenNotify:false` (PgBouncer), tz
  Asia/Tehran. Schedule constants in `worker/schedules.ts` (+ the
  integration test asserts them).
- Settings `/settings`: learner name (local), display prefs, vocab review
  opts — server-side per-learner prefs live in `vocab_writing_prefs`
  (drizzle upsert pattern to copy). No account page duplication
  (/profile redirects to /settings).
- Schema: drizzle `db/schema/app.ts`; migrations journal at
  `0020_idiom_srs.sql` → next is 0021. Store pattern: interface +
  InMemory twin + Pg impl, switched by `DATABASE_URL` via
  `lib/poc/stores.ts` getters.
- Design tokens (`styles/tokens.css`): paper `#faf7ef` (cream bg), indigo
  `#173049` (navy primary), card `#ffffff`, warm sand `#f0ebdf`, thin
  borders, offset CTA shadows — matches the owner's visual law. RTL fa.
- NO existing: streak code, goal code, forecast code, /stats route,
  notifications/web-push/service-worker, per-user timezone setting.

## Execution plan (recorded per CP-0)

- CP-1 — `modules/dashboard/`: `day-law.ts` (pure tz law: Intl-based
  local-day keys — DST-correct by construction, no fixed offsets), activity
  store (Pg: UNION ALL over the 6 revlog tables + completed stations;
  InMemory twin for tests), streak resolver (consecutive active days, ends
  today or yesterday; login/refresh/skip NEVER count), activity calendar
  chips. Migration 0021 `learner_prefs` (user_id PK, timezone default
  Asia/Tehran, updated_at) + GET/POST `/api/settings/prefs` + settings UI
  (tz select + browser-tz suggestion). Progress Summary card on home
  (current chapter, stations done/total, chapters completed, links).
- CP-2 — Migration 0022: learner_prefs += `daily_goal` (null=off),
  `reminder_enabled`, `reminder_hour`; `push_subscriptions` (endpoint
  UNIQUE, p256dh, auth); `reminder_log` (user_id+local_date PK — the
  no-duplicate-per-day law); `system_kv` (VAPID keypair generated once
  server-side — no VPS .env change needed). `web-push` dep +
  `public/sw.js` + `/api/push/vapid|subscribe` + settings sections (goal
  presets, reminder hour, permission-aware subscribe with explicit user
  action, denied/unsupported states). Worker job `ops.daily-reminder`
  (cron */15, sends only if local hour == reminder_hour AND not sent today
  AND the daily target isn't met). Goal progress counts VALID ratings only
  (revlog rows) — never skip/refresh; goal never touches FSRS.
- CP-3 — `modules/dashboard/forecast.ts`: item-level next-due (min over
  facets/dimensions/modes — one Review Item counted ONCE); overdue bucket
  separated from future days; 7 learner-local days; API
  `/api/dashboard/forecast`; computed live (updates after each review;
  never mutates FSRS).
- CP-4 — `/stats` page: 30-day activity history (reviews + stations/day),
  category performance (from resolveReviewStats), stations completed,
  streak (current + longest), due/overdue. Home shows summaries + link
  only. Shared sources for home/stats/hub numbers.
- CP-5 — Home final layout (desktop order: greeting → continue → review
  today → streak+goal row → progress summary → 7-day forecast → stats
  link; mobile vertical, no horizontal scroll, touch-sized buttons).
  Real browser tests at 390×844, short-height mobile, desktop widths.
- CP-6 — Audit: data-truth matrix (new/active/inactive/overdue learners;
  permission states; refresh/re-login persistence) + the CP-2 real-send
  evidence + final documented report.

## Test data policy

Test users for THESE features may be reset/re-seeded (e.g. `qa_dash_*`).
Unrelated tables/modules untouched. All builds/tests: sandbox + GitHub
Actions. No SSH to the VPS; official release path only
(GitHub Actions → GHCR → apply-release).

## Next step

The OWNER UI/UX pass is COMPLETE on the branch (CP-U0..CP-U3 all done,
head 3517bab, gates + browser matrix green — see the CP-U1/U2/U3 log
entries). THE RELEASE: squash-merge PR #305 → main → dispatch
production-deploy.yml (target = the merge SHA, version
`1.1.0-hanaso44-r01`) → apply via the admin ttyd channel
(apply-release.sh) → verify https://hanaso.ir serves the exact SHA +
version → re-run the browser matrix against production → the final
report. No SSH; migrations 0021/0022 already ship in the PR (migrate
runs through the standard deploy path).

## Owner UI/UX pass (2026-12-20) — the mobile home corrections

Owner order (verbatim scope): the home page is IMPLEMENTED on mobile,
but the owner's screenshot shows fixable visual/functional issues.
Nothing healthy gets rewritten. The order's own CP law: CP-U0
investigate+plan+push → CP-U1 mobile UI → CP-U2 texts+alert → CP-U3
test+audit → merge+release (no second approval gate), with the full
browser matrix re-run on hanaso.ir after the release.

### The problems the owner named (CP-U0 findings — all verified in code)

1. **Bottom-nav overlap**: the fixed mobile tab bar can cover the last
   cards. Root cause (code truth): every page guesses its own bottom
   padding (`pb-24`/`pb-28` — Tailwind rem constants, NOT derived from
   the bar) while the bar = `min-h-14` rows + `border-t-2` +
   `env(safe-area-inset-bottom)`. Any device whose font metrics or
   safe-area exceed the guess loses content behind the bar.
   FIX LAW: ONE token pair `--bottom-nav-h` (+ `--safe-area-bottom`)
   drives BOTH the bar's own row height AND every page's reserve
   (`pb-nav-safe` utility, mobile-only; the page's existing `md:pb-*`
   stays → desktop pixel-identical). Applied to EVERY bottom-nav
   surface: home, /learn (+journey), /library, /review (+legacy+
   session), /settings (+security), /stats, not-found.
2. **Forecast card**: «۱ کارت برای فردا» headline wraps badly on
   narrow phones (number and words stack). FIX: number-first layout —
   big fa-IR count + short label; 3-day/7-day as compact comparable
   chips; tomorrow=0 → the natural sentence «فردا کارت موعدداری
   نداری» (never a giant ۰ headline); data source unchanged (real
   FSRS dues, read-only).
3. **Streak week strip**: a rolling 7-day window is unreadable (which
   day is today? which is just quiet?). FIX: the CURRENT Persian week
   شنبه→جمعه (RTL order), three visual states (active / today —
   marked even when still quiet / past-quiet), plus future days of
   this week as neutral placeholders. The streak number stays
   prominent. New pure helpers in day-law.ts with unit tests.
4. **Recovery nudge too tall**: it outranks the primary card. FIX:
   compact one-line title + one-line body + the same CTA row; stays a
   `role=alert` with the shu accent (security importance, tempered);
   dismissal stays per-browser (never marks recovery active).
5. **Persian copy** (the owner's table, applied verbatim):
   «بعداً یادآوری بده»→«بعداً یادآوری کن» · goal CTA→«تنظیم هدف» ·
   reviewEmpty→«امروز کارت موعدداری نداری؛ می‌توانی درس بعدی را
   شروع کنی.» · streakStartToday→«با انجام اولین درس یا مرور امروز،
   زنجیره استمرار تو آغاز می‌شود.» + a home-copy sweep
   (نیم‌فاصله/روانی/کوتاهی).
6. **Density**: mobile gap-6→gap-4, card p-5→p-4 (sm unchanged),
   shorter forecast/streak internals; the primary CTA stays the
   visual hero; the owner's section ORDER untouched; desktop
   unchanged.
7. **Empty states**: fresh-account honesty re-audit in CP-U3 (no
   streak / no dues / no goal / zero progress + active nudge) —
   zero is NEVER styled as error; no hardcoded data.

### Release plan (per the same order)

CP-U3 green → squash-merge PR #305 → dispatch production-deploy.yml
(target = the merge SHA, version `1.1.0-hanaso44-r01`) → apply via the
admin ttyd channel (apply-release.sh) → verify
https://hanaso.ir/api/health serves the exact SHA+version → re-run the
browser matrix against production → final report. No SSH; no new
migrations expected (CP-U1..3 are UI-only; 0021/0022 already ship in
the PR and migrate through the standard deploy path).

## CP-U0 status (2026-12-20) — DONE

- Baseline re-verified: branch `feat/home-dashboard` @ 233ce51, PR #305
  open+mergeable, CI run 50636784236 green on that head; production
  still `1.1.0-hanaso43-r01` @ e6347c93 (hanaso.ir healthy, verified
  live this session).
- Every owner-named problem reproduced/located in code (§ above) — the
  screenshot's full-page artifacts separated from the real layout law
  gaps (the padding guesses + the rolling week window).
- The release channel verified alive end-to-end this session: GitHub
  API ✓ (PR state), the admin ttyd terminal ✓ (channel probe ran
  `docker ps` — web+worker healthy), hanaso.ir public health ✓.
- Plan recorded in CURRENT_STATE.md + CHECKPOINT_LOG.md (this entry),
  pushed per the checkpoint law.

## CP-6 status (2026-12-20) — DONE (the integrated audit)

- **The QA world was REBUILT from scratch this session** (the sandbox
  recycle had wiped /tmp — the PG18 data dir and every QA row were gone):
  PG18 restarted → `hanaso_qa` recreated → migrate + seed:curriculum →
  `qa_dash_01` re-registered through the real API → TWO real station
  completions (anchor + vocab, all graded answers) + ONE real vocab
  rating ('good' — today's revlog) → yesterday's evidence row +
  the four forecast dues + prefs (goal 5, reminder on @21, Tehran)
  seeded → `scripts/cp6-data-truth.py` now resolves the user id LIVE by
  username (no hardcoded uuidv7 to drift).
- **CP-6a DATA-TRUTH — VERDICT: PASS (7/7)**: T1 home streak == DB chain
  («۲ روز پیوسته» ↔ 2026-12-19+2026-12-20); T2 goal «۱ از ۵ پاسخ» ==
  today's 1 real revlog; T3 FSRS INTACT — reading every dashboard surface
  leaves card dues byte-identical; T4 forecast buckets == DB dues
  (dueNow 1 / overdue 1 / tomorrow 1 / next7 3); T5 count-once
  (totalCards 4 == distinct items); T6 one number on home + nav + /stats
  + API; T7 prefs survive refresh + fresh re-login (DB row unchanged).
- **CP-6b BROWSER-MATRIX — VERDICT: PASS (17/17 checks, 10 conditions)**:
  C1 desktop 1280×900 full dashboard (no overflow) · C2 390×844 order
  intact · C3 390×640 reachable · C4 NEW account honest empty states
  («۰ روز پیوسته» + goal hint + primary CTA; signup through the real
  form) · C5 streak chain · C6 due CTA + «عقب‌افتاده» split · C7 fresh
  learner's «امروز مروری نداری» light-week · C8 no-permission honest
  denied + locked reminder · C9 ACTIVE reminder (official Chrome +
  REAL push subscription → switch on → hour saved) · C10 refresh +
  re-login persistence. Screenshots: download/qa-dashboard/cp6-*.png (9,
  all content-verified non-blank).
- **Local gates re-run on the final head**: typecheck ✓ · eslint ✓ ·
  unit **161 files / 1834 passed** · PG18 integration **22 files /
  122 passed (+8 skipped)** · `next build` ✓ (+ worker/db-cli bundles).
- Full evidence + verdicts: `FINAL-REPORT.fa.md` (this directory).

## CP-5 status (2026-12-20) — DONE

- The home page now follows the owner's EXACT order: greeting+date →
  RecoveryNudge → continue-learning → review-today → streak+goal
  (side-by-side ≥640px, stacked below) → progress summary → 7-day
  forecast (compact) → the full-stats closing link. The redundant
  one-line stats row was REMOVED (crowding law) and the stats door
  moved out of the progress card to the page's quiet closing row
  («آمار کامل», a plain link — not another card). Visual language
  unchanged: cream bg, navy, white cards, thin borders, the existing
  offset CTA shadows only.
- Multi-size matrix (scripts/cp5-layout.py, ONE login for all sizes —
  see the rate-limit note below): 1280×900 desktop, 768×1024 tablet,
  390×844 mobile, 390×640 short mobile, 360×780 small Android —
  verified PER SIZE by DOM y-positions: the owner's order intact,
  streak+goal side-by-side on desktop/tablet + stacked on all mobile
  widths, zero horizontal scroll, no nav overlap, the stats link is
  the LAST content child. VERDICT: PASS. Screenshots:
  download/qa-dashboard/cp5-home-{desktop,tablet,mobile,mobile-short,
  small-android}.png.
- **QA-infra lesson (recorded for CP-6)**: the auth login rate limit
  (40 logins/hour/IP, app.auth_rate_events) silently returned 429 → NO
  session cookie → every read degraded to the GUEST scope (empty
  dashboard reads that look exactly like a data bug). Cleared the
  bucket in the QA DB and re-ran; all QA scripts now reuse ONE login
  per run (viewport RESIZE, not re-login).

## CP-4 status (2026-12-20) — DONE

- `modules/dashboard/stats.ts` — the /stats page's ONE source reading
  the SAME data Home and the review engine read: the activity law
  (30-day per-day reviews + stations, streak + longest in window), a
  NEW per-category ratings read (one UNION over the 6 revlog tables —
  reviews + the honest Again/Hard share, never a fabricated mastery
  %), completed-stations count (status='completed' only), the one
  review-stats source (due/overdue per category), the forecast —
  nothing can disagree with the hub/home numbers by construction.
  Hour-of-day buckets use the LEARNER-LOCAL hour. Read-only.
- Store: `PgDashboardStatsStore` + InMemory twin +
  `getDashboardStatsStore()` (stores.ts singleton, the CP-1 pattern).
- `/stats` page (RSC): استمرار (streak + longest + 30-day strip),
  فعالیت ۳۰ روزه (reviews+stations bars), ساعت‌های مرور (real
  hour-range only, never 24 empty zeros), عملکرد دسته‌ها (6 categories
  with data-stats-category hooks), نمای کلی (stations/due-now/overdue).
  Every section's honest empty state on a source failure; fa.ts copy.
- Home: the progress card's «آمار کامل به‌زودی» placeholder → a REAL
  /stats door (`progressStatsLink`) — home keeps the summary only.
- Gates: typecheck ✓ eslint ✓ unit **1834 passed** (7 new: 30-day
  history, learner-local hour laws incl. a far-west zone, Again/Hard
  shares, honest degradation) · PG18 integration **22 files / 122
  passed** (new dashboard-stats.spec: the real UNION read over real
  tables, completed-stations count, local-day + local-hour buckets,
  read-only, fresh-learner honest zeros) · `next build` ✓.
- Browser QA (:3100, qa_dash_01): home's door → /stats; all 5 sections
  render with REAL numbers (vocab: ۲ پاسخ، ۱ آمادهٔ مرور، ۴ کارت —
  matching the seeded dues); zero horizontal scroll at 1280×900,
  390×844, 390×640. Screenshots:
  download/qa-dashboard/cp4-stats-{desktop,mobile,mobile-short}.png.

## CP-3 status (2026-12-20) — DONE

- `modules/dashboard/forecast.ts` — the forecast over the REAL FSRS
  dues. The one-card-per-item law (every engine's single `card.due`;
  facets/dimensions/modes are card-internal stats, never independent
  schedules) → each Review Item counted EXACTLY once; the SAME
  cross-store dedupe as the unified queue (a legacy kn/w/kj/gr row whose
  item a modern engine owns never double-counts — `dedupeItemDues`
  adapts `dedupeUnifiedEntries`); buckets: dueNow/overdue
  (separated), dueLaterToday (the gap the tests caught — a card due
  tonight is neither backlog nor «فردا»), 7 learner-local future days
  (tomorrow/3-day/7-day totals derived from the same buckets); tz from
  learner_prefs; READ-ONLY (integration spec pins: no revlog row, no
  card-row change); live per read (a real review moves the bucket
  instantly — spec-proven); any store failure → degraded (nulls, the
  card hides — never a silent undercount).
- API `GET /api/dashboard/forecast`; home `ForecastCard` (7-bar mini
  chart, fa weekday initials, «پیش‌بینی است، نه عدد تضمینی» copy,
  due-now + overdue + tonight + 3d + 7d honest row) placed after the
  progress summary; fa.ts copy.
- Gates: typecheck ✓ eslint ✓ unit **1827 passed** (14 new: bucket
  laws incl. tz-move/DST-day/8th-day-window/tonight-gap, dedupe laws
  incl. bare-word vocab ids — the REAL id formats) · PG18 integration
  **21 files / 120 passed** (new dashboard-forecast.spec: real tables,
  the R4 eligibility law walked honestly via real completed stations,
  cross-store dedupe over real rows, read-only pinned, live re-read,
  tz preference) · `next build` ✓.
- Browser QA (:3100, qa_dash_01): card renders from the REAL dues (4
  due-now matched the nav badge ۴); seeded future dues (tomorrow/+2/+6
  days + an overdue) → «۱ کارت برای فردا», bars د/چ/ش, «۱ عقب‌افتاده»,
  ۳ روز: ۲, ۷ روز: ۳; API values identical to the card; 1280×900 +
  390×640 zero horizontal scroll. Screenshots:
  download/qa-dashboard/cp3-forecast-desktop.png, cp3-forecast-mobile.png,
  cp3-forecast-full-desktop.png, cp3-forecast-mobile-short.png.

## CP-2 status (2026-12-20) — DONE

- Migration `0022_daily_reminder` (push_subscriptions endpoint-UNIQUE,
  reminder_log (user,local_date) PK — the one-send-per-day law survives
  restarts, system_kv) + schema + `web-push@4` dep.
- Web-Push (`modules/dashboard/push.ts`): VAPID keypair generated ONCE
  into system_kv (env override WEB_PUSH_VAPID_*); send = real web-push
  POST with TTL; 404/410 → endpoint pruned; cancel = DELETE. InMemory
  twin for tests. `public/sw.js` (push + notificationclick, fa/RTL,
  no caching). APIs: GET /api/push/vapid, POST/DELETE
  /api/push/subscribe, POST /api/push/test (the real-send door).
- The reminder engine (`modules/dashboard/reminder.ts`): pg-boss cron
  `ops.daily-reminder` */15 (worker main + schedules + spec asserted);
  a learner is nudged only at their LOCAL hour (tz law), once per LOCAL
  day, only while the target isn't met (goal → today's valid ratings <
  goal; no goal → fully quiet day); no subscription → skipped; never
  throws (per-learner errors reported). FSRS untouched (read-only).
- Settings: the goal section (off/۵/۱۰/۲۰/custom 1..500, honest body
  copy) + the notifications section (explicit permission button,
  honest denied/unsupported/default/subscribed states, test send,
  turn-off) + the reminder section (unlock tied to a live subscription
  — mount probe + LIVE `hanaso:push-state` event so it unlocks the
  moment notifications are enabled, no reload). Home: `GoalCard`
  («۱ از ۵ پاسخ», progress bar, reached state; no-goal → quiet hint
  + settings door; hidden on outage, never faked) beside the streak.
- prefs API carries dailyGoal/reminderEnabled/reminderHour; fa.ts copy.
- Gates: typecheck ✓ eslint ✓ unit **1813 passed** (16 new: the
  pure laws + the service-worker contract) · PG18 integration **20
  files / 117 passed** (new dashboard-reminder.spec: real HTTPS push
  receiver — VAPID Authorization + TTL + encrypted body asserted;
  upsert/no-duplicate; VAPID stable; local-hour + dedupe law; goal-met
  suppression; CANCEL — each test on its OWN learner after the shared-id
  leak was caught and fixed) · `next build` ✓.
- Browser QA (PG-backed :3100, qa_dash_01): the REAL chain end-to-end —
  official-Chrome (OSS Chromium has no FCM keys) + persistent context
  (incognito blocks Push) + Playwright permission grant (headless
  static Notification.permission lies — init script makes the getter
  truthful; requestPermission/subscribe stay real): subscribe → REAL
  FCM endpoint in DB → test send «(۱/1)» → reminder on @۲۱ in DB →
  cancel → 0 rows. Denied state + locked-reminder state verified in a
  plain context. Goal ۵ set via UI → persisted (refresh + re-login) →
  home «۱ از ۵ پاسخ». 390×844 + 390×640: zero horizontal scroll.
  Screenshots (9): download/qa-dashboard/cp2-*.
- QA scripts: scripts/cp2-push-flow.py + scripts/cp2-mobile-persistence.py.

## CP-1 status (2026-12-20) — DONE

- Day law (`modules/dashboard/day-law.ts`, PURE): `localDayKey` (Intl-rendered
  — the tz database decides every boundary: midnight + DST correct by
  construction), `shiftDayKey` (PURE calendar-date math — the first draft's
  wall-clock ±24h step failed the DST unit test and was root-fixed),
  `streakLaw` (chain ending today counts; ending yesterday still shows —
  non-punitive; gap before yesterday → 0; longestInWindow for stats).
- Activity law (`modules/dashboard/activity.ts`): revlog rows from ALL SIX
  engines (kana/vocab/kanji/grammar/idiom/legacy fsrs) + real station
  completions (`status='completed'`) are the ONLY activity. Pg store = one
  UNION ALL query; in-memory twin reads the in-memory stores' own revlogs
  via new tiny public readers (no second bookkeeping). Logins/views/
  refresh/skip never write → never count. Nothing stored per-day (a tz
  change re-derives the streak from raw timestamps).
- Migration `0021_learner_prefs` (schema `learnerPrefs`; the goal/reminder
  columns are declared up-front with safe defaults, exercised from CP-2) +
  `PgLearnerPrefsStore`/`InMemoryLearnerPrefsStore` (validated: real IANA
  zones only; goal 1..500; hour 0..23).
- API `GET/POST /api/settings/prefs` + the settings section (select of
  trusted zones + «use this device's zone» button, explicit save, banners).
- Home: `StreakCard` (number + 7-day calendar strip, non-punitive copy) +
  `ProgressSummary` (current chapter, REAL `n از m` core-station ratio —
  the only percentage on home, completed chapters when real, map + stats
  doors). The old path strip was replaced by the summary (same honesty law);
  the old home-view test's «no totals» assertion updated to the owner's
  CP-1 law (current-chapter denominator only; future chapters still hidden).
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit **1723 passed** (35 new:
  day-law/streak/activity incl. DST + tz-change + midnight cases) · PG18
  integration **19 files / 111 passed** (new `dashboard-activity.spec.ts`:
  6 tests — the UNION read, in-progress-never-counts, user isolation, prefs
  upsert/validation) · `next build` ✓.
- Browser QA (PG-backed app on :3100, account `qa_dash_01`):
  - 2 REAL station completions (anchor + vocab stations, all graded answers
    through the real API — the honest `no_graded_answers` gate demanded
    them) + 1 real vocab rating (good) → real revlogs today + a seeded
    yesterday revlog.
  - Home shows: **«۲ روز پیوسته» + «امروز هم تثبیت شد»**, the 7-day strip,
    **«۰ از ۳۰ ایستگاه اصلی فصل»**, 3 real due cards, nav badge ۳.
  - Settings tz: React onChange → POST → **DB persisted** (Tehran→Dubai→
    Tehran round-trip verified in psql), save banner shown.
  - Viewports: 1280×900 / 390×844 / 390×640 — no horizontal scroll
    anywhere, all sections render. Screenshots:
    `download/qa-dashboard/cp1-home-desktop.png`,
    `cp1-home-mobile.png`, `cp1-home-mobile-short.png`,
    `cp1-settings-mobile.png`, `cp1-settings-tz-saved.png`.
  - QA-infra note: the STANDALONE server build does not serve `/_next/
    static` chunks (all client JS 404 → zero hydration). Local browser QA
    must use `next start` (fixed this session). Production serves assets
    through nginx from the image and is unaffected.

