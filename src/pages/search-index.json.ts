import type { APIRoute } from 'astro';
import { BRANDS } from '../data/brands';
import { CATEGORIES } from '../data/site';
import { getPosts, getWiki, postUrl, wikiUrl } from '../lib/content';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const wiki = await getWiki();
  const items = [
    ...BRANDS.map((b) => ({ t: `${b.name}资料档案`, u: `/brands/${b.slug}/`, d: `${b.en} ${b.positioning} ${b.lineType}`, k: '品牌' })),
    ...posts.map((p) => ({ t: p.data.title, u: postUrl(p), d: p.data.summary, k: '文章' })),
    ...wiki.map((w) => ({ t: w.data.title, u: wikiUrl(w), d: w.data.description, k: '百科' })),
    ...CATEGORIES.map((c) => ({ t: c.h1, u: `/${c.slug}/`, d: c.description, k: '栏目' })),
    { t: '机场常见问题', u: '/faq/', d: '58 个问题与解答', k: '栏目' },
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
