/** Secciones del sitio: identificador, texto en cada idioma y ruta. */
import type { Idioma } from '../lib/ruta.ts';
export type Seccion = 'inicio' | 'figuras' | 'taller';
export const menu: [Seccion, Record<Idioma, string>, string][] = [
  ['inicio', { es: 'Inicio', en: 'Home' }, '/'],
  ['figuras', { es: 'Figuras', en: 'Models' }, '/figuras/'],
  ['taller', { es: 'Mi taller', en: 'My workshop' }, '/taller/'],
];
