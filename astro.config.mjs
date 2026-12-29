import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://orpheonami.github.io',
  output: 'static',
  trailingSlash: 'always',
  // Highlighting writes inline styles, which the policy below blocks.
  markdown: { syntaxHighlight: false },
  security: {
    // GitHub Pages cannot send headers, so the policy goes in a <meta> with a hash per script.
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self'",
        "font-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
