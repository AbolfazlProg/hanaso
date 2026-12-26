# CHECKPOINT LOG — account-security-push-email wave (CP0–CP11)

One independent commit+push per CP. State files updated after every commit.
No destructive git commands. Never redo completed work.

---

## CP0 — 2026-12-26 — the wave checkpoint (STARTING)

**Branch opened**: `fix/account-security-push-email` from `main` @ `5bedd6a8`.

**Production truth recorded before any code change**:

- Health API (11:02Z): `ok` · `v1.1.0-hanaso51-r01` · commit `eb13ee2cc67b…`
  · env `production` · uptime 6280s.
- The previous wave's release (r51, PR #321/#323) is applied and verified
  (production-verify run 51927170520 PUBLIC OK; prod browser QA 38/38).
  Nothing from that wave is repeated in this wave.

**Git truth**: working tree clean (after `core.fileMode false` resolved the
sandbox-recycle file-mode noise — 2,376 files, all pure mode 644→755, zero
content changes discarded). All prior commits preserved. No reset/clean.

**Mission scope**: CP1 push-activation root fix · CP2 notification security
· CP3 email error handling · CP4 independent loading · CP5 OTP email
template + logo clipping + copy-OTP · CP6 logo themes · CP7 security audit
· CP8 Google Sign-In · CP9 regression/security tests (QA env) · CP10
release · CP11 animated share preview.

**Overlap check recorded (honesty rule)**: CP24 of the previous wave already
shipped per-action loading on the Security page and network-error
vocabulary on auth forms; CP25 shipped the rich notification design +
feature detection. This wave's CP1/CP4/CP5/CP6 start from that baseline and
target what is STILL broken in real production use (mobile PWA activation
failure, remaining shared-busy forms, the clipped email logo, dark-mode
logo legibility) — verified against the code, not assumed.
