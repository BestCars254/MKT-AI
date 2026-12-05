# MKT & AI ウェブサイト

MKT & AI（運営：株式会社マルカト）のコーポレートサイトです。[Astro](https://astro.build/) で作った静的サイトで、ビルドするとHTML・CSSだけの軽いサイトになります。

## 動かし方

```bash
npm install      # 初回だけ
npm run dev      # 手元で確認（http://localhost:4321）
npm run build    # 公開用のファイルを dist/ に出力
npm run preview  # dist/ の内容を確認
```

Node.js は 22 以上が必要です。

## ページ構成

| ページ | URL | ファイル |
| --- | --- | --- |
| トップ | `/` | `src/pages/index.astro` |
| サービス | `/services/` | `src/pages/services/index.astro` |
| 事例一覧 | `/works/` | `src/pages/works/index.astro` |
| 事例詳細 | `/works/pro-bodybuilder/` | `src/pages/works/pro-bodybuilder.astro` |
| プラン | `/plans/` | `src/pages/plans/index.astro` |
| 会社概要 | `/company/` | `src/pages/company/index.astro` |
| よくある質問 | `/faq/` | `src/pages/faq/index.astro` |
| 無料SNS診断 | `/diagnosis/` | `src/pages/diagnosis/index.astro` |
| お問い合わせ | `/contact/` | `src/pages/contact/index.astro` |
| プライバシーポリシー | `/privacy/` | `src/pages/privacy/index.astro` |

## 未確定の情報を入れる

未確定の情報と素材は、すべて **`src/data/site.js`** の1ファイルにまとめてあります。

- **`pending`** … 電話番号、メールアドレス、診断結果の伝え方、選手のお名前など。`null` を値に置き換えると、全ページの【…】が実際の文字に変わります。
- **`media`** … 写真と動画。ファイルを `public/media/` に置き、`'/media/ファイル名.jpg'` の形でパスを入れると、「素材待ち」の仮枠が実物に差し替わります。番号（No.1〜10）は写真リクエストの番号と同じです。
- サービス、プラン、よくある質問の原稿も同じファイルにあります。

サイト上で色の付いた【…】と、斜線の入った「素材待ち」の枠が、まだ埋まっていない箇所です。

## ロゴと色

ロゴ・ファビコン・配色は「MKT & AI Corrected Brand Pack」に合わせています。

- ロゴ：`public/media/logo.svg`（暗い背景用。`01_Horizontal/SVG/bright_white_transparent.svg` の余白だけを詰めたもの）。明るい背景用は `public/media/logo-on-light.svg`
- ファビコン：`public/favicon.ico`、`public/favicon.svg`、`public/apple-touch-icon.png`
- 色：`src/styles/global.css` の先頭にある変数（`--navy` `--indigo` `--violet` など、`palette.csv` と同じ値）を変えると、サイト全体に反映されます

## 公開（Netlify）

リポジトリを Netlify につなぐと、`netlify.toml` の設定でそのまま公開できます（ビルドコマンド `npm run build`、公開フォルダ `dist`）。

フォーム（無料SNS診断・お問い合わせ）は Netlify Forms で受け取る作りです。Netlify の管理画面でフォームの検出（Form detection）を有効にし、通知先のメールアドレスを設定してください。Netlify 以外で公開する場合は、フォームの送信先を別に用意する必要があります。

## 公開前のチェックリスト

- [ ] `src/data/site.js` の `pending` をすべて埋める（【…】が残っていないか確認）
- [ ] 写真・動画を入れる（最低限：No.1〜6）
- [ ] 代表メッセージとプライバシーポリシーを、ご本人・会社として確認する
- [ ] 選手のお名前の表記とコメントを入れる（掲載許可は取得済み）
- [ ] 事例ページ（2,496人→8,000人以上）と創業ストーリー（約2,400人→約8,800人）の数字をそろえる
- [ ] フォームのテスト送信をして、通知が届くか確認する
- [ ] 独自ドメインを設定する（`astro.config.mjs` の予備URLも書き換える）
- [ ] `src/data/site.js` の `DRAFT` を `false` にする（検索エンジンへの登録が始まります）
