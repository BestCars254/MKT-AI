import { defineConfig } from 'astro/config';

// 公開URL。Netlify ではビルド時に URL が自動で入ります。
// 独自ドメインが決まったら、下の予備値を書き換えてください。
const site = process.env.URL || 'https://mkt-ai.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
