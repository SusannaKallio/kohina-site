// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kohina.eu',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['fi', 'en'],
    defaultLocale: 'fi',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fi', locales: { fi: 'fi-FI', en: 'en' } },
    }),
  ],
});
