/* ==========================================================================
   MKT & AI サイトの原稿と設定
   --------------------------------------------------------------------------
   ・未確定の情報は `pending` に null で置いてあります。値を入れると全ページに反映されます。
   ・写真と動画は `media` にパスを入れると、仮の枠が実物に差し替わります。
     ファイルは public/media/ に置き、"/media/xxx.jpg" の形で指定します。
   ========================================================================== */

/** 公開前は true。検索エンジンに登録されない設定（noindex）になります。公開時に false へ。 */
export const DRAFT = true;

/* ---------- 連絡先と未確定の情報（null のものは【…】で表示されます） ---------- */
export const pending = {
  phone: '070-4105-6918',
  phoneHours: '毎日 8:00〜20:00',
  email: 'markato.ai2@gmail.com',
  instagram: null,      // 例: 'mkt_and_ai'（@なし）。アカウントができたら入れる。null の間はフッターに出しません
  postalCode: '431-3125',
  founded: '2025年3月',
  leadTime: '約2週間',  // 申し込みから最初の投稿まで
  replyDays: '2日以内', // 無料SNS診断の結果を返すまで
  resultMethod: null,   // 例: 'メールでお送りします。'
  supportStart: '9月21日', // 事例の支援開始（2026年◯月◯日 の 月日）
  athleteName: '深井フェリペ', // 支援先の選手（掲載許可あり）
  athleteComment: null, // ご本人からもらった言葉（作文しない）
  privacyDate: null,    // プライバシーポリシーの制定日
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
  athleteName: '選手のお名前',
  athleteComment: 'ご本人に一言もらって載せる',
  privacyDate: '制定日',
};

/** 値があれば値を、なければ【ラベル】を返す */
export const v = (key) => pending[key] ?? `【${labels[key]}】`;
export const has = (key) => pending[key] != null;

/* ---------- 写真・動画（届いたらパスを入れる） ---------- */
export const media = {
  logo: '/media/logo.svg', // ロゴ（暗い背景用）。明るい背景用は /media/logo-on-light.svg
  heroVideo: null,       // No.1 トップのヒーロー動画 16:9   例: '/media/hero.mp4'
  heroPoster: null,      // No.2 ヒーロー動画の静止画 16:9
  heroReel: '/media/reels/hero-loop.mp4', // ヒーローのスマホ枠の中で流す短い動画（音なし・8秒）
  ceoPortrait: '/media/ceo.webp',              // No.3 代表写真 4:5
  caseCard: '/media/works/felipe-card.webp',   // No.4 事例カード 4:3
  caseMain: '/media/works/felipe-main.webp',   // No.5 事例詳細メイン 16:9
  pageHero: {            // No.8 下層ページのヒーロー画像 16:9
    services: null,
    works: '/media/works/hero-works.webp',
    plans: null,
    company: null,
    faq: null,
  },
  companySub: [null, null, null], // No.9 会社概要の補助写真 3:2
};

/* ---------- ブランド ---------- */
export const brand = {
  name: 'MKT & AI',
  tagline: 'プロの制作と、AIのスピードで。SNSを、伸ばす。',
  operator: '株式会社マルカト',
  operatorEn: 'MARKATO Co., Ltd.',
  address: '静岡県浜松市中央区半田山6丁目3-21-3',
  ceo: 'イワザキ デ ソウザ レオナルド',
  ceoSign: 'イワサキ レオナルド', // 代表メッセージの署名
  invoiceNo: 'T7080401027784',
  description:
    '企画から投稿まで、ひとつのチームで。AIの力で、速く進めます。アスリートから地域のお店まで、SNSで選ばれるための動画をつくります。',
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
  { label: 'プラン', href: '/plans/' },
  { label: '会社概要', href: '/company/' },
  { label: 'よくある質問', href: '/faq/' },
];

/* ---------- サービス ---------- */
export const services = [
  {
    no: '01',
    id: 's01',
    name: '企画・台本',
    desc: '誰に、何を、どう見せるか。投稿の企画と台本をつくります。',
    tasks: ['目的とターゲットの整理', '月ごとの企画一覧', '1本ごとの台本と撮影リスト'],
  },
  {
    no: '02',
    id: 's02',
    name: '撮影',
    desc: '現場に伺い、お店や選手の空気ごと撮影します。',
    tasks: ['月1〜2日の訪問撮影', '出演者への声かけ・演出', '撮影データの管理'],
  },
  {
    no: '03',
    id: 's03',
    name: '編集',
    desc: '撮影した素材を速く仕上げ、毎月12〜20本を安定してお届けします。',
    tasks: ['カット・字幕・音の調整', '投稿前の仕上がり確認'],
  },
  {
    no: '04',
    id: 's04',
    name: '投稿・運用代行',
    desc: '投稿文、ハッシュタグ、投稿の時間まで任せられます。',
    tasks: ['投稿文の作成', 'ハッシュタグ選定', '予約投稿', '投稿スケジュールの管理'],
  },
  {
    no: '05',
    id: 's05',
    name: '分析・改善',
    desc: '毎月の数字を振り返り、次の企画に反映します。',
    tasks: ['再生数・保存数・フォロワー・問い合わせ数の月次レポート', '改善案の提案'],
  },
  {
    no: '06',
    id: 's06',
    name: '広告運用',
    desc: '伸びた動画に広告をかけ、届く範囲を広げます。',
    option: true,
    tasks: ['広告に使う動画の選定', '配信設定', '結果のレポート'],
  },
];

