/** Datos estructurados (schema.org) para que los buscadores entiendan cada página. */
import type { Figura } from '../data/figuras.ts';
import { AUTOR } from '../data/autor.ts';
import { habla } from './idioma.ts';
import { ruta, type Idioma } from './ruta.ts';

type Datos = Record<string, unknown>;
/** Dirección completa si se conoce el sitio; si no, la interna. */
export const enlace = (sitio: URL | undefined, r: string, idioma?: Idioma) => (sitio ? new URL(ruta(r, idioma), sitio).href : ruta(r, idioma));

export const deSitio = (sitio: URL | undefined, idioma: Idioma): Datos => ({
  '@type': 'WebSite', name: 'Pliega', url: enlace(sitio, '/', idioma), inLanguage: idioma,
  description: habla(idioma).t('Taller de origami en español, con figuras animadas paso a paso.', 'An origami workshop with models animated step by step.'),
  author: { '@type': 'Person', name: AUTOR.nombre, sameAs: AUTOR.perfiles.map((p) => p.url) },
});

export const deMigas = (sitio: URL | undefined, idioma: Idioma, migas: [string, string][]): Datos => ({
  '@type': 'BreadcrumbList',
  itemListElement: migas.map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: enlace(sitio, r, idioma) })),
});

export const deCatalogo = (sitio: URL | undefined, idioma: Idioma, figuras: Figura[]): Datos => ({
  '@type': 'ItemList', name: habla(idioma).t('Figuras de origami', 'Origami models'), numberOfItems: figuras.length,
  itemListElement: figuras.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f.nombre, url: enlace(sitio, `/figuras/${f.id}/`, idioma) })),
});

export const deLeccion = (sitio: URL | undefined, idioma: Idioma, f: Figura): Datos => {
  const { t } = habla(idioma);
  return {
    '@type': 'HowTo', name: t(`${f.nombre} de origami`, `Origami ${f.nombre}`), description: f.nota, inLanguage: idioma, image: enlace(sitio, `/og/${f.id}.png`),
    supply: [{ '@type': 'HowToSupply', name: t('Una hoja de papel cuadrada', 'One square sheet of paper') }],
    step: f.pasos.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.titulo, text: p.ayuda, url: enlace(sitio, `/figuras/${f.id}/#paso-${i + 1}`, idioma) })),
  };
};
