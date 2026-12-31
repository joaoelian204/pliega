/** Tramas tradicionales japonesas, calculadas como trazos que se repiten. */
import type { Trama } from '../data/pliegues.ts';
import { luminancia } from './color.ts';
import type { P2 } from './motor.ts';

export interface Dibujo { w: number; h: number; d: string; modo: 'trazo' | 'relleno' }
const n = (v: number) => +v.toFixed(2);
const linea = (pts: P2[]) => 'M' + pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L');

function asanoha(): Dibujo {
  const s = 26, h = (s * Math.sqrt(3)) / 2;
  let d = '';
  const tri = (a: P2, b: P2, c: P2) => {
    const g: P2 = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
    d += linea([a, b, c, a]) + [a, b, c].map((v) => linea([g, v])).join('');
  };
  tri([0, 0], [s, 0], [s / 2, h]);
  tri([-s / 2, h], [s / 2, h], [0, 0]);
  tri([s / 2, h], [s * 1.5, h], [s, 0]);
  tri([0, 2 * h], [s, 2 * h], [s / 2, h]);
  tri([-s / 2, h], [s / 2, h], [0, 2 * h]);
  tri([s / 2, h], [s * 1.5, h], [s, 2 * h]);
  return { w: s, h: 2 * h, d, modo: 'trazo' };
}
function seigaiha(): Dibujo {
  const r = 12;
  let d = '';
  const tapa = (x: number, y: number, cx: number, cy: number) =>
    ([[-r, r / 2], [r, r / 2], [0, r]] as P2[]).some(([dx, dy]) => Math.hypot(x - cx - dx, y - cy - dy) < r - 0.01);
  for (const [cx, cy] of [[0, 0], [2 * r, 0], [r, r / 2], [0, r], [2 * r, r], [r, 1.5 * r]] as P2[]) {
    for (const q of [r, r * 0.68, r * 0.36]) {
      let tramo: P2[] = [];
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI + (Math.PI * i) / 24;
        const p: P2 = [cx + q * Math.cos(a), cy + q * Math.sin(a)];
        if (tapa(p[0], p[1], cx, cy)) { if (tramo.length > 1) d += linea(tramo); tramo = []; } else tramo.push(p);
      }
      if (tramo.length > 1) d += linea(tramo);
    }
  }
  return { w: 2 * r, h: r, d, modo: 'trazo' };
}
function shippo(): Dibujo {
  const t = 18, r = t / Math.SQRT2;
  const d = ([[0, 0], [t, 0], [0, t], [t, t]] as P2[])
    .map(([x, y]) => `M${n(x - r)} ${y}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`).join('');
  return { w: t, h: t, d, modo: 'trazo' };
}
export const TRAMAS: Record<Exclude<Trama, 'liso'>, Dibujo> = {
  asanoha: asanoha(),
  seigaiha: seigaiha(),
  shippo: shippo(),
  ichimatsu: { w: 20, h: 20, d: 'M0 0L10 0L10 10L0 10zM10 10L20 10L20 20L10 20z', modo: 'relleno' },
  yagasuri: { w: 20, h: 24, d: 'M0 0L5 6L5 18L0 12zM10 0L5 6L5 18L10 12zM10 12L15 6L15 18L10 24zM20 12L15 6L15 18L20 24z', modo: 'relleno' },
};
export const NOMBRES_TRAMA: Record<Trama, [string, string, string, string, string]> = {
  liso: ['Liso', '無地', 'sin dibujo', 'Plain', 'no pattern'],
  asanoha: ['Asanoha', '麻の葉', 'hoja de cáñamo', 'Asanoha', 'hemp leaf'],
  seigaiha: ['Seigaiha', '青海波', 'olas del mar', 'Seigaiha', 'sea waves'],
  shippo: ['Shippō', '七宝', 'siete tesoros', 'Shippō', 'seven treasures'],
  ichimatsu: ['Ichimatsu', '市松', 'damero', 'Ichimatsu', 'checkerboard'],
  yagasuri: ['Yagasuri', '矢絣', 'plumas de flecha', 'Yagasuri', 'arrow feathers'],
};
export const tintaTrama = (color: string) => (luminancia(color) > 0.6 ? 'rgba(23,38,75,.24)' : 'rgba(255,255,255,.38)');
