/** Lienzo animado: dibuja una figura en cualquier punto de su plegado. */
import { estados } from '../data/figuras.ts';
import { type Figura, type Trama } from '../data/pliegues.ts';
import { BLANCO, TINTA } from './color.ts';
import { type Encuadre, encuadre, escena, proyecta, type Vista } from './escena.ts';
import { flechaDe, lineaDe } from './medidas.ts';
import { aplicaPaso, type Faceta, type P2, type Pliegue } from './motor.ts';
import { tintaTrama, TRAMAS } from './tramas.ts';

export interface Opciones {
  posicion: number;
  color: string;
  trama: Trama;
  vista: Vista;
  /** Dibuja la línea y la flecha del pliegue que toca. */
  guia?: boolean;
  tinta?: string;
  /** Parte del lado menor que ocupa la hoja. */
  escala?: number;
}

const caminos = new Map<string, Path2D>();
const mosaicos = new Map<string, CanvasPattern | null>();
function mosaico(ctx: CanvasRenderingContext2D, trama: Exclude<Trama, 'liso'>, tinta: string) {
  const clave = trama + tinta;
  if (!mosaicos.has(clave)) {
    const t = TRAMAS[trama], k = 6;
    const c = document.createElement('canvas');
    c.width = Math.round(t.w * k); c.height = Math.round(t.h * k);
    const x = c.getContext('2d')!;
    x.scale(c.width / t.w, c.height / t.h);
    const p = new Path2D(t.d);
    if (t.modo === 'relleno') { x.fillStyle = tinta; x.fill(p); }
    else { x.strokeStyle = tinta; x.lineWidth = 0.9; x.stroke(p); }
    const m = ctx.createPattern(c, 'repeat');
    m?.setTransform(new DOMMatrix().scale(t.w / c.width, t.h / c.height));
    mosaicos.set(clave, m);
  }
  return mosaicos.get(clave)!;
}

const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const planos = new WeakMap<Faceta[], Encuadre>();
const plano = (e: Faceta[]) => {
  if (!planos.has(e)) planos.set(e, encuadre(e));
  return planos.get(e)!;
};

