/**
 * Motor de plegado.
 *
 * Cada faceta recuerda qué trozo de la hoja original es (`hoja`) y dónde está
 * ahora (`pos`). Todo pliegue es una reflexión de algunas capas sobre una recta,
 * así que el papel nunca se estira; `roturas` comprueba que tampoco se rasgue.
 *
 * Coordenadas: x a la derecha, y hacia abajo, z hacia quien mira.
 * El orden del arreglo es el orden de las capas: la última es la de encima.
 */
import { roturas } from './medidas.ts';

export type P2 = [number, number];
export type P3 = [number, number, number];

export interface Faceta {
  hoja: P2[];
  pos: P3[];
  /** 0 = se ve la cara de color, 1 = se ve la cara blanca. */
  cara: 0 | 1;
  /** Solo durante una animación. */
  mueve?: boolean;
  /** Lados que solo separan dos tiras de papel curvado: no son cantos. */
  falsos?: boolean[];
  /** Altura de su capa dentro de la tira, de 0 a 1. */
  capa?: number;
}

export type Filtro = (centro: P2, capa: number, total: number) => boolean;

export interface Pliegue {
  tipo: 'pliegue';
  p: P2;
  q: P2;
  /** Un punto del lado que se mueve. */
  lado: P2;
  /** `dentro` pasa entre las capas; `debajo` y `encima` quedan pegados a su propia capa. */
  sentido: 'valle' | 'monte' | 'dentro' | 'debajo' | 'encima';
  solo?: Filtro;
  /** Fracción de media vuelta; menos de 1 deja el papel levantado. */
  giro?: number;
  /** Mete lo que se mueve justo debajo de la primera capa que cumpla el filtro. */
  bajo?: Filtro;
}
export interface Vuelta { tipo: 'vuelta' }
export interface Rotacion { tipo: 'rota'; grados: number }
/** Marca un doblez sin mover el papel: separa capas para el siguiente pliegue. */
export interface Corte { tipo: 'marca'; p: P2; q: P2; solo?: Filtro }
export type Op = Pliegue | Vuelta | Rotacion | Corte;
/** Una acción es un pliegue o varios a la vez. */
export type Accion = Op | Op[];

export const EPS = 1e-6;

export const normal = (o: Pick<Pliegue, 'p' | 'q' | 'lado'>): [number, number, number] => {
  let nx = o.q[1] - o.p[1];
  let ny = o.p[0] - o.q[0];
  const l = Math.hypot(nx, ny);
  nx /= l; ny /= l;
  let c = nx * o.p[0] + ny * o.p[1];
  if (nx * o.lado[0] + ny * o.lado[1] < c) { nx = -nx; ny = -ny; c = -c; }
  return [nx, ny, c];
};

export const area = (p: ArrayLike<number>[]) =>
  Math.abs(p.reduce((s, a, i) => {
    const b = p[(i + 1) % p.length];
    return s + a[0] * b[1] - a[1] * b[0];
  }, 0)) / 2;

export const centro = (p: P2[]): P2 => [
  p.reduce((s, v) => s + v[0], 0) / p.length,
  p.reduce((s, v) => s + v[1], 0) / p.length,
];

/** Recorta la faceta por la recta y conserva a la vez la hoja y la posición. */
export function recorta(f: Faceta, n: [number, number, number], positivo: boolean): Faceta | null {
  const hoja: P2[] = [];
  const pos: P3[] = [];
  const d = f.pos.map((v) => (v[0] * n[0] + v[1] * n[1] - n[2]) * (positivo ? 1 : -1));
  for (let i = 0; i < d.length; i++) {
    const j = (i + 1) % d.length;
    if (d[i] >= -EPS) { hoja.push(f.hoja[i]); pos.push(f.pos[i]); }
    if ((d[i] > EPS && d[j] < -EPS) || (d[i] < -EPS && d[j] > EPS)) {
      const t = d[i] / (d[i] - d[j]);
      const m = (a: number, b: number) => a + (b - a) * t;
      hoja.push([m(f.hoja[i][0], f.hoja[j][0]), m(f.hoja[i][1], f.hoja[j][1])]);
      pos.push([m(f.pos[i][0], f.pos[j][0]), m(f.pos[i][1], f.pos[j][1]), m(f.pos[i][2], f.pos[j][2])]);
    }
  }
  return hoja.length > 2 && area(hoja) > 0.05 ? { hoja, pos, cara: f.cara } : null;
}

const otra = (c: 0 | 1): 0 | 1 => (c ? 0 : 1);

/** Cuánto se adelanta la punta al doblez: 0 sería una tabla rígida. */
const COMBA = 0.4;
interface Tira { de: number; a: number; ang: number; x: number; z: number }

/**
 * Perfil del papel en el aire, de la línea del doblez a la punta. Primero se levanta
 * la punta y el doblez se marca al final, como cuando se hace con los dedos.
 */
