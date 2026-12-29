export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

type Entry = { title: string; description: string };
type Media = { name: string; files: string[] };
type Station = { name: string; description: string };

type SiteCopy = {
  backToTop: string;
  supportOnKoFi: string;
  footerNote: string;
  faq: string;
  features: string;
  architecture: string;
  allFeatures: string;
  architectureDetails: string;
  contribute: string;
  privacy: string;
  pageTitle: string;
  description: string;
  skipLink: string;
  primaryNav: string;
  languageNav: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  overview: string;
  downloads: string;
  docs: string;
  roadmap: string;
  heroStart: string;
  heroEnd: string;
  heroIntro: string;
  heroNote: string;
  exploreClient: string;
  howItConnects: string;
  mediaTitle: string;
  mediaIntro: string;
  media: Record<'music' | 'books' | 'film' | 'series' | 'games', Media>;
  clientTitle: string;
  clientIntro: string;
  clientFeatures: Record<'search' | 'transfers' | 'shared' | 'chat', Entry>;
  moreTitle: string;
  moreFeatures: string[];
  displayCaption: string;
  mock: {
    search: string;
    query: string;
    results: string[];
    transfers: string[];
    folders: string[];
    messages: string[];
  };
  architectureTitle: string;
  architectureIntro: string;
  stations: Record<'client' | 'daemon' | 'network', Station>;
};

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    backToTop: 'Back to top',
    supportOnKoFi: 'Support on Ko-fi',
    footerNote: 'Orpheonami is a personal project.',
    faq: 'Questions',
    features: 'Features',
    architecture: 'Architecture',
    allFeatures: 'All features',
    architectureDetails: 'Architecture in detail',
    contribute: 'Contribute',
    privacy: 'Privacy',
    pageTitle: 'Orpheonami · Soulseek client',
    description: 'Explore Orpheonami, a desktop client and self-hosted daemon for Soulseek.',
    skipLink: 'Skip to main content',
    primaryNav: 'Main navigation',
    languageNav: 'Language',
    themeLabel: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    overview: 'Overview',
    downloads: 'Downloads',
    docs: 'Docs',
    roadmap: 'Roadmap',
    heroStart: 'Find files on',
    heroEnd: 'Soulseek.',
    heroIntro:
      'Search and share files with a desktop client connected to a daemon you can run yourself.',
    heroNote: 'Orpheus had a lyre. Onami is Japanese for “big wave”.',
    exploreClient: 'View client features',
    howItConnects: 'How it connects',
    mediaTitle: 'What people share',
    mediaIntro:
      'Soulseek is best known for music, but any file in a shared folder can turn up. These names are examples.',
    media: {
      music: {
        name: 'Music',
        files: ['Bach - Goldberg Variations.flac', 'Satie - Gymnopédie No. 1.mp3', 'Joplin.ogg'],
      },
      books: { name: 'Books', files: ['Frankenstein.epub', 'Don Quixote.epub', 'River atlas.pdf'] },
      film: { name: 'Film', files: ['Nosferatu (1922).mkv', 'A Trip to the Moon (1902).mp4'] },
      series: {
        name: 'Series',
        files: ['Fantômas (1913) - 01.mkv', 'Les Vampires (1915) - 03.mkv'],
      },
      games: { name: 'Games', files: ['freedoom2.wad', 'NetHack.zip', 'Homebrew demo.gba'] },
    },
    clientTitle: 'Inside the client',
    clientIntro:
      'The desktop client brings search, transfers and the people you share with into one interface.',
    clientFeatures: {
      search: {
        title: 'Search',
        description: 'Find files and inspect the results shared by other users.',
      },
      transfers: {
        title: 'Transfers',
        description: 'Follow downloads and uploads. Pause, resume or cancel a whole folder.',
      },
      shared: {
        title: 'Shared folders',
        description: 'See what your daemon shares and ask it to scan again.',
      },
      chat: {
        title: 'Chat',
        description: 'Join rooms and exchange messages with other users.',
      },
    },
    moreTitle: 'Also in the client',
    moreFeatures: [
      'Wishlist',
      'Browse a user’s folders',
      'Friends and blocked users',
      'Private rooms',
      'Desktop notifications',
      'Light and dark',
      'English and Spanish',
    ],
    displayCaption: 'Illustrated windows. File names, users and messages are examples.',
    mock: {
      search: 'Search',
      query: 'moon',
      results: [
        'Debussy - Clair de lune.flac',
        'From the Earth to the Moon.epub',
        'A Trip to the Moon (1902).mkv',
        'Moonlight Sonata, 1st mov.mp3',
        'Map of the Moon.pdf',
      ],
      transfers: ['Nosferatu (1922).mkv', 'Goldberg Variations', 'freedoom2.wad'],
      folders: ['Music', 'Books', 'Silent film', 'Homebrew'],
      messages: ['Anyone sharing silent film?', 'Yes, look in my folder.', 'Found it. Thanks!'],
    },
    architectureTitle: 'How it connects',
    architectureIntro:
      'The client talks to your daemon. The daemon handles the connection to Soulseek and keeps running when you close the window.',
    stations: {
      client: { name: 'Desktop client', description: 'Search and manage transfers.' },
      daemon: { name: 'Daemon', description: 'Run it on a machine you manage.' },
      network: { name: 'Soulseek', description: 'The network, and everyone sharing on it.' },
    },
  },
  es: {
    backToTop: 'Volver arriba',
    supportOnKoFi: 'Apoyar en Ko-fi',
    footerNote: 'Orpheonami es un proyecto personal.',
    faq: 'Preguntas',
    features: 'Características',
    architecture: 'Arquitectura',
    allFeatures: 'Todas las características',
    architectureDetails: 'La arquitectura en detalle',
    contribute: 'Contribuir',
    privacy: 'Privacidad',
    pageTitle: 'Orpheonami · Cliente de Soulseek',
    description:
      'Conoce Orpheonami, un cliente de escritorio y un demonio alojado por ti para Soulseek.',
    skipLink: 'Saltar al contenido principal',
    primaryNav: 'Navegación principal',
    languageNav: 'Idioma',
    themeLabel: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    overview: 'Inicio',
    downloads: 'Descargas',
    docs: 'Documentación',
    roadmap: 'Roadmap',
    heroStart: 'Busca en',
    heroEnd: 'Soulseek.',
    heroIntro:
      'Busca y comparte archivos con un cliente de escritorio conectado a un demonio que puedes alojar tú mismo.',
    heroNote: 'Orfeo tenía una lira. Onami es «gran ola» en japonés.',
    exploreClient: 'Ver funciones del cliente',
    howItConnects: 'Cómo se conecta',
    mediaTitle: 'Lo que se comparte',
    mediaIntro:
      'Soulseek es conocido por la música, pero puede aparecer cualquier archivo de una carpeta compartida. Estos nombres son ejemplos.',
    media: {
      music: {
        name: 'Música',
        files: ['Bach - Variaciones Goldberg.flac', 'Satie - Gymnopédie No. 1.mp3', 'Joplin.ogg'],
      },
      books: {
        name: 'Libros',
        files: ['Don Quijote.epub', 'Frankenstein.epub', 'Atlas de ríos.pdf'],
      },
      film: { name: 'Cine', files: ['Nosferatu (1922).mkv', 'Viaje a la Luna (1902).mp4'] },
      series: {
        name: 'Series',
        files: ['Fantômas (1913) - 01.mkv', 'Les Vampires (1915) - 03.mkv'],
      },
      games: { name: 'Juegos', files: ['freedoom2.wad', 'NetHack.zip', 'Demo homebrew.gba'] },
    },
    clientTitle: 'Dentro del cliente',
    clientIntro:
      'El cliente de escritorio reúne la búsqueda, las transferencias y la comunicación con otros usuarios.',
    clientFeatures: {
      search: {
        title: 'Búsqueda',
        description: 'Encuentra archivos y revisa los resultados compartidos por otros usuarios.',
      },
      transfers: {
        title: 'Transferencias',
        description: 'Sigue descargas y subidas. Pausa, reanuda o cancela una carpeta entera.',
      },
      shared: {
        title: 'Carpetas compartidas',
        description: 'Mira qué comparte tu demonio y pídele que vuelva a revisarlo.',
      },
      chat: {
        title: 'Chat',
        description: 'Entra a salas e intercambia mensajes con otros usuarios.',
      },
    },
    moreTitle: 'También en el cliente',
    moreFeatures: [
      'Lista de deseos',
      'Explorar las carpetas de un usuario',
      'Amigos y bloqueados',
      'Salas privadas',
      'Avisos de escritorio',
      'Claro y oscuro',
      'Español e inglés',
    ],
    displayCaption: 'Ventanas ilustradas. Los archivos, usuarios y mensajes son ejemplos.',
    mock: {
      search: 'Buscar',
      query: 'luna',
      results: [
        'Debussy - Claro de luna.flac',
        'De la Tierra a la Luna.epub',
        'Viaje a la Luna (1902).mkv',
        'Sonata Claro de luna, 1.er mov.mp3',
        'Mapa de la Luna.pdf',
      ],
      transfers: ['Nosferatu (1922).mkv', 'Variaciones Goldberg', 'freedoom2.wad'],
      folders: ['Música', 'Libros', 'Cine mudo', 'Homebrew'],
      messages: [
        '¿Alguien comparte cine mudo?',
        'Sí, mira en mi carpeta.',
        'Lo encontré. ¡Gracias!',
      ],
    },
    architectureTitle: 'Cómo se conecta',
    architectureIntro:
      'El cliente se comunica con tu demonio. El demonio gestiona la conexión a Soulseek y sigue funcionando cuando cierras la ventana.',
    stations: {
      client: { name: 'Cliente de escritorio', description: 'Busca y administra transferencias.' },
      daemon: { name: 'Demonio', description: 'Alójalo en una máquina que controles.' },
      network: {
        name: 'Soulseek',
        description: 'La red y todas las personas que comparten en ella.',
      },
    },
  },
};
