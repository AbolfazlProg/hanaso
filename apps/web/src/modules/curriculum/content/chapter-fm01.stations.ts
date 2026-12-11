/**
 * HANASO — Chapter 1 (first conversation) stations — TASK-LEARNING-06 05B rebuild.
 *
 * The 19-station two-unit map of KB section 19 LESSON_ACTIVITY_MAP §۱/§۲/§۳:
 *   unit 02-1 «最初のあいさつ» (L1..L8): ANCHOR → VOCAB-1 → GRAMMAR-1 → STRUCTURE →
 *     GRAMMAR-2 → EXPRESSION-1 → LISTEN-1 → PRACTICE-1 → INTEGRATE-1
 *   unit 02-2 «キムさんの紹介» (L9..L13): RECONNECT → VOCAB-2 → GRAMMAR-3(も) →
 *     GRAMMAR-4(ではありません) → EXPRESSION-2 → LISTEN-2 → GRAMMAR-5(〜からきました) →
 *     PRACTICE-2 → INTEGRATE-2
 * The chapter gate (M1..M5) is the ASSESSMENT PAGE bank — never a walk station
 * (the product's shared gate architecture, DD-048; parallel gates forbidden — DD-117).
 *
 * Sequence per LEARNING_SEQUENCE_POLICY: vocab packets ≤3 cards with in-flow
 * retrieval; grammar = DIA loops (Display → Induce → Apply); expressions alternate
 * card/choice; ≤2 consecutive explanation blocks (EQA-2). FSRS enrollment per the
 * 05B contract (§3-1: wave-1 = 37 cards — 16+1+2+5+0 / 6+1+2+3+0+1).
 */
import type { Station, TeachingBlock } from '../types';
import { ANCHOR_INTRO_PROMISE_MARKER_FA, ANCHOR_INTRO_REASSURANCE_MARKER_FA } from './anchor-intro-law';

const L = (n: number) => `s-first-meeting-01-l${n}`;

const ex = (id: string, exerciseIds: string[]): TeachingBlock => ({ kind: 'exercise', id, exerciseIds });

