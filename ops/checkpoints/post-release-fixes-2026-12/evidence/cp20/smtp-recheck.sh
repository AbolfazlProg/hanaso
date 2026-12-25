echo "=== 1) production .env — SMTP keys (values that are not secrets) ==="
grep -E "^(EMAIL_TRANSPORT|SMTP_HOST|SMTP_PORT|SMTP_CONNECT_HOST|EMAIL_FROM)=" /opt/hanaso/.env | sed -E 's/(SMTP_PASS=).*/\1<redacted>/'
echo "=== 2) containers ==="
docker ps --format "{{.Names}} | {{.Image}} | {{.Status}}" | head -4
echo "=== 3) inside hanaso-web: the nodemailer >=10 failure path ==="
docker exec hanaso-web node -e '
const dns = require("dns");
const net = require("net");
dns.resolve4("mail.hanaso.ir", (e, a) => console.log("dns.resolve4 (nodemailer >=10 first choice):", e ? e.code : a.join(",")));
dns.lookup("mail.hanaso.ir", (e, addr) => console.log("dns.lookup (/etc/hosts extra_hosts):", e ? e.code : addr));
require("fs").readFile("/etc/hosts", "utf8", (e, t) => console.log("/etc/hosts mail line:", (t.split("\n").filter(l => l.includes("mail.hanaso.ir"))[0] || "NONE").trim()));
const pub = net.connect({host: "mail.hanaso.ir", port: 587, timeout: 6000});
pub.on("connect", () => { console.log("TCP mail.hanaso.ir:587 (dns.resolve4 path): CONNECTED"); pub.destroy(); });
pub.on("error", (err) => console.log("TCP mail.hanaso.ir:587 (dns.resolve4 path):", err.code || err.message));
pub.on("timeout", () => { console.log("TCP mail.hanaso.ir:587 (dns.resolve4 path): TIMEOUT"); pub.destroy(); });
const br = net.connect({host: "172.18.0.1", port: 587, timeout: 6000});
br.on("connect", () => { console.log("TCP 172.18.0.1:587 (bridge): CONNECTED"); br.destroy(); });
br.on("error", (err) => console.log("TCP 172.18.0.1:587 (bridge):", err.code || err.message));
' 2>&1
echo "=== 4) bridge TLS identity: strict validation against mail.hanaso.ir ==="
docker exec hanaso-web node -e '
const tls = require("tls");
const s = tls.connect({host: "172.18.0.1", port: 587, servername: "mail.hanaso.ir", rejectUnauthorized: true, timeout: 8000}, () => {
  const c = s.getPeerCertificate();
  console.log("TLS 172.18.0.1:587 servername=mail.hanaso.ir: VERIFIED");
  console.log("cert subject CN:", JSON.stringify(c.subject && c.subject.CN), "| SAN:", (c.subjectalttext || "").slice(0, 120));
  console.log("authorized:", s.authorized, "| protocol:", s.getProtocol());
  s.destroy();
});
s.on("error", (e) => console.log("TLS 172.18.0.1:587 servername=mail.hanaso.ir: FAIL:", e.code || e.message));
' 2>&1
echo "=== 5) web container sees SMTP_CONNECT_HOST today? ==="
docker exec hanaso-web sh -c 'echo "SMTP_CONNECT_HOST=${SMTP_CONNECT_HOST:-<unset>}"; echo "SMTP_HOST=${SMTP_HOST:-<unset>}"'
echo "=== __SMTP_RECHECK_END__ ==="
