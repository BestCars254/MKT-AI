import { defineConfig } from 'astro/config';

// 公開URL（独自ドメイン）。ページの正式なURL・サイトマップ・SNSで共有したときの表示に使う
const site = 'https://markato-ai.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
