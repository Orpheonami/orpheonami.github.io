import { componentsArePublic as open } from '../release';
import type { Locale } from './messages';
import type { Page } from './page';

export const featuresCopy: Record<Locale, Page> = {
  en: {
    pageTitle: 'Features · Orpheonami',
    description: 'What the Orpheonami desktop client and daemon do for search, transfers and chat.',
    title: 'Features',
    intro: `There is no public release yet. This is what the desktop client and the daemon do today in their source code${open ? '' : ', which is not public yet'}.`,
    sections: [
      {
        id: 'search',
        title: 'Search',
        items: [
          'Results appear as other users answer, and each search can have its own tab.',
          'Search the whole network, one user, a joined room or your online friends.',
          'Filter by words, file type, extension, bitrate, size, length, queue and speed.',
          'Group results by folder or by user, and download a whole folder.',
          'A wishlist repeats searches on its own and keeps what is new.',
        ],
      },
      {
        id: 'transfers',
        title: 'Transfers',
        items: [
          'Follow each download with its progress, queue position and errors.',
          'Pause, resume, cancel or retry, one file or a whole folder.',
          'See who is downloading from you, and cancel an upload.',
          'Unfinished downloads continue after the daemon restarts.',
          'Copy finished files from the daemon to your computer, by hand or automatically.',
        ],
      },
      {
        id: 'people',
        title: 'People and chat',
        items: [
          'Browse the folders another user shares.',
          'Keep friends, who go first in your upload queue, and block users.',
          'Public rooms, private rooms and private messages.',
        ],
      },
      {
        id: 'control',
        title: 'Sharing and settings',
        items: [
          'See what the daemon shares and ask it to scan again.',
          'Change speed limits, upload slots, queues and quotas while it runs.',
          'Three looks, each in light and dark.',
          'The window is in English or Spanish.',
          'Optional desktop notifications, tray icon and start with your session, depending on the system and package.',
        ],
      },
    ],
  },
  es: {
    pageTitle: 'Características · Orpheonami',
    description:
      'Qué hacen el cliente de escritorio y el demonio de Orpheonami en búsquedas, transferencias y chat.',
    title: 'Características',
    intro: `Todavía no hay una versión pública. Esto es lo que hoy hacen el cliente de escritorio y el demonio en su código fuente${open ? '' : ', que todavía no es público'}.`,
    sections: [
      {
        id: 'search',
        title: 'Búsqueda',
        items: [
          'Los resultados aparecen a medida que responden otros usuarios, y cada búsqueda puede tener su pestaña.',
          'Busca en toda la red, en un usuario, en una sala o entre tus amistades conectadas.',
          'Filtra por palabras, tipo de archivo, extensión, bitrate, tamaño, duración, cola y velocidad.',
          'Agrupa los resultados por carpeta o por usuario, y descarga una carpeta entera.',
          'Una lista de deseos repite búsquedas por su cuenta y guarda lo nuevo.',
        ],
      },
      {
        id: 'transfers',
        title: 'Transferencias',
        items: [
          'Sigue cada descarga con su progreso, posición en la cola y errores.',
          'Pausa, reanuda, cancela o reintenta, un archivo o una carpeta entera.',
          'Mira quién está descargando de ti y cancela una subida.',
          'Las descargas sin terminar continúan al reiniciar el demonio.',
          'Copia a tu computador los archivos terminados del demonio, a mano o automáticamente.',
        ],
      },
      {
        id: 'people',
        title: 'Personas y chat',
        items: [
          'Explora las carpetas que comparte otra persona.',
          'Guarda amistades, que pasan primero en tu cola de subida, y bloquea usuarios.',
          'Salas públicas, salas privadas y mensajes privados.',
        ],
      },
      {
        id: 'control',
        title: 'Compartidos y ajustes',
        items: [
          'Mira qué comparte el demonio y pídele que vuelva a revisarlo.',
          'Cambia límites de velocidad, turnos de subida, colas y cuotas sin detenerlo.',
          'Tres apariencias, cada una en claro y oscuro.',
          'La ventana está en inglés o en español.',
          'Notificaciones, icono en la bandeja e inicio con la sesión opcionales, según el sistema y el paquete.',
        ],
      },
    ],
  },
};
