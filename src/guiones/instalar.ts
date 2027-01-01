import { instalada, invita, navegador } from '../lib/app.ts';

const boton = document.querySelector<HTMLButtonElement>('#instala')!;
const ya = document.querySelector<HTMLElement>('#ya')!;

document.addEventListener('pliega-instalable', () => { boton.hidden = false; });
boton.addEventListener('click', () => {
  invita();
  boton.hidden = true;
});
addEventListener('appinstalled', () => {
  boton.hidden = true;
  ya.hidden = false;
});

if (instalada()) ya.hidden = false;
const mia = document.querySelector<HTMLElement>(`[data-navegador='${navegador(navigator.userAgent, navigator.maxTouchPoints)}']`)!;
mia.querySelector<HTMLElement>('.instalar-tuyo')!.hidden = false;
mia.parentElement!.prepend(mia);
