/** Cómo se instala Pliega en cada navegador. */
import type { Navegador } from '../lib/app.ts';
import type { Idioma } from '../lib/ruta.ts';

export interface Guia { id: Navegador; nombre: Record<Idioma, string>; pasos: Record<Idioma, string[]>; nota?: Record<Idioma, string> }

export const guias: Guia[] = [
  {
    id: 'android',
    nombre: { es: 'Android con Chrome, Edge, Brave u Opera', en: 'Android with Chrome, Edge, Brave or Opera' },
    pasos: {
      es: ['Abre el menú del navegador (los tres puntos o las tres rayas).', 'Elige «Instalar app» o «Agregar a pantalla principal».', 'Confirma con «Instalar».'],
      en: ['Open the browser menu (the three dots or lines).', 'Choose “Install app” or “Add to Home screen”.', 'Confirm with “Install”.'],
    },
  },
  {
    id: 'samsung',
    nombre: { es: 'Samsung Internet', en: 'Samsung Internet' },
    pasos: {
      es: ['Pulsa el icono de instalar de la barra de dirección, si aparece.', 'Si no, abre el menú, elige «Añadir página a» y luego «Pantalla de inicio».'],
      en: ['Tap the install icon in the address bar, if it is there.', 'If not, open the menu, choose “Add page to” and then “Home screen”.'],
    },
  },
  {
    id: 'android-firefox',
    nombre: { es: 'Android con Firefox', en: 'Android with Firefox' },
    pasos: {
      es: ['Abre el menú de los tres puntos.', 'Elige «Instalar» o «Agregar a pantalla de inicio». Puede estar dentro de «Más».'],
      en: ['Open the three-dot menu.', 'Choose “Install” or “Add to Home screen”. It may be under “More”.'],
    },
  },
  {
    id: 'iphone-safari',
    nombre: { es: 'iPhone y iPad con Safari', en: 'iPhone and iPad with Safari' },
    pasos: {
      es: ['Pulsa Compartir, el cuadrado con una flecha hacia arriba. Si no lo ves, está en el menú de los tres puntos.', 'Baja y elige «Agregar a inicio».', 'Si aparece «Abrir como app web», déjalo activado y pulsa «Agregar».'],
      en: ['Tap Share, the square with an arrow pointing up. If you don’t see it, look in the three-dot menu.', 'Scroll down and choose “Add to Home Screen”.', 'If “Open as Web App” appears, leave it on and tap “Add”.'],
    },
    nota: { es: 'La app lleva su propio progreso: no trae el que tenías en Safari.', en: 'The app keeps its own progress: it doesn’t bring over what you had in Safari.' },
  },
  {
    id: 'iphone-otros',
    nombre: { es: 'iPhone y iPad con Chrome, Edge o Firefox', en: 'iPhone and iPad with Chrome, Edge or Firefox' },
    pasos: {
      es: ['Pulsa Compartir, en la barra de dirección o en el menú.', 'Elige «Agregar a inicio». Si no aparece, abre Pliega en Safari.'],
      en: ['Tap Share, in the address bar or in the menu.', 'Choose “Add to Home Screen”. If it isn’t there, open Pliega in Safari.'],
    },
    nota: { es: 'Necesita iOS 16.4 o posterior. La app lleva su propio progreso.', en: 'Needs iOS 16.4 or later. The app keeps its own progress.' },
  },
  {
    id: 'ordenador',
    nombre: { es: 'Computadora con Chrome, Edge o Brave', en: 'Computer with Chrome, Edge or Brave' },
    pasos: {
      es: ['Pulsa el icono de instalar, al final de la barra de dirección.', 'Si no está, búscalo en el menú: en Chrome, «Enviar, guardar y compartir»; en Edge, «Aplicaciones» o «Más herramientas».'],
      en: ['Click the install icon at the end of the address bar.', 'If it isn’t there, look in the menu: “Cast, save and share” in Chrome; “Apps” or “More tools” in Edge.'],
    },
  },
  {
    id: 'mac-safari',
    nombre: { es: 'Mac con Safari', en: 'Mac with Safari' },
    pasos: {
      es: ['Abre el menú Archivo.', 'Elige «Agregar al Dock».'],
      en: ['Open the File menu.', 'Choose “Add to Dock”.'],
    },
    nota: { es: 'Necesita macOS Sonoma o posterior. La app lleva su propio progreso.', en: 'Needs macOS Sonoma or later. The app keeps its own progress.' },
  },
  {
    id: 'ordenador-firefox',
    nombre: { es: 'Computadora con Firefox', en: 'Computer with Firefox' },
    pasos: {
      es: ['En Windows, desde Firefox 143, pulsa el icono de la barra de dirección que añade la página a la barra de tareas.', 'En Mac y Linux, Firefox no instala páginas: usa Chrome o Edge, o guarda Pliega en marcadores.'],
      en: ['On Windows, from Firefox 143, click the address bar icon that adds the page to the taskbar.', 'On Mac and Linux, Firefox can’t install pages: use Chrome or Edge, or bookmark Pliega.'],
    },
  },
  {
    id: 'integrado',
    nombre: { es: 'Dentro de Instagram, Facebook o TikTok', en: 'Inside Instagram, Facebook or TikTok' },
    pasos: {
      es: ['Estas apps abren los enlaces en su propio navegador, que no puede instalar.', 'Abre su menú y elige «Abrir en el navegador». Después sigue los pasos de tu teléfono.'],
      en: ['These apps open links in their own browser, which can’t install anything.', 'Open its menu and choose “Open in browser”. Then follow the steps for your phone.'],
    },
  },
];
