import type { Accion, Filtro, Op, P2, Pliegue } from '../lib/motor.ts';

export type Nivel = 'Fácil' | 'Medio' | 'Difícil';
export type Trama = 'liso' | 'asanoha' | 'seigaiha' | 'shippo' | 'ichimatsu' | 'yagasuri';
export interface Paso { ops: Accion[]; titulo: string; ayuda: string }
/** Detalles a lápiz sobre la figura terminada. */
export interface Trazo { d: string; relleno?: boolean; blanco?: boolean }

export interface Figura {
  id: string; nombre: string; ja: string; romaji: string; nivel: Nivel;
  color: string; fondo: string; trama: Trama;
  nota: string;
  forma: 'rombo' | 'cuadro';
  /** Cara hacia arriba al empezar. */
  cara: 0 | 1;
  pasos: Paso[];
  trazos?: Trazo[];
  /** Inclinación con la que mejor se ve terminada, en radianes. */
  vista?: { pitch: number; yaw: number };
}

// ---------- Vocabulario de pliegues ----------
type Extra = { solo?: Filtro; giro?: number; bajo?: Filtro };
type Sentido = Pliegue['sentido'];
/** Lleva el punto a hasta el punto b. */
export const lleva = (a: P2, b: P2, sentido: Sentido = 'valle', x: Extra = {}): Op => {
  const m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return { tipo: 'pliegue', p: m, q: [m[0] - (b[1] - a[1]), m[1] + (b[0] - a[0])], lado: a, sentido, ...x };
};
/** Dobla por la recta p-q lo que queda del lado indicado. */
export const recta = (p: P2, q: P2, lado: P2, sentido: Sentido = 'valle', x: Extra = {}): Op =>
  ({ tipo: 'pliegue', p, q, lado, sentido, ...x });
export const vuelta: Op = { tipo: 'vuelta' };
export const rota = (grados: number): Op => ({ tipo: 'rota', grados });
export const paso = (titulo: string, ayuda: string, ...ops: Accion[]): Paso => ({ titulo, ayuda, ops });
export const esp = ([x, y]: P2): P2 => [-x, y];
/** El mismo pliegue a izquierda y derecha, a la vez. `solo` puede distinguir los dos lados. */
export const par = (p: P2, q: P2, lado: P2, s: Sentido = 'valle', solo?: Filtro | [Filtro, Filtro]): Op[] => {
  const [i, d] = Array.isArray(solo) ? solo : [solo, solo];
  return [recta(p, q, lado, s, { solo: i }), recta(esp(p), esp(q), esp(lado), s, { solo: d })];
};
export const lados = (a: P2, b: P2): Op[] => [lleva(a, b), lleva(esp(a), esp(b))];

export const ojo = (x: number, y: number, r = 4) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

export const mitad = paso('Dobla la punta de arriba sobre la de abajo.', 'Haz coincidir las dos esquinas antes de marcar. Todo lo demás depende de este triángulo.', lleva([0, -100], [0, 100]));
export const mitadArriba = paso('Dobla la punta de abajo sobre la de arriba.', 'Haz coincidir las dos esquinas y marca el doblez del centro hacia fuera.', lleva([0, 100], [0, -100]));

// Medidas de la base de pájaro
export const H = 100 - 100 / Math.SQRT2;      // 29.29
export const arribaHoja: Filtro = (c) => c[1] < 0;
export const abajoHoja: Filtro = (c) => c[1] > 0;
// Los cuatro cuartos del rombo
export const cIzq: Filtro = (c) => c[0] < -Math.abs(c[1]);
export const cDer: Filtro = (c) => c[0] > Math.abs(c[1]);
export const cArr: Filtro = (c) => c[1] < -Math.abs(c[0]);
export const cAba: Filtro = (c) => c[1] > Math.abs(c[0]);
export const y = (...f: Filtro[]): Filtro => (c, i, n) => f.every((g) => g(c, i, n));

// Pliegue de pétalo de la grulla: los bordes van al centro y la punta sube.
export const petalo = (hoja: Filtro, izq: Filtro, der: Filtro): Op[] => [
  ...par([-H, H], [0, 100], [-50, 50], 'debajo', hoja),
  ...par([-H, H], [0, 100], [-50, 50], 'valle', [izq, der]),
];
export const sube = (hoja: Filtro) => recta([-H, H], [H, H], [0, 100], 'valle', { solo: hoja });
