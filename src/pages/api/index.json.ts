import { API_VERSION, SITE, jsonResponse } from '../../lib/api';

export function GET() {
  return jsonResponse({
    name: 'AIbaaz Content API',
    version: API_VERSION,
    updated: new Date().toISOString().slice(0, 10),
    access: 'free, no key required',
    docs: `${SITE}/api/`,
    endpoints: [
      { path: '/api/tools.json', url: `${SITE}/api/tools.json`, description: 'AI tools covered by AIbaaz (FA + EN)' },
      { path: '/api/news.json', url: `${SITE}/api/news.json`, description: 'Dated AI news entries with sources (FA + EN)' },
      { path: '/api/articles.json', url: `${SITE}/api/articles.json`, description: 'Guides and articles (FA + EN)' },
      { path: '/api/learn.json', url: `${SITE}/api/learn.json`, description: 'Learning paths with ordered steps (FA + EN)' },
    ],
    note: 'Static JSON generated at build time from AIbaaz content collections. Attribution: link back to aibaaz.ir.',
  });
}
