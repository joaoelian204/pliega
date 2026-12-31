/** Lienzo animado: dibuja una figura en cualquier punto de su plegado. */
import { estados } from '../data/figuras.ts';
import { type Figura, type Trama } from '../data/pliegues.ts';
import { BLANCO, TINTA } from './color.ts';
import { type Encuadre, encuadre, escena, porDetras, proyecta, type Vista } from './escena.ts';
import { flechaDe, lineaDe } from './medidas.ts';
import { aplicaPaso, type Faceta, type P2, type Pliegue, reloj, suave, tramos } from './motor.ts';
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

/** Cada trazo se guarda como puntos: así la perspectiva también dobla el dibujo. */
interface Linea { pts: P2[]; caja: [number, number, number, number] }
const conCaja = (pts: P2[]): Linea => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { pts, caja: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
};
const trazados = new Map<string, Linea[]>();
function puntos(d: string): Linea[] {
  let r = trazados.get(d);
  if (!r) {
    r = d.split(/(?=M)/).map((sub) => {
      if (/^M[-\d. L]+z?$/.test(sub)) {
        const pts = sub.replace(/^M|z$/g, '').split('L').map((v) => v.trim().split(' ').map(Number) as P2);
        return conCaja(sub.endsWith('z') ? [...pts, pts[0]] : pts);
      }
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', sub);
      const l = p.getTotalLength(), n = Math.max(2, Math.min(200, Math.ceil(l * 1.5)));
      return conCaja(Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength((l * i) / n); return [q.x, q.y] as P2; }));
    });
    trazados.set(d, r);
  }
  return r;
}
const hojas = new Map<string, Linea[]>();
/** La trama repetida sobre toda la hoja abierta. */
function hojaDe(trama: Exclude<Trama, 'liso'>): Linea[] {
  let r = hojas.get(trama);
  if (!r) {
    const { w, h, d } = TRAMAS[trama];
    r = [];
    for (let x = Math.floor(-100 / w) * w; x < 100; x += w) for (let y = Math.floor(-100 / h) * h; y < 100; y += h) {
      for (const l of puntos(d)) r.push(conCaja(l.pts.map((p) => [p[0] + x, p[1] + y])));
    }
    hojas.set(trama, r);
  }
  return r;
}

