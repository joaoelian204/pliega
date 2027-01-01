import { guardaLecciones, instalada, navegador } from '../lib/app.ts';
import { dePagina } from '../lib/idioma.ts';

/** Solo existe en Chrome, Edge, Samsung Internet y parecidos; en los demás se siguen los pasos. */
interface Invitacion extends Event { prompt(): Promise<unknown> }
const boton = document.querySelector<HTMLButtonElement>('#instala')!;
const ya = document.querySelector<HTMLElement>('#ya')!;
let invitacion: Invitacion | undefined;

addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  invitacion = e as Invitacion;
  boton.hidden = false;
});
boton.addEventListener('click', () => {
  // Cada invitación sirve una sola vez.
  void invitacion?.prompt();
  invitacion = undefined;
  boton.hidden = true;
});
addEventListener('appinstalled', () => {
  boton.hidden = true;
  ya.hidden = false;
  void guardaLecciones(dePagina().idioma, true);
});

if (instalada()) ya.hidden = false;
const mia = document.querySelector<HTMLElement>(`[data-navegador='${navegador(navigator.userAgent, navigator.maxTouchPoints)}']`)!;
mia.querySelector<HTMLElement>('.instalar-tuyo')!.hidden = false;
mia.parentElement!.prepend(mia);
