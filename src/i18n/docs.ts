import type { Locale } from './messages';

type DocsCopy = {
  pageTitle: string;
  description: string;
  title: string;
  intro: string;
  guides: string;
};

export const docsCopy: Record<Locale, DocsCopy> = {
  en: {
    pageTitle: 'Docs · Orpheonami',
    description: 'Guides to install, connect, use and administer Orpheonami.',
    title: 'Docs',
    intro:
      'Orpheonami has no public release yet. These guides describe how it works today, ahead of the first beta.',
    guides: 'Guides',
  },
  es: {
    pageTitle: 'Documentación · Orpheonami',
    description: 'Guías para instalar, conectar, usar y administrar Orpheonami.',
    title: 'Documentación',
    intro:
      'Orpheonami todavía no tiene una versión pública. Estas guías describen cómo funciona hoy, antes de la primera beta.',
    guides: 'Guías',
  },
};