function perfil(largo: number, vuelta: number, t: number, tiras: number): Tira[] {
  const r: Tira[] = [];
  const h = largo / tiras;
  let x = 0, z = 0;
  for (let k = 0; k < tiras; k++) {
    const s = tiras > 1 ? k / (tiras - 1) : 1;
    let ang = vuelta * Math.min(1, Math.max(0, tiras > 1 ? t * (1 + COMBA) - COMBA * (1 - s) : t));
    // De canto justo no se sabe qué cara se ve.
    if (Math.abs(ang - Math.PI / 2) < 1e-4) ang = Math.PI / 2 + 1e-4;
    r.push({ de: k * h, a: k === tiras - 1 ? Infinity : (k + 1) * h, ang, x, z });
    x += h * Math.cos(ang); z += h * Math.sin(ang);
  }
  return r;
}

/**
 * Aplica una operación hasta la fracción t (0 a 1). Con `curva`, el papel se comba por el camino.
 * Con `juntas`, todas las capas suben a la vez: es lo que hace un pétalo, que tira de sus vecinas.
 */
export function aplica(estado: Faceta[], op: Op, t = 1, { curva = false, juntas = false } = {}): Faceta[] {
  if (op.tipo === 'vuelta') {
    const a = Math.PI * t;
    const pasado = t > 0.5;
    const r = estado.map<Faceta>((f) => ({
      hoja: f.hoja,
      pos: f.pos.map(([x, y, z]) => (t === 1 ? [-x, y, -z] : [x * Math.cos(a), y, x * Math.sin(a) + z * Math.cos(a)])),
      cara: pasado ? otra(f.cara) : f.cara,
    }));
    return pasado ? r.reverse() : r;
  }
  if (op.tipo === 'rota') {
    const a = (op.grados * Math.PI * t) / 180;
    const c = Math.cos(a), s = Math.sin(a);
    return estado.map((f) => ({ ...f, pos: f.pos.map<P3>(([x, y, z]) => [x * c - y * s, x * s + y * c, z]) }));
  }

  if (op.tipo === 'marca') {
    const r = normal({ p: op.p, q: op.q, lado: [op.p[0] + op.q[1] - op.p[1], op.p[1] + op.p[0] - op.q[0]] });
    return estado.flatMap((f, i) => (op.solo && !op.solo(centro(f.hoja), i, estado.length)
      ? [f]
      : [recorta(f, r, false), recorta(f, r, true)].filter((x): x is Faceta => x !== null)));
  }

  const n = normal(op);
  const giro = Math.PI * (op.giro ?? 1);
  const signo = !juntas && (op.sentido === 'monte' || op.sentido === 'debajo') ? -1 : 1;
  const quietas: Faceta[] = [];
  const partes: Faceta[] = [];
  const cortes: number[] = [];
  let primera = -1, ultima = 0;

  estado.forEach((f, i) => {
    // Lo que ya está en el aire pertenece a otro pliegue simultáneo.
    if (f.mueve || (op.solo && !op.solo(centro(f.hoja), i, estado.length))) { quietas.push(f); return; }
    const parte = recorta(f, n, true);
    const resto = recorta(f, n, false);
    if (parte && primera < 0) primera = quietas.length;
    if (resto) quietas.push(resto);
    if (!parte) return;
    cortes.push(quietas.length);
    ultima = quietas.length;
    partes.push(parte);
  });

  const lejos = ([x, y]: P3) => x * n[0] + y * n[1] - n[2];
  const largo = Math.max(0, ...partes.flatMap((f) => f.pos.map(lejos)));
  // Con muchas capas, menos tiras: el dibujo tiene que seguir siendo fluido.
  const tiras = curva && t < 1 ? Math.max(1, Math.min(22, Math.ceil(largo / 2.5), Math.ceil(110 / partes.length))) : 1;
  const mueven = perfil(largo, giro, t, tiras).flatMap(({ de, a, ang, x, z }) => {
    const tira = partes.flatMap<Faceta>((f) => {
      let p: Faceta | null = f;
      if (de > 0) p = recorta(p, [n[0], n[1], n[2] + de], true);
      if (p && a < Infinity) p = recorta(p, [n[0], n[1], n[2] + a], false);
      if (!p) return [];
      const d = p.pos.map(lejos);
      const enCorte = (v: number) => (de > 0 && Math.abs(v - de) < 1e-4) || Math.abs(v - a) < 1e-4;
      return [{
        hoja: p.hoja,
        pos: p.pos.map<P3>((v, i) => {
          const k = x + (d[i] - de) * Math.cos(ang) - d[i];
          return [v[0] + n[0] * k, v[1] + n[1] * k, t === 1 && giro === Math.PI ? v[2] : v[2] + signo * (z + (d[i] - de) * Math.sin(ang))];
        }),
        cara: ang > Math.PI / 2 ? otra(p.cara) : p.cara,
        mueve: t < 1,
        falsos: tiras > 1 ? d.map((v, i) => enCorte(v) && Math.abs(v - d[(i + 1) % d.length]) < 1e-4) : undefined,
      }];
    });
    // Las capas se invierten al pasar de la vertical; hacia dentro, cada una sigue junto a la suya.
    if (ang > Math.PI / 2 && op.sentido !== 'dentro') tira.reverse();
    return tiras > 1 ? tira.map((f, i) => ({ ...f, capa: (i + 1) / tira.length })) : tira;
  });
  if (juntas && giro * t <= Math.PI / 2) {
    // Hasta la vertical, cada capa sigue en su sitio del montón.
    const r = [...quietas];
    for (let i = mueven.length - 1; i >= 0; i--) r.splice(cortes[i], 0, mueven[i]);
    return r;
  }
  const techo = op.bajo ? quietas.findIndex((f, i) => op.bajo!(centro(f.hoja), i, quietas.length)) : -1;
  if (techo >= 0) return [...quietas.slice(0, techo), ...mueven, ...quietas.slice(techo)];
  if (op.sentido === 'monte') return [...mueven, ...quietas];
  if (op.sentido === 'valle') return [...quietas, ...mueven];
  if (op.sentido === 'encima') return [...quietas.slice(0, ultima), ...mueven, ...quietas.slice(ultima)];
  if (op.sentido === 'debajo') return [...quietas.slice(0, Math.max(0, primera)), ...mueven, ...quietas.slice(Math.max(0, primera))];
  const medio = cortes.length ? cortes[Math.floor((cortes.length - 1) / 2)] : quietas.length;
  return [...quietas.slice(0, medio), ...mueven, ...quietas.slice(medio)];
}

