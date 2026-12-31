import { figura } from '../data/figuras.ts';
import { dibuja } from '../lib/lienzo.ts';
import { ruta } from '../lib/ruta.ts';

// Enlaces de la versión anterior (#figuras, #taller)
const viejo = location.hash.slice(1);
if (viejo === 'figuras' || viejo === 'taller') location.replace(ruta(`/${viejo}/`));

const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;
const lienzo = $<HTMLCanvasElement>('#portada-lienzo');
const barra = $<HTMLInputElement>('#portada-pos');
const play = $<HTMLButtonElement>('#portada-play');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let f = figura('grulla')!;
let pos = quieto ? f.pasos.length : 0;
let anda = !quieto;
let antes = 0;

const pinta = () => {
  const fin = f.pasos.length;
  // Al terminar, la figura se inclina hacia su mejor ángulo.
  const k = f.vista ? Math.max(0, Math.min(1, pos - fin + 1)) : 0;
  const base = { pitch: 0.3, yaw: -0.18 };
  const vista = f.vista ? { pitch: base.pitch + (f.vista.pitch - base.pitch) * k, yaw: base.yaw + (f.vista.yaw - base.yaw) * k } : base;
  dibuja(lienzo, f, { posicion: pos, color: f.color === '#f4f6f5' ? '#dfe9ef' : f.color, trama: f.trama, vista, escala: 0.94 });
  barra.value = String(pos);
  barra.style.setProperty('--avance', `${(pos / fin) * 100}%`);
};
const estado = () => {
  play.dataset.anda = String(anda);
  play.setAttribute('aria-label', anda ? 'Pausar' : pos >= f.pasos.length ? 'Repetir' : 'Reproducir');
};
// Fuera de la pantalla no se dibuja nada: el desplazamiento tiene todo el equipo para él.
let aLaVista = true;
const cuadro = (t: number) => {
  if (!anda || !aLaVista) return;
  pos = Math.min(f.pasos.length, pos + Math.min(60, t - (antes || t)) / 900);
  antes = t;
  pinta();
  if (pos >= f.pasos.length) { anda = false; estado(); } else requestAnimationFrame(cuadro);
};
const arranca = () => { anda = true; antes = 0; estado(); requestAnimationFrame(cuadro); };

play.addEventListener('click', () => {
  if (anda) { anda = false; estado(); return; }
  if (pos >= f.pasos.length) pos = 0;
  arranca();
});
barra.addEventListener('input', () => { anda = false; pos = Number(barra.value); pinta(); estado(); });
document.querySelectorAll<HTMLButtonElement>('[data-figura]').forEach((b) => b.addEventListener('click', () => {
  f = figura(b.dataset.figura!)!;
  document.querySelectorAll('[data-figura]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  barra.max = String(f.pasos.length);
  $('#portada-nombre').textContent = f.nombre;
  lienzo.setAttribute('aria-label', `Una hoja que se pliega: ${f.nombre.toLowerCase()}`);
  const ir = $<HTMLAnchorElement>('#portada-ir');
  ir.href = ruta(`/figuras/${f.id}/`);
  ir.textContent = `Doblar ${/^(corazón|cisne)/i.test(f.nombre) ? 'el' : 'la'} ${f.nombre.toLowerCase()}`;
  pos = quieto ? f.pasos.length : 0;
  if (quieto) { pinta(); estado(); } else if (!anda) arranca(); else antes = 0;
}));
new ResizeObserver(pinta).observe(lienzo);
new IntersectionObserver(([x]) => {
  if (x.isIntersecting === aLaVista) return;
  aLaVista = x.isIntersecting;
  antes = 0;
  if (aLaVista && anda) requestAnimationFrame(cuadro);
}).observe(lienzo);
estado();
if (anda) setTimeout(() => anda && requestAnimationFrame(cuadro), 500);
