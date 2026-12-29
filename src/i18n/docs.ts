import type { PixelIconName } from '../graphics/pixels';
import type { Locale } from './messages';

type DocsCopy = {
  pageTitle: string;
  description: string;
  title: string;
  intro: string;
  guides: string;
  /** Shown on the guides while the client and daemon code is private. */
  notPublic: string;
  /** The button beside each command, and what it says afterwards. */
  copy: string;
  copied: string;
  selected: string;
};

export const docsCopy: Record<Locale, DocsCopy> = {
  en: {
    pageTitle: 'Docs · Orpheonami',
    description: 'Guides to install, connect, use and administer Orpheonami.',
    title: 'Docs',
    intro:
      'Orpheonami has no public release yet. These guides describe how it works today, ahead of the first beta.',
    guides: 'Guides',
    notPublic:
      'The code of the client and the daemon is not public yet, so you cannot follow the installation steps today.',
    copy: 'Copy',
    copied: 'Copied',
    selected: 'Selected',
  },
  es: {
    pageTitle: 'Documentación · Orpheonami',
    description: 'Guías para instalar, conectar, usar y administrar Orpheonami.',
    title: 'Documentación',
    intro:
      'Orpheonami todavía no tiene una versión pública. Estas guías describen cómo funciona hoy, antes de la primera beta.',
    guides: 'Guías',
    notPublic:
      'El código del cliente y del demonio todavía no es público, así que hoy no puedes seguir los pasos de instalación.',
    copy: 'Copiar',
    copied: 'Copiado',
    selected: 'Seleccionado',
  },
};

const icons: Record<string, PixelIconName> = {
  'install-daemon': 'server',
  'first-connection': 'key',
  'using-the-client': 'screen',
  troubleshooting: 'blocked',
  administration: 'settings',
  api: 'network',
};

export const guideIcon = (id: string): PixelIconName => icons[id] ?? 'books';
