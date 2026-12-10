import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const dateStr = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'guides', 'ranking', 'reviews', 'stable', 'nodes', 'speedtest', 'network',
      'pricing', 'research', 'ip', 'clients', 'value', 'risk', 'news', 'cheap', 'best', 'comparison',
    ]),
    publishedAt: dateStr,
    updatedAt: dateStr,
    brands: z.array(z.string()).default([]),
    summary: z.string(),
    draft: z.boolean().default(false),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    order: z.number(),
    publishedAt: dateStr,
    updatedAt: dateStr,
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, wiki };
