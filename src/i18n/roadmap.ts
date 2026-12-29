import { componentsArePublic as open } from '../release';
import type { Locale } from './messages';

type Plan = { title: string; text: string };

type Done = Plan & {
  version: string;
  /** Name of the blog post that tells about it, if there is one. */
  post?: string;
};

/**
 * A plan moves from `next` to `now` when work on it starts, and to `done` when a version with it is
 * published. The numbers and the drawing follow the lists. Change both languages together.
 */
type RoadmapCopy = {
  pageTitle: string;
  description: string;
  title: string;
  intro: string;
  /** Newest first. The page shows the first three, and nothing while the list is empty. */
  done: { title: string; post: string; plans: Done[] };
  now: { title: string; plans: Plan[] };
  next: { title: string; intro: string; plans: Plan[] };
  later: { title: string; intro: string; plans: string[] };
  never: { title: string; plans: string[] };
  ideas: { text: string; link: string };
};

export const roadmapCopy: Record<Locale, RoadmapCopy> = {
  en: {
    pageTitle: 'Roadmap · Orpheonami',
    description: 'What I am working on in Orpheonami, what comes next and what it will not have.',
    title: 'Roadmap',
    intro:
      'What I am working on, and some ideas to help Orpheonami keep growing. There are no dates yet for what comes next.',
    done: { title: 'Done', post: 'Read about it', plans: [] },
    now: {
      title: 'Now',
      plans: [
        {
          title: 'The first public beta',
          text: 'I still have to try a clean install of every format, check that updating keeps your data and settings, and finish the texts in English and Spanish.',
        },
        ...(open
          ? []
          : [
              {
                title: 'Opening the code',
                text: 'The repositories of the client and the daemon will become public, under the AGPL license.',
              },
            ]),
      ],
    },
    next: {
      title: 'What comes next',
      intro: 'In the order I would like to do it, although it can change.',
      plans: [
        {
          title: 'Advanced search',
          text: 'More search operators, filters you can save and a wishlist with more options.',
        },
        {
          title: 'Statistics',
          text: 'Your transfers, your speeds and what you share. They stay in your daemon, and you can export them.',
        },
        {
          title: 'Web client',
          text: 'Served by the daemon itself, so you can control it from a browser.',
        },
        {
          title: 'Shares and metadata',
          text: 'Virtual folders, changes noticed without a new scan, and help finding duplicates.',
        },
        { title: 'Daemon on Windows', text: 'Today it only runs on Linux.' },
        { title: 'One install', text: 'The client and the daemon, installed together.' },
        {
          title: 'Your own themes',
          text: 'Make them, import them and share them.',
        },
        {
          title: 'Your own layout',
          text: 'Move columns and panels to arrange the window your way.',
        },
        { title: 'Automation', text: 'Rules for downloads, and webhooks.' },
        {
          title: 'Languages',
          text: 'I would like to start with Brazilian Portuguese, then add the ones you ask for most.',
        },
        {
          title: 'Transfers',
          text: 'Categories, and another source for a stuck download when it is safe.',
        },
        {
          title: 'Administration',
          text: 'A panel, backup and restore, and permissions for each device.',
        },
        {
          title: 'Terminal and SDK',
          text: 'A command line client, and libraries for your own programs.',
        },
        { title: 'Extensions', text: 'With a free, open source catalog.' },
        { title: 'Android', text: 'A client to control your daemon from your phone.' },
      ],
    },
    later: {
      title: 'Much further on',
      intro: 'I would love to get this far, though some of these ideas may not make it.',
      plans: ['The daemon on ARM64, Raspberry Pi and NAS', 'macOS and iOS'],
    },
    never: {
      title: 'What it will not have',
      plans: ['Ads', 'Paid features', 'Telemetry on by default'],
    },
    ideas: { text: 'Is something missing?', link: 'See how to write to me' },
  },
  es: {
    pageTitle: 'Roadmap · Orpheonami',
    description: 'En qué estoy trabajando en Orpheonami, lo que viene y lo que no tendrá.',
    title: 'Roadmap',
    intro:
      'En qué estoy trabajando y algunas ideas para que Orpheonami siga creciendo. Todavía no hay fechas previstas para lo que viene.',
    done: { title: 'Ya está', post: 'Leer más', plans: [] },
    now: {
      title: 'Ahora',
      plans: [
        {
          title: 'La primera beta pública',
          text: 'Me falta probar una instalación limpia de cada formato, comprobar que actualizar conserva tus datos y ajustes, y terminar los textos en inglés y español.',
        },
        ...(open
          ? []
          : [
              {
                title: 'Abrir el código',
                text: 'Los repositorios del cliente y del demonio pasarán a ser públicos, con licencia AGPL.',
              },
            ]),
      ],
    },
    next: {
      title: 'Lo que viene',
      intro: 'En el orden en que me gustaría hacerlo, aunque puede cambiar.',
      plans: [
        {
          title: 'Búsqueda avanzada',
          text: 'Más operadores de búsqueda, filtros que puedas guardar y una lista de deseos con más opciones.',
        },
        {
          title: 'Estadísticas',
          text: 'Tus transferencias, tus velocidades y lo que compartes. Se quedan en tu demonio y puedes exportarlas.',
        },
        {
          title: 'Cliente web',
          text: 'Servido por el propio demonio, para controlarlo desde un navegador.',
        },
        {
          title: 'Compartidos y metadatos',
          text: 'Carpetas virtuales, cambios detectados sin volver a escanear y ayuda para encontrar duplicados.',
        },
        { title: 'Demonio en Windows', text: 'Hoy solo funciona en Linux.' },
        { title: 'Todo en uno', text: 'El cliente y el demonio, instalados juntos.' },
        {
          title: 'Tus propios temas',
          text: 'Crearlos, importarlos y compartirlos.',
        },
        {
          title: 'Tu propio orden',
          text: 'Mover columnas y paneles para organizar la ventana a tu manera.',
        },
        { title: 'Automatización', text: 'Reglas para las descargas y webhooks.' },
        {
          title: 'Idiomas',
          text: 'Me gustaría empezar por el portugués de Brasil y luego añadir los que más me pidan.',
        },
        {
          title: 'Transferencias',
          text: 'Categorías, y otra fuente para una descarga atascada cuando sea seguro.',
        },
        {
          title: 'Administración',
          text: 'Un panel, copias y restauración, y permisos para cada dispositivo.',
        },
        {
          title: 'Terminal y SDK',
          text: 'Un cliente de línea de comandos y bibliotecas para tus propios programas.',
        },
        { title: 'Extensiones', text: 'Con un catálogo gratuito y de código abierto.' },
        { title: 'Android', text: 'Un cliente para controlar tu demonio desde el teléfono.' },
      ],
    },
    later: {
      title: 'Mucho más adelante',
      intro:
        'Me encantaría llegar hasta aquí, aunque puede que alguna de estas ideas se quede en el camino.',
      plans: ['El demonio en ARM64, Raspberry Pi y NAS', 'macOS e iOS'],
    },
    never: {
      title: 'Lo que no tendrá',
      plans: ['Publicidad', 'Funciones de pago', 'Telemetría activada por defecto'],
    },
    ideas: { text: '¿Falta algo?', link: 'Mira cómo escribirme' },
  },
};
