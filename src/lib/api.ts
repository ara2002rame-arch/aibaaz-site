import { getCollection } from 'astro:content';

export const API_VERSION = '1.0.0';
export const SITE = 'https://aibaaz.ir';

const iso = (d: Date) => d.toISOString().slice(0, 10);

export async function toolsPayload() {
  const items = (await getCollection('tools'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((t) => ({
      slug: t.slug,
      lang: t.data.lang,
      name: t.data.name,
      categories: t.data.categories,
      categoryLabel: t.data.categoryLabel,
      priceLabel: t.data.priceLabel,
      description: t.data.description,
      label: t.data.label,
      officialUrl: t.data.officialUrl,
      postUrl: t.data.postUrl ?? null,
      page: `${SITE}${t.data.lang === 'en' ? '/en' : ''}/tools/`,
    }));
  return { version: API_VERSION, updated: iso(new Date()), count: items.length, items };
}

export async function newsPayload() {
  const items = (await getCollection('news'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((n) => ({
      slug: n.slug,
      lang: n.data.lang,
      title: n.data.title,
      date: iso(n.data.date),
      fresh: n.data.fresh,
      whatItMeans: n.data.whatItMeans,
      sourceLabel: n.data.sourceLabel,
      sourceUrl: n.data.sourceUrl,
      postUrl: n.data.postUrl ?? null,
      page: `${SITE}${n.data.lang === 'en' ? '/en' : ''}/news/`,
    }));
  return { version: API_VERSION, updated: iso(new Date()), count: items.length, items };
}

export async function articlesPayload() {
  const items = (await getCollection('articles')).map((a) => ({
    slug: a.slug,
    lang: a.data.lang,
    title: a.data.title,
    category: a.data.category,
    summary: a.data.summary,
    postUrl: a.data.postUrl,
    telegramUrl: a.data.telegramUrl,
    page: `${SITE}${a.data.lang === 'en' ? '/en' : ''}/articles/`,
  }));
  return { version: API_VERSION, updated: iso(new Date()), count: items.length, items };
}

export async function learnPayload() {
  const items = (await getCollection('learn'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((l) => ({
      slug: l.slug,
      lang: l.data.lang,
      title: l.data.title,
      level: l.data.level,
      outcome: l.data.outcome,
      order: l.data.order,
      steps: l.data.steps,
      page: `${SITE}${l.data.lang === 'en' ? '/en' : ''}/learn/`,
    }));
  return { version: API_VERSION, updated: iso(new Date()), count: items.length, items };
}

export function jsonResponse(payload: unknown) {
  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
