import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../data/site';

export type Post = CollectionEntry<'posts'>;
export type Wiki = CollectionEntry<'wiki'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', (p) => !p.data.draft);
  return all.sort((a, b) =>
    b.data.publishedAt.localeCompare(a.data.publishedAt) || a.data.title.localeCompare(b.data.title, 'zh-CN'),
  );
}

export async function getWiki(): Promise<Wiki[]> {
  const all = await getCollection('wiki');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const postUrl = (p: Post) => `/${p.data.category}/${p.id}/`;
export const wikiUrl = (w: Wiki) => `/wiki/${w.id}/`;
export const abs = (path: string) => `${SITE.url}${path}`;
export const iso = (d: string) => `${d}T00:00:00+08:00`;
export const cnDate = (d: string) => {
  const [y, m, day] = d.split('-');
  return `${y}年${Number(m)}月${Number(day)}日`;
};
