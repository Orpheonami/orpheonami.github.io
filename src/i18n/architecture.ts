import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Locale } from './messages';
import type { Page } from './page';

export const architectureCopy: Record<Locale, Page> = {
  en: {
    pageTitle: 'Architecture · Orpheonami',
    description: 'How the Orpheonami client, the daemon and the Soulseek network fit together.',
    title: 'Architecture',
    intro:
      'A daemon keeps the connection to Soulseek, and a desktop client controls it. They can run on the same computer or on different ones.',
    sections: [
      {
        id: 'daemon',
        title: 'The daemon',
        paragraphs: [
          'A program for Linux, written in Go. It signs in to Soulseek, searches, downloads, shares and uploads, and keeps going when no window is open.',
          'Soulseek allows one session per account, so one daemon holds it. If something else signs in with the same account, the daemon’s session ends and it does not reconnect by itself.',
        ],
      },
      {
        id: 'client',
        title: 'The client',
        paragraphs: [
          'A desktop window for Linux and Windows, written in C++ with Qt 6. It does not talk to Soulseek: it sends requests to the daemon’s HTTP API and follows live events over a WebSocket.',
          'Other programs and scripts can use the same API.',
        ],
        links: [{ href: getRelativeLocaleUrl('en', 'docs/api'), label: 'REST and WebSocket API' }],
      },
      {
        id: 'access',
        title: 'Access',
        paragraphs: [
          'The API asks for a token on everything except its health check, and each device can have its own.',
          'It listens only on the daemon’s computer by default, on port 7600. To reach it from another one, use a tunnel or HTTPS. Other Soulseek users connect to a separate port, 2234.',
        ],
        links: [
          { href: getRelativeLocaleUrl('en', 'docs/administration'), label: 'Administration' },
        ],
      },
      {
        id: 'data',
        title: 'Where things are kept',
        items: [
          'The daemon keeps your Soulseek password, the downloaded files, its settings, the list of downloads, the wishlist, friends, blocked users and saved chats. It has no database.',
          'The client remembers the daemon’s address and token if you ask it to, the token in the system keyring when there is one. It also keeps your recent searches and its own preferences.',
        ],
      },
    ],
  },
  es: {
    pageTitle: 'Arquitectura · Orpheonami',
    description: 'Cómo encajan el cliente de Orpheonami, el demonio y la red Soulseek.',
    title: 'Arquitectura',
    intro:
      'Un demonio mantiene la conexión con Soulseek y un cliente de escritorio lo controla. Pueden estar en el mismo computador o en equipos distintos.',
    sections: [
      {
        id: 'daemon',
        title: 'El demonio',
        paragraphs: [
          'Un programa para Linux, escrito en Go. Inicia sesión en Soulseek, busca, descarga, comparte y sube archivos, y sigue funcionando sin ninguna ventana abierta.',
          'Soulseek permite una sesión por cuenta, así que la mantiene un solo demonio. Si otro programa entra con la misma cuenta, la sesión del demonio termina y no se reconecta por su cuenta.',
        ],
      },
      {
        id: 'client',
        title: 'El cliente',
        paragraphs: [
          'Una ventana de escritorio para Linux y Windows, escrita en C++ con Qt 6. No habla con Soulseek: envía peticiones a la API HTTP del demonio y sigue los eventos en directo por un WebSocket.',
          'Otros programas y scripts pueden usar la misma API.',
        ],
        links: [{ href: getRelativeLocaleUrl('es', 'docs/api'), label: 'API REST y WebSocket' }],
      },
      {
        id: 'access',
        title: 'Acceso',
        paragraphs: [
          'La API pide un token para todo salvo su comprobación de estado, y cada dispositivo puede tener el suyo.',
          'Por defecto solo escucha en el equipo del demonio, en el puerto 7600. Para llegar desde otro, usa un túnel o HTTPS. Los demás usuarios de Soulseek se conectan por un puerto aparte, el 2234.',
        ],
        links: [
          { href: getRelativeLocaleUrl('es', 'docs/administration'), label: 'Administración' },
        ],
      },
      {
        id: 'data',
        title: 'Dónde se guarda cada cosa',
        items: [
          'El demonio guarda tu contraseña de Soulseek, los archivos descargados, sus ajustes, la lista de descargas, la lista de deseos, las amistades, los bloqueos y los chats. No usa base de datos.',
          'El cliente recuerda la dirección del demonio y el token si se lo pides, el token en el llavero del sistema cuando existe. También guarda tus búsquedas recientes y sus preferencias.',
        ],
      },
    ],
  },
};
