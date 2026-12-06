/* ==========================================================================
   MKT & AI サイトの原稿と設定
   --------------------------------------------------------------------------
   ・未確定の情報は `pending` に null で置いてあります。値を入れると全ページに反映されます。
   ・写真と動画は `media` にパスを入れると、仮の枠が実物に差し替わります。
     ファイルは public/media/ に置き、"/media/xxx.jpg" の形で指定します。
   ========================================================================== */

/** 公開前は true。検索エンジンに登録されない設定（noindex）になります。
    2026年12月、独自ドメイン（markato-ai.com）につないで公開（false）にしました。 */
export const DRAFT = false;

/* ---------- 連絡先と未確定の情報（null のものは【…】で表示されます） ---------- */
export const pending = {
  phone: '070-4105-6918',
  phoneHours: '毎日 8:00〜20:00',
  email: 'markato.ai2@gmail.com',
  instagram: null,      // 例: 'mkt_and_ai'（@なし）。アカウントができたら入れる。null の間はフッターに出しません
  postalCode: '431-3125',
  founded: '2025年3月',
  leadTime: '約2週間',  // 申し込みから最初の投稿まで
  replyDays: '2営業日以内', // 無料SNS診断の結果を返すまで
  resultMethod: 'メール、またはご希望に応じてオンラインでご説明します。',
  supportStart: '9月21日', // 事例の支援開始（2026年◯月◯日 の 月日）
  customerComment: null, // 事例のお客様からもらった言葉（作文しない）
  caseInstagram: 'ffpro_classic_9', // 事例のお客様のInstagram（@なし）。入れると、事例カードと事例ページに「現在のアカウントを見る」が出ます
  privacyDate: '2026年9月17日', // プライバシーポリシーの制定日
  insightsPeriod: '2026年9月21日〜12月3日', // トップの実績の計測期間
};

const labels = {
  phone: '電話番号',
  phoneHours: '曜日・時間',
  email: 'メールアドレス',
  instagram: 'アカウント',
  postalCode: '郵便番号',
  founded: '年月',
  leadTime: '◯週間',
  replyDays: '◯日以内',
  resultMethod: 'メールで送る／オンラインで説明する',
  supportStart: '◯月◯日',
  customerComment: 'お客様に一言もらって載せる',
  caseInstagram: 'アカウント',
  privacyDate: '制定日',
  insightsPeriod: '計測期間',
};

/** 値があれば値を、なければ【ラベル】を返す */
export const v = (key) => pending[key] ?? `【${labels[key]}】`;
export const has = (key) => pending[key] != null;

/* ---------- 写真・動画（届いたらパスを入れる） ---------- */
export const media = {
  logo: '/media/logo.svg', // ロゴ（暗い背景用）。明るい背景用は /media/logo-on-light.svg
  heroVideo: null,       // No.1 トップのヒーロー動画 16:9   例: '/media/hero.mp4'
  heroPoster: null,      // No.2 ヒーロー動画の静止画 16:9
  insightsShot: '/media/insights.webp',            // iPhone画面に出すInstagramの分析画面（実物）。null にすると数字からつくった画面になる
  ceoPortrait: '/media/ceo.webp',              // No.3 代表写真 4:5
  pageHero: {            // No.8 下層ページのヒーロー画像 16:9
    services: '/media/page-hero.webp',
    works: '/media/page-hero-works.webp',
    plans: '/media/page-hero.webp',
    company: '/media/page-hero.webp',
    faq: '/media/page-hero.webp',
  },
  companySub: [null, null, null], // No.9 会社概要の補助写真 3:2
};

/* ---------- ブランド ---------- */
export const brand = {
  name: 'MKT & AI',
  tagline: '本物の価値を、世の中へ。', // 代表メッセージの言葉と同じ
  operator: '株式会社マルカト',
  operatorEn: 'MARKATO Inc.',
  address: '静岡県浜松市中央区半田山6丁目3-21-3',
  ceo: 'イワザキ デ ソウザ レオナルド',
  ceoSign: 'イワザキ レオナルド', // 代表メッセージの署名
  capital: '300万円',
  invoiceNo: 'T7080401027784',
  description:
    '価値があることと、それが伝わることは、別のことです。企画から投稿までをひとつのチームで引き受け、AIの力で速く、SNSで届けます。',
};

