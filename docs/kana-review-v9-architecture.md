# KANA-REVIEW-V9 — Professional Anki/FSRS review architecture

Scope: Kana (hiragana + katakana) fully operational. The repository layer
knows the categories Kana / Kanji / Vocabulary / Grammar / Expressions from
day one; only Kana is active. Legacy progress is preserved by the existing
`kana_srs_cards` tables — nothing is reset.

## 1. The Anki classic cycle (intraday minute queue)

ts-fsrs v6 already encodes Anki semantics: `learning_steps ["1m","10m"]`,
`relearning_steps ["10m"]`, State 0..3 (New/Learning/Review/Relearning).
V9 fixes the two things the V5-V8 engine left out:

- **The intraday queue is LIVE.** `listDueQueue` already returns every
  dimension whose `due <= now` — including a 1m/10m Learning card. The
  pinned session (`kana_srs_sessions`) rebuilds when exhausted, so a card
  that becomes due while the session is open re-enters via the next
  `ensureSession` build. V9: when the session's remaining slice is empty
  but intraday Learning cards exist and are due (or become due), the page
  keeps serving them — "the card re-enters the cycle after its due time".
- **Graduation is FSRS's own.** A card leaves the minute cycle only when
  its schedule crosses into State 2/3 with a multi-day interval (Easy, or
  the third Good on the 10m step) — never by "come back tomorrow". The
  day-based Review queue takes it from there (dueAt ordering, same
  `buildKanaSrsQueue` sort: dueMs asc, focus first within an instant).

- **Again ≠ instant repetition.** The graded card re-enters the LIVE queue
  at the END of the session's remaining slice (Anki: a failed card goes
  to the back of the learning queue), so the learner sees other cards
  before meeting it again — never the same card twice in a row.

## 2. Real FSRS + personalization

- Engine: `ts-fsrs@6` — the same `fsrs(FSRS_PARAMETERS)` wrapper.
- Four buttons Again/Hard/Good/Easy with the real interval preview under
  each button (already resolved server-side via `repeat()`-equivalent
  previews in `resolve.ts`; V9 extends previews for minute-state cards:
  "۱ دقیقه" / "۱۰ دقیقه" labels for Learning steps).
- Independent per-dimension state: unchanged (one logical card, four
  schedules, `kana_srs_revlogs` history per dimension).
- **Per-user profile (new table `fsrs_profiles`)**: `desiredRetention`
  (0.80-0.98, default 0.9) + optimized `w` (21 weights) + timestamps. The
  engine instance is built per user: `fsrs(generatorParameters({
  request_retention: profile.desiredRetention, w: profile.w ?? default,
  enable_fuzz: false }))`. Anonymous/no profile → defaults (fail-open).
- Learning/Relearning steps preserved by ts-fsrs card state.

## 3. The 20-day optimization gate

`POST /api/review/kana/optimize` (learner-authenticated):
- reads the user's `kana_srs_revlogs` history;
- **sufficiency gate**: needs ≥ 400 distinct review-log entries spanning
  ≥ 10 distinct days (the honest py-fsrs heuristic — below that, the
  optimizer output is noise). Insufficient → `{ optimized: false, reason:
  'insufficient_history', kept: previous }` — the previous parameters are
  KEPT (mission: «صرفاً گذشت ۲۰ روز نباید باعث تغییر بی‌منطق شود»);
- sufficient → the 21 weights are fitted (VPS-side, py-fsrs optimizer
  container; until that lands, the endpoint honestly reports
  `optimized: false, reason: 'optimizer_unavailable'` and keeps defaults).
- The profile row stores `optimizedAt`, `reviewCount`, `dayCount` so the
  check is one cheap read.

## 4. Facets & scheduler (carried from V5-V8, already live)

One logical Review Item per kana; four Facets (recognition / listening /
writing / speaking) each with an independent ts-fsrs Card. Focus
lock-in (again/hard → focus; two strong answers release) and gradual
introduction (recognition stable → listening → writing → speaking) are
implemented in `scheduler.ts` and stay.

## 5. Review Library (`/library`)

Anki-Browse-like, read-only (`Preview` never touches state):
- **Categories** (architecture-ready): Kana (active), Kanji /
  Vocabulary / Grammar / Expressions (visible, marked «به‌زودی» — never
  fake content).
- For kana: list of the learner's ACTUAL cards (`kana_srs_cards`),
  search (romaji/glyph/kanaId), filters (dimension state: untrained /
  learning / review / relearning; due-today; focus/weak; migrated-from-
  legacy), item detail (per-facet state + next-due + next focus,
  review history from `kana_srs_revlogs`), and **Front/Back preview for
  every facet template** (Recognition, Listening, Writing, Speaking)
  rendered exactly as the runner renders them — pure components reused,
  zero mutation of state/queue/FSRS.

## 6. Session UX (unchanged from V8, verified live)

Card + 3D flip, four buttons with real intervals + `!` tooltips, drag
right = next / left = previous, refresh-stable pinned session, one
response recorded once (clientReviewId idempotency).

## 7. Acceptance criteria to verify live (browser, real account)

minute queue re-entry after due; graduation to day queue on the 10m→Good
crossing; due-time ordering; four buttons drive real FSRS (interval
labels change); 20-day gate (insufficient → kept); independent facets;
focus priority + gradual introduction; no gratuitous same-item repeats
(Again goes to the back); auto-enrollment after station completion
(already live — re-verify); library search/filter/detail/preview with
FSRS untouched by preview; refresh/exit/reenter stability; mobile +
desktop viewports.
