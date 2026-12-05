import { defineCollection, z } from 'astro:content';

const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lang: z.enum(['fa', 'en']),
    date: z.coerce.date(),
    fresh: z.boolean().default(false),
    whatItMeans: z.string(),
    sourceLabel: z.string(),
    sourceUrl: z.string().url(),
    postUrl: z.string().url().optional(),
  }),
});

const tools = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    lang: z.enum(['fa', 'en']),
    categories: z.array(z.enum(['video', 'agent', 'code', 'model', 'voice', 'business'])),
    categoryLabel: z.string(),
    priceLabel: z.string(),
    description: z.string(),
    label: z.enum(['official', 'tested', 'coverage']),
    officialUrl: z.string().url(),
    postUrl: z.string().url().optional(),
    visual: z.string(),
    order: z.number().default(99),
  }),
});

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lang: z.enum(['fa', 'en']),
    category: z.enum(['tool', 'agent', 'business']),
    summary: z.string(),
    postUrl: z.string().url(),
    telegramUrl: z.string().url(),
  }),
});

const learn = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lang: z.enum(['fa', 'en']),
    level: z.string(),
    outcome: z.string(),
    order: z.number().default(99),
    steps: z.array(z.object({ label: z.string(), url: z.string() })),
  }),
});

export const collections = { news, tools, articles, learn };