export const cta = {
  main: '無料SNS診断を受ける',
  mainShort: '無料SNS診断',
  works: '事例を見る',
  contact: 'お問い合わせ',
};

/* ---------- ナビゲーション ---------- */
export const nav = [
  { label: 'サービス', href: '/services/', dropdown: true },
  { label: '事例', href: '/works/' },
  { label: 'ご支援プラン', href: '/plans/' },
  { label: '会社概要', href: '/company/' },
  { label: 'よくある質問', href: '/faq/' },
];

/* ---------- サービス ---------- */
export const servicesLead = [
  'お客様の事業課題や目標を理解し、認知拡大・ブランディング・集客につながるコンテンツを設計します。',
  'マーケティング戦略、クリエイティブ、AIテクノロジーを掛け合わせ、企画から制作、運用、分析・改善まで一貫して支援します。',
];
export const servicesNote = '各サービスの対応範囲は、ご契約のプランによって異なります。';

export const services = [
  {
    no: '01',
    id: 's01',
    en: 'STRATEGY & PLANNING',
    name: '戦略設計・コンテンツ企画',
    desc: '誰に、何を、どのように届けるのか。お客様の事業や強みを理解し、ターゲットの興味・関心に基づいたコンテンツを設計します。',
    tasks: [
      '事業内容・商品・サービスのヒアリング',
      'ターゲット顧客の明確化',
      '競合アカウント・市場トレンドのリサーチ',
      'ブランドの強み・差別化ポイントの整理',
      '月間コンテンツ企画・投稿テーマの設計',
      '動画冒頭3秒のフック設計',
      '動画構成・台本・撮影リストの作成',
      'シリーズコンテンツの企画',
    ],
  },
  {
    no: '02',
    id: 's02',
    en: 'VIDEO PRODUCTION',
    name: '撮影・クリエイティブ制作',
    desc: '商品やサービスだけでなく、企業のこだわり、技術、人の魅力まで映像で表現。SNSで伝わりやすい映像を、企画の意図に沿って撮影します。',
    tasks: [
      '月1〜2日の訪問撮影',
      '撮影スケジュール・進行管理',
      '構図・照明・音声を考慮した映像撮影',
      '出演者への演出・話し方のサポート',
      '商品・店舗・サービス紹介の撮影',
      '経営者・スタッフへのインタビュー撮影',
      '補足映像・イメージカットの撮影',
      '撮影データの整理・管理',
    ],
  },
  {
    no: '03',
    id: 's03',
    en: 'VIDEO EDITING',
    name: '動画編集',
    desc: 'ただ見栄えの良い動画をつくるのではなく、視聴者の興味を引き、最後まで見てもらうための編集を行います。品質とスピードの両立を目指します。',
    tasks: [
      '月間12〜20本のショート動画制作',
      '視聴維持を意識したカット編集',
      '冒頭3秒の演出・構成調整',
      'テロップ・字幕・モーショングラフィックス',
      'BGM・効果音・音声の調整',
      '色調補正・映像品質の調整',
      'ブランドイメージに合わせたデザイン統一',
      '投稿前の品質チェック・修正対応',
    ],
  },
  {
    no: '04',
    id: 's04',
    en: 'SOCIAL MEDIA MANAGEMENT',
    name: 'SNS運用・投稿管理',
    desc: '継続的な情報発信を通じて、企業の認知と信頼を積み上げます。各SNSの特性を考慮し、お客様が本業に集中できる運用体制を構築します。',
    tasks: [
      'Instagram・TikTok・YouTube Shortsへの対応',
      '各プラットフォームに合わせた投稿設計',
      '投稿文・キャプションの作成',
      '検索キーワード・ハッシュタグの選定',
      '投稿時間・頻度の設計',
      '予約投稿・投稿スケジュールの管理',
      'プロフィール・アカウント導線の改善提案',
      'お問い合わせ・予約につなげるCTAの設計',
    ],
  },
  {
    no: '05',
    id: 's05',
    en: 'ANALYTICS & OPTIMIZATION',
    name: 'データ分析・戦略改善',
    desc: '感覚だけに頼らず、実際のデータから成果と課題を把握します。再生数やフォロワー数だけでなく、認知・信頼・集客への貢献を分析し、次の戦略に反映します。',
    tasks: [
      '事業目標に応じたKPIの設定',
      '再生数・リーチ・フォロワー増減の分析',
      '視聴維持率・離脱ポイントの分析',
      '保存・シェア・エンゲージメントの分析',
      'コンテンツ別の成果比較',
      'プロフィールアクセス・リンククリックの分析',
      '取得可能な問い合わせ・集客データの分析',
      '月次パフォーマンスレポートの作成',
      '翌月のコンテンツ戦略・改善施策の提案',
    ],
  },
  {
    no: '06',
    id: 's06',
    en: 'PAID ADVERTISING',
    name: 'デジタル広告運用',
    desc: '自然投稿だけでは届きにくい潜在顧客に対し、目的に合わせた広告配信を実施します。コンテンツの実績や広告データを活用し、認知拡大・集客・販売機会の創出を支援します。',
    option: true,
    tasks: [
      '広告目的・目標の設定',
      '配信ターゲット・地域の設計',
      '広告予算・配信戦略の提案',
      '広告クリエイティブの選定・制作',
      'Meta広告（Instagram・Facebook）の配信設定',
      'クリエイティブの比較検証',
      '広告パフォーマンスの分析・改善',
      '広告結果のレポーティング',
    ],
    note: '※広告予算・運用費用については、目的に応じて個別にご提案します。',
  },
];

