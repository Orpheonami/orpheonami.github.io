import type { Locale } from './messages';
import type { Page } from './page';

const client = 'https://github.com/Orpheonami/Orpheonami-Client';
const daemon = 'https://github.com/Orpheonami/Orpheonami-Demon';
const website = 'https://github.com/Orpheonami/orpheonami.github.io';

export const contributeCopy: Record<Locale, Page> = {
  en: {
    pageTitle: 'Contribute · Orpheonami',
    description: 'How to report a problem or a vulnerability, and how to change Orpheonami.',
    title: 'Contribute',
    intro: 'Orpheonami is looked after by one person. A clear report already helps a lot.',
    sections: [
      {
        id: 'report',
        title: 'Report a problem',
        paragraphs: [
          'Open an issue in the repository of the part that fails. Say what you did, what you expected and what happened, with the version and your system.',
          'Issues are public. Remove passwords, tokens, usernames and IP addresses from logs and screenshots.',
        ],
        links: [
          { href: `${client}/issues`, label: 'Desktop client issues' },
          { href: `${daemon}/issues`, label: 'Daemon issues' },
          { href: `${website}/issues`, label: 'Website issues' },
        ],
      },
      {
        id: 'security',
        title: 'Report a vulnerability',
        paragraphs: [
          'Do not open a public issue. In the Security tab of the affected repository, choose “Report a vulnerability”. The report is private.',
          'There are no guaranteed response times. Please allow time for a fix before sharing the details.',
        ],
      },
      {
        id: 'changes',
        title: 'Change the code or the texts',
        paragraphs: [
          'Open an issue before anything bigger than a small fix. Each repository explains how to build and test it in its CONTRIBUTING file.',
        ],
        items: [
          'Desktop client: C++20, Qt 6.5 or newer and CMake 3.21 or newer.',
          'Daemon: Go 1.27 or newer.',
          'Website: Node 22 and pnpm. English and Spanish stay in step.',
          'Commit messages are written in English.',
        ],
        links: [
          { href: `${client}/blob/main/CONTRIBUTING.md`, label: 'Desktop client guide' },
          { href: `${daemon}/blob/main/CONTRIBUTING.md`, label: 'Daemon guide' },
          { href: `${website}/blob/main/CONTRIBUTING.md`, label: 'Website guide' },
        ],
      },
      {
        id: 'terms',
        title: 'Conduct and licenses',
        paragraphs: [
          'Everyone taking part follows the Code of Conduct.',
          'Code is shared under AGPL-3.0-or-later, and the texts and artwork of this site under CC BY-SA 4.0. The Orpheonami name and logo are reserved.',
        ],
        links: [{ href: `${website}/blob/main/CODE_OF_CONDUCT.md`, label: 'Code of Conduct' }],
      },
    ],
  },
  es: {
    pageTitle: 'Contribuir · Orpheonami',
    description: 'Cómo informar un problema o una vulnerabilidad, y cómo cambiar Orpheonami.',
    title: 'Contribuir',
    intro: 'Orpheonami lo mantiene una sola persona. Un informe claro ya ayuda mucho.',
    sections: [
      {
        id: 'report',
        title: 'Informar un problema',
        paragraphs: [
          'Abre una incidencia en el repositorio de la parte que falla. Cuenta qué hiciste, qué esperabas y qué pasó, con la versión y tu sistema.',
          'Las incidencias son públicas. Borra contraseñas, tokens, nombres de usuario y direcciones IP de registros y capturas.',
        ],
        links: [
          { href: `${client}/issues`, label: 'Incidencias del cliente' },
          { href: `${daemon}/issues`, label: 'Incidencias del demonio' },
          { href: `${website}/issues`, label: 'Incidencias de la web' },
        ],
      },
      {
        id: 'security',
        title: 'Informar una vulnerabilidad',
        paragraphs: [
          'No abras una incidencia pública. En la pestaña Security del repositorio afectado, elige «Report a vulnerability». El informe es privado.',
          'No hay plazos de respuesta garantizados. Deja tiempo para corregirla antes de difundir los detalles.',
        ],
      },
      {
        id: 'changes',
        title: 'Cambiar el código o los textos',
        paragraphs: [
          'Abre una incidencia antes de cualquier cambio que no sea una corrección pequeña. Cada repositorio explica en su archivo CONTRIBUTING cómo compilarlo y probarlo.',
        ],
        items: [
          'Cliente de escritorio: C++20, Qt 6.5 o posterior y CMake 3.21 o posterior.',
          'Demonio: Go 1.27 o posterior.',
          'Web: Node 22 y pnpm. El inglés y el español van a la par.',
          'Los mensajes de commit se escriben en inglés.',
        ],
        links: [
          { href: `${client}/blob/main/CONTRIBUTING.md`, label: 'Guía del cliente' },
          { href: `${daemon}/blob/main/CONTRIBUTING.md`, label: 'Guía del demonio' },
          { href: `${website}/blob/main/CONTRIBUTING.md`, label: 'Guía de la web' },
        ],
      },
      {
        id: 'terms',
        title: 'Conducta y licencias',
        paragraphs: [
          'Todas las personas que participan siguen el Código de Conducta.',
          'El código se comparte bajo AGPL-3.0-or-later, y los textos e ilustraciones de esta web bajo CC BY-SA 4.0. El nombre y el logotipo de Orpheonami están reservados.',
        ],
        links: [{ href: `${website}/blob/main/CODE_OF_CONDUCT.md`, label: 'Código de Conducta' }],
      },
    ],
  },
};
