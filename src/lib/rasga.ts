/** Papel que se rasga al pulsarlo: hojas enteras y esquinas dobladas. */
import { suena } from './sonido.ts';

type P = [number, number];

const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const limpiezas = new Set<() => void>();
const azar = (a: number, b: number) => a + Math.random() * (b - a);
const poli = (ps: P[]) => `polygon(${ps.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;

/** Borde irregular entre dos puntos: una ondulación larga y dientes pequeños. */
const rotura = (a: P, b: P, paso: number, vaiven: number): P[] => {
  const largo = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(4, Math.round(largo / paso));
  const [nx, ny] = [-(b[1] - a[1]) / largo, (b[0] - a[0]) / largo];
  const fase = azar(0, 6);
  return Array.from({ length: n + 1 }, (_, i): P => {
    const k = i / n;
    const d = i === 0 || i === n ? 0 : Math.sin(fase + k * 7) * vaiven + azar(-vaiven, vaiven) * 0.6;
    return [a[0] + (b[0] - a[0]) * k + nx * d, a[1] + (b[1] - a[1]) * k + ny * d];
  });
};
const capa = (clase: string, corte?: string) => {
  const d = document.createElement('div');
  d.className = clase;
  if (corte) d.style.clipPath = corte;
  return d;
};
const guarda = (limpia: () => void) => {
  const una = () => { limpiezas.delete(una); limpia(); };
  limpiezas.add(una);
  return una;
};

/** Rasga la hoja de abajo arriba por donde se pulsó. Sin punto (teclado) o en la esquina, se va la esquina. */
const rasgaHoja = (hoja: HTMLElement, clienteX: number | null, clienteY: number) => {
  const caja = hoja.parentElement!;
  const [w, h] = [hoja.offsetWidth, hoja.offsetHeight];
  const r = hoja.getBoundingClientRect();
  const m = Math.min(h, w * 0.5);
  const x = clienteX === null ? w : clienteX - r.left;
  const enEsquina = clienteX === null || (x > w - m * 0.45 && clienteY - r.top > h - m * 0.45);
  const abajo = enEsquina ? w - m * 1.3 : Math.min(w * 0.88, Math.max(w * 0.1, x - m * 0.1));
  const arriba = enEsquina ? w - m * 0.12 : Math.min(w * 0.94, abajo + m * 0.25);
  const corte = rotura([arriba, 0], [abajo, h], 9, 5);
  const vuelta = [...corte].reverse();

  const trozo = (cara: P[], fibra: P[]) => {
    const t = capa('trozo');
    const c = capa('trozo-cara', poli(cara));
    const copia = hoja.cloneNode(true) as HTMLElement;
    copia.removeAttribute('href');
    copia.removeAttribute('id');
    c.append(copia);
    t.append(capa('trozo-fibra', poli(fibra)), c);
    t.setAttribute('aria-hidden', 'true');
    t.inert = true;
    t.style.transformOrigin = `${arriba}px 0`;
    return t;
  };
  // La fibra blanca del papel asoma a cada lado del corte.
  const izq = trozo([[0, 0], ...corte, [0, h]], [...corte.map(([a, b]): P => [a - 8, b]), ...vuelta.map(([a, b]): P => [a + azar(2, 7), b])]);
  const der = trozo([...corte, [w, h], [w, 0]], [...corte.map(([a, b]): P => [a + 8, b]), ...vuelta.map(([a, b]): P => [a - azar(2, 7), b])]);
  caja.append(izq, der);
  caja.classList.add('rota');

  const giro = Math.min(8, (Math.atan(80 / Math.max(w - abajo, 1)) * 180) / Math.PI);
  der.animate([
    { transform: 'none', easing: 'cubic-bezier(.3, 0, .3, 1)' },
    { transform: `rotate(${-giro}deg)`, opacity: 1, offset: 0.5, easing: 'cubic-bezier(.6, 0, 1, .7)' },
    { transform: `translate(${m * 0.12}px, ${h * 0.8 + 60}px) rotate(${-giro * 2.1}deg)`, opacity: 0.85 },
  ], { duration: 640, fill: 'forwards' });
  izq.animate([
    { transform: 'none', easing: 'cubic-bezier(.3, 0, .3, 1)' },
    { transform: `translateX(-10px) rotate(${giro * 0.16}deg)`, offset: 0.5 },
    { transform: `translateX(-14px) rotate(${giro * 0.2}deg)` },
  ], { duration: 640, fill: 'forwards' });
  guarda(() => { izq.remove(); der.remove(); caja.classList.remove('rota'); });
  return 460;
};

/** Arranca solo la esquina doblada. Se dibuja abajo a la derecha y se voltea si está arriba. */
const rasgaEsquina = (el: HTMLElement, p: number, k: number, arriba: boolean) => {
  const r = el.getBoundingClientRect();
  const s = p * k;
  const linea = rotura([0, s], [s, 0], Math.max(3, p / 14), Math.max(1, p / 45));
  const estilo = getComputedStyle(el);
  const pieza = capa('esquirla');
  pieza.setAttribute('aria-hidden', 'true');
  Object.assign(pieza.style, { left: `${r.right - s}px`, top: `${arriba ? r.top : r.bottom - s}px`, width: `${s}px`, height: `${s}px` });
  const dentro = capa('esquirla-cara');
  if (arriba) dentro.style.scale = '1 -1';
  const d = s - p;
  const tira = capa('', poli([...linea, [s, d], [d, s]]));
  tira.style.background = estilo.getPropertyValue('--cara');
  const solapa = capa('', poli([[d, d], [s, d], [d, s]]));
  solapa.style.background = estilo.getPropertyValue('--reverso');
  dentro.append(tira, solapa);
  pieza.append(dentro);
  document.body.append(pieza);

  if (arriba) el.style.clipPath = poli([[0, 0], ...linea.map(([a, b]): P => [r.width - s + a, s - b]), [r.width, r.height], [0, r.height]]);
  else el.style.setProperty('--corte', poli([...linea, [s, s]]));
  el.classList.add('rota');
  pieza.animate([
    { transform: 'none', easing: 'cubic-bezier(.2, .7, .4, 1)' },
    { transform: `translate(${p * 0.45}px, ${-p * 0.35}px) rotate(24deg)`, opacity: 1, offset: 0.3, easing: 'cubic-bezier(.5, 0, .9, .6)' },
    { transform: `translate(${p * 0.3 + 14}px, ${p * 0.9 + 110}px) rotate(130deg)`, opacity: 0 },
  ], { duration: 720, fill: 'forwards' });
  const limpia = guarda(() => {
    pieza.remove();
    el.classList.remove('rota');
    el.style.clipPath = '';
    el.style.removeProperty('--corte');
  });
  return { espera: 400, limpia };
};

export const iniciaRasgado = () => {
  // En captura: se mide el papel antes de que la acción cambie la página.
  document.addEventListener('click', (ev) => {
    if (ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    const el = (ev.target as Element).closest<HTMLElement>('.franja, .catalogo a, .esquina, .boton:not(.boton-linea)');
    if (!el || quieto.matches) {
      const mando = (ev.target as Element).closest('button:not(#sonido), summary');
      if ((el && !(el instanceof HTMLAnchorElement)) || mando) suena('doblez');
      return;
    }
    const enlace = el instanceof HTMLAnchorElement && !el.hash ? el : null;
    if (el.classList.contains('rota') || el.closest('.rota')) { ev.preventDefault(); return; }

    suena(el.matches('.boton') ? 'esquina' : 'rasgado');
    let espera: number;
    if (el.matches('.franja, .catalogo a')) {
      const teclado = ev.detail === 0;
      espera = rasgaHoja(el.querySelector<HTMLElement>('.hoja') ?? el, teclado ? null : ev.clientX, ev.clientY);
    } else {
      const grande = el.matches('.esquina');
      const e = rasgaEsquina(el, grande ? el.offsetWidth : 20, grande ? 1.35 : 1.5, !grande);
      espera = e.espera;
      if (!enlace) setTimeout(e.limpia, 760);
    }
    if (!enlace) return;
    ev.preventDefault();
    setTimeout(() => { location.href = enlace.href; }, espera);
  }, true);
  // Al volver con «Atrás», las hojas están enteras otra vez.
  addEventListener('pageshow', (e) => { if (e.persisted) [...limpiezas].forEach((f) => f()); });
};
