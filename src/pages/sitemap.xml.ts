import type { APIRoute } from 'astro';
import { SITE, CATEGORIES, PAGE_UPDATED } from '../data/site';
import { BRANDS, brandModified, BRAND_PAGE_REVISED } from '../data/brands';
import { getPosts, getWiki, postUrl, wikiUrl } from '../lib/content';

// 只收录可索引页面；lastmod 取内容的真实更新日期（不随构建时间变化）
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const wiki = await getWiki();
  const latest = (ds: string[]) => ds.sort().at(-1) ?? SITE.lastUpdated;
  const postsIn = (c: string) => posts.filter((p) => p.data.category === c).map((p) => p.data.updatedAt);
  const months = [...new Set(posts.map((p) => p.data.publishedAt.slice(0, 7)))];

  const urls: [string, string][] = [
    ['/', SITE.lastUpdated],
    ['/brands/', latest(BRANDS.map(brandModified))],
    ...BRANDS.map((b): [string, string] => [`/brands/${b.slug}/`, brandModified(b)]),
    ...CATEGORIES.map((c): [string, string] => [`/${c.slug}/`, latest([BRAND_PAGE_REVISED, ...postsIn(c.slug)])]),
    ...posts.map((p): [string, string] => [postUrl(p), p.data.updatedAt]),
    ['/wiki/', latest(wiki.map((w) => w.data.updatedAt))],
    ...wiki.map((w): [string, string] => [wikiUrl(w), w.data.updatedAt]),
    ['/faq/', PAGE_UPDATED['/faq/']],
    ...months.map((m): [string, string] => [`/archive/${m.replace('-', '/')}/`, latest(posts.filter((p) => p.data.publishedAt.startsWith(m)).map((p) => p.data.updatedAt))]),
    ...Object.entries(PAGE_UPDATED).filter(([u]) => u !== '/faq/') as [string, string][],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url><loc>${SITE.url}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
