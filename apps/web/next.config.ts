import type { NextConfig } from 'next';

/**
 * HANASO web — Next.js config (KB ADR-002).
 * - `output: 'standalone'`: single deployable image (ADR-001/010 KB).
 * - React Compiler: ON — spike TASK-M0-05 (PR #62): ~24× faster re-renders in
 *   client components, +0.5s build, zero SSR impact (byte-identical SSR bundle).
 * - TASK-LEARNING-08 Addendum-3 §10: audio + writing-data are stable static
 *   assets that used to ship `Cache-Control: max-age=0` — the browser
 *   re-validated on EVERY play/transition. Now: one-day cache + week-long
 *   stale-while-revalidate (bounded — never unlimited), while the registries
 *   (manifest.json / index.json) stay no-cache so deploy-time registry
 *   changes propagate immediately.
 */
const ASSET_CACHE = 'public, max-age=86400, stale-while-revalidate=604800';
const REGISTRY_CACHE = 'public, max-age=0, must-revalidate';

const nextConfig: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
  reactCompiler: true,
  /*
   * AUTH (Email OTP) — the DURABLE Nodemailer tracing fix (2026-12-24).
   *
   * The ONLY reference to nodemailer in server code is a DYNAMIC
   * `await import('nodemailer')` (modules/auth/email.ts sendViaSmtp), and
   * the Turbopack output-file tracer does NOT follow it into the
   * standalone bundle — verified on the real build: .next/standalone
   * carried pg (statically reachable) but NO nodemailer, so every SMTP
   * send died at runtime with ERR_MODULE_NOT_FOUND. The previous
   * mission's answer was a VPS-side compiled-function patch carried
   * outside git; this config entry makes the fix PERMANENT IN SOURCE:
   * the email auth routes force-include nodemailer (+ its transitive
   * deps via the glob) in the standalone trace. The Docker image and
   * the Apply Release path then need no hand patching at all.
   */
  outputFileTracingIncludes: {
    '/api/auth/email/**': ['./node_modules/nodemailer/**'],
  },
  // TASK-LEARNING-09: sandbox live-preview hosts (agent browser 127.0.0.1 +
  // the platform preview gateway) must reach dev resources (HMR websocket,
  // fonts) — Next 16 blocks cross-origin dev requests by default.
  allowedDevOrigins: ['127.0.0.1', 'localhost', 'preview-chat-7136d8b9-b732-4cbc-9520-cec5d6a587f1.space-z.ai'],
  /* LEARNER-QA L3-0001: the short, guessable auth paths (a learner typing
   * hanaso.ir/login got a 404) resolve to the real auth routes. */
  async redirects() {
    return [
      { source: '/login', destination: '/auth/login', permanent: true },
      { source: '/signup', destination: '/auth/signup', permanent: true },
    ];
  },
  async headers() {
    return [
      /* account-security-push-email CP7 — the baseline security headers
       * (OWASP secure-headers set; the app records SPEECH by design, so the
       * microphone stays allowed for same-origin — Permissions-Policy:
       * microphone=(self)):
       *  - nosniff kills MIME confusion on uploads/assets;
       *  - DENY framing kills clickjacking (the app is never a frame);
       *  - strict-origin-when-cross-origin keeps referrers off the URL tail.
       * A full CSP needs the pre-paint theme script + inline styles moved to
       * a nonce pipeline — recorded as a follow-up in the security report. */
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(), payment=()' },
        ],
      },
      // §10 — pre-generated audio assets (opus + m4a twins)
      {
        source: '/audio/:path*',
        headers: [{ key: 'Cache-Control', value: ASSET_CACHE }],
      },
      // the real MIME for opus (browsers sniff, but correctness costs nothing).
      // Addendum-5 §5: safe again — every audio filename is now ASCII
      // (kn-* kana refs / w-* word hash stems); the percent-encoded names
      // that broke wildcard+suffix matching (no-store cache loss) are gone.
      {
        source: '/audio/:path*.opus',
        headers: [{ key: 'Content-Type', value: 'audio/ogg' }],
      },
      // registries refresh immediately (they change with deploys) — listed
      // AFTER the general rule so they take precedence
      {
        source: '/audio/kana/manifest.json',
        headers: [{ key: 'Cache-Control', value: REGISTRY_CACHE }],
      },
      {
        source: '/audio/words/manifest.json',
        headers: [{ key: 'Cache-Control', value: REGISTRY_CACHE }],
      },
      {
        source: '/audio/hostwords/manifest.json',
        headers: [{ key: 'Cache-Control', value: REGISTRY_CACHE }],
      },
      // §3/§10 — KanjiVG stroke data (per-character JSON + licenses)
      {
        source: '/writing-data/:path*',
        headers: [{ key: 'Cache-Control', value: ASSET_CACHE }],
      },
      /* og-reachability-and-horizon 2026-12 — the OG preview assets
       * (/brand/og-animated*): every URL carries ?v=<release>, so the
       * content of a given URL NEVER changes — messengers and browsers
       * may cache them for a year without a single revalidation. The
       * pre-r54 default (max-age=0) made every crawler re-fetch the
       * og:image on each send. */
      {
        source: '/brand/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/writing-data/index.json',
        headers: [{ key: 'Cache-Control', value: REGISTRY_CACHE }],
      },
    ];
  },
};

export default nextConfig;
