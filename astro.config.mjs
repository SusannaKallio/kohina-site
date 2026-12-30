// @ts-check
import { readdirSync, existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { routes } from './src/i18n/ui.ts';

const SITE = 'https://kohina.eu';
const storiesDir = './src/content/stories';
const hasStories = (/** @type {string} */ lang) => existsSync(storiesDir) && readdirSync(storiesDir).some((f) => f.startsWith(`${lang}-`));

/** Both language addresses of a page. The slugs differ, so the sitemap cannot pair them by itself. */
function pair(/** @type {string} */ path) {
  const work = path.match(/^(?:\/tyo|\/en\/work)\/([^/]+)\/$/);
  if (work) return { fi: `${routes.work.fi}${work[1]}/`, en: `${routes.work.en}${work[1]}/` };
  return Object.values(routes).find((r) => r.fi === path || r.en === path);
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['fi', 'en'],
    defaultLocale: 'fi',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // An empty stories listing is noindex (see Stories.astro), so it stays out of the sitemap too.
      filter: (page) => !((page === SITE + routes.stories.fi && !hasStories('fi')) || (page === SITE + routes.stories.en && !hasStories('en'))),
      serialize(item) {
        const p = pair(new URL(item.url).pathname);
        if (p) item.links = [{ lang: 'fi', url: SITE + p.fi }, { lang: 'en', url: SITE + p.en }, { lang: 'x-default', url: SITE + p.fi }];
        return item;
      },
    }),
  ],
});
