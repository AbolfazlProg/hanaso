echo "=== A) the TRUE nodemailer >=10 path: connect to the resolve4 answer (45.135.242.140) ==="
docker exec hanaso-web node -e '
const net = require("net");
function probe(host, port, label, done) {
  const s = net.connect({host: host, port: port, timeout: 7000});
  let got = "";
  const t = setTimeout(() => { console.log(label, ": TIMEOUT (no banner)"); s.destroy(); done(); }, 9000);
  s.on("connect", () => {});
  s.on("data", (d) => {
    got += d.toString("utf8", 0, 200);
    if (got.includes("220")) {
      console.log(label, ": CONNECTED, banner:", JSON.stringify(got.split("\r\n")[0]));
      clearTimeout(t); s.destroy(); done();
    }
  });
  s.on("error", (e) => { console.log(label, ":", e.code || e.message); clearTimeout(t); done(); });
}
probe("45.135.242.140", 587, "SMTP banner 45.135.242.140:587 (dns.resolve4 target)", () => {
  probe("172.18.0.1", 587, "SMTP banner 172.18.0.1:587 (bridge target)", () => {
    console.log("probe done");
  });
});
' 2>&1
echo "=== B) proper STARTTLS on the bridge: EHLO -> STARTTLS -> strict TLS, identity mail.hanaso.ir ==="
docker exec hanaso-web node -e '
const net = require("net"); const tls = require("tls");
const s = net.connect({host: "172.18.0.1", port: 587, timeout: 8000});
s.setEncoding("utf8");
let stage = 0, buf = "";
s.on("data", (d) => {
  buf += d;
  if (stage === 0 && buf.includes("220")) { buf = ""; stage = 1; s.write("EHLO hanaso-web\r\n"); }
  else if (stage === 1 && buf.includes("250 ")) { buf = ""; stage = 2; s.write("STARTTLS\r\n"); }
  else if (stage === 2 && buf.includes("220")) {
    const t = tls.connect({socket: s, servername: "mail.hanaso.ir", rejectUnauthorized: true}, () => {
      const c = t.getPeerCertificate();
      console.log("STARTTLS on 172.18.0.1:587 servername=mail.hanaso.ir: VERIFIED strict");
      console.log("cert CN:", JSON.stringify(c.subject && c.subject.CN), "| issuer:", JSON.stringify(c.issuer && c.issuer.CN));
      console.log("protocol:", t.getProtocol(), "| authorized:", t.authorized);
      t.write("EHLO hanaso-web\r\n");
      t.once("data", (x) => { console.log("post-TLS EHLO ok:", x.toString("utf8", 0, 60).includes("250")); t.destroy(); });
    });
    t.on("error", (e) => console.log("STARTTLS FAIL:", e.code || e.message));
  }
});
s.on("error", (e) => console.log("plain fail:", e.code || e.message));
' 2>&1
echo "=== C) the real compose working_dir + .env location ==="
docker inspect hanaso-web --format '{{ index .Config.Labels "com.docker.compose.project.working_dir" }}'
docker inspect hanaso-web --format '{{ index .Config.Labels "com.docker.compose.project.config_files" }}'
echo "=== __SMTP_RECHECK2_END__ ==="
