/** Catálogo completo. Cada archivo de `figuras/` agrupa un nivel; aquí se juntan y se calculan sus estados. */
import { aplicaPaso, hojaInicial, type Faceta } from '../lib/motor.ts';
import { dificiles } from './figuras/dificiles.ts';
import { facilesAnimales } from './figuras/faciles-animales.ts';
import { facilesObjetos } from './figuras/faciles-objetos.ts';
import { mediasAnimales } from './figuras/medias-animales.ts';
import { mediasObjetos } from './figuras/medias-objetos.ts';
import type { Figura } from './pliegues.ts';

export type { Figura, Nivel, Paso, Trama, Trazo } from './pliegues.ts';

/** Alterna dos listas para que animales y objetos no salgan en bloque. */
const mezcla = (a: Figura[], b: Figura[]) =>
  Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter((f): f is Figura => !!f);

export const figuras: Figura[] = [
  ...mezcla(facilesObjetos, facilesAnimales),
  ...mezcla(mediasAnimales, mediasObjetos),
  ...dificiles,
];

export const figura = (id: string) => figuras.find((f) => f.id === id);

const memoria = new Map<string, Faceta[][]>();
/** El papel antes de empezar y después de cada paso. */
export function estados(f: Figura): Faceta[][] {
  let e = memoria.get(f.id);
  if (!e) {
    e = [hojaInicial(f.forma, f.cara)];
    for (const p of f.pasos) e.push(aplicaPaso(e[e.length - 1], p.ops));
    memoria.set(f.id, e);
  }
  return e;
}
