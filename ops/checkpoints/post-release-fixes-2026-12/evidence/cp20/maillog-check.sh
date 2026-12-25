echo "=== Postfix log: the real send window (18:08:4x UTC, to aboliam47@gmail.com) ==="
grep -h "aboliam47@gmail.com" /var/log/mail.log 2>/dev/null | tail -12
echo "=== queue status ==="
postqueue -p 2>/dev/null | head -8
echo "=== recent SMTP deliveries (last 10) ==="
grep -h "status=" /var/log/mail.log 2>/dev/null | tail -10
echo "=== __MAILLOG_END__ ==="
