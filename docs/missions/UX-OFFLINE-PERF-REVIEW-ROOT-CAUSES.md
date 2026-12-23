# UX / OFFLINE / PERFORMANCE / REVIEW — ROOT CAUSES (2026-12-24)

> The CP0 evidence file for the owner mission «مأموریت جامع اصلاح UX،
> Offline-First، Performance و Review Engine» (order 2026-12-24, checkpoints
> CP0..CP9). Every item below was reproduced or verified against the code at
> **main @ `b84d8ff4`** (production `1.1.0-hanaso48-r02`, the OFFLINE-FIRST
> release). File:line references are the real ones at that head.
>
> LAW: the OFFLINE-FIRST mission (PR #316, live) already delivered the lesson
> pack API, `/learn/offline`, the walk-event queue, the connection dot, the
> mobile back law and the route skeletons. This mission does NOT rebuild any
> of it — it VERIFIES that work against THIS order's acceptance criteria,
> closes the gaps the order names, and owns the four areas no prior mission
> touched: the multi-tab leak (CP2), measured performance (CP6), the
> Anki-law review loop (CP7), and the kanji font + visible taxonomy (CP8).

## Baseline (verified in this sandbox session)

- main @ `b84d8ff4` = origin/main; production `1.1.0-hanaso48-r02` healthy.
- Unit **2066/2066** · PG18 integration **127 passed + 8 skipped** (24 files,
  TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5433/postgres) · tsc=0.
- pnpm 12.16.1 via npm (corepack symlink denied in this sandbox); node 24.

---

## CP1 — skeletons must MIRROR the real content

**What shipped (v48)**: 7 route-level `loading.tsx` files
(`app/loading.tsx`, `learn/`, `learn/[chapter]/journey/[station]/`,
`review/`, `library/`, `settings/`, `stats/`) built on three GENERIC
primitives (`components/loading/skeletons.tsx`): `SkeletonCard`
(rounded-xl, p-4, three bars), `SkeletonWideRow`, `SkeletonBar`, and a
`SkeletonPage(heading, cards, rows)` frame.

**Root cause (why the order is still unmet)**: the primitives are
page-agnostic. The REAL pages use different geometry per surface —
Home's primary card is `rounded-md border-2 border-indigo p-5` with an
h2 + meta row + CTA button; the review hub doors are `rounded-2xl border-2
border-indigo/30 p-5` rows; Stats/Settings use their own shells. The
skeleton shows `rounded-xl` cards with N generic bars — a «floating box
layout» that does not match sizes/radii/positions of the real content,
exactly what the owner's screenshots called out. The order's criterion
(«Skeleton باید دقیقاً نماینده محتوای واقعی باشد») fails on every route.

**Also real**: `components/writing/kana-writing-canvas.tsx:249-257` — the
COMPOSITE kana skeleton is `aspect-square` (a big square) while the real
composite is a short fixed flex row (`flex w-full max-w-[26rem]`, base 58% +
small 40%) — a large layout jump and a visual mismatch.

**Fix (CP1 plan)**: per-route skeleton components that reuse the REAL
layout classes (the same containers, radii, borders, gaps, grid rows) with
shimmer innards; shared between loading/loaded where the law allows (the
card shells get a `loading` twin rendered from the same class map); the
composite-kana skeleton reuses the composite row geometry; structural unit
tests pin the class law per route (the same approach the CP-8 skeletons
law uses, tightened).

## CP2 — extra tabs/windows

**Verified at this head**: the codebase has exactly ONE `target="_blank"` —
`components/curriculum/kana-card.tsx:1079`, and it is an INTERNAL link
(`/writing-data/licenses/README-KanjiVG.md` — same-origin!). Every
navigation is Next `<Link>` or `router.push` (grep-verified: zero
`window.open`, zero other `target=`). Forms: the auth forms all
`e.preventDefault()` before fetch.

**The two real new-window paths**:

1. `public/sw.js:284-305` (`notificationclick`): when the daily-reminder
   push is tapped and NO window client matches, `clients.openWindow(url)`
   opens a NEW tab. Worse, when a client DOES match it calls
   `client.navigate(url)` — the learner's CURRENT page (any lesson,
   mid-writing) is force-navigated to `/review` behind their back. On
   Android Chrome a notification tap on a non-standalone PWA ALSO spawns a
   new tab even when one exists (the client list only finds
   `includeUncontrolled` windows of THIS origin — usually fine, but the
   navigate-away is real).
