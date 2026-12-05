import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aibaaz.ir',
  integrations: [
    react(),
    sitemap({ i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en-US' } } }),
  ],
  redirects: {
    '/guides/': '/articles/',
    '/agents-map/': '/agents/',
    '/en/guides/': '/en/articles/',
    '/en/agents-map/': '/en/agents/',
  },
  build: { format: 'directory' },
});
