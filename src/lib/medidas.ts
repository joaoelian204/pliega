/** Lecturas sobre el papel ya plegado: dónde está cada punto, si se rasgó y qué dobleces tiene. */
import { centro, EPS, type Faceta, normal, type P2, type Pliegue, recorta } from './motor.ts';

/** Transformación afín de la hoja a la posición actual: [a b c d e f] por eje. */
export function afin(hoja: P2[], pos: ArrayLike<number>[]): (p: P2) => number[] {
  let k = 2;
  const cr = (i: number) =>
    (hoja[1][0] - hoja[0][0]) * (hoja[i][1] - hoja[0][1]) - (hoja[i][0] - hoja[0][0]) * (hoja[1][1] - hoja[0][1]);
  for (let i = 2; i < hoja.length; i++) if (Math.abs(cr(i)) > Math.abs(cr(k))) k = i;
  const det = cr(k);
  const [o, a, b] = [hoja[0], hoja[1], hoja[k]];
  return ([x, y]) => {
    const u = ((x - o[0]) * (b[1] - o[1]) - (b[0] - o[0]) * (y - o[1])) / det;
    const v = ((a[0] - o[0]) * (y - o[1]) - (x - o[0]) * (a[1] - o[1])) / det;
    return Array.from(pos[0], (w, i) => w + u * (pos[1][i] - w) + v * (pos[k][i] - w));
  };
}

const enBorde = (p: P2, poli: P2[]) => poli.some((a, i) => {
  const b = poli[(i + 1) % poli.length];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (l < 1e-9) return false;
  const u = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l;
  const d = Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / l;
  return d < 1e-3 && u > 1e-3 && u < l - 1e-3;
});

/** Mayor separación entre facetas que comparten borde en la hoja. 0 = papel intacto. */
export function roturas(estado: Faceta[]): number {
  const mapas = estado.map((f) => afin(f.hoja, f.pos));
  let peor = 0;
  estado.forEach((f, i) => f.hoja.forEach((a, k) => {
    const b = f.hoja[(k + 1) % f.hoja.length];
    for (let s = 1; s < 8; s++) {
      const p: P2 = [a[0] + ((b[0] - a[0]) * s) / 8, a[1] + ((b[1] - a[1]) * s) / 8];
      const q = mapas[i](p);
      estado.forEach((g, j) => {
        if (j === i || !enBorde(p, g.hoja)) return;
        const r = mapas[j](p);
        peor = Math.max(peor, Math.hypot(q[0] - r[0], q[1] - r[1], q[2] - r[2]));
      });
    }
  }));
  return peor;
}

export interface Marca { a: P2; b: P2; tipo: 'valle' | 'monte' }

/** Patrón de pliegues (展開図): la hoja abierta con los dobleces de la figura. */
export function patron(estado: Faceta[]): Marca[] {
  const marcas: Marca[] = [];
  estado.forEach((f, i) => estado.forEach((g, j) => {
    if (j <= i || f.cara === g.cara) return;
    for (let k = 0; k < f.hoja.length; k++) {
      const a = f.hoja[k], b = f.hoja[(k + 1) % f.hoja.length];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 1e-3) continue;
      const ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
      for (let m = 0; m < g.hoja.length; m++) {
        const c = g.hoja[m], d = g.hoja[(m + 1) % g.hoja.length];
        const dist = (p: P2) => Math.abs((p[0] - a[0]) * uy - (p[1] - a[1]) * ux);
        if (dist(c) > 1e-3 || dist(d) > 1e-3) continue;
        const s = [c, d].map((p) => (p[0] - a[0]) * ux + (p[1] - a[1]) * uy).sort((x, y) => x - y);
        const de = Math.max(0, s[0]), hasta = Math.min(l, s[1]);
        if (hasta - de < 0.05) continue;
        // g está encima. Si lo blanco queda dentro, el doblez es un valle.
        marcas.push({
          a: [a[0] + ux * de, a[1] + uy * de],
          b: [a[0] + ux * hasta, a[1] + uy * hasta],
          tipo: f.cara === 1 ? 'valle' : 'monte',
        });
      }
    }
  }));
  return marcas;
}

/** Tramo visible de la recta de un pliegue sobre las capas que afecta. */
export function lineaDe(estado: Faceta[], op: Pliegue): [P2, P2] | null {
  const n = normal(op);
  const dx = -n[1], dy = n[0];
  let min = Infinity, max = -Infinity;
  estado.forEach((f, i) => {
    if (op.solo && !op.solo(centro(f.hoja), i, estado.length)) return;
    if (!recorta(f, n, true)) return;
    f.pos.forEach((a, k) => {
      const b = f.pos[(k + 1) % f.pos.length];
      const da = a[0] * n[0] + a[1] * n[1] - n[2], db = b[0] * n[0] + b[1] * n[1] - n[2];
      if ((da > EPS && db > EPS) || (da < -EPS && db < -EPS)) return;
      const t = Math.abs(da - db) < EPS ? 0 : da / (da - db);
      const s = (a[0] + (b[0] - a[0]) * t) * dx + (a[1] + (b[1] - a[1]) * t) * dy;
      min = Math.min(min, s); max = Math.max(max, s);
    });
  });
  if (max - min < 1) return null;
  const at = (s: number): P2 => [n[0] * n[2] + dx * s, n[1] * n[2] + dy * s];
  return [at(min), at(max)];
}

/** Punto más alejado de la recta y su destino: sirve para dibujar la flecha. */
export function flechaDe(estado: Faceta[], op: Pliegue): [P2, P2] | null {
  const n = normal(op);
  let mejor: P2 | null = null, lejos = 1;
  estado.forEach((f, i) => {
    if (op.solo && !op.solo(centro(f.hoja), i, estado.length)) return;
    f.pos.forEach((v) => {
      const d = v[0] * n[0] + v[1] * n[1] - n[2];
      if (d > lejos + EPS) { lejos = d; mejor = [v[0], v[1]]; }
    });
  });
  if (!mejor) return null;
  const m = mejor as P2;
  return [m, [m[0] - 2 * lejos * n[0], m[1] - 2 * lejos * n[1]]];
}
