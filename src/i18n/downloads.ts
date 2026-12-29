import type { Locale } from './messages';

type Format = { name: string; detail: string };
type Group = { id: string; title: string; system: string; formats: Format[] };

type DownloadsCopy = {
  pageTitle: string;
  description: string;
  title: string;
  status: string;
  intro: string;
  planned: string;
  groups: Group[];
};

export const downloadsCopy: Record<Locale, DownloadsCopy> = {
  en: {
    pageTitle: 'Downloads · Orpheonami',
    description: 'Orpheonami downloads are coming soon. See the planned formats.',
    title: 'Downloads',
    status: 'Coming soon',
    intro: 'There is nothing to download yet. These are the formats planned for the first beta.',
    planned: 'Planned formats',
    groups: [
      {
        id: 'client',
        title: 'Desktop client',
        system: 'Linux and Windows',
        formats: [
          { name: 'AppImage', detail: 'Any Linux distribution' },
          { name: 'Flatpak', detail: 'Linux' },
          { name: 'Installer', detail: 'Windows' },
        ],
      },
      {
        id: 'daemon',
        title: 'Daemon',
        system: 'Linux',
        formats: [
          { name: 'Docker Compose', detail: 'On your own computer' },
          { name: 'systemd', detail: 'As a Linux service' },
          { name: 'Helm', detail: 'On Kubernetes' },
        ],
      },
    ],
  },
  es: {
    pageTitle: 'Descargas · Orpheonami',
    description: 'Las descargas de Orpheonami llegarán pronto. Mira los formatos previstos.',
    title: 'Descargas',
    status: 'Próximamente',
    intro:
      'Todavía no hay nada que descargar. Estos son los formatos previstos para la primera beta.',
    planned: 'Formatos previstos',
    groups: [
      {
        id: 'client',
        title: 'Cliente de escritorio',
        system: 'Linux y Windows',
        formats: [
          { name: 'AppImage', detail: 'Cualquier distribución Linux' },
          { name: 'Flatpak', detail: 'Linux' },
          { name: 'Instalador', detail: 'Windows' },
        ],
      },
      {
        id: 'daemon',
        title: 'Demonio',
        system: 'Linux',
        formats: [
          { name: 'Docker Compose', detail: 'En tu propio equipo' },
          { name: 'systemd', detail: 'Como servicio de Linux' },
          { name: 'Helm', detail: 'En Kubernetes' },
        ],
      },
    ],
  },
};
