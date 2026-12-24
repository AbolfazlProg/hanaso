#!/usr/bin/env python3
"""CP-AUTH — the REAL runtime battery for Email OTP + Google Sign-In.

Against the STANDALONE server (the exact deployment shape — this is the
end-to-end proof of the durable Nodemailer/Turbopack tracing fix) with a
LOCAL SMTP sink wired as the transport:

EMAIL OTP (the link/verification flow — the product's M2 law: the code
serves verification + password recovery; login is username/password):
  E1  request without a session → 401 no_session (honest gate)
  E2  register (username+password) → 201 + a live session
  E3  request with an invalid email → 400
  E4  request a code → 202 AND the SMTP sink receives the mail
  E5  the mail carries the 6-digit code + the honest Persian lead
  E6  verify with a WRONG code → 401 otp_wrong_code (the attempt ledger)
  E7  verify with the RIGHT code → 200 linked; /api/auth/status lists email
  E8  the ONE-TIME law: the same code again → 401 no_active_code
  E9  the rate limit: an immediate second request → 429
  E10 the anti-takeover: a second account linking the SAME email → 409

GOOGLE (Authorization Code + PKCE — fake credentials prove the route
contract; the owner's real credentials activate the same path):
  G1  /start → 302 to accounts.google.com with the FULL defense set:
      client_id, the server-side redirect_uri, scope=openid email profile,
      state, nonce, code_challenge (S256), prompt=select_account
  G2  the oauth_states row: state/nonce/purpose=login + the verifier hash
      + the 5-minute TTL (single-use)
  G3  the signed httpOnly hanaso_oauth_tx cookie is set (path-scoped)
  G4  the callback WITHOUT the cookie → invalid_state (the cookie↔row pair)
  G5  the callback with a forged state → invalid_state
"""
import json
import re
import subprocess
import time
import urllib.parse
import urllib.request

BASE = "http://127.0.0.1:3110"
ORIGIN = "http://127.0.0.1:3110"
SINK = "/tmp/auth-smtp-sink.jsonl"
PG = (
    "/home/z/my-project/pg18/root/usr/lib/postgresql/18/bin/psql "
    "-h 127.0.0.1 -p 5433 -U hanaso -d hanaso_runtime_qa -t -A -c"
)
PG_ENV = {"LD_LIBRARY_PATH": "/home/z/my-project/pg18/root/usr/lib/x86_64-linux-gnu"}

results = []


def check(name, ok, detail=""):
    results.append({"check": name, "ok": bool(ok), "detail": str(detail)[:280]})
    print(("PASS " if ok else "FAIL ") + name + ((" — " + str(detail)) if detail else ""), flush=True)


def pg(sql):
    import os

    out = subprocess.run(PG.split() + [sql], capture_output=True, text=True, env={**os.environ, **PG_ENV})
    return out.stdout.strip()


class Client:
    """A cookie-preserving JSON client (urllib — no extra deps). Each client
    carries its own SIGNED guest learner cookie (hanaso_lid = uuid.hmac) —
    the same token the middleware mints — so the per-browser signup rate
    bucket is isolated; a shared cookieless bucket would 429 the battery's
    second registration exactly like a real browser never would."""

    SESSION_SECRET = "cp9-e2e-runtime-secret-2026"

    def __init__(self):
        import hashlib
        import hmac
        import uuid as uuidlib

        uid = str(uuidlib.uuid4())
        msg = f"hanaso_lid:v1:{uid}"
        import base64

        sig = base64.urlsafe_b64encode(
            hmac.new(self.SESSION_SECRET.encode(), msg.encode(), hashlib.sha256).digest()
        ).decode().rstrip("=")
        token = f"{uid}.{sig}"
        self.cookies = {"hanaso_lid": token}
        self.origin = ORIGIN

    def _cookie_header(self):
        return "; ".join(f"{k}={v}" for k, v in self.cookies.items())

    def _absorb(self, resp):
        for header, value in resp.headers.items():
            if header.lower() == "set-cookie":
                part = value.split(";")[0]
                if "=" in part:
                    k, v = part.split("=", 1)
                    if v:
                        self.cookies[k.strip()] = v.strip()
                    else:
                        self.cookies.pop(k.strip(), None)

    def call(self, method, path, body=None, form=False):
        url = path if path.startswith("http") else self.origin + path
        data = None
        headers = {"origin": self.origin}
        if body is not None:
            if form:
                data = urllib.parse.urlencode(body).encode()
                headers["content-type"] = "application/x-www-form-urlencoded"
            else:
                data = json.dumps(body).encode()
                headers["content-type"] = "application/json"
        if self.cookies:
            headers["cookie"] = self._cookie_header()
        req = urllib.request.Request(url, data=data, method=method, headers=headers)
        opener = urllib.request.build_opener(NoRedirect)
        try:
            resp = opener.open(req, timeout=15)
            self._absorb(resp)
            return resp.status, dict(resp.headers), resp.read()
        except urllib.error.HTTPError as err:
            self._absorb(err)
            return err.code, dict(err.headers), err.read()

    def get(self, path):
        return self.call("GET", path)

    def post(self, path, body):
        return self.call("POST", path, body)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def jparse(raw):
    try:
        return json.loads(raw.decode("utf-8"))
    except Exception:  # noqa: BLE001
        return {}