/* ---------- 実績の数字（事例1件の実数のみ） ---------- */
export const stats = [
  { value: 8000, suffix: '+', unit: '人', label: 'Instagramフォロワー', sub: '2,496人から' },
  { value: 10000, suffix: '+', unit: '回', label: '投稿した全動画の再生回数', sub: '1本あたり' },
  { prefix: '約', value: 3, unit: '倍', label: '選手本人のオンライン指導の売上' },
];
export const statsNote =
  'IFBB PRO ボディビル選手のInstagram運用実績。計測期間 2026年9月21日〜11月21日。売上は選手本人への聞き取りによる。';

/* ---------- 事例：深井フェリペ選手 ---------- */
export const athlete = {
  name: '深井フェリペ',
  nameEn: 'Felipe Fukai',
  title: 'IFBB PRO ボディビル選手（クラシックフィジーク）',
  record: '2026年 IFBB PRO カード獲得／TAIWAN PRO 5位',
};

/** No.6 実際に投稿したリール動画（9:16） */
export const caseReels = [
  {
    src: '/media/reels/felipe-pro-decision-01.mp4',
    poster: '/media/reels/felipe-pro-decision-01.webp',
    title: 'PRO DECISION EP.01｜レップ数の正体',
    meta: '深井フェリペ選手／Instagram リール',
  },
  {
    src: '/media/reels/felipe-pro-practice-28.mp4',
    poster: '/media/reels/felipe-pro-practice-28.webp',
    title: 'PRO PRACTICE EP.28｜スカルクラッシャー',
    meta: '深井フェリペ選手／Instagram リール',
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

/** 深井フェリペ選手の案件で制作したもの（動画以外） */
const w = (file, alt) => ({ src: `/media/works/${file}.webp`, alt });
export const deliverables = [
  {
    name: 'リール動画の表紙',
    text: 'シリーズごとに表紙の型をつくり、プロフィールを開いたときに内容がひと目でわかるようにしました。',
    ratio: '9/16',
    cols: 4,
    items: [
      w('cover-practice-01', 'PRO PRACTICE 01 プレートロードインクラインプレスの表紙'),
      w('cover-practice-08', 'PRO PRACTICE 08 サイドレイズの表紙'),
      w('cover-practice-27', 'PRO PRACTICE 27 ハックスクワットの表紙'),
      w('cover-decision-01', 'PRO DECISION 01 筋肥大に最適なレップ数とは？の表紙'),
    ],
  },
  {
    name: 'YouTubeのサムネイル・チャンネルバナー',
    text: '動画ごとのサムネイルと、チャンネルのバナーを制作しました。',
    ratio: '16/9',
    cols: 2,
    items: [
      w('yt-upperday', 'YouTubeサムネイル：UPPER DAY'),
      w('yt-morning', 'YouTubeサムネイル：モーニングルーティン'),
      w('yt-lp-video', 'YouTubeサムネイル：UNIÃO 紹介動画'),
      w('yt-banner', 'YouTubeのチャンネルバナー'),
    ],
  },
  {
    name: '広告クリエイティブ',
    text: 'Instagramのフィード広告とカルーセル広告を制作しました。',
    ratio: '4/5',
    cols: 4,
    items: [
      w('ad-feed', 'Instagramフィード広告'),
      w('ad-carousel-1', 'カルーセル広告 1枚目'),
      w('ad-carousel-2', 'カルーセル広告 2枚目'),
      w('ad-offer', '事前登録の告知クリエイティブ'),
    ],
  },
  {
    name: 'ランディングページ・講座のカバー',
    text: '選手が2026年11月に開いたオンラインコミュニティ「UNIÃO」のランディングページと、講座のカバーを制作しました。',
    ratio: '16/9',
    cols: 2,
    lead: true,
    items: [
      w('lp-uniao', 'オンラインコミュニティ UNIÃO のランディングページ'),
      w('course-cover', '講座のカバー：種目徹底解説'),
      w('lesson-cover', 'レッスンのカバー：ベントオーバーロウ'),
    ],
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
  { key: 'plan', label: '01 企画・台本' },
  { key: 'edit', label: '03 編集' },
  { key: 'post', label: '04 投稿・運用代行' },
  { key: 'analyze', label: '05 分析・改善と戦略づくり' },
  { key: 'setup', label: '初期構築（アカウント設計）' },
];

/* ---------- よくある質問 ---------- */
export const faqs = [
  {
    q: '料金はいくらですか？',
    a: '無料SNS診断で目的と現状を伺ったうえで、プランごとにお見積りをお出しします。',
    top: true,
  },
  {
    q: 'カメラの前に立つのが苦手です。',
    a: '顔を出さない企画（手元、お店の様子、料理や商品）もつくれます。出演する場合も、撮影中の声かけや演出は私たちが行います。',
    top: true,
  },
  {
    q: 'どのくらいで結果が出ますか？',
    a: '業種やいまのアカウントの状態で変わるため、お約束はできません。毎月の数字を一緒に見て、伸びた企画を繰り返していきます。',
  },
  {
    q: '契約期間に縛りはありますか？',
    a: '最低契約期間は3ヶ月です。その後の継続に、期間の縛りはありません。',
  },
  {
    q: '浜松以外でも依頼できますか？',
    a: 'はい。全国に対応しています。撮影は現地に伺います。',
  },
  {
    q: '投稿前に内容を確認できますか？',
    a: 'はい。編集した動画と投稿文は、投稿前に確認していただきます。',
    top: true,
  },
  {
    q: 'アカウントがまだありません。',
    a: 'アカウントの開設とプロフィールの設計からお手伝いできます。',
  },
  {
    q: 'Instagram以外にも対応していますか？',
    a: 'はい。Instagramのほか、TikTokとYouTubeショートにも対応しています。',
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
