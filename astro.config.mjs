import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://spicymip.github.io',
  base: '/Orpheonami-Web',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