const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
/** Distancia del ojo: cerca, para que se note qué papel viene y cuál se va. */
const LEJOS = 430;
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
  const estado = t ? aplicaPaso(e[i], fig.pasos[i].ops, t) : e[i];

  // La cámara acompaña a la figura mientras encoge, y al papel cuando gira entero.
  const ops = fig.pasos[i]?.ops ?? [];
  const { i: j, u } = t ? reloj(ops, t) : { i: 0, u: 0 };
  const etapa = t ? tramos(e[i], ops) : [estado];
  const A = plano(etapa[j]), B = plano(etapa[Math.min(etapa.length - 1, j + 1)]), s = suave(u);
  const gira = u > 0 && [ops[j]].flat().some((op) => op.tipo === 'rota');
  const { cx, cy } = gira ? encuadre(estado) : { cx: mezcla(A.cx, B.cx, s), cy: mezcla(A.cy, B.cy, s) };
  const radio = mezcla(Math.max(A.r, 58), Math.max(B.r, 58), s);
  const k = (Math.min(w, h) * (o.escala ?? 0.8)) / 2 / mezcla(100, radio, 0.9);
  const vista: Vista = { ...o.vista, lejos: LEJOS, foco: [cx, cy] };
  const pr = proyecta(vista);
  const detras = porDetras(vista);
  ctx.translate(w / 2, h / 2);
  ctx.scale(k, k);

  const caras = escena(estado, o.color, vista);
  // Todos los contornos giran igual: si no, al sumarlos quedarían huecos en la sombra.
  const traza = (p: P2[], dx = 0) => {
    const q = p.reduce((s, a, j) => { const b = p[(j + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0) < 0 ? [...p].reverse() : p;
    q.forEach((v, j) => (j ? ctx.lineTo(v[0] + dx, v[1]) : ctx.moveTo(v[0] + dx, v[1])));
    ctx.closePath();
  };

  ctx.save();
  ctx.shadowColor = 'rgba(12,20,45,.3)'; ctx.shadowBlur = 9 * k * dpr; ctx.shadowOffsetX = 2 * k * dpr; ctx.shadowOffsetY = 5 * k * dpr;
  ctx.beginPath();
  for (const c of caras) traza(c.puntos);
  ctx.fillStyle = o.color; ctx.fill();
  ctx.restore();

  const tinta = tintaTrama(o.color);
  ctx.lineJoin = ctx.lineCap = 'round';
  // La sombra del papel levantado cae sobre el que sigue en la mesa.
  const conSombra = caras.filter((c) => c.sombra);
  const cae = conSombra.length ? caras.findIndex((c) => c.sombra) : -1;
  // Si varias capas comparten borde, solo da sombra la de encima.
  const vistos = new Set<string>();
  const bordes = caras.map(() => [] as [P2, P2][]);
  // Las tiras de una solapa curvada dan sombra juntas y antes de pintarse: si no, cada una mancha a su vecina.
  const base = caras.map((_, j) => j);
  caras.forEach((c, j) => { if (j && c.tira && caras[j - 1].tira) base[j] = base[j - 1]; });
  for (let j = caras.length - 1; j > 0; j--) for (const q of caras[j].cantos) {
    const clave = q.map((v) => `${Math.round(v[0])},${Math.round(v[1])}`).sort().join(' ');
    if (!vistos.has(clave)) { vistos.add(clave); bordes[base[j]].push(q); }
  }
  const ultima = caras.findLastIndex((c) => !c.aire);
  caras.forEach((c, j) => {
    if (j === cae) {
      ctx.save();
      ctx.beginPath();
      for (const q of caras) if (!q.aire) traza(q.puntos);
      ctx.clip();
      const fuera = 4000;
      ctx.shadowColor = 'rgba(12,20,45,.34)'; ctx.shadowBlur = 7 * k * dpr; ctx.shadowOffsetX = fuera * k * dpr;
      ctx.beginPath();
      for (const q of conSombra) traza(q.sombra!, -fuera);
      ctx.fillStyle = '#000'; ctx.fill();
      ctx.restore();
    }
    // Cada capa oscurece un poco la de debajo junto a su borde: así se cuentan los dobleces.
    if (bordes[j].length) {
      ctx.save();
      // Solo sobre papel ya pintado, sin recortar: es mucho más rápido.
      ctx.globalCompositeOperation = 'source-atop';
      ctx.beginPath();
      for (const [a, b] of bordes[j]) { ctx.moveTo(a[0] + 0.4, a[1] + 0.8); ctx.lineTo(b[0] + 0.4, b[1] + 0.8); }
      ctx.strokeStyle = 'rgba(12,16,40,.1)';
      for (const g of [7, 4.2, 2]) { ctx.lineWidth = g; ctx.stroke(); }
      ctx.restore();
    }
    ctx.beginPath(); traza(c.puntos);
    ctx.fillStyle = c.relleno; ctx.fill();
    ctx.strokeStyle = c.relleno; ctx.lineWidth = c.costura / k; ctx.stroke();
    if (c.color && o.trama !== 'liso') {
      const xs = c.hoja.map((v) => v[0]), ys = c.hoja.map((v) => v[1]);
      const [x0, y0, x1, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      ctx.save(); ctx.clip();
      ctx.beginPath();
      for (const l of hojaDe(o.trama)) {
        if (l.caja[0] > x1 || l.caja[2] < x0 || l.caja[1] > y1 || l.caja[3] < y0) continue;
        l.pts.forEach((v, q) => { const p = c.lleva(v[0], v[1]); if (q) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      }
      if (TRAMAS[o.trama].modo === 'relleno') { ctx.fillStyle = tinta; ctx.fill(); }
      else { ctx.strokeStyle = tinta; ctx.lineWidth = 0.9; ctx.stroke(); }
      ctx.restore();
    }
    ctx.beginPath();
    for (const [a, b] of c.cantos) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.strokeStyle = 'rgba(16,26,56,.42)'; ctx.lineWidth = 0.55; ctx.stroke();
    // Los detalles a lápiz están en la cara de delante.
    if (j === ultima && !detras && pos >= total - 1e-3) for (const q of fig.trazos ?? []) {
      const c2 = q.blanco ? BLANCO : TINTA;
      ctx.beginPath();
      for (const l of puntos(q.d)) l.pts.forEach((v, m) => { const p = pr([v[0], v[1], 0]); if (m) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      if (q.relleno) { ctx.fillStyle = c2; ctx.fill(); } else { ctx.strokeStyle = c2; ctx.lineWidth = 1.6; ctx.stroke(); }
    }
  });

  if (o.guia && !t && i < total) {
    for (const op of [fig.pasos[i].ops[0]].flat()) if (op.tipo === 'pliegue') guia(ctx, estado, op, pr, detras);
  }
}

function guia(ctx: CanvasRenderingContext2D, estado: Faceta[], op: Pliegue, pr: (v: number[]) => P2, detras: boolean) {
  const l = lineaDe(estado, op);
  const f = flechaDe(estado, op);
  ctx.save();
  ctx.lineCap = 'butt';
  if (l) {
    const [a, b] = l.map((p) => pr([p[0], p[1], 0]));
    // Un valle visto por detrás es un monte, y al revés.
    const raya = (op.sentido === 'valle') !== detras ? [5, 3] : [6, 2, 1.2, 2, 1.2, 2];
    const trazo = (c: string, g: number, d: number[]) => { ctx.strokeStyle = c; ctx.lineWidth = g; ctx.setLineDash(d); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
    trazo('rgba(253,253,251,.95)', 3, []);
    trazo('#c9283e', 1.5, raya);
  }
  if (f) {
    const [a, b] = f;
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d > 6) {
      const lado = dx * a[1] - dy * a[0] > 0 ? 1 : -1;
      const alto = op.sentido === 'dentro' ? 0 : op.sentido === 'monte' || op.sentido === 'debajo' ? -1 : 1;
      // La flecha sigue el camino del papel: salta por encima de la hoja o pasa por detrás.
      const arco = Array.from({ length: 25 }, (_, i) => {
        const s = i / 24, c = s * (1 - s) * d;
        return pr([a[0] + dx * s - (dy / d) * 0.56 * lado * c, a[1] + dy * s + (dx / d) * 0.56 * lado * c, alto * 1.3 * c]);
      });
      const oculta = alto !== 0 && alto < 0 !== detras;
      const p = arco[24], cuello = arco.findLast((v) => Math.hypot(v[0] - p[0], v[1] - p[1]) > 7) ?? arco[0];
      const ang = Math.atan2(p[1] - cuello[1], p[0] - cuello[0]);
      const punta = () => {
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(p[0], p[1]);
        for (const g of [-0.45, 0.45]) ctx.lineTo(p[0] - 8 * Math.cos(ang + g), p[1] - 8 * Math.sin(ang + g));
        ctx.closePath();
      };
      ctx.lineCap = ctx.lineJoin = 'round';
      const pinta = (c: string, g: number, relleno: string) => {
        ctx.strokeStyle = c; ctx.lineWidth = g; ctx.setLineDash(oculta ? [1.5, 4] : []);
        ctx.beginPath(); arco.filter((v) => Math.hypot(v[0] - p[0], v[1] - p[1]) > 6).forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.stroke();
        punta(); ctx.fillStyle = relleno; ctx.fill(); ctx.stroke();
      };
      pinta('rgba(253,253,251,.95)', 3.8, BLANCO);
      pinta(TINTA, 1.6, oculta ? BLANCO : TINTA);
    }
  }
  ctx.restore();
}