2. The kana-card license link opens a same-origin file in a new tab —
   an internal URL that must stay in-window.

**Fix (CP2 plan)**: notificationclick only ever FOCUSES an existing window
(never `client.navigate`, never a forced new window when one exists —
`openWindow` stays as the honest last resort when the app is fully closed);
the license link becomes a normal internal `<Link>`; an E2E monitor
(Playwright multi-page counting + a `window.open` trap) navigates the whole
user journey (Home ↔ learn ↔ station ↔ review ↔ settings, with waits) and
asserts ZERO extra pages/targets ever appear.

## CP3 — offline lessons: the Writing/exercise gap

**What shipped (v48)**: `/api/curriculum/lesson-pack` (auth-gated,
unlocked stations only) → IndexedDB `lessons` store → `/learn/offline?c&s`
renders the SAME StationRunner in `offline` mode; progress anchors +
completion QUEUE as walk events and replay idempotently (progress = upsert,
complete = `already:true`); the SW precaches `/learn/offline` + assets;
audio + stroke data are prefetched by the lesson downloader.

**Root cause (why the order's acceptance test still fails)**: the shipped
law deliberately does NOT grade offline —
`components/curriculum/exercise-session.tsx:518-531` (offline → the grade
POST is skipped, the question shows «نیازمند اتصال» and stays ungraded) and
`station-runner.tsx` gradeBlock → `if (offline) return null`. PART1-FIX-1's
law («no escape past an ungraded question») then BLOCKS the walk at the
first exercise: an `exercise_threshold` station can NEVER complete offline,
and even `viewed`/`task` stations stall at every exercise block. The
owner's acceptance test — «download a real lesson, cut the internet,
complete EVERY station type including Writing start-to-finish» — fails
today at the first graded question.

**Fix (CP3 plan)**: the lesson pack gains the ANSWER KEY material for its
own exercises (auth-gated, learner-scoped, same-pack exception as the
offline review deck's resolved cards — SKL-013 keeps governing ONLINE
pages). Offline grading runs the SAME pure functions the server runs
(`gradeExerciseAnswer` / the block-answer comparator), marks the verdict
«provisional (queued)», and queues a `grade`/`grade-block` walk event. The
server re-grades authoritatively on replay with a dedupe table
(`station_client_events`, additive migration, UNIQUE client event id — the
vocab/kana revlog law verbatim) so a replay never double-counts an attempt
or fabricates a verdict. Completion offline then carries the honestly
earned score. The honest-limits surface (CP3's «محدودیت‌های واقعی را
صادقانه نشان بده») stays: hint redaction stays server-side (hints are
honest «نیازمند اتصال»), and the offline badge explains provisional
grading.

## CP4 — sync hardening (the order's 10 requirements)

**What shipped (v48)**: replay engines delete-only-after-2xx+ok, idempotent
server contracts, learner scoping, refused-state vocabulary, refresh
survives (IndexedDB), reconnect does not force a reload (the online event
runs the engines in-place).

**Gaps against THIS order**:

1. **No Background Sync API**: sync fires only on mount + the browser
   `online` event (`components/offline/offline-auto.tsx`). A PWA closed
   when the network returns syncs nothing until the next open — the order
   explicitly demands Background Sync where supported + foreground retry
   as the universal fallback.
2. **No backoff**: a failed sync while «online» (server 5xx) is never
   retried until the next mount/online event (order §7: «با Backoff مناسب
   دوباره تلاش شود»).
3. **No visibilitychange/focus trigger** for a long-lived tab.
4. The sync status vocabulary exists in the review box + the dot's amber
   state, but there is no SINGLE compact status surface on Home (tied to
   CP5).

**Fix (CP4 plan)**: register a Background Sync `hanaso-sync` tag on every
enqueue (guarded by `registration.sync` support), the SW gets a `sync`
handler that posts a message to the clients / runs the replay via a
worker-side module; the foreground engine gains an exponential backoff
(15s→30s→60s→…→15min cap, reset on success) + `visibilitychange` retry;
the sync status chip surfaces Offline/Pending/Syncing/Synced/Error states
in the Home offline box (CP5) and the connection dot stays the connection
axis. No forced reload ever (the order's §10 — already true, keep).

## CP5 — ONE compact offline box on Home

**Current**: Home (`app/page.tsx`) has NO offline surface at all. The
offline management lives on `/offline` (the hub + manager) and
`/review`'s setup box; the offline review deck lives at `/review/offline`.
The order asks for ONE small card on HOME with the two options
(«مدیریت محتوای آفلاین» / «مرور آفلاین») linking directly to each
capability + the current offline status.

**Fix (CP5 plan)**: a compact `OfflineHomeBox` client component on Home
(one row: the two doors + a status line: packs/pending/storage), placed
after the streak/goal grid; the /offline hub and the review box stay
(the Home box is the single entry point, not a duplicate manager).

## CP6 — measured performance

**Baseline to measure (CP6 will publish the table)**: TTFB + LCP + JS
transferred per key route (Home, /learn, station, /review, /library,
/stats, /settings), API call counts per navigation, and the client bundle
composition. Known suspects from code reading (to be confirmed with
numbers):

1. `app/page.tsx` resolves `resolveHome → backfillReviewEnrollments →
   resolveReviewStats → resolveReviewForecast` SERIALLY (4 blocking DB
   round-trip chains; forecast can run parallel to stats; backfill only
   needs to precede stats).
2. `station-runner.tsx` is a 3,900-line client island shipped on every
   station page; the dialogue player, writing canvas, recorder, and
   exercise bank ride it eagerly.
3. The review hub + library pages already parallelize stores
   (Promise.all) — verify with counts.
4. `prefetch={false}` on all nav links (deliberate, the 1-core VPS law —
   keep, but re-qualify per-route with numbers; the order asks for
   «Prefetch مسیرهای بعدی» where it helps).
5. First-load JS per route unknown until measured — the CP6 report will
   carry the real per-route numbers before/after.

## CP7 — the review engine vs the real Anki/FSRS law

**Engine identification (verified)**: `ts-fsrs@6.0.0` (the reputable
TypeScript FSRS implementation) wrapped in `modules/fsrs/index.ts` with
`generatorParameters({ enable_fuzz: false })` — i.e. **FSRS-6 with the
DEFAULT parameter set**: request_retention 0.9, maximum_interval 36500,
learning_steps `["1m","10m"]`, relearning_steps `["10m"]` — byte-for-byte
Anki's FSRS-6 defaults (Anki 24.06+ «FSRS» preset with default desired
retention 0.90). No custom weights, no artificial caps, no invented
multipliers anywhere in the path (`mode-engine.ts:applyModeReview` calls
`engine.next(card, now, grade)` verbatim). The 28-day interval the owner
saw: CP7 will publish the exact repeatable calculation (a second-review
Good on a graduated card with FSRS-6 defaults and retention 0.9 lands in
the ~3–5 week band — the number is CORRECT; the report proves it with the
real inputs).

**Root cause — the learning-loop bug the owner reproduced** («چند کارت را
Again زدم… دیگر نشان داده نشدند و پیغاب مرور تمام شد»):

1. `modules/review/mode-engine.ts:519` — `buildModeQueue` gates
   `if (dueMs > now) continue`: a Learning/Relearning card whose minute
   step (1m/10m) is in the FUTURE is NOT in the queue at all.
2. The session runners consume the snapshot linearly
   (`all-review-runner.tsx:331` — `done = index >= entries.length` →
   «مرور تمام شد») with NO in-session waiting/learn-ahead: Anki keeps
   intraday learning cards IN the session and re-serves them when their
   step elapses (or early, inside the 20-min learn-ahead limit, when
   nothing else remains).
3. `session-reconcile.ts` re-adds such cards only on the NEXT page load
   once due ≤ now — the refresh path works, but the LIVE session never
   waits or explains. The end message never says «N کارت در حلقهٔ یادگیری،
   بعدی در X دقیقه».
4. Session state DOES survive refresh (the pinned session + reconcile +
   `review_all_sessions`) — that half of the order is already true.

**Fix (CP7 plan)**: the queue gains the learning-loop band — state 1/3
cards with due ≤ now + LEARN_AHEAD_LIMIT (Anki's default 20 min, exposed
as a constant) enter the session as `steps`-band entries; the runner, when
the runnable deck is empty but learning-loop cards remain, shows the
honest waiting state (countdown to the next step + a «الان جلو برو»
learn-ahead action) INSTEAD of the done screen; the done screen appears
only when no card remains inside the session window; the message names
the remaining learning cards and their next due time. Scheduler
validation: a probe harness drives identical inputs through (a) HANASO's
engine and (b) raw ts-fsrs — byte-equal outputs; the 28-day case is
computed and pinned in the report + a test. Test matrix: the owner's five
scenarios (sub-day learning steps, daily-due, relearning, graduating,
only-future-due-left sessions) each pinned against the Anki-equivalent
behavior. Architecture preserved: one item/one FSRS card, facets never
schedule, Skip/Refresh never write (already law).

## CP8 — kanji weight + the visible taxonomy

**Font weight**: every Japanese display surface in the review cards uses
`font-black` (900) on Zen Kaku Gothic New —
`components/review-card/vocab-back.tsx:83,150`,
`components/review-card/kanji-back.tsx:114,131,160`,
`components/review-card/grammar-back.tsx:93`,
`components/review-card/idiom-back.tsx:53`,
`components/review-card/writing-stepper.tsx:325,361`, and the fronts
(`vocab-review-runner.tsx:175` FrontTerm `font-black`). At 900 the dense
kanji glyphs (毎， 語， 慣…) close up and the stroke structure stops being
readable at card size. The weights 400/500/700/900 are all loaded
(`styles/fonts.ts`) — the fix moves the CARD GLYPH surfaces to
**medium (500)** with size/leading unchanged (the order's «Regular یا
Medium»), keeping 900 only for non-glyph poster headings.

**Taxonomy**: `はい` is authored as `chrk` (`chapter-fm01.items.ts` —
`chrk-hai`) and `modules/review/unified-queue.ts:60-62` maps `chrk`/`s-line`
→ the `phrases` category, surfaced as «عبارت» (the review hub door
«مرور عبارت‌ها و اصطلاحات» + the all-runner's category badge
`all-review-runner.tsx:394`). The owner's law: the learner must see only
**واژه / اصطلاح**. A single-word reply token (はい، いいえ) is a WORD; a
multi-word formulaic chunk (あのかたはどなたですか) is an اصطلاح-grade
expression; a dialogue line is a sentence. Internal kinds (`chrk`,
`s-line`, `kn-disc`, …) stay internal.

**Fix (CP8 plan)**: `categoryOfLegacyKind` + the visible label layer gain
the two-label law — `chrk` items whose term contains no space (single
word) classify as `vocab` (واژه); multi-word `chrk`/`s-line` classify as
`idiom` (اصطلاح) for DISPLAY while their queues/engines stay unchanged;
the hub's «مرور عبارت‌ها» door relabels honestly (اصطلاح‌ها); the
all-runner badge shows واژه/اصطلاح; a content audit sweeps every authored
word/expression for the same rule (no mixed classification); the Japanese
term never renders romaji where kana/kanji is expected (verify the
word-form resolver surfaces).

## Test plan (drives CP9)

1. Unit: new suites for the learning-loop queue law, the
   category/classification law, the skeleton class law, the sync backoff
   law, the offline grade dedupe — plus every existing suite green.
2. Integration (PG18): the station grade idempotency (replay = one
   attempt, one verdict), the offline completion replay, the vocab/kana
   revlog laws unchanged.
3. E2E (Playwright, real browser): the CP2 tab monitor; the CP3 offline
   walk (network cut via CDP offline, full lesson incl. a writing
   station); the CP4 sync (refresh + reconnect + server-side row count);
   the CP7 session flow (Again → the card returns in-session).
4. Scheduler validation harness (CP7 §6): identical inputs → HANASO ==
   raw ts-fsrs; the 28-day interval computed and documented.

## Risks / laws honored

- No user data, FSRS state, review history or educational content is
  reset or deleted (the CP3 migration is additive; the queue dedupe table
  is additive).
- All heavy builds/tests run in THIS sandbox only; production is touched
  only through the standard GitHub → GHCR → Apply Release path, AFTER the
  owner accepts the CP9 report (nothing is published by this mission
  until then).
- The VPS is never used for testing; offline is simulated in the browser
  (CDP Network.emulateNetworkConditions / context.setOffline), never by
  disconnecting any server.
