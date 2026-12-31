/** Del papel plegado a las caras que se ven, con su luz y sus cantos, desde cualquier lado. */
import { BLANCO, matiz } from './color.ts';
import { afin } from './medidas.ts';
import type { Faceta, P2, P3 } from './motor.ts';

export interface Vista {
  pitch: number; yaw: number;
  /** Distancia del ojo al papel. Sin ella no hay perspectiva. */
  lejos?: number;
  /** Punto que queda en el origen del dibujo. */
  foco?: P2;
}
export interface Encuadre { cx: number; cy: number; r: number }
export const PLANA: Vista = { pitch: 0, yaw: 0 };

const punto = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cruz = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Ejes de la pantalla en coordenadas del papel: derecha, abajo y hacia el ojo. */
const ejes = (v: Vista): [P3, P3, P3] => {
  const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
  return [[cy, 0, sy], [sy * sp, cp, -cy * sp], [-sy * cp, sp, cy * cp]];
};
export const proyecta = (v: Vista) => {
  const [ex, ey, ez] = ejes(v);
  const [fx, fy] = v.foco ?? [0, 0];
  return ([x, y, z = 0]: ArrayLike<number> & Iterable<number>): P2 => {
    const p: P3 = [x - fx, y - fy, z];
    // Lo que se acerca crece y lo que se aleja encoge: así se distingue delante de detrás.
    const k = v.lejos ? v.lejos / (v.lejos - punto(p, ez)) : 1;
    return [punto(p, ex) * k, punto(p, ey) * k];
  };
};
const ojo = (v: Vista): P3 => {
  const e = ejes(v)[2], d = v.lejos ?? 1e5;
  return [e[0] * d + (v.foco?.[0] ?? 0), e[1] * d + (v.foco?.[1] ?? 0), e[2] * d];
};
/** ¿Se está mirando el papel por detrás? */
export const porDetras = (v: Vista) => ojo(v)[2] < 0;

export interface Cara {
  puntos: P2[]; relleno: string; color: boolean; matriz: number[]; cantos: [P2, P2][];
  /** De la hoja abierta a la pantalla. */
  lleva: (u: number, v: number) => P2;
  hoja: P2[];
  /** Separada de la mesa. */
  aire: boolean;
  /** Trozo de una solapa curvada. */
  tira: boolean;
  /** Ancho en píxeles del trazo que tapa la junta con la faceta vecina. */
  costura: number;
  /** Su sombra sobre el papel, si está del lado de quien mira. */
  sombra?: P2[];
}

interface Plano { n: P3; c: number; frente: boolean; base: boolean; de: number; a: number; pts: P3[] }

/**
 * Orden para pintar de lo más lejano a lo más cercano. Las capas de un mismo plano
 * siguen el orden del papel (al revés si se mira por detrás); los planos distintos
 * se comparan entre sí.
 */
function ordena(estado: Faceta[], normales: P3[], o: P3): number[] {
  const planos: Plano[] = [];
  estado.forEach((f, i) => {
    const n = normales[i], c = punto(n, f.pos[0]);
    const u = planos[planos.length - 1];
    if (u && punto(u.n, n) > 1 - 1e-6 && Math.abs(u.c - c) < 0.05) { u.a = i + 1; u.pts.push(...f.pos); return; }
    planos.push({ n, c, frente: punto(n, o) > c, base: n[2] > 1 - 1e-6 && Math.abs(c) < 0.05, de: i, a: i + 1, pts: [...f.pos] });
  });
  const lado = (p: Plano, q: Plano) => {
    let min = Infinity, max = -Infinity;
    for (const v of q.pts) { const d = punto(p.n, v) - p.c; if (d < min) min = d; if (d > max) max = d; }
    const s = min > -0.3 && max > 0.3 ? 1 : max < 0.3 && min < -0.3 ? -1 : 0;
    return p.frente ? s : -s;
  };
  const antes = (p: Plano, q: Plano) => {
    if (punto(p.n, q.n) > 1 - 1e-6 && Math.abs(p.c - q.c) < 0.05) return p.frente;
    // Lo que se mueve entre capas conserva su sitio en el montón.
    if (p.base !== q.base) return (p.base ? p : q).frente;
    const s = lado(p, q) || -lado(q, p);
    return s ? s > 0 : o[2] > 0;
  };
  const m = planos.length;
  const tras: number[][] = planos.map(() => []);
  const faltan = new Array<number>(m).fill(0);
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) {
    const [x, y] = antes(planos[i], planos[j]) ? [i, j] : [j, i];
    tras[x].push(y); faltan[y]++;
  }
  const orden: number[] = [];
  const quedan = planos.map((_, i) => i);
  if (o[2] < 0) quedan.reverse();
  while (quedan.length) {
    const k = Math.max(0, quedan.findIndex((i) => faltan[i] <= 0));
    const [i] = quedan.splice(k, 1);
    for (const j of tras[i]) faltan[j]--;
    const p = planos[i];
    for (let q = p.de; q < p.a; q++) orden.push(p.frente ? q : p.a - 1 - (q - p.de));
  }
  return orden;
}

/** Luz desde arriba a la izquierda, fija respecto a quien mira. */
const LUZ: P3 = [-0.348, -0.497, 0.795];

