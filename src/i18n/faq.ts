import { componentsArePublic as open } from '../release';
import type { Locale } from './messages';

type Question = { id: string; question: string; answer: string };

type FaqCopy = {
  pageTitle: string;
  description: string;
  title: string;
  questions: Question[];
};

export const faqCopy: Record<Locale, FaqCopy> = {
  en: {
    pageTitle: 'Questions · Orpheonami',
    description:
      'Answers about Orpheonami: accounts, installation, downloads, privacy and license.',
    title: 'Common questions',
    questions: [
      {
        id: 'soulseek',
        question: 'What is Soulseek? Do I need an account?',
        answer:
          'It is a network where people share files with each other, best known for music. Yes, you need one: choose a name and a password and, if the name is free, the account is created when you log in. If you go 30 days without logging in, Soulseek may free your name.',
      },
      {
        id: 'official',
        question: 'Is Orpheonami official?',
        answer:
          'No. It is an independent project, not affiliated with Soulseek or the people who run it.',
      },
      {
        id: 'client-and-daemon',
        question: 'Why is there a client and a daemon?',
        answer:
          'The daemon keeps the connection and the transfers going. The client is the window you use to control it. You can close the window and your downloads carry on.',
      },
      {
        id: 'other-clients',
        question: 'Can I use it alongside Nicotine+ or SoulseekQt?',
        answer:
          'Not with the same account. Soulseek allows one session per account, and a new one ends the previous one.',
      },
      {
        id: 'server',
        question: 'Do I need a server?',
        answer:
          'No. The daemon can run on your own computer. A server is useful if you want it to stay on while your computer is off.',
      },
      {
        id: 'systems',
        question: 'Which systems does it run on?',
        answer: 'The client runs on Linux and Windows. The daemon runs on Linux.',
      },
      {
        id: 'router',
        question: 'Do I have to open a port in my router?',
        answer:
          'To share, yes: without it nobody can download from you. Searching and downloading can work without one, but you will reach fewer people.',
      },
      {
        id: 'downloads',
        question: 'Where do my downloads go?',
        answer:
          'To the computer that runs the daemon. If that is a different one, the client can copy them to yours.',
      },
      {
        id: 'privacy',
        question: 'Who can see my password and my data?',
        answer:
          'Your Soulseek password is kept in your daemon, which uses it to log in to the network. The client never asks for it. We collect no statistics. Other people on Soulseek can see your username, your IP address and what you share.',
      },
      {
        id: 'license',
        question: 'Is it free and open source?',
        answer: open
          ? 'Yes, under the AGPL license.'
          : 'The client and the daemon are free and use the AGPL license, but their code is not public yet.',
      },
      {
        id: 'legal',
        question: 'Is it legal?',
        answer:
          'The program only connects you to the network. You are responsible for what you share and download, under the laws of your country.',
      },
    ],
  },
  es: {
    pageTitle: 'Preguntas · Orpheonami',
    description:
      'Respuestas sobre Orpheonami: cuentas, instalación, descargas, privacidad y licencia.',
    title: 'Preguntas frecuentes',
    questions: [
      {
        id: 'soulseek',
        question: '¿Qué es Soulseek? ¿Necesito una cuenta?',
        answer:
          'Es una red para compartir archivos entre personas, conocida sobre todo por la música. Sí: eliges nombre y contraseña, y si el nombre está libre, la cuenta se crea al entrar. Si pasas 30 días sin entrar, Soulseek puede liberar tu nombre.',
      },
      {
        id: 'official',
        question: '¿Orpheonami es oficial?',
        answer:
          'No. Es un proyecto independiente, sin relación con Soulseek ni con quienes lo administran.',
      },
      {
        id: 'client-and-daemon',
        question: '¿Por qué hay un cliente y un demonio?',
        answer:
          'El demonio mantiene la conexión y las transferencias. El cliente es la ventana para manejarlo. Puedes cerrarla y las descargas siguen.',
      },
      {
        id: 'other-clients',
        question: '¿Puedo usarlo junto a Nicotine+ o SoulseekQt?',
        answer:
          'Con la misma cuenta, no: Soulseek solo admite una sesión y la nueva expulsa a la anterior.',
      },
      {
        id: 'server',
        question: '¿Necesito un servidor?',
        answer:
          'No. El demonio puede correr en tu propio PC. Un servidor sirve si quieres que siga activo con el PC apagado.',
      },
      {
        id: 'systems',
        question: '¿En qué sistemas funciona?',
        answer: 'El cliente, en Linux y Windows. El demonio, en Linux.',
      },
      {
        id: 'router',
        question: '¿Tengo que abrir un puerto en el router?',
        answer:
          'Para compartir, sí: sin él nadie puede descargar de ti. Buscar y descargar puede funcionar sin abrirlo, pero llegarás a menos usuarios.',
      },
      {
        id: 'downloads',
        question: '¿Dónde quedan mis descargas?',
        answer: 'En el equipo del demonio. Si es otro, el cliente puede copiarlas al tuyo.',
      },
      {
        id: 'privacy',
        question: '¿Quién ve mi contraseña y mis datos?',
        answer:
          'La contraseña de Soulseek se guarda en tu demonio, que la usa para entrar en la red; el cliente no la pide. No enviamos estadísticas. Los demás usuarios de Soulseek pueden ver tu nombre, tu dirección IP y lo que compartes.',
      },
      {
        id: 'license',
        question: '¿Es gratis y de código abierto?',
        answer: open
          ? 'Sí, con licencia AGPL.'
          : 'El cliente y el demonio son gratuitos y usan la licencia AGPL, pero su código todavía no es público.',
      },
      {
        id: 'legal',
        question: '¿Es legal?',
        answer:
          'El programa solo conecta con la red. Lo que compartas y descargues es responsabilidad tuya, según las leyes de tu país.',
      },
    ],
  },
};
