import { figura, type Trama } from '../data/figuras.ts';
import { sobre } from '../lib/color.ts';
import { cuenta, noSeguir, type Que } from '../lib/cuenta.ts';
import { DETRAS, dura, entre, sentido, vistaDe } from '../lib/camara.ts';
import { dePagina } from '../lib/idioma.ts';
import { porDetras, type Vista } from '../lib/escena.ts';
import { dibuja } from '../lib/lienzo.ts';
import { NOMBRES_TRAMA } from '../lib/tramas.ts';
import { guarda, lee } from '../lib/progreso.ts';

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const f = figura($('.leccion').dataset.id!)!;
const n = f.pasos.length;
const { idioma, t: di } = dePagina();
const nombre = $('.leccion').dataset.nombre!;
/** Los textos ya están escritos en la página, en su idioma. */
const escrito = (i: number, que: 'h3' | 'p') => $(`#paso-${i + 1} ${que}`).textContent!;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const previo = lee().figuras[f.id];
const hex = /^#[0-9a-f]{6}$/i;
let pos = Math.max(0, Math.min(n, Math.round(Number(previo?.paso)) || 0));
let color = previo?.color && hex.test(previo.color) ? previo.color : f.color;
let trama: Trama = previo?.trama && previo.trama in NOMBRES_TRAMA ? (previo.trama as Trama) : f.trama;
let vista = vistaDe(f, pos);
/** Vista elegida a mano. Sin ella, la cámara acompaña al doblez. */
let libre: Vista | null = null;
let giro: { de: Vista; t0: number } | null = null;
let anda = 0;

