/** Del papel plegado a las caras que se ven, con su luz y sus cantos. */
import { BLANCO, matiz } from './color.ts';
import { afin } from './medidas.ts';
import type { Faceta, P2 } from './motor.ts';

export interface Vista { pitch: number; yaw: number }
export interface Encuadre { cx: number; cy: number; r: number }
export const PLANA: Vista = { pitch: 0, yaw: 0 };

export const proyecta = (v: Vista) => {
  const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
  return ([x, y, z = 0]: ArrayLike<number> & Iterable<number>): P2 => {
    const w = -x * sy + z * cy;
    return [x * cy + z * sy, y * cp - w * sp];
  };
};

export interface Cara { puntos: P2[]; relleno: string; color: boolean; matriz: number[]; cantos: [P2, P2][] }

export function escena(estado: Faceta[], color: string, vista: Vista = PLANA): Cara[] {
  const pr = proyecta(vista);
  const mapas = estado.map((f) => afin(f.hoja, f.pos));
  const ejes = mapas.map((mapa) => mapa([1, 0]));
  return estado.map((f, i) => {
    const o = mapas[i]([0, 0]), ex = mapas[i]([1, 0]), ey = mapas[i]([0, 1]);
    const [po, px, py] = [o, ex, ey].map((v) => pr(v as unknown as number[]));
    // Cada orientación recibe un poco más o menos de luz, como el papel de verdad.
    const giro = Math.atan2(ex[1] - o[1], ex[0] - o[0]);
    const alza = Math.abs(ex[2] - o[2]) + Math.abs(ey[2] - o[2]);
    const k = 0.055 * Math.cos(giro * 1.0 + 0.7) - 0.16 * Math.min(1, alza);
    const base = f.cara ? BLANCO : color;
    const cantos: [P2, P2][] = [];
    f.hoja.forEach((a, m) => {
      const b = f.hoja[(m + 1) % f.hoja.length];
      const c: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const aqui = mapas[i](c);
      // Un corte sin doblez no es un canto: la faceta vecina sigue en el mismo plano.
      const sigue = estado.some((g, j) => {
        if (j === i || g.cara !== f.cara || !!g.mueve !== !!f.mueve) return false;
        // Primero lo barato: si no están en el mismo plano, no hace falta mirar los bordes.
        const e2 = ejes[j];
        if (Math.hypot(ex[0] - e2[0], ex[1] - e2[1], ex[2] - e2[2]) >= 0.01) return false;
        const alli = mapas[j](c);
        if (Math.hypot(aqui[0] - alli[0], aqui[1] - alli[1]) >= 0.01) return false;
        const enLado = g.hoja.some((p, q) => {
          const r = g.hoja[(q + 1) % g.hoja.length];
          const l = Math.hypot(r[0] - p[0], r[1] - p[1]);
          if (l < 1e-6) return false;
          const d = Math.abs((c[0] - p[0]) * (r[1] - p[1]) - (c[1] - p[1]) * (r[0] - p[0])) / l;
          const u = ((c[0] - p[0]) * (r[0] - p[0]) + (c[1] - p[1]) * (r[1] - p[1])) / l;
          return d < 1e-3 && u > -1e-3 && u < l + 1e-3;
        });
        return enLado;
      });
      if (!sigue) cantos.push([pr(f.pos[m]), pr(f.pos[(m + 1) % f.pos.length])]);
    });
    return {
      puntos: f.pos.map(pr),
      relleno: matiz(base, f.cara ? Math.min(0, k * 0.9 - 0.045) : k),
      color: f.cara === 0,
      matriz: [px[0] - po[0], px[1] - po[1], py[0] - po[0], py[1] - po[1], po[0], po[1]],
      cantos,
    };
  });
}

/** Quita las caras tapadas del todo: el dibujo queda igual y pesa mucho menos. */
export function visibles(caras: Cara[], paso = 0.7): Cara[] {
  const pintado = new Set<number>();
  const quedan: Cara[] = [];
  for (const c of [...caras].reverse()) {
    const p = c.puntos;
    const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]);
    let ve = false;
    for (let j = Math.ceil(Math.min(...ys) / paso); j * paso <= Math.max(...ys); j++) {
      for (let i = Math.ceil(Math.min(...xs) / paso); i * paso <= Math.max(...xs); i++) {
        const x = i * paso, y = j * paso;
        let dentro = false;
        for (let a = 0, b = p.length - 1; a < p.length; b = a++) {
          if (p[a][1] > y !== p[b][1] > y && x < ((p[b][0] - p[a][0]) * (y - p[a][1])) / (p[b][1] - p[a][1]) + p[a][0]) dentro = !dentro;
        }
        const clave = i * 4096 + j;
        if (dentro && !pintado.has(clave)) { pintado.add(clave); ve = true; }
      }
    }
    if (ve) quedan.push(c);
  }
  return quedan.reverse();
}

export function encuadre(estado: Faceta[], vista: Vista = PLANA): Encuadre {
  const pr = proyecta(vista);
  const pts = estado.flatMap((f) => f.pos.map(pr));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { cx: (a + b) / 2, cy: (c + d) / 2, r: Math.max(b - a, d - c) / 2 };
}
