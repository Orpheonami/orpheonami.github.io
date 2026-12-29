import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales } from '../i18n/messages';

export const GET: APIRoute = async ({ site }) => {
  const guides = (await getCollection('docs')).map((doc) => doc.id.split('/'));
  const posts = (await getCollection('blog', (post) => !post.data.draft)).map((post) =>
    post.id.split('/'),
  );
  const urls = locales.flatMap((locale) =>
    [
      '',
      'faq',
      'features',
      'architecture',
      'downloads',
      'roadmap',
      'contribute',
      'privacy',
      'docs',
      'blog',
      ...posts.filter(([language]) => language === locale).map(([, slug]) => `blog/${slug}`),
      ...guides.filter(([language]) => language === locale).map(([, slug]) => `docs/${slug}`),
    ].map((path) => new URL(getRelativeLocaleUrl(locale, path), site).href),
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
