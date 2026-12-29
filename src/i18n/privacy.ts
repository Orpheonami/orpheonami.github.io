import type { Locale } from './messages';

type Block = { id: string; title: string; paragraphs: string[]; items?: string[] };
type Link = { href: string; label: string };

type PrivacyCopy = {
  pageTitle: string;
  description: string;
  title: string;
  intro: string;
  sections: Block[];
  contactTitle: string;
  contact: string;
  contactLink: Link;
  githubLink: Link;
  updated: string;
};

const issues = 'https://github.com/Orpheonami/orpheonami.github.io/issues';
const githubPrivacy =
  'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  en: {
    pageTitle: 'Privacy · Orpheonami',
    description: 'What this website, the Orpheonami client and the daemon do with your data.',
    title: 'Privacy',
    intro:
      'Orpheonami runs no servers that collect your data, and neither the website nor the software sends statistics.',
    sections: [
      {
        id: 'website',
        title: 'This website',
        paragraphs: [
          'No cookies, analytics or advertising, and the pages load nothing from other sites.',
          'If you choose a theme, your browser remembers it in its local storage. It stays on your device.',
          'The site is hosted on GitHub Pages. GitHub records the IP address of visitors for security, under its own privacy statement.',
          'The Ko-fi link takes you to Ko-fi, where their terms apply. Nothing from Ko-fi is loaded until you follow it.',
        ],
      },
      {
        id: 'network',
        title: 'What goes to the Soulseek network',
        paragraphs: [
          'Orpheonami is not part of Soulseek and does not control what happens there. Your daemon sends the network what it needs to work.',
          'The Soulseek connection is not encrypted. Use a password that you do not use anywhere else.',
        ],
        items: [
          'The Soulseek server gets your username, password and IP address, and what you search for and say in rooms.',
          'Other users can see your username and IP address, the files you share and what you write in your profile.',
        ],
      },
      {
        id: 'software',
        title: 'What stays on your computers',
        paragraphs: [
          'The daemon keeps your settings, downloads, shared folder list, friends, blocked users and saved messages on its machine.',
          'The client keeps your connection profile and recent searches on yours. It stores the daemon token in the system keyring when there is one, and in a private file otherwise.',
          'The debug log is off unless you turn it on. It names your searches, downloads and daemon address, so read it before sharing it.',
          'The daemon can send notifications to a server you choose. This is off unless you set it up.',
        ],
      },
    ],
    contactTitle: 'Questions',
    contact:
      'Open an issue on GitHub. Issues are public, so leave out passwords, tokens and personal data.',
    contactLink: { href: issues, label: 'Open an issue' },
    githubLink: { href: githubPrivacy, label: 'GitHub privacy statement' },
    updated: 'Last updated 29 December 2026.',
  },
  es: {
    pageTitle: 'Privacidad · Orpheonami',
    description: 'Qué hacen con tus datos este sitio, el cliente y el demonio de Orpheonami.',
    title: 'Privacidad',
    intro:
      'Orpheonami no tiene servidores que recojan tus datos, y ni el sitio ni los programas envían estadísticas.',
    sections: [
      {
        id: 'website',
        title: 'Este sitio',
        paragraphs: [
          'No usa cookies, analíticas ni publicidad, y las páginas no cargan nada de otros sitios.',
          'Si eliges un tema, tu navegador lo recuerda en su almacenamiento local. No sale de tu dispositivo.',
          'El sitio está alojado en GitHub Pages. GitHub registra la dirección IP de quienes lo visitan por seguridad, según su propia declaración de privacidad.',
          'El enlace de Ko-fi lleva a Ko-fi, donde rigen sus condiciones. No se carga nada de Ko-fi hasta que lo sigues.',
        ],
      },
      {
        id: 'network',
        title: 'Lo que llega a la red Soulseek',
        paragraphs: [
          'Orpheonami no forma parte de Soulseek ni controla lo que ocurre allí. Tu demonio envía a la red lo que necesita para funcionar.',
          'La conexión con Soulseek no va cifrada. Usa una contraseña que no uses en otro sitio.',
        ],
        items: [
          'El servidor de Soulseek recibe tu nombre de usuario, contraseña y dirección IP, y lo que buscas y dices en las salas.',
          'Los demás usuarios pueden ver tu nombre y dirección IP, los archivos que compartes y lo que escribes en tu perfil.',
        ],
      },
      {
        id: 'software',
        title: 'Lo que queda en tus equipos',
        paragraphs: [
          'El demonio guarda en su equipo tus ajustes, descargas, carpetas compartidas, amigos, bloqueados y mensajes guardados.',
          'El cliente guarda en el tuyo el perfil de conexión y las búsquedas recientes. El token del demonio va al llavero del sistema si lo hay, y si no, a un archivo privado.',
          'El registro de depuración está apagado salvo que lo actives. Incluye tus búsquedas, descargas y la dirección del demonio: léelo antes de compartirlo.',
          'El demonio puede enviar avisos a un servidor que elijas. Está apagado salvo que lo configures.',
        ],
      },
    ],
    contactTitle: 'Dudas',
    contact:
      'Abre una incidencia en GitHub. Son públicas: no incluyas contraseñas, tokens ni datos personales.',
    contactLink: { href: issues, label: 'Abrir una incidencia' },
    githubLink: { href: githubPrivacy, label: 'Declaración de privacidad de GitHub' },
    updated: 'Última actualización: 29 de diciembre de 2026.',
  },
};