/* ---------- トップのiPhone演出に出す数字（Instagramインサイトの実数） ---------- */
/* delta は「直前の同じ長さの期間と比べた増加率（%）」。Instagramの表示は 1.6千%・1.2千% の概数。
   グラフの棒は、この比率から計算する */
export const insights = [
  { id: 'follows', label: '新規フォロー数', prefix: '約', value: 6800, unit: '人', delta: 1600 },
  { id: 'reach', label: 'リーチ数', prefix: '約', value: 321400, unit: '', delta: 1200 },
  { id: 'followers', label: '累計フォロワー数', prefix: '約', value: 9000, unit: '人' },
];
export const insightsNote = 'お客様1件のInstagram運用の実数値です（Instagramインサイト）。増加率は、直前の同じ長さの期間との比較（概数）。';

/* ---------- 実績の数字（事例1件の実数のみ） ---------- */
/** 事例の数字。代表メッセージ（創業ストーリー）と同じ数字にそろえる */
export const caseResult = {
  from: '約2,500',
  to: '約8,800',
  fromPct: 28.4, // 2,500 ÷ 8,800
  times: '約3.5倍',
  period: '2026年9月21日からの約2ヶ月間',
  periodShort: '2026年9月21日から約2ヶ月',
};

export const stats = [
  { prefix: '約', value: 3.5, unit: '倍', label: 'Instagramのフォロワーが2ヶ月で増加', sub: `${caseResult.from}人から${caseResult.to}人へ` },
  { value: 10000, suffix: '+', unit: '回', label: '投稿した全動画の再生回数', sub: '1本あたり' },
  { prefix: '約', value: 3, unit: '倍', label: 'お客様の売上', sub: 'オンライン指導' },
];
export const statsNote =
  `お客様1件のInstagram運用の実績です。計測期間は${caseResult.period}。売上はお客様への聞き取りによります。`;

/** トップのiPhone画面で流す、制作動画の例（音なし・9:16・14.4秒）。
    短い動画4本を1本につないである。動画から動画へめくる動きは、動画そのものに入っている。
    poster は1コマ目。
    loop と anim は、動画の自動再生が止められる端末（iPhoneの低電力モードなど）で使う代わりの表示。
    loop は繰り返し用の動画（すべての変わり目にめくる動き入り）で、Safari では画像として置くと自動で再生される。
    それが使えないブラウザでは anim（動く画像）を使う。
    clips は入っている本数、clipSeconds は1本の長さ、pauseEvery は何本ごとに止めて
    分析結果・締めの画面をはさむか（左の「01 / 04」の表示にも使う） */
export const heroReel = {
  src: '/media/reels/hero-reel.mp4',
  poster: '/media/reels/hero-reel.webp',
  loop: '/media/reels/hero-reel-loop.mp4',
  anim: '/media/reels/hero-reel-anim.webp',
  clips: 4,
  clipSeconds: 3.6,
  pauseEvery: 2,
};

