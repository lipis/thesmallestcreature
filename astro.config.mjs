import { defineConfig } from 'astro/config';

const { SITE, BASE = '' } = process.env;

export default defineConfig({
  site: SITE || 'https://www.thesmallestcreature.com',
  base: BASE || '/',
  trailingSlash: 'always',
  // The same list as in src/text/index.ts.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'el', 'ru', 'ja', 'es', 'it', 'pt'],
  },
  // Addresses of the old site that moved. The others stayed the same.
  redirects: {
    '/promophotos': `${BASE}/epk/`,
    '/album/1729132/magic-beans': `${BASE}/magic-beans/`,
    '/album/433901/million': `${BASE}/million/`,
  },
});
