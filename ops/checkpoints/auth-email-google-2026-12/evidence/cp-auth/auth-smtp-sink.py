#!/usr/bin/env python3
"""A minimal SMTP sink for the HANASO auth runtime test — accepts EHLO/AUTH
PLAIN/MAIL/RCPT/DATA on a local port and records every message to a JSONL
file (the OTP battery reads the 6-digit code from there). No TLS, no relay:
localhost-only, test-only, never production."""
import asyncio
import base64
import json
import sys
import time

OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/auth-smtp-sink.jsonl"
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 2525

received = []


async def handle(reader, writer):
    """One SMTP conversation (RFC 5321 subset + AUTH PLAIN)."""
    state = {"mail_from": None, "rcpt_to": [], "lines": []}

    def send(line):
        writer.write((line + "\r\n").encode())

    send("220 hanaso-test-sink ESMTP ready")
    while True:
        try:
            raw = await reader.readline()
        except (ConnectionError, asyncio.IncompleteReadError):
            break
        if not raw:
            break
        line = raw.decode("utf-8", "replace").rstrip("\r\n")
        upper = line.upper()
        if upper.startswith("EHLO") or upper.startswith("HELO"):
            send("250-sink greets you")
            send("250-AUTH PLAIN LOGIN")
            send("250 SIZE 10485760")
        elif upper.startswith("AUTH PLAIN"):
            # base64(\0user\0pass) — accept anything
            try:
                payload = line.split(None, 2)[2] if len(line.split(None, 2)) > 2 else ""
                if payload:
                    base64.b64decode(payload)
            except Exception:
                pass
            send("235 2.7.0 Authentication successful")
        elif upper.startswith("AUTH LOGIN"):
            send("334 " + base64.b64encode(b"Username:").decode())
        elif upper.startswith("MAIL FROM:"):
            state["mail_from"] = line[10:].strip().strip("<>")
            send("250 2.1.0 OK")
        elif upper.startswith("RCPT TO:"):
            state["rcpt_to"].append(line[8:].strip().strip("<>"))
            send("250 2.1.5 OK")
        elif upper == "DATA":
            send("354 End data with <CR><LF>.<CR><LF>")
            body_lines = []
            while True:
                raw = await reader.readline()
                if not raw:
                    break
                if raw in (b".\r\n", b".\n"):
                    break
                body_lines.append(raw.decode("utf-8", "replace").rstrip("\r\n"))
            state["lines"] = body_lines
            record = {
                "at": time.time(),
                "from": state["mail_from"],
                "to": state["rcpt_to"],
                "body": "\n".join(body_lines),
            }
            received.append(record)
            with open(OUT, "a", encoding="utf-8") as fh:
                fh.write(json.dumps(record, ensure_ascii=False) + "\n")
            print(f"[sink] mail to={record['to']} from={record['from']}", flush=True)
            send("250 2.0.0 OK: queued")
        elif upper == "QUIT":
            send("221 2.0.0 Bye")
            break
        elif upper == "NOOP":
            send("250 2.0.0 OK")
        elif upper == "RSET":
            state = {"mail_from": None, "rcpt_to": [], "lines": []}
            send("250 2.0.0 OK")
        else:
            send("250 2.0.0 OK")
    try:
        writer.close()
        await writer.wait_closed()
    except Exception:
        pass


async def main():
    open(OUT, "w").close()  # fresh sink log
    server = await asyncio.start_server(handle, "127.0.0.1", PORT)
    print(f"[sink] SMTP sink on 127.0.0.1:{PORT} → {OUT}", flush=True)
    async with server:
        await server.serve_forever()


if __name__ == "__main__":
    asyncio.run(main())
