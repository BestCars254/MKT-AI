/* サイトマップ（Search Console に登録するページの一覧）。
   src/pages の中のページから自動でつくる。404 とこのファイル自身は入れない */
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
  .filter((p) => p !== '404')
  .map((p) => (p ? `/${p}/` : '/'))
  .sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b));

export function GET({ site }) {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