export function escena(estado: Faceta[], color: string, vista: Vista = PLANA): Cara[] {
  const pr = proyecta(vista);
  const o = ojo(vista);
  const [vx, vy, vz] = ejes(vista);
  const luz = [0, 1, 2].map((i) => vx[i] * LUZ[0] + vy[i] * LUZ[1] + vz[i] * LUZ[2]) as P3;
  const marcos = estado.map((f) => {
    const mapa = afin(f.hoja, f.pos);
    const [c, a, b] = [mapa([0, 0]), mapa([1, 0]), mapa([0, 1])] as P3[];
    const ex: P3 = [a[0] - c[0], a[1] - c[1], a[2] - c[2]], ey: P3 = [b[0] - c[0], b[1] - c[1], b[2] - c[2]];
    let n = cruz(ex, ey);
    // `cara` y el orden de las capas se cuentan desde arriba (z positiva).
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
    const en = (u: number, v: number): P3 => [c[0] + ex[0] * u + ey[0] * v, c[1] + ex[1] * u + ey[1] * v, c[2] + ex[2] * u + ey[2] * v];
    return { ex, n, en };
  });
  const detras = o[2] < 0;
  return ordena(estado, marcos.map((m) => m.n), o).map((i) => {
    const f = estado[i];
    const { ex, n, en } = marcos[i];
    const frente = punto(n, o) > punto(n, f.pos[0]);
    const cara = frente ? f.cara : 1 - f.cara;
    const [po, px, py] = [en(0, 0), en(1, 0), en(0, 1)].map(pr);
    // Cada orientación recibe un poco más o menos de luz, como el papel de verdad.
    const claro = Math.max(0, punto(n, luz) * (frente ? 1 : -1));
    const k = 0.055 * Math.cos(Math.atan2(ex[1], ex[0]) + 0.7) + Math.max(-0.34, Math.min(0.1, 0.55 * (claro - LUZ[2])));
    const cantos: [P2, P2][] = [];
    f.hoja.forEach((a, m) => {
      if (f.falsos?.[m]) return;
      const b = f.hoja[(m + 1) % f.hoja.length];
      const c: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const aqui = en(c[0], c[1]);
      // Un corte sin doblez no es un canto: la faceta vecina sigue en el mismo plano.
      const sigue = estado.some((g, h) => {
        if (h === i || g.cara !== f.cara || !!g.mueve !== !!f.mueve) return false;
        // Primero lo barato: si no están en el mismo plano, no hace falta mirar los bordes.
        const e2 = marcos[h].ex;
        if (Math.abs(ex[0] - e2[0]) + Math.abs(ex[1] - e2[1]) + Math.abs(ex[2] - e2[2]) >= 0.01) return false;
        const alli = marcos[h].en(c[0], c[1]);
        if (Math.hypot(aqui[0] - alli[0], aqui[1] - alli[1]) >= 0.01) return false;
        return g.hoja.some((p, q) => {
          const r = g.hoja[(q + 1) % g.hoja.length];
          const l = Math.hypot(r[0] - p[0], r[1] - p[1]);
          if (l < 1e-6) return false;
          const d = Math.abs((c[0] - p[0]) * (r[1] - p[1]) - (c[1] - p[1]) * (r[0] - p[0])) / l;
          const u = ((c[0] - p[0]) * (r[0] - p[0]) + (c[1] - p[1]) * (r[1] - p[1])) / l;
          return d < 1e-3 && u > -1e-3 && u < l + 1e-3;
        });
      });
      if (sigue) return;
      const p = pr(f.pos[m]), q = pr(f.pos[(m + 1) % f.pos.length]);
      // Entre tiras, el canto se alarga un poco: la costura de la vecina se lo comería.
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = [(0.6 * (q[0] - p[0])) / l, (0.6 * (q[1] - p[1])) / l];
      const ini = f.falsos?.at(m - 1) ? 1 : 0, fin = f.falsos?.[(m + 1) % f.hoja.length] ? 1 : 0;
      cantos.push([[p[0] - u[0] * ini, p[1] - u[1] * ini], [q[0] + u[0] * fin, q[1] + u[1] * fin]]);
    });
    const alto = f.pos.reduce((s, v) => (Math.abs(v[2]) > Math.abs(s) ? v[2] : s), 0);
    const aire = Math.abs(alto) > 0.05;
    return {
      puntos: f.pos.map(pr),
      relleno: matiz(cara ? BLANCO : color, cara ? Math.min(0, k * 0.9 - 0.045) : k),
      color: cara === 0,
      matriz: [px[0] - po[0], px[1] - po[1], py[0] - po[0], py[1] - po[1], po[0], po[1]],
      cantos,
      lleva: (u, v) => pr(en(u, v)),
      hoja: f.hoja,
      aire,
      tira: !!f.capa,
      // Las capas de encima tapan un poco más, para que no asome el filo de las de abajo.
      costura: f.capa ? 0.2 + 1.1 * (frente ? f.capa : 1 - f.capa) : 0.8,
      sombra: aire && alto < 0 === detras && Math.abs(luz[2]) > 0.25
        ? f.pos.map((v) => pr([v[0] - (luz[0] * v[2]) / luz[2], v[1] - (luz[1] * v[2]) / luz[2], 0])) : undefined,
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