/** 事例のお客様のアカウントで、実際に投稿したリール動画（9:16） */
export const caseReels = [
  {
    src: '/media/reels/case-reel-01.mp4',
    poster: '/media/reels/case-reel-01.webp',
    title: '解説シリーズのリール',
    meta: 'お客様のInstagram',
  },
  {
    src: '/media/reels/case-reel-02.mp4',
    poster: '/media/reels/case-reel-02.webp',
    title: '実演シリーズのリール',
    meta: 'お客様のInstagram',
  },
];

/** そのほかに制作した動画（9:16） */
export const otherReels = [
  {
    src: '/media/reels/kirinuki.mp4',
    poster: '/media/reels/kirinuki.webp',
    title: '切り抜き動画',
    meta: 'フィットネス／日本語',
  },
  {
    src: '/media/reels/health-explainer.mp4',
    poster: '/media/reels/health-explainer.webp',
    title: '解説リール',
    meta: '健康情報／日本語',
  },
  {
    src: '/media/reels/personal-gym-pt.mp4',
    poster: '/media/reels/personal-gym-pt.webp',
    title: 'パーソナルジムのリール',
    meta: 'フィットネス／ポルトガル語',
  },
];

/* ---------- プラン ---------- */
export const plans = [
  {
    id: 'light',
    name: 'LIGHT',
    position: 'コンテンツ制作',
    target: 'まずは質の高い動画がほしい',
    reels: '月12本',
    shoot: '月1日',
    includes: { plan: true, edit: true, post: false, analyze: false, setup: false },
  },
  {
    id: 'standard',
    name: 'STANDARD',
    position: 'コンテンツ強化',
    target: '本数を増やして、投稿まで任せたい',
    reels: '月20本',
    shoot: '月2日',
    includes: { plan: true, edit: true, post: true, analyze: false, setup: false },
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    recommended: true,
    position: 'マーケティング伴走',
    target: 'SNSから売上や問い合わせをつくりたい',
    reels: '月20本',
    shoot: '月2日',
    includes: { plan: true, edit: true, post: true, analyze: true, setup: true },
  },
];
export const planRows = [
  { key: 'plan', label: '01 戦略設計・コンテンツ企画' },
  { key: 'edit', label: '03 動画編集' },
  { key: 'post', label: '04 SNS運用・投稿管理' },
  { key: 'analyze', label: '05 データ分析・戦略改善' },
  { key: 'setup', label: '初期構築（アカウント設計）' },
];