export function dibuja(lienzo: HTMLCanvasElement, fig: Figura, o: Opciones) {
  const { width: w, height: h } = lienzo.getBoundingClientRect();
  if (!w || !h) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (lienzo.width !== W || lienzo.height !== H) { lienzo.width = W; lienzo.height = H; }
  const ctx = lienzo.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const e = estados(fig), total = fig.pasos.length;
  const pos = Math.max(0, Math.min(total, o.posicion));
  const i = Math.min(total, Math.floor(pos + 1e-6));
  const t = pos - i < 1e-3 ? 0 : pos - i;
  const estado = t ? aplicaPaso(e[i], fig.pasos[i].ops, suave(t)) : e[i];

  // La cámara acompaña a la figura mientras encoge.
  const A = plano(e[i]), B = plano(e[Math.min(total, i + 1)]), s = suave(t);
  const cx = mezcla(A.cx, B.cx, s), cy = mezcla(A.cy, B.cy, s);
  const radio = mezcla(Math.max(A.r, 58), Math.max(B.r, 58), s);
  const k = (Math.min(w, h) * (o.escala ?? 0.8)) / 2 / mezcla(100, radio, 0.9);
  const centro = proyecta(o.vista)([cx, cy, 0]);
  ctx.translate(w / 2 - centro[0] * k, h / 2 - centro[1] * k);
  ctx.scale(k, k);

  const caras = escena(estado, o.color, o.vista);
  const traza = (p: P2[]) => { ctx.beginPath(); p.forEach((v, q) => (q ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.closePath(); };

  ctx.save();
  ctx.shadowColor = 'rgba(12,20,45,.3)'; ctx.shadowBlur = 9 * k * dpr; ctx.shadowOffsetX = 2 * k * dpr; ctx.shadowOffsetY = 5 * k * dpr;
  ctx.beginPath();
  for (const c of caras) { c.puntos.forEach((v, q) => (q ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.closePath(); }
  ctx.fillStyle = o.color; ctx.fill();
  ctx.restore();

  const tinta = tintaTrama(o.color);
  ctx.lineJoin = ctx.lineCap = 'round';
  for (const c of caras) {
    traza(c.puntos);
    ctx.fillStyle = c.relleno; ctx.fill();
    ctx.strokeStyle = c.relleno; ctx.lineWidth = 0.35; ctx.stroke();
    if (c.color && o.trama !== 'liso') {
      const m = mosaico(ctx, o.trama, tinta);
      if (m) {
        ctx.save(); ctx.clip();
        ctx.transform(...(c.matriz as [number, number, number, number, number, number]));
        ctx.fillStyle = m; ctx.fillRect(-105, -105, 210, 210);
        ctx.restore();
      }
    }
    ctx.beginPath();
    for (const [a, b] of c.cantos) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.strokeStyle = 'rgba(16,26,56,.42)'; ctx.lineWidth = 0.55; ctx.stroke();
  }

  const pr = proyecta(o.vista);
  if (pos >= total - 1e-3 && fig.trazos) {
    const [ox, ux, uy] = [[0, 0, 0], [1, 0, 0], [0, 1, 0]].map(pr);
    ctx.save();
    ctx.transform(ux[0] - ox[0], ux[1] - ox[1], uy[0] - ox[0], uy[1] - ox[1], ox[0], ox[1]);
    for (const q of fig.trazos) {
      if (!caminos.has(q.d)) caminos.set(q.d, new Path2D(q.d));
      const p = caminos.get(q.d)!;
      const c = q.blanco ? BLANCO : TINTA;
      if (q.relleno) { ctx.fillStyle = c; ctx.fill(p); } else { ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.stroke(p); }
    }
    ctx.restore();
  }

  if (o.guia && !t && i < total) {
    for (const op of [fig.pasos[i].ops[0]].flat()) if (op.tipo === 'pliegue') guia(ctx, estado, op, pr);
  }
}

function guia(ctx: CanvasRenderingContext2D, estado: Faceta[], op: Pliegue, pr: (v: number[]) => P2) {
  const l = lineaDe(estado, op);
  const f = flechaDe(estado, op);
  ctx.save();
  ctx.lineCap = 'butt';
  if (l) {
    const [a, b] = l.map((p) => pr([p[0], p[1], 0]));
    const raya = op.sentido === 'valle' ? [5, 3] : [6, 2, 1.2, 2, 1.2, 2];
    const trazo = (c: string, g: number, d: number[]) => { ctx.strokeStyle = c; ctx.lineWidth = g; ctx.setLineDash(d); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
    trazo('rgba(253,253,251,.95)', 3, []);
    trazo('#c9283e', 1.5, raya);
  }
  if (f) {
    const [a, b] = f.map((p) => pr([p[0], p[1], 0]));
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d > 6) {
      const lado = dx * a[1] - dy * a[0] > 0 ? 1 : -1;
      const m: P2 = [(a[0] + b[0]) / 2 - (dy * 0.28 * lado), (a[1] + b[1]) / 2 + (dx * 0.28 * lado)];
      const ang = Math.atan2(b[1] - m[1], b[0] - m[0]);
      const pinta = (c: string, g: number) => {
        ctx.setLineDash([]); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = c; ctx.lineWidth = g;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]);
        ctx.moveTo(b[0] - 6 * Math.cos(ang - 0.5), b[1] - 6 * Math.sin(ang - 0.5)); ctx.lineTo(b[0], b[1]);
        ctx.lineTo(b[0] - 6 * Math.cos(ang + 0.5), b[1] - 6 * Math.sin(ang + 0.5)); ctx.stroke();
      };
      pinta('rgba(253,253,251,.95)', 3.6);
      pinta(TINTA, 1.5);
    }
  }
  ctx.restore();
}