const lienzo = $<HTMLCanvasElement>('#lienzo');
const barra = $<HTMLInputElement>('#posicion');
const deFrente = (v: Vista) => v.pitch === 0 && v.yaw === 0;
const rotulo = (id: string, t: string) => { if ($(id).textContent !== t) $(id).textContent = t; };
const pinta = () => {
  const meta = libre ?? vistaDe(f, pos);
  const u = giro ? Math.min(1, (performance.now() - giro.t0) / 900) : 1;
  vista = giro ? entre(giro.de, meta, u * u * (3 - 2 * u)) : meta;
  if (u >= 1) giro = null;
  // Si el papel también se mueve, ya hay quien pide el siguiente cuadro.
  if (giro && !anda) requestAnimationFrame(pinta);
  rotulo('#ver-plano', deFrente(meta) ? di('Ver inclinada', 'Tilted view') : di('Ver de frente', 'Flat view'));
  rotulo('#lado', porDetras(vista) ? di('Parte de atrás', 'Back side') : di('Parte de delante', 'Front side'));
  $('#lado').toggleAttribute('data-detras', porDetras(vista));
  rotulo('#ver-detras', porDetras(meta) ? di('Ver por delante', 'See the front') : di('Ver por detrás', 'See the back'));
  dibuja(lienzo, f, { posicion: pos, color, trama, vista, guia: true, escala: innerWidth <= 900 ? 0.94 : 0.84 });
  barra.value = String(pos);
  barra.style.setProperty('--avance', `${(pos / n) * 100}%`);
};
/** Gira el papel hasta la vista pedida, por el camino corto. */
const gira = (a: Vista | null) => {
  const meta = a ?? vistaDe(f, pos);
  const vueltas = Math.round((vista.yaw - meta.yaw) / (2 * Math.PI)) * 2 * Math.PI;
  libre = a;
  giro = quieto ? null : { de: { pitch: vista.pitch, yaw: vista.yaw - vueltas }, t0: performance.now() };
  pinta();
};
/** Suma una sola vez por figura y navegador. Sin contador en la página, no hace nada. */
const opinion = document.querySelector<HTMLElement>('#opinion');
const contado = new Set<Que>(Array.isArray(previo?.contado) ? previo.contado : []);
const opinada = () => contado.has('gusto') || contado.has('no-gusto');
const yaOpino = opinada();
const suma = (que: Que) => {
  if (!opinion || contado.has(que)) return;
  contado.add(que);
  guarda(f.id, { contado: [...contado] });
  cuenta(que, f.id);
};
const texto = () => {
  const fin = pos >= n - 1e-3;
  const i = Math.min(n - 1, Math.floor(pos + 1e-3));
  const hacia = sentido(f.pasos[i], idioma);
  rotulo('#cual', fin ? di('Figura terminada', 'Finished model') : `${di(`Paso ${i + 1} de ${n}`, `Step ${i + 1} of ${n}`)}${hacia ? ` · ${hacia}` : ''}`);
  rotulo('#titulo', fin ? di('¡Lo conseguiste!', 'You did it!') : escrito(i, 'h3'));
  rotulo('#ayuda', fin ? di(`Una hoja, tus manos y ${n} pasos.`, `One sheet, your hands and ${n} steps.`) + (f.trazos ? di(' Dibuja los detalles con un lápiz.', ' Draw the details with a pencil.') : '') : escrito(i, 'p'));
  $<HTMLButtonElement>('#antes').disabled = pos <= 0;
  $<HTMLButtonElement>('#despues').disabled = fin;
  $('#ver').textContent = anda ? di('Pausar', 'Pause') : fin ? di('Verla otra vez', 'Replay') : di('Ver el doblez', 'Watch');
  $('#fin').hidden = !fin;
  if (opinion) opinion.hidden = yaOpino;
  lienzo.setAttribute('aria-label', fin ? di(`${nombre}, terminada`, `${nombre}, finished`) : di(`${nombre}, antes del paso ${i + 1}`, `${nombre}, before step ${i + 1}`));
  document.querySelectorAll<HTMLElement>('[data-paso]').forEach((b) => {
    const p = Number(b.dataset.paso);
    b.toggleAttribute('data-hecho', p < pos - 1e-3);
    if (p === Math.floor(pos + 1e-3)) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
  document.querySelectorAll<HTMLElement>('[data-color]').forEach((b) => {
    const si = b.dataset.color === color;
    b.setAttribute('aria-pressed', String(si));
    if (si) $('#color-nombre').textContent = b.dataset.nombre!;
  });
  document.querySelectorAll<HTMLElement>('[data-trama]').forEach((b) => {
    const si = b.dataset.trama === trama;
    b.setAttribute('aria-pressed', String(si));
    if (si) $('#trama-nombre').textContent = b.getAttribute('aria-label');
  });
  $('.tramas').style.setProperty('--c', color);
  $('.tramas').style.color = sobre(color);
};
const salva = () => {
  const fin = pos >= n - 1e-3;
  guarda(f.id, { paso: Math.floor(pos + 1e-3), color, trama, ...(fin ? { lista: true } : {}) });
  if (noSeguir()) return;
  if (pos > 0) suma('empezo');
  if (fin) suma('termino');
};
const para = () => { cancelAnimationFrame(anda); anda = 0; };
const cierraPatron = () => { $('#patron').hidden = true; lienzo.classList.remove('tapado'); $('#ver-patron').setAttribute('aria-pressed', 'false'); $('#ver-patron').textContent = di('Ver hoja abierta', 'Crease pattern'); };

/** Lleva la posición a un destino al ritmo de cada paso, para poder seguirlo con las manos. */
function anima(hasta: number, prisa = 1) {
  para(); cierraPatron();
  if (quieto) { pos = hasta; pinta(); salva(); texto(); return; }
  const va = Math.sign(hasta - pos);
  let previo = performance.now(), paso = -1;
  const cuadro = (t: number) => {
    const i = Math.max(0, Math.min(n - 1, va > 0 ? Math.floor(pos + 1e-9) : Math.ceil(pos - 1e-9) - 1));
    const ms = dura(f.pasos[i]) * ($<HTMLInputElement>('#lento').checked ? 2 : 1);
    pos += (va * Math.max(0, Math.min(60, t - previo)) * prisa) / ms;
    previo = t;
    const llega = (hasta - pos) * va <= 0;
    if (llega) { pos = hasta; anda = 0; salva(); } else anda = requestAnimationFrame(cuadro);
    pinta();
    if (llega || Math.floor(pos + 1e-3) !== paso) { paso = Math.floor(pos + 1e-3); texto(); }
  };
  anda = requestAnimationFrame(cuadro);
  texto();
}
const ver = () => {
  if (anda) { para(); salva(); texto(); return; }
  if (pos >= n - 1e-3) { pos = 0; anima(n); return; }
  anima(Math.floor(pos + 1e-3) + 1);
};
/** Un paso adelante se ve entero; los saltos largos y la vuelta atrás van más ligeros. */
const ir = (p: number) => {
  const q = Math.max(0, Math.min(n, p));
  if (q !== pos) anima(q, q > pos && q - pos <= 1 ? 1 : 2 * Math.max(1, Math.abs(q - pos)));
};
const atras = () => ir(Math.ceil(pos - 1e-3) - 1);
const adelante = () => ir(Math.floor(pos + 1e-3) + 1);

$('#ver').addEventListener('click', ver);
$('#antes').addEventListener('click', atras);
$('#despues').addEventListener('click', adelante);
barra.addEventListener('input', () => { para(); cierraPatron(); pos = Number(barra.value); pinta(); texto(); });
barra.addEventListener('change', salva);
$('#reinicia').addEventListener('click', () => { if (libre) gira(null); ir(0); });
document.querySelectorAll<HTMLElement>('[data-paso]').forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.paso))));
document.querySelectorAll<HTMLElement>('[data-color]').forEach((b) => b.addEventListener('click', () => { color = b.dataset.color!; pinta(); texto(); salva(); }));
document.querySelectorAll<HTMLElement>('[data-trama]').forEach((b) => b.addEventListener('click', () => { trama = b.dataset.trama as Trama; pinta(); texto(); salva(); }));