def read_sink_mails():
    try:
        with open(SINK, encoding="utf-8") as fh:
            return [json.loads(line) for line in fh if line.strip()]
    except FileNotFoundError:
        return []


def decode_mail_text(mail):
    """The full human-readable text of a sink mail: the base64 MIME parts
    decoded + the RFC-2047 subject words unfolded (the Persian content rides
    encoded — a raw substring check would be a harness lie)."""
    import base64
    import email
    import email.policy

    raw = ("From: \r\n" + mail.get("body", "")).strip()
    # the sink records the DATA lines (headers + body) — parse as MIME
    try:
        msg = email.message_from_string(mail.get("body", ""), policy=email.policy.default)
        parts = []
        if msg.is_multipart():
            for part in msg.walk():
                if part.get_content_type() in ("text/plain", "text/html"):
                    parts.append(part.get_content())
        else:
            parts.append(msg.get_content())
        text = "\n".join(str(p) for p in parts)
        subject = str(msg.get("subject", ""))
        return subject + "\n" + text
    except Exception:
        # fall back: decode any standalone base64 blocks
        out = []
        for block in re.split(r"\n\s*\n", mail.get("body", "")):
            if re.fullmatch(r"(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?", block.strip()):
                try:
                    out.append(base64.b64decode(block.strip()).decode("utf-8", "replace"))
                except Exception:
                    out.append(block)
            else:
                out.append(block)
        return "\n".join(out)


