/**
 * Entradas y salidas: cada pieza sabe si está abajo, dentro o arriba de la pantalla, y el CSS la anima.
 * Siempre se despliega al llegar. Mientras la persona se desplaza deprisa, lo que ya salió no se vuelve
 * a plegar: así no quedan huecos en blanco. Al detenerse, lo que quedó fuera de la vista se repliega
 * para poder salir otra vez.
 */
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const PRISA = 1.6; // píxeles por milisegundo

export const iniciaEntradas = () => {
  if (quieto.matches) return;
  const piezas = document.querySelectorAll<HTMLElement>('[data-entra]');
  if (!piezas.length) return;
  let y = scrollY, t = 0, deprisa = false, calma = 0;
  const lado = (arriba: number) => (arriba > innerHeight / 2 ? 'abajo' : 'arriba');
  const mira = new IntersectionObserver((L) => L.forEach(({ target, isIntersecting, boundingClientRect }) => {
    const e = target as HTMLElement;
    if (deprisa && !isIntersecting && e.dataset.entra === 'dentro') return;
    e.dataset.entra = isIntersecting ? 'dentro' : lado(boundingClientRect.top);
  }), { rootMargin: '-8% 0px -10% 0px' });
  piezas.forEach((e) => mira.observe(e));
  addEventListener('scroll', () => {
    const ahora = performance.now(), dt = ahora - t;
    if (dt < 200 && Math.abs(scrollY - y) / Math.max(dt, 8) > PRISA) deprisa = true;
    y = scrollY; t = ahora;
    clearTimeout(calma);
    calma = window.setTimeout(() => {
      if (!deprisa) return;
      deprisa = false;
      const cajas = [...piezas].map((e) => [e, e.getBoundingClientRect()] as const);
      for (const [e, r] of cajas) if (r.bottom < 0 || r.top > innerHeight) e.dataset.entra = lado(r.top);
    }, 140);
  }, { passive: true });
};