opinion?.querySelectorAll<HTMLElement>('[data-opina]').forEach((b) => b.addEventListener('click', () => {
  if (opinada()) return;
  suma(b.dataset.opina as Que);
  opinion.querySelector('div')!.remove();
  opinion.querySelector('p')!.textContent = di('Gracias, tu respuesta ayuda a mejorar Pliega.', 'Thank you, your answer helps improve Pliega.');
}));

const plano = $('#ver-plano');
const reverso = $('#ver-detras');
plano.addEventListener('click', () => gira(deFrente(vista) ? null : { pitch: 0, yaw: 0 }));
reverso.addEventListener('click', () => gira(porDetras(vista) ? null : DETRAS));
$('#ver-patron').addEventListener('click', () => {
  if (!$('#patron').hidden) { cierraPatron(); return; }
  para(); texto();
  $('#patron').hidden = false; lienzo.classList.add('tapado');
  $('#ver-patron').setAttribute('aria-pressed', 'true'); $('#ver-patron').textContent = di('Ver figura', 'See the model');
});

let toma: [number, number, number, number] | null = null;
lienzo.addEventListener('pointerdown', (e) => { toma = [e.clientX, e.clientY, vista.pitch, vista.yaw]; lienzo.setPointerCapture(e.pointerId); });
lienzo.addEventListener('pointermove', (e) => {
  if (!toma) return;
  // A los lados da la vuelta entera; arriba y abajo se para antes de quedar cabeza abajo.
  giro = null;
  libre = { pitch: Math.max(-1.4, Math.min(1.4, toma[2] + (e.clientY - toma[1]) * 0.008)), yaw: toma[3] + (e.clientX - toma[0]) * 0.01 };
  if (!anda) pinta();
});
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) lienzo.addEventListener(t, () => { toma = null; });
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, button, a, select')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); adelante(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); atras(); }
  if (e.code === 'Space') { e.preventDefault(); ver(); }
});
new ResizeObserver(pinta).observe(lienzo);
pinta(); texto();