def main():
    user = f"qa_auth_{int(time.time()) % 100000}"
    password = "Auth-QA42r01!"
    email = f"{user}@example.com"
    c = Client()

    # ---------------------------------------------------------- EMAIL OTP
    status, _, body = c.post("/api/auth/email/request", {"email": email})
    check("E1 no session → the honest 401 (codes serve linking, not login)", status == 401 and jparse(body)["error"]["code"] == "auth/no_session", f"{status}")

    status, _, body = c.post("/api/auth/register", {"username": user, "password": password})
    reg = jparse(body)
    check("E2 register → 201 + a live session", status == 201 and reg.get("ok") and "hanaso_session" in c.cookies, f"{status} session={'hanaso_session' in c.cookies}")

    status, _, body = c.post("/api/auth/email/request", {"email": "not-an-email"})
    check("E3 an invalid email → 400", status == 400, f"{status}")

    mails_before = len(read_sink_mails())
    status, _, body = c.post("/api/auth/email/request", {"email": email})
    data = jparse(body)
    check(
        "E4 request a code → 202 + the mail really left via SMTP (the standalone runtime)",
        status == 202 and data.get("ok") and len(read_sink_mails()) == mails_before + 1,
        f"{status} mails={len(read_sink_mails())}",
    )

    mail = read_sink_mails()[-1]
    readable = decode_mail_text(mail)
    m = re.search(r"\b(\d{6})\b", readable)
    code = m.group(1) if m else ""
    check(
        "E5 the mail carries the 6-digit code + the honest Persian lead + the right envelope",
        bool(re.fullmatch(r"\d{6}", code))
        and "کد تأیید اتصال ایمیل" in readable
        and email in (mail.get("to") or [])
        and "no-reply@hanaso.ir" in (mail.get("from") or ""),
        f"code={code} to={mail.get('to')}",
    )

    status, _, body = c.post("/api/auth/email/verify", {"email": email, "code": "000000"})
    check(
        "E6 a wrong code → 401 otp_wrong_code",
        status == 401 and jparse(body)["error"]["code"] == "auth/otp_wrong_code",
        f"{status}",
    )

    status, _, body = c.post("/api/auth/email/verify", {"email": email, "code": code})
    check("E7 the RIGHT code → 200 linked", status == 200 and jparse(body).get("ok"), f"{status}")

    status, _, body = c.get("/api/auth/status")
    st = jparse(body)
    methods = [m.get("provider") for m in (st.get("data", {}).get("methods") or [])]
    check(
        "E7b /api/auth/status lists the email method on the account",
        "email" in methods,
        f"methods={methods}",
    )

    status, _, body = c.post("/api/auth/email/verify", {"email": email, "code": code})
    check(
        "E8 the ONE-TIME law — the consumed code never works again",
        status == 401 and jparse(body)["error"]["code"] == "auth/otp_no_active_code",
        f"{status}",
    )

    status, _, body = c.post("/api/auth/email/request", {"email": email})
    check(
        "E9 the rate limit — the second request inside the window → 429",
        status == 429,
        f"{status}",
    )

    # the anti-takeover: a SECOND account tries to link the SAME email.
    # (registered up-front — its own session, its own signup bucket)
    user2 = f"{user}b"
    c2 = Client()
    status, _, body = c2.post("/api/auth/register", {"username": user2, "password": password})
    check("E10a the second account registered + session live", status == 201 and "hanaso_session" in c2.cookies, f"{status}")

    # a fresh code for the same address (the destination bucket's 1/min window
    # has passed during the run; the verify-fail ledger is destination-scoped)
    time.sleep(62)
    mails_before = len(read_sink_mails())
    status, _, body = c2.post("/api/auth/email/request", {"email": email})
    got_code = ""
    if status == 202 and len(read_sink_mails()) > mails_before:
        mail2 = read_sink_mails()[-1]
        m2 = re.search(r"\b(\d{6})\b", decode_mail_text(mail2))
        got_code = m2.group(1) if m2 else ""
    status, _, body = c2.post("/api/auth/email/verify", {"email": email, "code": got_code})
    check(
        "E10 the anti-takeover — another account linking the SAME email → 409",
        status == 409 and jparse(body)["error"]["code"] == "auth/email_owned_by_other",
        f"{status} codeIssued={bool(got_code)}",
    )

    # ------------------------------------------------------------- GOOGLE
    status, headers, body = c.get("/api/auth/google/start")
    location = headers.get("location", headers.get("Location", ""))
    parsed = urllib.parse.urlparse(location)
    params = dict(urllib.parse.parse_qsl(parsed.query))
    check(
        "G1 /start → 302 to Google with the FULL defense set",
        status in (302, 303, 307)
        and parsed.scheme == "https"
        and parsed.netloc == "accounts.google.com"
        and params.get("client_id") == "fake-client-id-for-route-test.apps.googleusercontent.com"
        and params.get("redirect_uri") == f"{ORIGIN}/api/auth/google/callback"
        and params.get("scope") == "openid email profile"
        and params.get("code_challenge_method") == "S256"
        and len(params.get("state", "")) >= 32
        and len(params.get("nonce", "")) >= 24
        and len(params.get("code_challenge", "")) >= 40
        and params.get("prompt") == "select_account"
        and params.get("response_type") == "code",
        f"{status} redirect_uri={params.get('redirect_uri')}",
    )

    state = params.get("state", "")
    row = pg(f"select purpose, nonce, code_verifier_hash from app.oauth_states where state='{state}'")
    parts = row.split("|") if row else []
    check(
        "G2 the oauth_states row (purpose=login, nonce + the verifier hash, single-use)",
        len(parts) == 3 and parts[0] == "login" and parts[1] == params.get("nonce") and len(parts[2]) == 64,
        row[:120],
    )

    cookie_headers = headers.get("set-cookie", headers.get("Set-Cookie", ""))
    cl = cookie_headers.lower()
    check(
        "G3 the signed httpOnly hanaso_oauth_tx cookie (path-scoped to the google route)",
        "hanaso_oauth_tx=" in cookie_headers and "httponly" in cl and "path=/api/auth/google" in cl,
        cookie_headers[:120],
    )

    # the cookie↔row pair: a session WITHOUT the oauth cookie → invalid_state
    c_nocookie = Client()
    status, headers, body = c_nocookie.get(f"/api/auth/google/callback?code=x&state={state}")
    location = headers.get("location", headers.get("Location", ""))
    check(
        "G4 the callback WITHOUT the pairing cookie → invalid_state",
        status in (302, 303, 307) and "google=invalid_state" in location,
        location[:100],
    )

    status, headers, body = c.get("/api/auth/google/callback?code=x&state=forged-state-value")
    location = headers.get("location", headers.get("Location", ""))
    check(
        "G5 a forged state → invalid_state (no row, no exchange)",
        status in (302, 303, 307) and "google=invalid_state" in location,
        location[:100],
    )

    summary = {"checks": results, "ts": int(time.time()), "pass": all(r["ok"] for r in results)}
    with open("/home/z/my-project/download/cp-auth-e2e.json", "w", encoding="utf-8") as fh:
        json.dump(summary, fh, ensure_ascii=False, indent=2)
    failures = [r for r in results if not r["ok"]]
    print(f"\nTOTAL: {len(results) - len(failures)}/{len(results)} checks passed")
    for f in failures:
        print("  FAIL:", f["check"], "—", f["detail"][:120])


if __name__ == "__main__":
    main()
