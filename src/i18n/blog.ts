import type { Locale } from './messages';

export const blogCopy: Record<
  Locale,
  { pageTitle: string; description: string; title: string; intro: string; all: string }
> = {
  en: {
    pageTitle: 'Blog · Orpheonami',
    description: 'News and development notes about Orpheonami.',
    title: 'Blog',
    intro: 'News and development notes.',
    all: 'All posts',
  },
  es: {
    pageTitle: 'Blog · Orpheonami',
    description: 'Novedades y notas de desarrollo de Orpheonami.',
    title: 'Blog',
    intro: 'Novedades y notas de desarrollo.',
    all: 'Todas las entradas',
  },
};

/** The date as written in the post, not moved by the time zone of whoever builds the site. */
export const postDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