export const FM01_STATIONS: Station[] = [
  /* ═════════════════ UNIT 02-1 «最初のあいさつ» — turns L1..L8 ═════════════════ */

  {
    slug: 'stn-fm01-01-anchor',
    type: 'anchor',
    titleFa: 'اولین برخورد — شنیدن کل مکالمه',
    objectiveFa:
      'یک‌بار کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو و فضای کلیِ آشنایی را بگیری؛ لازم نیست الان همه‌چیز را بفهمی.',
    core: true,
    order: 1,
    prerequisites: [],
    /* ENGINE-REFORM 2026-11-22 §۲ (the honest full anchor): ALL 13 turns —
     * the previous data listed L9 twice and MISSED the joint closing turn L13
     * (both hosts speaking よろしく together). */
    lineRefs: [L(1), L(2), L(3), L(4), L(5), L(6), L(7), L(8), L(9), L(10), L(11), L(12), L(13)],
    objectiveCode: 'greet-first-meeting',
    estMinutes: 7,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'scene',
        id: 'blk-a1-scene',
        titleFa: 'کافه، بعدازظهر',
        /* LESSON-UX PART1 2026-11-26 — the chapter-opening law (owner order
         * «اول هر فصل یه اسلاید باید بگه طبیعیه بلد نباسی»): the reassurance
         * LEADS the slide (both ANCHOR_INTRO_* markers embedded verbatim), then
         * the who’s-who scene setup for the pure listen that follows. */
        bodyFa:
          'فقط گوش بده و حال‌وهوای مکالمه را حس کن — ' +
          `${ANCHOR_INTRO_REASSURANCE_MARKER_FA} الان همهٔ جمله‌ها را نمی‌فهمی؛ ` +
          `این اولین مکالمهٔ کامل ژاپنی توست. تا ${ANCHOR_INTRO_PROMISE_MARKER_FA} همهٔ واژه‌ها و الگوهای همین مکالمه برایت روشن می‌شود. ` +
          'میکی دوستش سورا را برای نخستین بار به کافهٔ یامادا می‌آورد؛ علی، استاد ایرانی، کنار پنجره نشسته و کمی بعد کیم هم به جمع می‌رسد.',
      },
      {
        /* ENGINE-REFORM 2026-11-22 §۲ (owner order «آزمون قبل از آموزش باید
         * کاملاً حذف شود»): the GRADED pre-viewing prediction is REMOVED —
         * the learner was forced to GUESS content they had neither been taught
         * nor even heard. The anchor is now the pure viewing experience
         * (JOURNEY-FIX 2026-11-23 §۴: the FIRST LISTEN plays with the Persian
         * subtitle OFF + pinned — «شکاف دانستن» pure listening; teaching
         * replays and the post-viewing gist checks below are unchanged, the
         * checks answerable straight from what was just heard). */
        kind: 'dialogue-player',
        id: 'blk-a1-dialogue',
        focusLineRefs: [L(1), L(2), L(3), L(4), L(5), L(6), L(7), L(8), L(9), L(10), L(11), L(12), L(13)],
      },
      ex('blk-a1-check', ['ex-fm01-a1-gist-1', 'ex-fm01-a1-gist-2', 'ex-fm01-a1-gist-3']),
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-02-vocab',
    type: 'vocab',
    titleFa: 'واژه‌های هویت',
    objectiveFa: '۸ واژهٔ مهم برای معرفی آدم‌ها را بشناس: من، さん، سه ملیت، دانشگاه، استاد و «آن شخص (با احترام)».',
    core: true,
    order: 2,
    prerequisites: ['stn-fm01-01-anchor'],
    lineRefs: [L(1), L(3), L(5), L(6), L(7), L(8)],
    objectiveCode: 'identity-vocab-core',
    estMinutes: 9,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      { kind: 'vocab-card', id: 'blk-v1-card-watashi', wordId: 'voc-watashi' },
      { kind: 'vocab-card', id: 'blk-v1-card-san', wordId: 'voc-san' },
      { kind: 'vocab-card', id: 'blk-v1-card-nihonjin', wordId: 'voc-nihonjin' },
      ex('blk-v1-ret-1', ['ex-fm01-v1-p1-aud-1', 'ex-fm01-v1-p1-aud-2']),
      { kind: 'vocab-card', id: 'blk-v1-card-chuugokujin', wordId: 'voc-chuugokujin' },
      { kind: 'vocab-card', id: 'blk-v1-card-daigaku', wordId: 'voc-daigaku' },
      { kind: 'vocab-card', id: 'blk-v1-card-sensee', wordId: 'voc-sensee' },
      /* ENGINE-REFORM 2026-11-22 §۲ — the packet's engagement ramps d1 → d2:
       * the text recognition (d1, straight off the cards) comes FIRST, then
       * the harder audio recognition (d2). */
      ex('blk-v1-ret-2', ['ex-fm01-v1-p2-txt-1', 'ex-fm01-v1-p2-aud-1']),
      { kind: 'vocab-card', id: 'blk-v1-card-anokata', wordId: 'voc-anokata' },
      { kind: 'vocab-card', id: 'blk-v1-card-iranjin', wordId: 'voc-iranjin' },
      ex('blk-v1-ret-3', ['ex-fm01-v1-p3-match-1']),
      {
        kind: 'wrap-up',
        id: 'blk-v1-wrap',
        titleFa: 'جمع‌بندی این ایستگاه',
        itemsFa: [
          'در این ایستگاه ۸ واژهٔ مهم را یاد گرفتی: わたし، 〜さん، にほんじん، ちゅうごくじん، だいがく، せんせい، あのかた و イランじん.',
          'برای این واژه‌ها کارت مرور هم ثبت شده است تا در مرورهای بعدی دوباره تمرینشان کنی.',
        ],
      },
    ],
    fsrsItems: [
      'w-fm01-watashi',
      's-fm01-watashi',
      'w-fm01-san',
      's-fm01-san',
      'w-fm01-nihonjin',
      's-fm01-nihonjin',
      'w-fm01-chuugokujin',
      's-fm01-chuugokujin',
      'w-fm01-daigaku',
      's-fm01-daigaku',
      'w-fm01-sensee',
      's-fm01-sensee',
      'w-fm01-anokata',
      's-fm01-anokata',
      'w-fm01-iranjin',
      's-fm01-iranjin',
    ],
  },
  {
    slug: 'stn-fm01-03-grammar-desu',
    type: 'grammar',
    titleFa: 'جملهٔ سادهٔ «X هست Y» — AはBです',
    objectiveFa: 'با الگوی «AはBです» یک جملهٔ ساده دربارهٔ خودت یا دیگران بساز.',
    core: true,
    order: 3,
    prerequisites: ['stn-fm01-02-vocab'],
    lineRefs: [L(3), L(6), L(8)],
    objectiveCode: 'identity-statement',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* ENGINE-REFORM 2026-11-22 §۲/§۳ — the real teach-first rebuild of this
       * station. The dialogue-player becomes a LINE-TEACHING block (only
       * lines 3 & 6 render — speaker, reading, translation, per-line audio:
       * never the whole conversation); the old guided-discovery induction
       * quiz BEFORE the rule is REMOVED (a graded guess on an untaught rule —
       * «آزمون قبل از آموزش»); the rule-card now comes FIRST, then worked
       * examples, then ONE simple engagement straight off the teaching table,
       * then comprehension + production with a d1→d2 ramp. */
      { kind: 'dialogue-player', id: 'blk-g1-dialogue', lineTeaching: true, focusLineRefs: [L(3), L(6)] },
      {
        kind: 'rule-card',
        id: 'blk-g1-rule',
        patternJa: 'AはBです',
        titleFa: 'جملهٔ هویت: «A، B است»',
        bodyFa:
          'با این الگو دربارهٔ یک شخص یا چیز حرف می‌زنی: اول موضوع را می‌آوری، بعد は را می‌گذاری، سپس هویت یا نقش را می‌گویی و در پایان です می‌آید. は در این کاربرد «وا» خوانده می‌شود و موضوع جمله را نشان می‌دهد؛ آن را همیشه معادل دقیق فاعل فارسی ندان.',
        structureTable: {
          dir: 'ltr',
          headers: ['A (موضوع)', 'は', 'B (هویت)', 'です'],
          rows: [
            ['わたし', 'は', 'にほんじん', 'です'],
            ['ソラさん', 'は', 'ちゅうごくじん', 'です'],
            ['アリさん', 'は', 'イランじん', 'です'],
          ],
        },
        persianBridgeFa:
          'در این الگوی ساده، ترتیب ژاپنی برای فارسی‌زبان‌ها نسبتاً آشناست: موضوع، سپس اطلاعاتی که دربارهٔ آن می‌دهیم و در پایان です. توجه کن که این شباهت را نباید به همهٔ ساخت‌های ژاپنی تعمیم داد. عبارت «だいがくの せんせい» در خط ۸ به معنی «استاد دانشگاه» است؛ ذرهٔ の در این فصل به‌طور مستقل آموزش داده نمی‌شود.',
      },
      {
        kind: 'example-set',
        id: 'blk-g1-examples',
        examples: [
          {
            id: 'g1-ex-1',
            role: 'anchor',
            ja: 'わたしは にほんじんです。',
            reading: 'watashi wa nihonjin desu',
            fa: 'من ژاپنی هستم.',
            whyFa: 'این جمله از خود مکالمه (خط ۳) آمده و نمونهٔ کامل همین الگو است.',
            lineRef: L(3),
          },
          {
            id: 'g1-ex-2',
            role: 'near',
            ja: 'ソラさんは ちゅうごくじんです。',
            reading: 'sora-san wa chuugokujin desu',
            fa: 'سورا-سان چینی است.',
            whyFa: 'ساخت جمله همان است؛ فقط موضوع و ملیت تغییر کرده‌اند.',
            lineRef: L(6),
          },
          {
            id: 'g1-ex-3',
            role: 'varied',
            ja: 'アリさんは だいがくの せんせいです。',
            reading: 'ari-san wa daigaku no sensee desu',
            fa: 'علی استاد دانشگاه است.',
            whyFa: 'بافت تازه: شغل با ترکیب の.',
            lineRef: L(8),
          },
          {
            id: 'g1-ex-4',
            role: 'faded',
            ja: '___は イランじんです。',
            reading: '… wa iranjin desu',
            fa: '... ایرانی است/هستم.',
            whyFa: 'حالا نوبت توست؛ جای خالی را با یک نام پر کن.',
            selfExplainFa: 'جای خالی را با نام دلخواه پر کن و جمله را یک‌بار بلند بخوان.',
          },
        ],
      },
      /* ENGINE-REFORM 2026-11-22 §۲ — ONE simple engagement straight off the
       * rule-card's structure table (word-order, difficulty 1: the answer is
       * the table's own second row with the packet-1 nationality), THEN the
       * comprehension question, THEN production. The graded question is
       * declared (R5b) and comes AFTER its teaching. */
      ex('blk-g1-engage-1', ['ex-fm01-g1-order-1']),
      {
        kind: 'structured-input',
        id: 'blk-g1-input',
        questionFa: 'طبق خط ۸، شغل علی-سان چیست؟',
        lineRef: L(8),
        assessesConcepts: ['gr-desu-identity', 'voc-sensee', 'voc-daigaku'],
        options: [
          { id: 'a', label: 'استاد دانشگاه' },
          { id: 'b', label: 'دانشجوی دانشگاه' },
          { id: 'c', label: 'مدیر دانشگاه' },
        ],
        correctOptionId: 'a',
        explainFa:
          '«だいがく» یعنی «دانشگاه» و «せんせい» یعنی «معلم یا استاد». عبارت «だいがくの せんせい» در این مکالمه یعنی «استاد دانشگاه». ذرهٔ の در این فصل به‌صورت مستقل آموزش داده نمی‌شود.',
      },
      ex('blk-g1-drill', ['ex-fm01-g1-cloze-1', 'ex-fm01-g1-prod-1', 'ex-fm01-g1-prod-2']),
    ],
    fsrsItems: ['gr-fm01-desu-identity'],
  },
  {
    slug: 'stn-fm01-04-structure',
    type: 'structure',
    titleFa: 'ترتیب جمله و حذف «من»',
    objectiveFa: 'بفهم چرا در ژاپنی گاهی «من» گفته نمی‌شود و چرا ترتیب این جمله برای فارسی‌زبان‌ها آشناست.',
    core: true,
    order: 4,
    prerequisites: ['stn-fm01-03-grammar-desu'],
    lineRefs: [L(3), L(4)],
    objectiveCode: 'sov-bridge-persian',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'rule-card',
        id: 'blk-st-rule',
        patternJa: '(わたしは) …です',
        titleFa: 'وقتی موضوع معلوم است، می‌شود آن را نگفت',
        bodyFa:
          'در ژاپنی، وقتی از بافت گفتگو معلوم باشد دربارهٔ چه کسی حرف می‌زنیم، معمولاً لازم نیست موضوع را هر بار تکرار کنیم. مثلاً در خط ۴، سورا می‌گوید «ソラです» و «わたしは» را نمی‌آورد، چون شنونده می‌فهمد منظور خودش است. در این الگو، です در پایان جمله می‌آید؛ اما این ترتیب را نباید به همهٔ جمله‌های ژاپنی تعمیم داد.',
        structureTable: {
          headers: ['خط ۳ (موضوع گفته شده)', 'خط ۴ (موضوع حذف شده)'],
          rows: [['はじめまして、やまだです。わたしは にほんじんです。', 'はじめまして、ソラです。']],
        },
        persianBridgeFa:
          'در فارسی هم گاهی می‌گوییم «سورا هستم» و ضمیر «من» را نمی‌آوریم، چون از موقعیت معلوم است دربارهٔ خودمان حرف می‌زنیم. ژاپنی نیز در چنین موقعیت‌هایی موضوع را حذف می‌کند؛ این حذف به بافت گفتگو وابسته است.',
        honestyLabelFa:
          'نکته: شباهت ترتیب جمله در فارسی و ژاپنی در این الگو می‌تواند کمک‌کننده باشد، اما این یک قاعدهٔ کلی برای همهٔ جمله‌ها نیست.',
      },
      {
        kind: 'example-set',
        id: 'blk-st-examples',
        examples: [
          {
            id: 'st-ex-1',
            role: 'anchor',
            ja: 'わたしは にほんじんです。',
            reading: 'watashi wa nihonjin desu',
            fa: 'من ژاپنی هستم. (موضوع گفته شده)',
            whyFa: 'خط ۳ جملهٔ کامل را نشان می‌دهد.',
            lineRef: L(3),
          },
          {
            id: 'st-ex-2',
            role: 'varied',
            ja: 'はじめまして、ソラです。',
            reading: 'hajimemashite, sora desu',
            fa: 'از آشنایی‌تان خوشبختم؛ سورا هستم. (بدون گفتن «わたしは»)',
            whyFa: 'در خط ۴، موضوع واضح است و برای همین دوباره گفته نشده.',
            lineRef: L(4),
          },
        ],
      },
      ex('blk-st-drill', ['ex-fm01-st-order-1']),
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-05-grammar-qa',
    type: 'grammar',
    titleFa: 'پرسیدن و تأیید — ですか و ですね',
    objectiveFa: 'با ですか سؤال بساز و با ですね چیزی را که فهمیده‌ای مودبانه تأیید کن.',
    core: true,
    order: 5,
    prerequisites: ['stn-fm01-03-grammar-desu'],
    lineRefs: [L(5), L(7)],
    objectiveCode: 'identity-question',
    teachesConcepts: ['listen-final-intonation'],
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* ENGINE-REFORM 2026-11-22 §۲/§۳ — the teach-first rebuild: the two
       * model lines (5 & 7) render as the focused-line teaching view (never
       * the whole conversation); the guided-discovery induction quiz BEFORE
       * the rule is REMOVED (a graded guess on an untaught distinction);
       * the rule-card teaches the three forms FIRST, the はい expression
       * card joins the teaching packet, then ONE simple d1 engagement
       * straight off the table, then examples → listening → production. */
      { kind: 'dialogue-player', id: 'blk-g2-dialogue', lineTeaching: true, focusLineRefs: [L(5), L(7)] },
      {
        kind: 'rule-card',
        id: 'blk-g2-rule',
        patternJa: 'です / ですか / ですね',
        titleFa: 'سه پایانِ مهم برای یک جمله',
        bodyFa:
          'پایان جمله به شنونده کمک می‌کند نوع جمله را تشخیص دهد: «です» برای بیان خبری، «ですか» جمله را پرسشی می‌کند (با جملهٔ خبری، پرسش بله/خیر می‌سازد) و «ですね» برای تأیید یا بازگوییِ مودبانهٔ چیزی است که گوینده برداشت کرده است. آهنگ صدا هم می‌تواند کمک کند، اما به‌تنهایی معیار مطمئنی نیست.',
        structureTable: {
          headers: ['شکل', 'کاربرد', 'مثال'],
          rows: [
            ['です', 'بیان خبر یا هویت', 'にほんじんです。'],
            ['ですか', 'ساخت پرسش', 'にほんじんですか。'],
            ['ですね', 'تأیید یا بازگوییِ مودبانه', 'ソラさんですね。'],
          ],
        },
      },
      { kind: 'expression-card', id: 'blk-g2-card-hai', expressionId: 'chrk-hai' },
      /* §۲ — ONE simple engagement (difficulty 1) immediately after the
       * teaching packet: the single-blank cloze straight off the table's
       * ですね row. */
      ex('blk-g2-engage-1', ['ex-fm01-g2-engage-1']),
      {
        kind: 'example-set',
        id: 'blk-g2-examples',
        examples: [
          {
            id: 'g2-ex-1',
            role: 'anchor',
            ja: 'ソラさんですね。ちゅうごくじんですか。',
            reading: 'sora-san desu ne. chuugokujin desu ka.',
            fa: 'پس شما سورا-سان هستید. آیا چینی هستید؟',
            whyFa: 'این دو جمله در خط ۵ پشت سر هم آمده‌اند: ابتدا یامادا برداشتش را تأیید می‌کند و سپس سؤال می‌پرسد.',
            lineRef: L(5),
          },
          {
            id: 'g2-ex-2',
            role: 'near',
            ja: 'あのかたは どなたですか。',
            reading: 'anokata wa donata desu ka.',
            fa: 'ایشان چه کسی هستند؟',
            whyFa: 'در این جمله، ですか پرسش مودبانه می‌سازد؛ گوینده دربارهٔ شخص دیگری سؤال می‌کند.',
            lineRef: L(7),
          },
        ],
      },
      ex('blk-g2-drill-aud', ['ex-fm01-g2-aud-1']),
      ex('blk-g2-drill', ['ex-fm01-g2-cloze-1', 'ex-fm01-g2-prod-1', 'ex-fm01-g2-prod-2']),
    ],
    fsrsItems: ['gr-fm01-desu-qa', 'chrk-fm01-hai'],
  },
  {
    slug: 'stn-fm01-06-expression',
    type: 'expression',
    titleFa: 'عبارت‌های آشنایی',
    objectiveFa: 'عبارت‌های کلیدی آشنایی را در جای درست به‌کار ببر.',
    core: true,
    order: 6,
    prerequisites: ['stn-fm01-02-vocab'],
    lineRefs: [L(1), L(3), L(7), L(13)],
    objectiveCode: 'greet-first-meeting',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* ENGINE-REFORM 2026-11-22 §۲ — every card packet now gets its immediate
       * SIMPLE engagement (difficulty 1, answerable straight off the card just
       * seen) BEFORE the harder d2 retrieval — the mandated teach→engage ramp. */
      { kind: 'expression-card', id: 'blk-e1-card-konnichiwa', expressionId: 'chrk-konnichiwa' },
      { kind: 'expression-card', id: 'blk-e1-card-hajimemashite', expressionId: 'chrk-hajimemashite' },
      ex('blk-e1-ret-1', ['ex-fm01-e1-resp-1']),
      { kind: 'expression-card', id: 'blk-e1-card-yoroshiku', expressionId: 'chrk-yoroshiku' },
      ex('blk-e1-engage-y', ['ex-fm01-e1-engage-yoroshiku']),
      ex('blk-e1-ret-2', ['ex-fm01-e1-resp-2']),
      { kind: 'expression-card', id: 'blk-e1-card-anokata', expressionId: 'chrk-anokata-donata' },
      ex('blk-e1-engage-a', ['ex-fm01-e1-engage-anokata']),
      ex('blk-e1-ret-3', ['ex-fm01-e1-order-1']),
      {
        kind: 'wrap-up',
        id: 'blk-e1-wrap',
        titleFa: 'جمع‌بندی عبارت‌های آشنایی',
        itemsFa: [
          'یک معرفی ساده معمولاً این طور پیش می‌رود: こんにちは → はじめまして → [نام]です → よろしく おねがいします.',
          'برای پرسیدن مودبانه دربارهٔ یک نفر دیگر هم یاد گرفتی: あのかたは どなたですか.',
        ],
      },
    ],
    fsrsItems: [
      'chrk-fm01-konnichiwa',
      'chrk-fm01-hajimemashite',
      'chrk-fm01-yoroshiku',
      'chrk-fm01-anokata-donata',
      's-line-fm01-l3',
    ],
  },
  {
    slug: 'stn-fm01-07-listen',
    type: 'listen',
    titleFa: 'گوش دادن ۱ — صدای کشیده و آهنگ جمله',
    objectiveFa: 'تفاوت صدای کوتاه و کشیده را بشنوی و بفهمی آهنگ آخر جمله چه کمکی به فهم سؤال می‌کند.',
    core: true,
    order: 7,
    prerequisites: ['stn-fm01-02-vocab', 'stn-fm01-05-grammar-qa'],
    lineRefs: [L(3), L(5), L(6), L(7), L(8)],
    objectiveCode: 'listen-vowel-length',
    teachesConcepts: ['listen-final-intonation'],
    estMinutes: 4,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* B2-REBUILD §D1 — the intro card's copy is AUTHORED (the global
       * default assumed whole LINES play in this station; the actual flow is
       * rule-card teaching → word/sentence audio inside the exercises). The
       * honest intro sets the ear's goal before the vowel-length rule. */
      {
        kind: 'listening-task',
        id: 'blk-l1-task',
        taskId: 'listen-1',
        titleFa: 'تمرین شنیداری — صداهای کشیده',
        bodyFa:
          'در این ایستگاه بیشتر با گوش تمرین می‌کنی. اول یاد می‌گیری کشیده‌بودن یک صدا چقدر مهم است، بعد با چند سؤال کوتاه، شنیدنت را محک می‌زنی. هر جا صدا هست، قبل از دیدن جواب گوش بده.',
      },
      /* ENGINE-REFORM 2026-11-22 §۲ — the station's NEW concept (vowel length)
       * is TAUGHT before it is tested: a rule-card models the two contrast
       * pairs with their real audio (the correct forms carry committed
       * hostword assets; the wrong forms honestly render no control — they
       * are not words). The minimal-pair items that previously tested this
       * untaught skill cold (difficulty 3 first!) now follow a modeled
       * engagement: teach → simple guided discrimination → recycling →
       * independent. */
      {
        kind: 'rule-card',
        id: 'blk-l1-vl-rule',
        patternJa: 'せんせい ↔ せんせ',
        titleFa: 'کشیده بگویم یا کوتاه؟ فرق دارد',
        bodyFa:
          'در ژاپنی، کوتاه یا کشیده بودن واکه بخشی از تلفظ واژه است؛ اگر درست ادا نشود، شکل واژه از حالت درستش خارج می‌شود یا با واژهٔ دیگری اشتباه گرفته می‌شود. «せんせい» (استاد) چهار مورا دارد: せ・ん・せ・い و واکهٔ پایانی‌اش کشیده است؛ کوتاهش کنی («せんせ») واژه ناقص می‌شود. همین‌طور «ちゅうごく» (چین): بخش «ちゅう» کشیده است — «ちゅごく» نادرست است.',
        structureTable: {
          headers: ['صورت معیار', 'صورت ناقص برای مقایسه', 'نکتهٔ شنیداری'],
          rows: [
            ['せんせい — استاد (۴ مورا)', 'せんせ — واکهٔ پایانی حذف شده', 'پایان واژه کشیده ادا می‌شود.'],
            ['ちゅうごく — چین (۴ مورا)', 'ちゅごく — واکهٔ う حذف شده', 'بخش ちゅう دو مورا دارد: ちゅ + う.'],
          ],
        },
        listenWords: ['せんせい', 'ちゅうごく'],
        listenNoteFa:
          'صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص فقط برای مقایسه‌اند و در این تمرین به‌عنوان واژهٔ درست به کار نمی‌روند.',
        persianBridgeFa:
          'مثل فارسی: «آب» و «اب» فرق دارند — کوتاه یا کشیده بودن صدا در ژاپنی هم معنای واژه را عوض می‌کند. اما کشیدگی ژاپنی را با کشیدن دلخواهِ یک صدای فارسی جایگزین نکن؛ به تعداد موراها و مدت واقعی هر بخش گوش بده.',
      },
      /* §۲ — ONE simple engagement (difficulty 1) straight off the rule just
       * taught: recognize the modeled long form in the taught line 8. */
      ex('blk-l1-engage-1', ['ex-fm01-l1-engage-1']),
      /* recycling of ALREADY-taught material, ramping d1 → d2. */
      ex('blk-l1-drill-1', ['ex-fm01-l1-who-1', 'ex-fm01-l1-gist-1']),
      /* independent discrimination — now AFTER teaching + guided practice. */
      ex('blk-l1-drill-2', ['ex-fm01-l1-mp-1', 'ex-fm01-l1-mp-2']),
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-08-practice',
    type: 'practice',
    titleFa: 'تمرین — جمع‌بندی بخش اول',
    objectiveFa: 'واژه‌ها، جمله‌سازی و پرسش‌های بخش اول را با هم تمرین کن.',
    core: true,
    order: 8,
    prerequisites: [
      'stn-fm01-02-vocab',
      'stn-fm01-03-grammar-desu',
      'stn-fm01-05-grammar-qa',
      'stn-fm01-06-expression',
      'stn-fm01-07-listen',
    ],
    lineRefs: [L(3), L(5), L(6), L(8)],
    objectiveCode: 'identity-vocab-core',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.7 },
    blocks: [
      ex('blk-p1-c1', ['ex-fm01-p1-c1-aud-1', 'ex-fm01-p1-c1-aud-2']),
      ex('blk-p1-c2', [
        'ex-fm01-p1-c2-order-1',
        'ex-fm01-p1-c2-cloze-1',
        'ex-fm01-p1-c2-prod-1',
        'ex-fm01-p1-c2-gist-1',
        'ex-fm01-p1-c2-mp-1',
      ]),
      ex('blk-p1-c3', ['ex-fm01-p1-c3-decode-1', 'ex-fm01-p1-c3-decode-2']),
      {
        kind: 'wrap-up',
        id: 'blk-p1-wrap',
        titleFa: 'پایان بخش اول',
        itemsFa: [
          'تا اینجا توانستی واژه‌های اصلی هویت را بشناسی، با は و です جمله بسازی، سؤال بپرسی و چند عبارت مهم آشنایی را استفاده کنی.',
          'در بخش بعدی، وارد نیمهٔ دوم مکالمه می‌شویم و دربارهٔ کیم یاد می‌گیریم.',
        ],
      },
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-09-integrate',
    type: 'integrate',
    titleFa: 'معرفی خودت',
    objectiveFa: 'یک معرفی کوتاه و واقعی دربارهٔ خودت بساز.',
    core: true,
    order: 9,
    prerequisites: ['stn-fm01-08-practice'],
    lineRefs: [],
    objectiveCode: 'self-intro-production',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    blocks: [
      {
        kind: 'character-scene',
        id: 'blk-i1-scene',
        steps: [
          { speaker: 'میکی', ja: 'こんにちは！', reading: 'konnichiwa!', fa: 'سلام!' },
          {
            speaker: 'میکی',
            ja: 'はじめまして、ミキです。',
            reading: 'hajimemashite, miki desu.',
            fa: 'از آشنایی‌تان خوشبختم؛ میکی هستم.',
          },
          {
            speaker: 'میکی',
            ja: 'よろしく おねがいします。',
            reading: 'yoroshiku onegai shimasu.',
            fa: 'خوشحال می‌شوم از آشنایی با شما. حالا نوبت توست؛ معرفی کوتاه خودت را بساز.',
            userReply: {
              kind: 'template-build',
              promptFa: 'معرفی کوتاه خودت را بساز. در جای نام، نام خودت را بگذار.',
              chips: [
                { id: 'ic1', ja: 'はじめまして、' },
                { id: 'ic2', ja: '___NAME___' },
                { id: 'ic3', ja: 'です。' },
                { id: 'ic4', ja: 'よろしく おねがいします。' },
              ],
              acceptedOrders: [['ic1', 'ic2', 'ic3', 'ic4']],
              nameSlotChipId: 'ic2',
            },
          },
        ],
      },
      {
        kind: 'wrap-up',
        id: 'blk-i1-wrap',
        titleFa: 'اولین معرفی کوتاه تو',
        itemsFa: [
          'حالا می‌توانی این جمله را برای خودت بسازی: はじめまして、[نام تو]です。よろしく おねがいします。',
          'اگر می‌خواهی، یک‌بار بلند بخوان تا طبیعی‌تر شود.',
        ],
      },
    ],
    fsrsItems: [],
  },

  /* ═════════════════ UNIT 02-2 «キムさんの紹介» — turns L9..L13 ═════════════════ */
  {
    slug: 'stn-fm01-10-reconnect',
    type: 'anchor',
    titleFa: 'بازگشت به مکالمه — کیم وارد می‌شود',
    objectiveFa: 'نیمهٔ دوم مکالمه (خط ۹ تا ۱۳) را دوباره بشنو و برای بخش دوم آماده شو.',
    core: true,
    order: 10,
    prerequisites: ['stn-fm01-09-integrate'],
    lineRefs: [L(9), L(10), L(11), L(12), L(13)],
    objectiveCode: 'greet-first-meeting',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'scene',
        id: 'blk-a2-scene',
        titleFa: 'مهمان تازه',
        bodyFa:
          'حالا به نیمهٔ دوم مکالمه برمی‌گردیم. کیم وارد می‌شود. یامادا یک حدس می‌زند، اما حدسش درست نیست. مثل قبل، فقط با گوش دنبال کن؛ جزئیات را بعداً یاد می‌گیریم.',
      },
      {
        kind: 'dialogue-player',
        id: 'blk-a2-dialogue',
        /* B2-REBUILD §D5 — two fixes:
         * (۱) the graded pre-listening prediction is REMOVED — the anchor
         *     law (ENGINE-REFORM §۲ / PART1): a guess on content the learner
         *     has neither been taught (かんこく comes in the NEXT lesson) nor
         *     needs to make cold must never be graded, and the old reveal
         *     spoiled the very listening this station exists for. The scene
         *     body above already plants the curiosity hook («آیا او هم مثل
         *     سورا چینی است؟»); the a2-gist checks AFTER the listen carry
         *     the comprehension (answerable from the replay's subtitle).
         * (۲) focusLineRefs listed L9 TWICE and dropped the joint closing
         *     turn L13 (the unit is L9..L13) — the LINE-REFS-UNIQUE law
         *     (B2 §E3) now rejects this class at load time. */
        focusLineRefs: [L(9), L(10), L(11), L(12), L(13)],
      },
      ex('blk-a2-check', ['ex-fm01-a2-gist-1', 'ex-fm01-a2-gist-2', 'ex-fm01-a2-gist-3']),
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-11-vocab2',
    type: 'vocab',
    titleFa: 'واژه‌های بخش دوم',
    objectiveFa: 'سه واژهٔ تازهٔ بخش دوم را یاد بگیری: اهل کرهٔ جنوبی، از، آمده‌ام/آمد.',
    core: true,
    order: 11,
    prerequisites: ['stn-fm01-10-reconnect'],
    lineRefs: [L(9), L(10), L(12)],
    objectiveCode: 'identity-vocab-core',
    estMinutes: 4,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* B4-REBUILD §D1 — reading moment (05A §۴): the three new words were
       * HEARD in stn-10's replay of lines 9–13; this worked model unlocks
       * them as READING before the recycle decode runs (C-worked-before-decode
       * — the modeled read precedes the measured decode) and bridges the
       * station from the dialogue the learner just left. */
      {
        kind: 'example-set',
        id: 'blk-v2-reading',
        examples: [
          {
            id: 'v2-read-1',
            role: 'reading',
            ja: 'かんこくじん',
            reading: 'kankokujin',
            fa: 'اهل کرهٔ جنوبی',
            whyFa: 'این واژه را در خط ۱۰ شنیدی. حالا شکل نوشتهٔ آن را هم می‌بینی.',
            lineRef: L(10),
          },
          {
            id: 'v2-read-2',
            role: 'reading',
            ja: 'かんこくから きました。',
            reading: 'kankoku kara kimashita.',
            fa: 'از کرهٔ جنوبی آمده‌ام.',
            whyFa: 'این جمله را کیم در خط ۱۲ می‌گوید. دو واژهٔ تازهٔ این ایستگاه داخل آن هست.',
            lineRef: L(12),
          },
        ],
      },
      ex('blk-v2-recycle', ['ex-fm01-v2-dec-1', 'ex-fm01-v2-dec-2']),
      { kind: 'vocab-card', id: 'blk-v2-card-kankokujin', wordId: 'voc-kankokujin' },
      { kind: 'vocab-card', id: 'blk-v2-card-kara', wordId: 'voc-kara' },
      { kind: 'vocab-card', id: 'blk-v2-card-kimashita', wordId: 'voc-kimashita' },
      /* B4-REBUILD §D2 — R16 (within-block progression): the particle round
       * (d1) opens, then the word-meaning rounds (d2) — 1→2→2, not 2→1→2. */
      ex('blk-v2-drill', ['ex-fm01-v2-aud-2', 'ex-fm01-v2-aud-1', 'ex-fm01-v2-txt-1']),
      {
        kind: 'wrap-up',
        id: 'blk-v2-wrap',
        titleFa: 'جمع‌بندی واژه‌های بخش دوم',
        itemsFa: [
          'در این ایستگاه سه واژهٔ تازه یاد گرفتی: かんこくじん (اهل کرهٔ جنوبی)، から (از) و きました (آمده‌ام/آمد).',
          'حالا می‌توانی با این واژه‌ها دربارهٔ ملیت و خاستگاه جمله بسازی.',
        ],
      },
    ],
    fsrsItems: [
      'w-fm01-kankokujin',
      's-fm01-kankokujin',
      'w-fm01-kara',
      's-fm01-kara',
      'w-fm01-kimashita',
      's-fm01-kimashita',
    ],
  },
  {
    slug: 'stn-fm01-12-grammar-mo',
    type: 'grammar',
    titleFa: '«هم» — も',
    objectiveFa: 'با も بگویی «این هم مثل قبلی است».',
    core: true,
    order: 12,
    prerequisites: ['stn-fm01-11-vocab2'],
    lineRefs: [L(6), L(9)],
    objectiveCode: 'identity-question',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* B2-REBUILD §D7 — lineTeaching: the grammar station's dialogue block
       * shows ONLY its taught line (the focused-line card), exactly like the
       * batch-1 grammar stations (blk-g1/blk-g2); the old full-player replay
       * contradicted «هنگام آموزش یک خط، فقط همان خط نمایش داده شود». */
      { kind: 'dialogue-player', id: 'blk-g3-dialogue', lineTeaching: true, focusLineRefs: [L(9)] },
      {
        kind: 'guided-discovery',
        id: 'blk-g3-discovery',
        displayLineRef: L(9),
        highlightSurfaces: ['キムさんも'],
        compareLineRef: L(6),
        /* B2 §D7 — the も-question is dialogue line ۹ (the old «خط ۱۰» was
         * off by one; the «خط N» content law pins this class forever). */
        questionFa: 'خط ۶ و خط ۹ را مقایسه کن. «も» چه معنایی اضافه کرده است؟',
        options: [
          { id: 'a', label: 'نشان می‌دهد این نفر هم مثل قبلی‌ها در همان دسته است' },
          { id: 'b', label: 'جمله را مودبانه‌تر کرده است' },
          { id: 'c', label: 'جمله را منفی کرده است' },
        ],
        correctOptionId: 'a',
        /* B4-REBUILD §E2 — R6 label (the graded block was machine-invisible):
         * the comparison presupposes only what earlier stations taught —
         * は+です identity (stn-03) and the ですか question (stn-05). The も
         * insight itself is what this discovery TEACHES (with the rule card). */
        assessesConcepts: ['gr-desu-identity', 'gr-desu-qa'],
        explainFa:
          'در خط ۶، سورا می‌گوید «من چینی هستم». در خط ۹، یامادا می‌پرسد «キムさんも ちゅうごくじんですか»؛ یعنی «آیا کیم هم چینی است؟». پس も معنی «هم/نیز» می‌دهد و در این الگوی ساده به‌جای は می‌آید.',
      },
      {
        kind: 'rule-card',
        id: 'blk-g3-rule',
        patternJa: 'AもBです',
        titleFa: 'وقتی کسی/چیزی «هم» مثل قبلی است',
        bodyFa:
          'وقتی می‌خواهی بگویی «A هم B است»، در این الگوی ساده به‌جای は از も استفاده می‌کنی. も نشان می‌دهد A نیز به همان گروه یا دسته‌ای تعلق دارد که پیش‌تر درباره‌اش صحبت شده است. در این ساخت، は و も را پشت سر هم نمی‌آوریم؛ یکی را متناسب با معنی جمله انتخاب می‌کنیم.',
        structureTable: {
          headers: ['با は', 'با も'],
          rows: [
            [
              'キムさんは ちゅうごくじんですか (آیا کیم چینی است؟)',
              'キムさんも ちゅうごくじんですか (آیا کیم هم چینی است؟)',
            ],
          ],
        },
      },
      {
        kind: 'example-set',
        id: 'blk-g3-examples',
        examples: [
          {
            id: 'g3-ex-1',
            role: 'anchor',
            ja: 'キムさんも ちゅうごくじんですか。',
            reading: 'kim-san mo chuugokujin desu ka.',
            fa: 'آیا کیم-سان هم چینی است؟',
            whyFa: 'این جمله از خط ۹ مکالمه است. یامادا حدس می‌زند کیم نیز مانند سورا چینی باشد.',
            lineRef: L(9),
          },
          {
            id: 'g3-ex-2',
            role: 'near',
            ja: 'わたしも がくせいです。',
            reading: 'watashi mo gakusee desu.',
            fa: 'من هم دانشجوام. (がくせい = دانشجو)',
            whyFa: 'همان قاب دربارهٔ خودت.',
          },
          {
            id: 'g3-ex-3',
            role: 'varied',
            ja: 'アリさんも せんせいですか。',
            reading: 'ari-san mo sensei desu ka.',
            fa: 'آیا علی-سان هم استاد است؟',
            whyFa:
              'این سؤال وقتی طبیعی است که پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت شده باشد؛ در این صورت می‌پرسیم علی-سان هم استاد است یا نه.',
          },
        ],
      },
      ex('blk-g3-drill', ['ex-fm01-g3-cloze-1', 'ex-fm01-g3-prod-1']),
    ],
    fsrsItems: ['gr-fm01-mo'],
  },
  {
    slug: 'stn-fm01-13-grammar-dewa',
    type: 'grammar',
    titleFa: '«نیست» — では ありません',
    objectiveFa: 'یک حدس نادرست را مودبانه رد کنی و جواب درست را بگویی.',
    core: true,
    order: 13,
    prerequisites: ['stn-fm01-12-grammar-mo'],
    // NB: only L10 — keeping L9 here would double-anchor gr-mo (EQA-1 cluster warning).
    lineRefs: [L(10)],
    objectiveCode: 'identity-statement',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      { kind: 'dialogue-player', id: 'blk-g4-dialogue', focusLineRefs: [L(10)] },
      {
        kind: 'guided-discovery',
        id: 'blk-g4-discovery',
        displayLineRef: L(10),
        highlightSurfaces: ['では', 'ありません'],
        questionFa: 'سورا چطور می‌گوید «کیم چینی نیست»؟',
        options: [
          { id: 'a', label: 'با では ありません' },
          { id: 'b', label: 'با か' },
          { id: 'c', label: 'با も' },
        ],
        correctOptionId: 'a',
        /* B4-REBUILD §E2 — R6 label: rejecting the か/も distractors
         * presupposes those taught patterns (stn-05 / stn-12). */
        assessesConcepts: ['gr-desu-qa', 'gr-mo'],
        explainFa:
          '«キムさんは ちゅうごくじんでは ありません» یعنی «کیم-سان چینی نیست». سورا در جملهٔ بعدی اطلاعات درست را می‌گوید: «かんこくじんです»؛ یعنی «اهل کرهٔ جنوبی است».',
      },
      {
        kind: 'rule-card',
        id: 'blk-g4-rule',
        patternJa: 'AはBでは ありません',
        titleFa: 'نفی مودبانه: «A، B نیست»',
        bodyFa:
          'برای منفی‌کردن جملهٔ هویتیِ مودبانه، در این فصل به‌جای です از では ありません استفاده می‌کنیم: «AはBです» یعنی «A، B است» و «AはBでは ありません» یعنی «A، B نیست». اگر لازم باشد، می‌توانی پس از رد کردن اطلاعات نادرست، شکل درست آن را هم بیان کنی.',
        structureTable: {
          headers: ['جملهٔ مثبت', 'جملهٔ منفی'],
          rows: [
            ['かんこくじんです (اهل کرهٔ جنوبی است)', 'ちゅうごくじんでは ありません (چینی نیست)'],
            ['せんせいです (استاد است)', 'せんせいでは ありません (استاد نیست)'],
          ],
        },
        persianBridgeFa:
          'در فارسی هم می‌توانیم بگوییم: «چینی نیست؛ اهل کرهٔ جنوبی است». در این پاسخ، ابتدا حدس نادرست را رد می‌کنیم و سپس اطلاعات درست را می‌گوییم.',
      },
      {
        kind: 'example-set',
        id: 'blk-g4-examples',
        examples: [
          {
            id: 'g4-ex-1',
            role: 'anchor',
            ja: 'キムさんは ちゅうごくじんでは ありません。かんこくじんです。',
            reading: 'kim-san wa chuugokujin dewa arimasen. kankokujin desu.',
            fa: 'کیم-سان چینی نیست؛ اهل کرهٔ جنوبی است.',
            whyFa: 'این جمله از خط ۱۰ مکالمه است: ابتدا حدس نادرست رد می‌شود و سپس ملیت درست گفته می‌شود.',
            lineRef: L(10),
          },
          {
            id: 'g4-ex-2',
            role: 'near',
            ja: 'わたしは せんせいでは ありません。がくせいです。',
            reading: 'watashi wa sensee dewa arimasen. gakusee desu.',
            fa: 'من استاد نیستم. دانشجوام.',
            whyFa: 'همان قاب دربارهٔ خودت (がくせい = دانشجو).',
          },
          {
            id: 'g4-ex-3',
            role: 'faded',
            ja: 'わたしは ___。イランじんです。',
            reading: 'watashi wa … . iranjin desu.',
            fa: 'من ... نیستم؛ ایرانی هستم.',
            whyFa: 'جای خالی را با یک ملیتِ دیگر از واژه‌های این فصل پر کن.',
            selfExplainFa: 'مثلاً می‌توانی «にほんじんでは ありません» را قرار بدهی و جمله را کامل بخوان.',
          },
        ],
      },
      ex('blk-g4-drill', ['ex-fm01-g4-cloze-1', 'ex-fm01-g4-prod-1']),
    ],
    fsrsItems: ['gr-fm01-dewa-arimasen', 's-line-fm01-l10'],
  },
  {
    slug: 'stn-fm01-14-expression',
    type: 'expression',
    titleFa: 'واکنش‌های طبیعی در گفتگو',
    objectiveFa: 'در موقعیت مناسب بگویی «نه»، «آها، این‌طور» و «فهمیدم».',
    core: true,
    order: 14,
    prerequisites: ['stn-fm01-13-grammar-dewa'],
    lineRefs: [L(10), L(11)],
    objectiveCode: 'react-new-info',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* B4-REBUILD §D3 — C-first-engage: every packet now opens with its own
       * d1 recognition (the answer is on the card just seen), THEN the applied
       * round — 1→2 per packet, 1→2→3 on the closer. */
      { kind: 'expression-card', id: 'blk-e2-card-iie', expressionId: 'chrk-iie' },
      ex('blk-e2-ret-1', ['ex-fm01-e2-engage-1', 'ex-fm01-e2-resp-1']),
      { kind: 'expression-card', id: 'blk-e2-card-soodesuka', expressionId: 'chrk-soodesuka' },
      ex('blk-e2-ret-2', ['ex-fm01-e2-engage-2', 'ex-fm01-e2-resp-2']),
      { kind: 'expression-card', id: 'blk-e2-card-wakarimashita', expressionId: 'chrk-wakarimashita' },
      ex('blk-e2-ret-3', ['ex-fm01-e2-engage-3', 'ex-fm01-e2-order-1', 'ex-fm01-e2-prod-1']),
    ],
    fsrsItems: ['chrk-fm01-iie', 'chrk-fm01-soodesuka', 'chrk-fm01-wakarimashita'],
  },
  {
    slug: 'stn-fm01-15-listen',
    type: 'listen',
    titleFa: 'گوش دادن ۲ — صدای بینی‌دارِ ん و آهنگ پاسخ مودبانه',
    objectiveFa: 'صدای «ん» را درست بشنوی و بفهمی ردّ مودبانه در مکالمه چگونه شنیده می‌شود.',
    core: true,
    order: 15,
    prerequisites: ['stn-fm01-11-vocab2', 'stn-fm01-14-expression'],
    lineRefs: [L(9), L(10), L(11), L(12)],
    objectiveCode: 'listen-vowel-length',
    teachesConcepts: ['listen-nasal-mora', 'listen-final-intonation'],
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      /* B3 §D — the intro card's copy is AUTHORED (the B2 §D1 pattern: the
       * global default assumed whole LINES play in this station; the actual
       * flow is rule-card teaching → word/line audio inside the exercises).
       * The honest intro sets the ear's goal before the nasal-mora rule. */
      {
        kind: 'listening-task',
        id: 'blk-l2-task',
        taskId: 'listen-2',
        titleFa: 'تمرین شنیداری — صدای ん',
        bodyFa:
          'در این ایستگاه روی یک صدای مهم تمرکز می‌کنیم: «ん». این صدا یک مورای کامل است. اگر آن را نشنوی یا حذف کنی، واژه عوض می‌شود.',
      },
      /* B3 §D (the B2 §۲ pattern) — the station's NEW concept (the nasal
       * mora) is TAUGHT before it is tested: a rule-card models the contrast
       * with its real audio (the correct forms carry committed hostword
       * assets; the wrong form honestly renders no control — it is not a
       * word). The minimal-pair items that previously tested this untaught
       * skill cold now follow a modeled engagement: teach → guided
       * discrimination → recycling → independent. */
      {
        kind: 'rule-card',
        id: 'blk-l2-nm-rule',
        patternJa: 'かんこく ↔ かこく',
        titleFa: '«ん» یک صدای کامل است',
        bodyFa:
          'در ژاپنی، «ん» یک مورا (واحد زمانی مستقل در تلفظ) به شمار می‌آید؛ پس نباید آن را حذف کرد یا با صدای کناری یکی گرفت. «かんこく» چهار مورا دارد: か・ん・こ・く. در «かんこくじん» نیز شش مورا می‌شنوی: か・ん・こ・く・じ・ん.',
        structureTable: {
          headers: ['صورت معیار', 'صورت ناقص برای مقایسه', 'نکتهٔ شنیداری'],
          rows: [
            ['かんこく — کرهٔ جنوبی (۴ مورا)', 'かこく — ん حذف شده', 'پس از か یک مورا مستقلِ ん می‌آید.'],
            [
              'かんこくじん — اهل کرهٔ جنوبی (۶ مورا)',
              'かこくじん — مورای ん حذف شده',
              'در واژهٔ کامل هم ん را جداگانه می‌شنوی.',
            ],
          ],
        },
        listenWords: ['かんこく', 'かんこくじん'],
        listenNoteFa:
          'صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص برای مقایسه‌اند و در این تمرین واژهٔ درست نیستند.',
        persianBridgeFa:
          'مثل فارسی: در «فانوس»، «ن» یک صدای کامل است — حذفش کنی «فاوس» بی‌معنا می‌شود؛ «ん» هم یک مورای کامل است. برای شنیدنش، پس از «か» یک واحد زمانیِ کامل گوش بده و بعد «こ» شروع می‌شود.',
      },
      /* §D — ONE simple engagement (difficulty 1) straight off the rule just
       * taught: recognize the modeled form. */
      ex('blk-l2-engage-1', ['ex-fm01-l2-engage-1']),
      /* recycling of ALREADY-taught material (the question intonation of the
       * grammar-qa station), ramping difficulty. */
      ex('blk-l2-drill-1', ['ex-fm01-l2-aud-1']),
      /* independent discrimination on a NEW surface (the full nationality
       * word) — now AFTER teaching + guided practice. */
      /* B4-REBUILD §D4 — R16: the line-comprehension round (d2) precedes the
       * sound-discrimination finale (d3) — macro before micro, 2→3 not 3→2. */
      ex('blk-l2-drill-2', ['ex-fm01-l2-who-1', 'ex-fm01-l2-mp-1']),
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-16-grammar-kara',
    type: 'grammar',
    titleFa: 'گفتن خاستگاه — 〜から きました',
    objectiveFa: 'بگویی از کجا آمده‌ای.',
    core: true,
    order: 16,
    prerequisites: ['stn-fm01-11-vocab2'],
    lineRefs: [L(12)],
    objectiveCode: 'origin-statement',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'dialogue-player',
        id: 'blk-g5-dialogue',
        focusLineRefs: [L(12)],
      },
      {
        kind: 'guided-discovery',
        id: 'blk-g5-discovery',
        displayLineRef: L(12),
        highlightSurfaces: ['かんこくから', 'きました'],
        questionFa: 'در جملهٔ «از کرهٔ جنوبی آمده‌ام»، واژهٔ «から» کجا می‌آید؟',
        options: [
          { id: 'a', label: 'بعد از نام مکان' },
          { id: 'b', label: 'قبل از نام مکان' },
          { id: 'c', label: 'آخرِ کل جمله' },
        ],
        /* B4-REBUILD §E2 — R6 label: the slot question presupposes the SOV
         * bridge (place before verb — stn-04's structure station). */
        assessesConcepts: ['sov-bridge-persian'],
        correctOptionId: 'a',
        explainFa:
          'در ژاپنی می‌گوییم «かんこくから きました»: ابتدا نام مکان، سپس から و بعد فعل می‌آید. بنابراین から پس از نام مکان قرار می‌گیرد.',
      },
      {
        kind: 'rule-card',
        id: 'blk-g5-rule',
        patternJa: '〜から きました',
        titleFa: 'گفتن خاستگاه',
        bodyFa:
          'برای گفتن اینکه از کجا آمده‌ای، از این الگو استفاده کن: [نام مکان] + から + きました. معنی آن «از [نام مکان] آمده‌ام» است. در فارسی «از» پیش از نام مکان می‌آید، اما در ژاپنی から پس از نام مکان قرار می‌گیرد.',
        structureTable: {
          headers: ['گفتن ملیت', 'گفتن خاستگاه'],
          rows: [['かんこくじんです (اهل کرهٔ جنوبی است)', 'かんこくから きました (از کرهٔ جنوبی آمده‌ام)']],
        },
        persianBridgeFa:
          'فارسی: «از کرهٔ جنوبی آمده‌ام»؛ ژاپنی: «かんこく + から + きました». در این الگو، から بعد از مکان و فعل در پایان جمله می‌آید.',
      },
      {
        kind: 'example-set',
        id: 'blk-g5-examples',
        examples: [
          {
            id: 'g5-ex-1',
            role: 'anchor',
            ja: 'かんこくから きました。',
            reading: 'kankoku kara kimashita.',
            fa: 'از کرهٔ جنوبی آمده‌ام.',
            whyFa: 'این جمله را کیم در خط ۱۲ می‌گوید.',
            lineRef: L(12),
          },
          {
            id: 'g5-ex-2',
            role: 'near',
            ja: 'イランから きました。',
            reading: 'iran kara kimashita.',
            fa: 'از ایران آمده‌ام.',
            whyFa: 'همین الگو را می‌توانی با نام مکان دیگری هم به کار ببری.',
          },
          {
            id: 'g5-ex-3',
            role: 'varied',
            ja: 'とうきょうから きました。',
            reading: 'tookyoo kara kimashita.',
            fa: 'از توکیو آمده‌ام. (とうきょう = توکیو)',
            whyFa: 'شهر هم می‌نشیند، فقط کشور نه.',
          },
        ],
      },
      ex('blk-g5-drill', ['ex-fm01-l2-gist-1', 'ex-fm01-g5-order-1', 'ex-fm01-g5-prod-1']),
    ],
    fsrsItems: ['gr-fm01-kara-kimashita'],
  },
  {
    slug: 'stn-fm01-17-practice',
    type: 'practice',
    titleFa: 'تمرین — ترکیب بخش اول و دوم',
    objectiveFa: 'الگوهای بخش اول و دوم را کنار هم تمرین کنی.',
    core: true,
    order: 17,
    prerequisites: ['stn-fm01-16-grammar-kara', 'stn-fm01-15-listen'],
    lineRefs: [L(9), L(10), L(12)],
    objectiveCode: 'identity-vocab-core',
    estMinutes: 5,
    estLoad: 'medium',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.7 },
    blocks: [
      ex('blk-p2-c1', ['ex-fm01-p2-c1-decode-1', 'ex-fm01-p2-c1-decode-2']),
      /* B4-REBUILD §D5 — C-guided-first: the self-intro ladder gains its
       * guided (d2) assembly BEFORE the independent (d3) builds — 2→2→3→3. */
      ex('blk-p2-c2', [
        'ex-fm01-p2-c2-cloze-1',
        'ex-fm01-p2-c2-guide-1',
        'ex-fm01-p2-c2-prod-1',
        'ex-fm01-p2-c2-prod-2',
      ]),
      ex('blk-p2-c3', ['ex-fm01-p2-c3-cloze-1', 'ex-fm01-p2-c3-cloze-2', 'ex-fm01-p2-c3-order-1']),
      {
        kind: 'wrap-up',
        id: 'blk-p2-wrap',
        titleFa: 'جمع‌بندی تمرین',
        itemsFa: [
          'حالا می‌توانی هویت، سؤال، «هم»، منفی و خاستگاه را در جمله‌های کوتاه واقعی استفاده کنی.',
          'در مرحلهٔ بعد، یک موقعیت واقعی‌تر را تمرین می‌کنی.',
        ],
      },
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-18-integrate',
    type: 'integrate',
    titleFa: 'استفادهٔ واقعی — اصلاح و معرفی کامل',
    objectiveFa: 'وقتی کسی دربارهٔ تو حدس اشتباه می‌زند، مودبانه اصلاح کنی و خودت را معرفی کنی.',
    core: true,
    order: 18,
    prerequisites: ['stn-fm01-17-practice'],
    lineRefs: [],
    objectiveCode: 'self-intro-production',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    blocks: [
      {
        kind: 'character-scene',
        id: 'blk-i2-scene',
        steps: [
          { speaker: 'میکی', ja: 'こんにちは！', reading: 'konnichiwa!', fa: 'سلام!' },
          {
            speaker: 'میکی',
            ja: 'NAMEさんは ちゅうごくじんですか。',
            reading: '…-san wa chuugokujin desu ka.',
            fa: 'آیا شما چینی هستید؟',
            userReply: {
              kind: 'template-build',
              promptFa: 'مودبانه جواب بده: «نه، من ایرانی هستم. از ایران آمده‌ام.»',
              chips: [
                { id: 'i2c1', ja: 'いいえ、' },
                { id: 'i2c2', ja: 'わたしは' },
                { id: 'i2c3', ja: 'イランじんです。' },
                { id: 'i2c4', ja: 'イランから' },
                { id: 'i2c5', ja: 'きました。' },
              ],
              acceptedOrders: [['i2c1', 'i2c2', 'i2c3', 'i2c4', 'i2c5']],
            },
          },
          {
            speaker: 'میکی',
            ja: 'そうですか。わかりました。',
            reading: 'soo desu ka. wakarimashita.',
            fa: 'آه، این‌طور است. فهمیدم.',
          },
        ],
      },
      {
        kind: 'wrap-up',
        id: 'blk-i2-wrap',
        titleFa: 'آفرین! این یک جواب کامل و واقعی بود',
        itemsFa: [
          'تو الان می‌توانی یک حدس نادرست را مودبانه رد کنی و در ادامه، هویت و خاستگاه خودت را بگویی.',
          'جملهٔ کلیدی: いいえ、わたしは イランじんです。イランから きました。',
        ],
      },
    ],
    fsrsItems: [],
  },

  /* ═════════════════ OPTIONAL BRANCHES (never prerequisites — island §۷-۱) ═════════════════ */
  {
    slug: 'stn-fm01-opt-countries',
    type: 'deepdive',
    titleFa: 'الگوی کشور و ملیت (اختیاری)',
    objectiveFa: 'با الگوی «نام کشور + じん» چند ملیت دیگر را هم بشناسی.',
    core: false,
    order: 19,
    prerequisites: ['stn-fm01-02-vocab'],
    lineRefs: [L(10), L(12)],
    objectiveCode: 'country-pattern',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'example-set',
        id: 'blk-od1-table',
        examples: [
          {
            id: 'od1-ex-1',
            role: 'anchor',
            ja: 'にほんじん',
            reading: 'nihonjin',
            fa: 'ژاپنی — にほん + じん',
            whyFa: 'این الگو را قبلاً دیدی: نام کشور + じん = اهل آن کشور.',
            lineRef: L(3),
          },
          {
            id: 'od1-ex-2',
            role: 'varied',
            ja: 'かんこくじん',
            reading: 'kankokujin',
            fa: 'اهل کرهٔ جنوبی — かんこく + じん',
            whyFa: 'همان الگو با کشور دیگری که در این فصل یاد گرفتی.',
            lineRef: L(10),
          },
          {
            id: 'od1-ex-3',
            role: 'varied',
            ja: 'アメリカじん',
            reading: 'amerika-jin',
            fa: 'آمریکایی — アメリカ + じん',
            whyFa: 'این فقط یک نمونهٔ آشنایی اضافی است تا ببینی الگو چگونه کار می‌کند.',
          },
          {
            id: 'od1-ex-4',
            role: 'varied',
            ja: 'にほんご',
            reading: 'nihongo',
            fa: 'زبان ژاپنی',
            whyFa:
              'فقط برای آشنایی: «ご» در بعضی واژه‌ها به معنی «زبان» است. این موضوع بعداً کامل‌تر آموزش داده می‌شود.',
          },
        ],
      },
      ex('blk-od1-drill', ['ex-fm01-od1-resp-1', 'ex-fm01-od1-prod-1']),
      {
        kind: 'wrap-up',
        id: 'blk-od1-wrap',
        titleFa: 'جمع‌بندی',
        itemsFa: [
          'الگوی اصلی این بخش: نام کشور + じん = اهل آن کشور.',
          'نمونه‌ها: にほんじん، かんこくじん، イランじん.',
        ],
      },
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-opt-review-desu',
    type: 'review',
    titleFa: 'تمرین کوتاهِ は و です (اختیاری)',
    objectiveFa: 'چند جملهٔ ناقص را کامل کنی تا الگوی は + です جا بیفتد.',
    core: false,
    order: 20,
    prerequisites: ['stn-fm01-03-grammar-desu'],
    lineRefs: [L(3), L(8)],
    objectiveCode: 'identity-statement',
    estMinutes: 2,
    estLoad: 'light',
    completion: { kind: 'viewed' },
    blocks: [
      {
        kind: 'example-set',
        id: 'blk-or1-faded',
        examples: [
          {
            id: 'or1-ex-1',
            role: 'faded',
            ja: 'ミキさんは ___です。',
            reading: 'miki-san wa … desu.',
            fa: 'میکی-سان ... است.',
            whyFa: 'جای خالی را با یکی از هویت‌های آموخته‌شده پر کن.',
            selfExplainFa: 'مثلاً می‌توانی بگویی: にほんじん.',
          },
          {
            id: 'or1-ex-2',
            role: 'faded',
            ja: 'やまださんは ___です。',
            reading: 'yamada-san wa … desu.',
            fa: 'یامادا-سان ... است.',
            whyFa: 'برای یامادا یکی از هویت‌های آموخته‌شده را انتخاب کن.',
            selfExplainFa: 'در مکالمه دیدی که یامادا ژاپنی است: にほんじん.',
          },
          {
            id: 'or1-ex-3',
            role: 'faded',
            ja: 'アリさんは ___です。',
            reading: 'ari-san wa … desu.',
            fa: 'علی-سان ... است.',
            whyFa: 'جای خالی را با یکی از واژه‌های هویتیِ آموخته‌شده پر کن.',
            selfExplainFa: 'برای نمونه، イランじん را قرار بده.',
          },
          {
            id: 'or1-ex-4',
            role: 'faded',
            ja: 'わたしは ___です。',
            reading: 'watashi wa … desu.',
            fa: 'من ... هستم.',
            whyFa: 'حالا جمله را برای خودت کامل کن.',
            selfExplainFa: 'می‌توانی یکی از واژه‌هایی را که یاد گرفته‌ای بگذاری؛ مثلاً イランじん یا せんせい.',
          },
        ],
      },
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-opt-jobs',
    type: 'deepdive',
    titleFa: 'شغل‌ها (اختیاری)',
    objectiveFa: 'چند واژهٔ شغلیِ رایج را فقط برای آشنایی بشناسی.',
    core: false,
    order: 21,
    prerequisites: ['stn-fm01-13-grammar-dewa'],
    lineRefs: [L(8)],
    objectiveCode: 'jobs-recognition',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'example-set',
        id: 'blk-od2-jobs',
        examples: [
          {
            id: 'od2-ex-1',
            role: 'varied',
            ja: 'がくせい',
            reading: 'gakusee',
            fa: 'دانشجو',
            whyFa: 'یک نمونهٔ رایج برای معرفی خود. (این واژه فقط برای آشنایی در این ایستگاه اختیاری آمده است.)',
          },
          {
            id: 'od2-ex-2',
            role: 'varied',
            ja: 'エンジニア',
            reading: 'enjinia',
            fa: 'مهندس',
            whyFa: 'یک واژهٔ وام‌گرفته‌شده که با کاتاکانا نوشته می‌شود.',
          },
          { id: 'od2-ex-3', role: 'varied', ja: 'いしゃ', reading: 'isha', fa: 'پزشک', whyFa: 'یک شغل رایج دیگر.' },
          {
            id: 'od2-ex-4',
            role: 'varied',
            ja: 'かいしゃいん',
            reading: 'kaishain',
            fa: 'کارمند شرکت',
            whyFa: 'واژه‌ای مرکب برای کسی که در شرکت کار می‌کند.',
          },
          {
            id: 'od2-ex-5',
            role: 'varied',
            ja: 'だいがくの せんせい',
            reading: 'daigaku no sensei',
            fa: 'استاد دانشگاه',
            whyFa: 'این ترکیب را در مکالمه (دربارهٔ علی) دیدی.',
            lineRef: L(8),
          },
          {
            id: 'od2-ex-6',
            role: 'faded',
            ja: 'わたしは ___です。',
            reading: 'watashi wa … desu.',
            fa: 'من ... هستم.',
            whyFa: 'اگر دوست داری، با یکی از همین واژه‌ها یک جملهٔ تمرینی بساز.',
            selfExplainFa: 'مثلاً: エンジニアです یا せんせいです.',
          },
        ],
      },
      /* B4-REBUILD §D6 — the recognition round covers a second job word too
       * (d1→d1→d2), and the station closes with its own recap. */
      ex('blk-od2-drill', ['ex-fm01-od2-resp-1', 'ex-fm01-od2-resp-2', 'ex-fm01-od2-prod-1']),
      {
        kind: 'wrap-up',
        id: 'blk-od2-wrap',
        titleFa: 'جمع‌بندی',
        itemsFa: [
          'در این ایستگاه اختیاری چند شغل رایج را برای آشنایی دیدی: がくせい، エンジニア، いしゃ، かいしゃいん، だいがくの せんせい.',
          'برای گفتن شغل، همان الگوی ساده را می‌توانی استفاده کنی: わたしは 〜です.',
        ],
      },
    ],
    fsrsItems: [],
  },
  {
    slug: 'stn-fm01-opt-drill',
    type: 'review',
    titleFa: 'تمرین تمایزها (اختیاری)',
    objectiveFa: 'چند جفتِ شبیه‌به‌هم را از هم جدا کنی: ですか/ですね، は/も، و صداهای کشیده.',
    core: false,
    order: 22,
    prerequisites: ['stn-fm01-17-practice'],
    lineRefs: [L(5), L(8), L(9)],
    objectiveCode: 'identity-question',
    estMinutes: 3,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    /* B4-REBUILD §D7 — R16 + the objective's own promised order: the two
     * grammar distinctions first (d2, d2), the vowel-length drill as the
     * finale (d3) — was 3→2→2. */
    blocks: [ex('blk-or2-drill', ['ex-fm01-or2-cloze-1', 'ex-fm01-or2-cloze-2', 'ex-fm01-or2-mp-1'])],
    fsrsItems: [],
  },

  /* ════════════════════════ KANJI — the dedicated station (stn-fm01-23-kanji) ════════════════════════
   * AUDIO-UNIT/KANJI 2026-11-23 §۲ — the REAL kanji teaching station of chapter
   * 02, at exactly the kanji-pilot plan's position (P1-green: order 23, after
   * both anchor-word vocab stations 2 and 11 — every anchor word is taught
   * BEFORE this station; EQA-12 K3 enforces it).
   *
   * Deck design — the kanji-interaction-blueprint K-flow over the engine's own
   * block types: K0 scene encounter → kanji-card 人 (K1+K2 merged — pictographic,
   * per the blueprint's merge rule) → immediate retrieval (meaning + shape
   * discrimination) → reading-in-anchor-word (audio-meaning on the ANCHOR
   * WORD's standalone asset — D-0006 + the AUDIO-UNIT word-anchor binding) →
   * kanji-card 国 (K1+K2: the 囗+玉 decomposition) → retrieval + word-vessel
   * scanning → writing-practice 人/国 (K5 — KanjiVG stroke data committed in
   * writing-data; guided order observation → trace → free) → sound→form exit →
   * wrap-up. Readings ride INSIDE the anchor words (no on/kun list display —
   * the reference stays the reference); the kanji enter the Memory Station as
   * kj-rec/kj-wri cards through this station's completion (all-type FSRS). */
  {
    slug: 'stn-fm01-23-kanji',
    type: 'kanji',
    titleFa: 'کانجی‌های 人 و 国',
    objectiveFa: 'دو کانجی رایج در واژه‌های ملیت و کشور را بشناسی: 人 و 国.',
    core: true,
    order: 23,
    prerequisites: ['stn-fm01-02-vocab', 'stn-fm01-11-vocab2'],
    lineRefs: [L(3), L(5), L(8), L(10)],
    objectiveCode: 'OBJ-FM01-KANJI-JIN-KUNI',
    teachesConcepts: ['kanji-jin-in-nationalities', 'kanji-kuni-in-countries'],
    estMinutes: 7,
    estLoad: 'light',
    completion: { kind: 'task_completed' },
    mastery: { threshold: 0.6 },
    blocks: [
      {
        kind: 'scene',
        id: 'sc-kanji-intro',
        titleFa: 'دو کانجی که تا حالا دیده‌ای',
        bodyFa:
          'چهار واژهٔ ملیت این فصل — 日本人 (にほんじん)، 中国人 (ちゅうごくじん)، イラン人 (イランじん) و 韓国人 (かんこくじん) — همه از دو کانجی مشترک ساخته شده‌اند: 人 (انسان) و 国 (کشور). تا حالا صدایشان را شنیدی و معنی‌شان را یاد گرفتی؛ حالا خودِ شکل‌ها را جدا می‌کنیم.',
      },
      {
        kind: 'kanji-card',
        id: 'kcard-jin',
        kanjiId: 'kj-4eba',
        anchorWordIds: ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'],
        noteFa:
          '人 یعنی «انسان/شخص». کانجی تصویری است: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند — مثل دو پای آدمی که راه می‌رود (K1+K2 ادغام‌شده: کانجی ساده، جزء مستقل ندارد). این کانجی آخرِ همهٔ ملیت‌های این فصل می‌نشیند و «بودنِ آدمِ آن سرزمین» را می‌سازد: 日本人 = ژاپنی، 中国人 = چینی، イラン人 = ایرانی، 韓国人 = کره‌ای. با 入 (ورود) قاطی‌اش نکن — ضربه‌های 入 پایین‌تر همدیگر را قطع می‌کنند؛ دو پای 人 هیچ‌وقت همدیگر را قطع نمی‌کنند.',
      },
      ex('blk-ex-kanji-jin-shape', ['ex-fm01-kj-jin-shape']),
      ex('blk-ex-kanji-jin-reading', ['ex-fm01-kj-jin-reading']),
      {
        kind: 'kanji-card',
        id: 'kcard-kuni',
        kanjiId: 'kj-56fd',
        anchorWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
        noteFa:
          '国 یعنی «کشور». کانجی ترکیبی است: یک قاب چهارگوش (囗 — مرز یک سرزمین) و داخلش 玉 (گنج/گوهر): «سرزمینی که چیزهای گران‌بها دارد». 中国 (ちゅうごく) یعنی چین — «سرزمین میانه» — و 韓国 (かんこく) یعنی کره؛ 国 در هر دو «کشور» را می‌سازد. در واژه‌های این فصل با خوانش «کُوک» می‌آید: ちゅうごく、かんこく.',
      },
      ex('blk-ex-kanji-kuni-cloze', ['ex-fm01-kj-kuni-cloze']),
      {
        /* KANJI-WRITE-FIX 2026-11-23 §۱ (owner order «هر کانجی اسلاید مخصوص خودش
         * را دارد، از موتور»): the authored deck may list its kanji together —
         * the transport ENGINE splits it into ONE SLIDE PER KANJI
         * (`wp-kanji-jin-kuni@人` / `wp-kanji-jin-kuni@国`), each with its own
         * staged writing timeline (auto intro pass → confirm → guided trace →
         * free from memory → auto-advance). The instructions stay generic so
         * they read correctly on EVERY per-kanji slide. */
        kind: 'writing-practice',
        id: 'wp-kanji-jin-kuni',
        characters: ['人', '国'],
        initialMode: 'guided',
        instructionsFa: 'اول ببین کانجی چگونه نوشته می‌شود. بعد خودت تمرین کن: یک بار با راهنما و یک بار بدون راهنما.',
      },
      ex('blk-ex-kanji-kuni-reading', ['ex-fm01-kj-kuni-reading']),
      ex('blk-ex-kanji-exit', ['ex-fm01-kj-exit']),
      {
        kind: 'wrap-up',
        id: 'wrapup-kanji',
        titleFa: 'جمع‌بندی کانجی',
        itemsFa: [
          '人 = انسان/شخص — دو ضربهٔ جدا از بالا؛ آخرِ هر ملیت (日本人، 中国人、イラン人، 韓国人) با خوانش «جین»',
          '国 = کشور — قاب مرز + گوهر داخل؛ در ちゅうごく (چین) و かんこく (کره) با خوانش «کُوک»',
          'هر دو کانجی حالا وارد مرور روزانهٔ حافظه‌ات می‌شوند — هم به شکلِ تشخیص (دیدن و یادآوری) هم به شکل نوشتن (kj-rec / kj-wri).',
        ],
      },
    ],
    fsrsItems: ['kj-rec-kj-4eba', 'kj-wri-kj-4eba', 'kj-rec-kj-56fd', 'kj-wri-kj-56fd'],
  },
];
