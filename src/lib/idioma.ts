/** En qué idioma está cada página. Los dos textos se escriben juntos, donde se usan: t('Hola', 'Hello'). */
import { ruta, type Idioma } from './ruta.ts';

export type { Idioma } from './ruta.ts';
export const IDIOMAS: Idioma[] = ['es', 'en'];

/** Lo que necesita una página o un guion para hablar en su idioma. */
export const habla = (idioma: Idioma) => ({
  idioma,
  t: <T>(es: T, en: T): T => (idioma === 'en' ? en : es),
  ir: (p: string) => ruta(p, idioma),
});

/** Al construir, el idioma sale de la dirección; `limpia` es la misma página sin el idioma delante. */
export function deUrl(url: URL) {
  const en = `${url.pathname}/`.startsWith(ruta('/', 'en'));
  return { ...habla(en ? 'en' : 'es'), limpia: url.pathname.slice(ruta('', en ? 'en' : 'es').length) || '/' };
}
/** En el navegador, de la etiqueta <html>. */
export const dePagina = () => habla(document.documentElement.lang === 'en' ? 'en' : 'es');

/** Parámetro de las páginas de `[...idioma]`: sin él sale la versión en español. */
export const deRuta = (idioma: Idioma) => (idioma === 'es' ? undefined : idioma);
export const enCadaIdioma = () => IDIOMAS.map((i) => ({ params: { idioma: deRuta(i) } }));
