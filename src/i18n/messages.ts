export type Locale = 'en' | 'es';

export type VerificationCopy = {
  pageTitle: string;
  description: string;
  skipLink: string;
  languageNav: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  context: string;
  heading: string;
  introduction: string;
  details: string;
  routesHeading: string;
  routesIntroduction: string;
  englishRoute: string;
  spanishRoute: string;
  defaultLanguage: string;
  defaultLanguageValue: string;
  footer: string;
};

export const verificationCopy: Record<Locale, VerificationCopy> = {
  en: {
    pageTitle: 'Orpheonami · Web foundation',
    description: 'A temporary page for checking localized routes and theme preferences.',
    skipLink: 'Skip to main content',
    languageNav: 'Language',
    themeLabel: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    context: 'WEB-00 · Foundation check',
    heading: 'Web foundation',
    introduction:
      'This temporary page checks the English route, the repository base path, and saved theme preferences.',
    details: 'The main site pages will be built in separate milestones.',
    routesHeading: 'Route checks',
    routesIntroduction: 'Both languages use explicit routes.',
    englishRoute: 'English',
    spanishRoute: 'Spanish',
    defaultLanguage: 'Default language',
    defaultLanguageValue: 'English',
    footer: 'Orpheonami-Web · WEB-00',
  },
  es: {
    pageTitle: 'Orpheonami · Fundamentos web',
    description:
      'Página provisional para comprobar las rutas localizadas y la preferencia de tema.',
    skipLink: 'Saltar al contenido principal',
    languageNav: 'Idioma',
    themeLabel: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    context: 'WEB-00 · Verificación de fundamentos',
    heading: 'Fundamentos web',
    introduction:
      'Esta página provisional comprueba la ruta en inglés, el prefijo del repositorio y la preferencia de tema guardada.',
    details: 'Las páginas principales se construirán en hitos separados.',
    routesHeading: 'Rutas de verificación',
    routesIntroduction: 'Ambos idiomas usan rutas explícitas.',
    englishRoute: 'Inglés',
    spanishRoute: 'Español',
    defaultLanguage: 'Idioma predeterminado',
    defaultLanguageValue: 'Inglés',
    footer: 'Orpheonami-Web · WEB-00',
  },
};
