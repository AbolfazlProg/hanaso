/**
 * OWNER ADMIN PANEL — visual-verification fixture (2026-12-27, local only).
 * Creates the owner account + password identity (the app's own scrypt
 * format), three learners with activity + review evidence, one open
 * support report, one scheduled announcement. Prints the OWNER id.
 * Run: DATABASE_URL=… node scripts/admin-local-fixture.mjs
 */
import { randomBytes, scryptSync, randomUUID } from 'node:crypto';
import { Pool } from 'pg';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL not set');
const pool = new Pool({ connectionString: url });

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;

function hashSecret(secret) {
  const salt = randomBytes(16);
  const hash = scryptSync(secret, salt, 32, { N: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P, maxmem: 64 << 20 });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('base64')}$${hash.toString('base64')}`;
}

const OWNER_PASSWORD = 'Owner-Panel-Test-2026';

async function main() {
  const now = new Date();
  const daysAgo = (n) => new Date(now.getTime() - n * 86400000);

  // owner
  const ownerId = randomUUID();
  await pool.query(
    `insert into app.users (id, username, display_name, email, email_verified_at, created_at, updated_at)
     values ($1, 'panel_owner', 'مالک هاناسو', 'owner@hanaso.ir', $2, $3, $3)`,
    [ownerId, daysAgo(60), daysAgo(60)],
  );
  await pool.query(
    `insert into app.auth_identities (id, user_id, provider, provider_account_id, credential_hash, verified_at, created_at)
     values ($1, $2, 'password', $3, $4, $5, $5)`,
    [randomUUID(), ownerId, ownerId, hashSecret(OWNER_PASSWORD), daysAgo(60)],
  );

  // learners with spread-out signups + activity + review evidence
  const learners = [
    { username: 'sakura_fa', email: 'sakura@example.com', days: 45, events: 30, suspended: false },
    { username: 'kenji_fa', email: 'kenji@example.com', days: 20, events: 12, suspended: false },
    { username: 'yuki_fa', email: 'yuki@example.com', days: 3, events: 5, suspended: false },
  ];
  for (const learner of learners) {
    const userId = randomUUID();
    await pool.query(
      `insert into app.users (id, username, display_name, email, email_verified_at, created_at, updated_at)
       values ($1, $2, $3, $4, $5, $6, $6)`,
      [
        userId,
        learner.username,
        learner.username.toUpperCase(),
        learner.email,
        daysAgo(learner.days),
        daysAgo(learner.days),
      ],
    );
    for (let i = 0; i < learner.events; i += 1) {
      const eventDaysAgo = Math.floor((i / Math.max(1, learner.events)) * learner.days);
      await pool.query(
        `insert into app.learning_events (id, user_id, name, props, source, occurred_at, received_at)
         values ($1, $2, $3, '{}'::jsonb, 'server', $4, $4)`,
        [randomUUID(), userId, ['station.enter', 'card.review', 'lesson.start'][i % 3], daysAgo(eventDaysAgo)],
      );
    }
    // vocab cards + revlogs for FSRS census/difficulty surfaces
    for (let i = 0; i < 4; i += 1) {
      const wordId = `voc-test-${i}`;
      const due = new Date(now.getTime() + i * 3600000);
      const card = {
        due: due.toISOString(),
        stability: 3 + i,
        difficulty: 5 + i,
        elapsed_days: 1,
        scheduled_days: 3,
        reps: 3,
        lapses: i % 3,
        state: i % 4,
        last_review: daysAgo(i).toISOString(),
      };
      await pool.query(
        `insert into app.vocab_srs_cards (user_id, word_id, card, phase, enrolled_at, updated_at)
         values ($1, $2, $3::jsonb, 'adaptive', $4, $5)`,
        [userId, wordId, JSON.stringify(card), daysAgo(learner.days), daysAgo(1)],
      );
      for (let r = 0; r < 5; r += 1) {
        const rating = r === 4 && i === 0 ? 'again' : ['good', 'easy', 'good', 'hard', 'again'][(r + i) % 5];
        await pool.query(
          `insert into app.vocab_srs_revlogs (id, user_id, word_id, facet, client_review_id, rating, grade, card_before, card_after, due_after, reviewed_at)
           values ($1, $2, $3, 'recognition', $4, $5, $6, '{}'::jsonb, '{}'::jsonb, $7, $8)`,
          [
            randomUUID(),
            userId,
            wordId,
            randomUUID(),
            rating,
            rating === 'again' ? 1 : 3,
            new Date(now.getTime() + 86400000).toISOString(),
            daysAgo(r % learner.days),
          ],
        );
      }
    }
  }

  // a suspended learner (the suspend box surface)
  const suspendedId = randomUUID();
  await pool.query(
    `insert into app.users (id, username, display_name, email, created_at, updated_at, suspended_at, suspension_reason)
     values ($1, 'banned_fa', 'کاربر تعلیق‌شده', 'banned@example.com', $2, $2, $3, 'تخلیل قوانین — تست پنل')`,
    [suspendedId, daysAgo(10), daysAgo(2)],
  );

  // an open support report
  await pool.query(
    `insert into app.support_reports (id, user_id, page, description, tech, status, created_at)
     values ($1, $2, '/review/vocab', 'کارت سوم واژه‌های فصل ۲ صدا ندارد.', '{"ua":"iPhone","pwa":true}'::jsonb, 'open', now())`,
    [randomUUID(), suspendedId],
  );

  // one scheduled announcement + one sent one (history surface)
  await pool.query(
    `insert into app.announcements (id, created_by, title, body, audience, status, scheduled_at, created_at, updated_at)
     values ($1, $2, 'به‌روزرسانی فصل کانا', 'فصل کانا با درس‌های جدید منتشر شد؛ مرورها را از دست ندهید.', 'all', 'scheduled', $3, now(), now())`,
    [randomUUID(), ownerId, new Date(now.getTime() + 3600000)],
  );
  await pool.query(
    `insert into app.announcements (id, created_by, title, body, audience, status, sent_at, sent_count, delivered_count, failed_count, created_at, updated_at)
     values ($1, $2, 'خوش آمدید به هاناسو', 'سفر یادگیری ژاپنی‌ات را شروع کن.', 'all', 'sent', now(), 4, 3, 1, $3, now())`,
    [randomUUID(), ownerId, daysAgo(5)],
  );

  console.log(JSON.stringify({ ok: true, ownerId, ownerUsername: 'panel_owner', ownerPassword: OWNER_PASSWORD }));
  await pool.end();
}

main().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
