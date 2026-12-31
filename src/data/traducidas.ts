/** Las figuras con sus textos en el idioma pedido. Solo se usa al construir: al navegador no llegan las dos versiones. */
import type { Idioma } from '../lib/ruta.ts';
import { figuras, type Figura, type Nivel } from './figuras.ts';
import { ingles } from './ingles.ts';

const enIngles: Figura[] = figuras.map((f) => {
  const en = ingles[f.id];
  if (!en || en.pasos.length !== f.pasos.length) throw new Error(`Falta la traducción de ${f.id} en src/data/ingles.ts, o no tiene ${f.pasos.length} pasos`);
  return { ...f, nombre: en.nombre, nota: en.nota, pasos: f.pasos.map((p, i) => ({ ...p, titulo: en.pasos[i][0], ayuda: en.pasos[i][1] })) };
});
export const figurasDe = (idioma: Idioma) => (idioma === 'en' ? enIngles : figuras);
export const figuraDe = (id: string, idioma: Idioma) => figurasDe(idioma).find((f) => f.id === id)!;

const NIVELES: Record<Nivel, string> = { 'Fácil': 'Easy', 'Medio': 'Medium', 'Difícil': 'Hard' };
export const nivelDe = (n: Nivel, idioma: Idioma) => (idioma === 'en' ? NIVELES[n] : n);
