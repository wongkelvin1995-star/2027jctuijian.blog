import { SITE } from '../data/site';
import { iso } from './content';

const U = SITE.url;
export const PERSON_ID = `${U}/author/kelvin/#person`;
export const ORG_ID = `${U}/#organization`;
export const WEBSITE_ID = `${U}/#website`;

export function personNode(full = false) {
  const base: Record<string, unknown> = {
    '@type': 'Person', '@id': PERSON_ID, name: SITE.author.name, alternateName: SITE.author.alternateName, url: `${U}/author/kelvin/`,
  };
  if (!full) return base;
  if (SITE.author.avatar) base.image = U + SITE.author.avatar;
  return {
    ...base,
    description: SITE.author.bioShort,
    knowsAbout: SITE.author.knowsAbout,
  };
}

// 发布主体：网站自身（不虚构公司主体；无 logo 图片文件时不输出 logo）
export const orgNode = () => ({ '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: `${U}/` });
export const websiteNode = () => ({
  '@type': 'WebSite', '@id': WEBSITE_ID, url: `${U}/`, name: SITE.name, inLanguage: 'zh-CN',
  publisher: { '@id': ORG_ID },
});

export function articleGraph(o: { path: string; headline: string; description: string; published: string; modified: string; image?: string }) {
  const url = U + o.path;
  const article: Record<string, unknown> = {
    '@type': 'Article', '@id': `${url}#article`, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: o.headline, description: o.description, inLanguage: 'zh-CN',
    datePublished: iso(o.published), dateModified: iso(o.modified),
    author: { '@id': PERSON_ID }, editor: { '@id': PERSON_ID }, publisher: { '@id': ORG_ID },
  };
  if (o.image) article.image = [U + o.image];
  return { '@context': 'https://schema.org', '@graph': [article, personNode(), orgNode()] };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function itemList(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: U + it.url })),
  };
}