/* ---------- よくある質問 ---------- */
/* top: true の6問はトップページにも載せる。専用ページは faqGroups の順に全18問 */
export const faqGroups = [
  { id: 'first', name: 'はじめての方へ' },
  { id: 'contract', name: 'ご契約・料金について' },
  { id: 'production', name: '撮影・コンテンツ制作について' },
  { id: 'marketing', name: 'SNS運用・マーケティングについて' },
];
export const faqs = [
  {
    group: 'first',
    top: true,
    q: '料金はいくらですか？',
    a: 'お客様の事業内容・目標・必要な支援範囲に応じて、個別にプランを設計しています。月額固定型や成果報酬型など、事業に合わせた契約形態をご提案します。具体的な料金は無料SNS診断の際にお伝えします。',
  },
  {
    group: 'first',
    top: true,
    q: '無料SNS診断では何をしてもらえますか？',
    a: '現在のSNS運用状況や事業課題を確認し、改善点や今後の発信方針をご提案します。診断後、必ず契約していただく必要はありません。',
  },
  {
    group: 'first',
    top: true,
    q: 'SNSをまだ始めていなくても依頼できますか？',
    a: 'はい。アカウントの立ち上げから、発信方針の設計、コンテンツ制作までサポートします。',
  },
  {
    group: 'first',
    top: true,
    q: '撮影やカメラの前で話すことが苦手でも大丈夫ですか？',
    a: 'はい。台本の準備から撮影時の話し方までサポートします。顔出しを必要としないコンテンツもご相談いただけます。',
  },
  {
    group: 'first',
    top: true,
    q: 'どのくらいで成果が出ますか？',
    a: '業種や現在の運用状況によって異なります。再生数やフォロワー数だけでなく、認知・信頼・集客など、お客様の事業目標に合わせた成果を追求します。',
  },
  {
    group: 'first',
    top: true,
    q: '返信や納品にはどのくらいかかりますか？',
    a: 'お問い合わせへの返信は2営業日以内を徹底しています。動画の初稿についても、必要な素材がそろってから原則2営業日以内に対応します。',
  },
  {
    group: 'contract',
    q: '成果報酬型での契約は可能ですか？',
    a: 'はい。事業内容や目標、成果の測定方法などを確認した上で、成果報酬型の契約もご提案しています。すべての事業に適用できるわけではないため、無料SNS診断の際にご相談ください。',
  },
  {
    group: 'contract',
    q: '最低契約期間はありますか？',
    a: '支援内容や契約形態によって異なります。お客様の目標に合わせた契約期間をご提案し、ご契約前に詳しくご説明します。',
  },
  {
    group: 'contract',
    q: '初期費用はかかりますか？',
    a: 'ご契約内容や初期準備の範囲によって異なります。必要な費用は事前にご説明します。',
  },
  {
    group: 'contract',
    q: '契約後にプランを変更できますか？',
    a: '事業の状況や目標の変化に応じて、支援内容の見直しをご相談いただけます。',
  },
  {
    group: 'production',
    q: '投稿前に内容を確認できますか？',
    a: 'はい。制作したコンテンツをご確認いただいた上で、納品・投稿へと進みます。',
  },
  {
    group: 'production',
    q: '動画の修正は可能ですか？',
    a: 'はい。お客様のご意見を反映しながら、コンテンツを仕上げます。修正対応の範囲については、ご契約前にご説明します。',
  },
  {
    group: 'production',
    q: '浜松市外でも撮影を依頼できますか？',
    a: '撮影場所やスケジュールに応じて対応可否をご案内します。遠方での撮影についても、まずはご相談ください。',
  },
  {
    group: 'production',
    q: '制作した動画を自社サイトや広告でも使用できますか？',
    a: '二次利用もご相談いただけます。使用目的や素材の権利関係に応じて、利用条件をご案内します。',
  },
  {
    group: 'marketing',
    q: 'どのSNSに対応していますか？',
    a: 'Instagram、TikTok、YouTubeなどを中心に、お客様の事業やターゲットに適したプラットフォームをご提案します。',
  },
  {
    group: 'marketing',
    q: 'すでに運用しているアカウントでも依頼できますか？',
    a: 'はい。既存のコンテンツや運用データを確認し、現在の強みを活かしながら改善方針をご提案します。',
  },
  {
    group: 'marketing',
    q: 'フォロワー数や売上の保証はありますか？',
    a: '特定のフォロワー数や売上を保証するものではありません。データに基づいた検証と改善を重ね、お客様の事業目標に向けて取り組みます。',
  },
  {
    group: 'marketing',
    q: '広告運用も依頼できますか？',
    a: 'はい。通常のSNS運用に加え、デジタル広告の活用もご相談いただけます。広告予算や運用費用については、目的に応じて個別にご提案します。',
  },
];

/* ---------- 個別設計の方針（ご支援プラン・よくある質問の締めに使う） ---------- */
export const policy = '決められたプランにお客様を合わせるのではなく、お客様の事業に合わせてプランを設計します。';
export const closingPlan = {
  eyebrow: 'FREE SNS CONSULTATION',
  title: ['あなたの事業に、', '最適なマーケティングを。'],
  lead: [policy, 'まずは、現在の課題や目標をお聞かせください。'],
  button: '無料SNS診断を申し込む',
  note: '相談・診断無料｜2営業日以内に返信',
};

/* ---------- 契約形態 ---------- */
export const contracts = [
  {
    en: 'MONTHLY',
    name: '月額固定型',
    text: '毎月の支援内容を決めて、継続して取り組む形です。',
  },
  {
    en: 'PERFORMANCE-BASED',
    name: '成果報酬型',
    text: '事業内容や目標、成果の測定方法を確認した上でご提案します。すべての事業に適用できるわけではないため、無料SNS診断の際にご相談ください。',
  },
];

/* ---------- 文字列の整形 ---------- */
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 【…】の未確定箇所に印を付ける（本文用） */
export const fmt = (s) => esc(s).replace(/【[^】]*】/g, (m) => `<span class="todo">${m}</span>`);

/** 見出し用：句点「。」をアクセント色にし、【…】にも印を付ける。\n は改行 */
export const hl = (s) =>
  fmt(s)
    .replace(/。/g, '<span class="dot">。</span>')
    .replace(/\n/g, '<br>');