export function hojaInicial(forma: 'rombo' | 'cuadro', cara: 0 | 1): Faceta[] {
  const p: P2[] = forma === 'rombo'
    ? [[0, -100], [100, 0], [0, 100], [-100, 0]]
    : [[-70, -70], [70, -70], [70, 70], [-70, 70]];
  return [{ hoja: p, pos: p.map(([x, y]) => [x, y, 0]), cara }];
}

export const suave = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const soloMarca = (a: Accion) => [a].flat().every((op) => op.tipo === 'marca');

/** Qué acción del paso toca en t y cuánto lleva. Marcar no mueve el papel, así que no gasta tiempo. */
export function reloj(ops: Accion[], t: number): { i: number; u: number } {
  const total = movimientos(ops);
  let queda = Math.min(1, Math.max(0, t)) * total;
  for (let i = 0; i < ops.length; i++) {
    if (soloMarca(ops[i])) continue;
    if (queda < 1) return { i, u: queda };
    queda -= 1;
  }
  return { i: ops.length, u: 0 };
}
/** Cuántos gestos seguidos tiene un paso. */
export const movimientos = (ops: Accion[]) => ops.filter((a) => !soloMarca(a)).length || 1;

const etapas = new WeakMap<Accion[], Faceta[][]>();
/** El papel antes de cada acción del paso, y al final. */
export function tramos(estado: Faceta[], ops: Accion[]): Faceta[][] {
  let r = etapas.get(ops);
  if (!r || r[0] !== estado) {
    r = [estado];
    for (const accion of ops) r.push([accion].flat().reduce((e, op) => aplica(e, op), r[r.length - 1]));
    etapas.set(ops, r);
  }
  return r;
}

const tirones = new WeakMap<Op, boolean>();
/** En los pétalos unos pliegues tiran de otros: se mueven como menos se separe el papel. */
function tiran(estado: Faceta[], ops: Op[]): boolean {
  let r = tirones.get(ops[0]);
  if (r === undefined) {
    const [si, no] = [true, false].map((juntas) => roturas(ops.reduce((e, op) => aplica(e, op, 0.45, { juntas }), estado)));
    tirones.set(ops[0], (r = si < no));
  }
  return r;
}

/** Un paso puede encadenar varios pliegues; t recorre todos en orden, cada uno con su arranque y su frenada. */
export function aplicaPaso(estado: Faceta[], ops: Accion[], t = 1): Faceta[] {
  const { i, u } = t >= 1 ? { i: ops.length, u: 0 } : reloj(ops, t);
  let r = tramos(estado, ops)[i];
  if (u <= 0) return r;
  const varias = [ops[i]].flat();
  const petalo = varias.some((op) => op.tipo === 'pliegue' && (op.sentido === 'encima' || op.sentido === 'debajo'));
  const modo = petalo ? { juntas: tiran(r, varias) } : { curva: true };
  for (const op of varias) r = aplica(r, op, suave(u), modo);
  return r;
}
