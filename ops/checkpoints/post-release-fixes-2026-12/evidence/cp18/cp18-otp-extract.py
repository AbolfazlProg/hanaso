#!/usr/bin/env python3
"""POST-RELEASE CP18 — extract the 6-digit OTP from the SMTP sink log.

Usage: cp18-otp-extract.py <sink-log.jsonl> <destination-email> [--last]

Parses each JSONL message's raw MIME body with the stdlib email module
(base64/quoted-printable decoded per part), then finds the first standalone
6-digit code in the PLAIN-TEXT part (the OTP renders there as real text).
"""
import json
import re
import sys
from email import policy
from email.parser import BytesParser

log, dest = sys.argv[1], sys.argv[2]
rows = []
for line in open(log, 'r', encoding='utf-8').read().strip().split('\n'):
    if not line.strip():
        continue
    m = json.loads(line)
    if dest in (m.get('to') or []):
        rows.append(m)
if not rows:
    print('NONE')
    sys.exit(0)
m = rows[-1] if '--last' in sys.argv or len(sys.argv) > 3 else rows[0]

msg = BytesParser(policy=policy.default).parsebytes(m['body'].encode('utf-8', 'surrogateescape'))
texts = []
if msg.is_multipart():
    for part in msg.walk():
        if part.get_content_type() == 'text/plain':
            try:
                texts.append(part.get_content())
            except Exception:
                pass
else:
    texts.append(msg.get_content())

code = None
for t in texts:
    found = re.findall(r'(?<!\d)(\d{6})(?!\d)', t)
    if found:
        code = found[0]
        break
print(code if code else 'NONE')
