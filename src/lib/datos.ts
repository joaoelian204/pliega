/** Datos estructurados (schema.org) para que los buscadores entiendan cada página. */
import type { Figura } from '../data/figuras.ts';
import { AUTOR } from '../data/autor.ts';
import { ruta } from './ruta.ts';

type Datos = Record<string, unknown>;
/** Dirección completa si se conoce el sitio; si no, la interna. */
export const enlace = (sitio: URL | undefined, r: string) => (sitio ? new URL(ruta(r), sitio).href : ruta(r));

export const deSitio = (sitio?: URL): Datos => ({
  '@type': 'WebSite', name: 'Pliega', url: enlace(sitio, '/'), inLanguage: 'es', description: 'Taller de origami en español, con figuras animadas paso a paso.',
  author: { '@type': 'Person', name: AUTOR.nombre, sameAs: AUTOR.perfiles.map((p) => p.url) },
});

export const deMigas = (sitio: URL | undefined, migas: [string, string][]): Datos => ({
  '@type': 'BreadcrumbList',
  itemListElement: migas.map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: enlace(sitio, r) })),
});

export const deCatalogo = (sitio: URL | undefined, figuras: Figura[]): Datos => ({
  '@type': 'ItemList', name: 'Figuras de origami', numberOfItems: figuras.length,
  itemListElement: figuras.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f.nombre, url: enlace(sitio, `/figuras/${f.id}/`) })),
});

export const deLeccion = (sitio: URL | undefined, f: Figura): Datos => ({
  '@type': 'HowTo', name: `${f.nombre} de origami`, description: f.nota, inLanguage: 'es', image: enlace(sitio, `/og/${f.id}.png`),
  supply: [{ '@type': 'HowToSupply', name: 'Una hoja de papel cuadrada' }],
  step: f.pasos.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.titulo, text: p.ayuda, url: enlace(sitio, `/figuras/${f.id}/#paso-${i + 1}`) })),
});
