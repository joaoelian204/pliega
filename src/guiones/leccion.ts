import { figura, type Trama } from '../data/figuras.ts';
import { sobre } from '../lib/color.ts';
import { cuenta, noSeguir, type Que } from '../lib/cuenta.ts';
import { dibuja } from '../lib/lienzo.ts';
import { NOMBRES_TRAMA } from '../lib/tramas.ts';
import { guarda, lee } from '../lib/progreso.ts';

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const f = figura($('.leccion').dataset.id!)!;
const n = f.pasos.length;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const previo = lee().figuras[f.id];
const hex = /^#[0-9a-f]{6}$/i;
let pos = Math.max(0, Math.min(n, Math.round(Number(previo?.paso)) || 0));
let color = previo?.color && hex.test(previo.color) ? previo.color : f.color;
let trama: Trama = previo?.trama && previo.trama in NOMBRES_TRAMA ? (previo.trama as Trama) : f.trama;
const inclinada = { pitch: 0.28, yaw: -0.14 };
const deFrente = { pitch: 0, yaw: 0 };
let vista = { ...(pos === n && f.vista ? f.vista : inclinada) };
let girada = false;
let anda = 0;

const lienzo = $<HTMLCanvasElement>('#lienzo');
const barra = $<HTMLInputElement>('#posicion');
const pinta = () => {
  dibuja(lienzo, f, { posicion: pos, color, trama, vista, guia: true, escala: innerWidth <= 900 ? 0.94 : 0.84 });
  barra.value = String(pos);
  barra.style.setProperty('--avance', `${(pos / n) * 100}%`);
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
  const pon = (id: string, t: string) => { if ($(id).textContent !== t) $(id).textContent = t; };
  pon('#cual', fin ? 'Figura terminada' : `Paso ${i + 1} de ${n}`);
  pon('#titulo', fin ? '¡Lo conseguiste!' : f.pasos[i].titulo);
  pon('#ayuda', fin ? `Una hoja, tus manos y ${n} pasos.${f.trazos ? ' Dibuja los detalles con un lápiz.' : ''}` : f.pasos[i].ayuda);
  $<HTMLButtonElement>('#antes').disabled = pos <= 0;
  $<HTMLButtonElement>('#despues').disabled = fin;
  $('#ver').textContent = anda ? 'Pausar' : fin ? 'Verla otra vez' : 'Ver el doblez';
  $('#fin').hidden = !fin;
  if (opinion) opinion.hidden = yaOpino;
  lienzo.setAttribute('aria-label', fin ? `${f.nombre}, terminada` : `${f.nombre}, antes del paso ${i + 1}`);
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
  document.querySelectorAll<HTMLElement>('[data-trama]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.trama === trama)));
  $('#trama-nombre').textContent = `${NOMBRES_TRAMA[trama][0]}, ${NOMBRES_TRAMA[trama][2]}`;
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
const cierraPatron = () => { $('#patron').hidden = true; lienzo.classList.remove('tapado'); $('#ver-patron').setAttribute('aria-pressed', 'false'); $('#ver-patron').textContent = 'Ver hoja abierta'; };

/** Lleva la posición a un destino, animando el papel. */
function anima(hasta: number, ms: number) {
  para(); cierraPatron();
  const de = pos, v0 = { ...vista };
  const v1 = girada ? v0 : hasta >= n && f.vista ? f.vista : inclinada;
  if (quieto) { pos = hasta; vista = { ...v1 }; pinta(); salva(); texto(); return; }
  const t0 = performance.now();
  const paso = (t: number) => {
    const u = Math.max(0, Math.min(1, (t - t0) / ms));
    pos = de + (hasta - de) * u;
    if (!girada) vista = { pitch: v0.pitch + (v1.pitch - v0.pitch) * u, yaw: v0.yaw + (v1.yaw - v0.yaw) * u };
    pinta();
    if (u < 1) anda = requestAnimationFrame(paso);
    else { anda = 0; pos = hasta; pinta(); salva(); texto(); }
  };
  anda = requestAnimationFrame(paso);
  texto();
}
const dura = () => {
  const i = Math.min(n - 1, Math.floor(pos + 1e-3));
  return (1100 + 500 * (f.pasos[i].ops.length - 1)) * ($<HTMLInputElement>('#lento').checked ? 2.4 : 1) * (i + 1 - pos);
};
const ver = () => {
  if (anda) { para(); salva(); texto(); return; }
  if (pos >= n - 1e-3) { pos = 0; anima(n, quieto ? 0 : 900 * n); return; }
  anima(Math.floor(pos + 1e-3) + 1, dura());
};
const ir = (p: number) => { const q = Math.max(0, Math.min(n, p)); if (q !== pos) anima(q, Math.min(900, 420 * Math.abs(q - pos))); };
const atras = () => ir(Math.ceil(pos - 1e-3) - 1);
const adelante = () => ir(Math.floor(pos + 1e-3) + 1);

$('#ver').addEventListener('click', ver);
$('#antes').addEventListener('click', atras);
$('#despues').addEventListener('click', adelante);
barra.addEventListener('input', () => { para(); cierraPatron(); pos = Number(barra.value); pinta(); texto(); });
barra.addEventListener('change', salva);
$('#reinicia').addEventListener('click', () => { girada = false; ir(0); });
document.querySelectorAll<HTMLElement>('[data-paso]').forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.paso))));
document.querySelectorAll<HTMLElement>('[data-color]').forEach((b) => b.addEventListener('click', () => { color = b.dataset.color!; pinta(); texto(); salva(); }));
document.querySelectorAll<HTMLElement>('[data-trama]').forEach((b) => b.addEventListener('click', () => { trama = b.dataset.trama as Trama; pinta(); texto(); salva(); }));

opinion?.querySelectorAll<HTMLElement>('[data-opina]').forEach((b) => b.addEventListener('click', () => {
  if (opinada()) return;
  suma(b.dataset.opina as Que);
  opinion.querySelector('div')!.remove();
  opinion.querySelector('p')!.textContent = 'Gracias, tu respuesta ayuda a mejorar Pliega.';
}));

const plano = $('#ver-plano');
plano.addEventListener('click', () => {
  const recta = vista.pitch === 0 && vista.yaw === 0;
  vista = { ...(recta ? inclinada : deFrente) };
  girada = !recta;
  plano.textContent = recta ? 'Ver de frente' : 'Ver inclinada';
  pinta();
});
$('#ver-patron').addEventListener('click', () => {
  if (!$('#patron').hidden) { cierraPatron(); return; }
  para(); texto();
  $('#patron').hidden = false; lienzo.classList.add('tapado');
  $('#ver-patron').setAttribute('aria-pressed', 'true'); $('#ver-patron').textContent = 'Ver figura';
});

let toma: [number, number, number, number] | null = null;
lienzo.addEventListener('pointerdown', (e) => { toma = [e.clientX, e.clientY, vista.pitch, vista.yaw]; lienzo.setPointerCapture(e.pointerId); });
lienzo.addEventListener('pointermove', (e) => {
  if (!toma) return;
  const tope = (v: number) => Math.max(-1, Math.min(1, v));
  vista = { pitch: tope(toma[2] + (e.clientY - toma[1]) * 0.006), yaw: tope(toma[3] + (e.clientX - toma[0]) * 0.006) };
  girada = true; plano.textContent = 'Ver de frente';
  pinta();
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
