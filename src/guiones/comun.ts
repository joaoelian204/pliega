import { lee } from '../lib/progreso.ts';
import { ruta } from '../lib/ruta.ts';
import { iniciaEntradas } from '../lib/entradas.ts';
import { iniciaRasgado } from '../lib/rasga.ts';
import { conSonido, ponSonido, suena } from '../lib/sonido.ts';
const altavoz = document.querySelector<HTMLButtonElement>('#sonido')!;
altavoz.setAttribute('aria-pressed', String(conSonido()));
altavoz.addEventListener('click', () => {
  const si = altavoz.getAttribute('aria-pressed') !== 'true';
  ponSonido(si);
  altavoz.setAttribute('aria-pressed', String(si));
  if (si) suena('esquina');
});
iniciaRasgado();
iniciaEntradas();
const p = lee();
const aMedias = (id?: string) => !!id && p.figuras[id]?.paso > 0 && !p.figuras[id].lista;
const id = aMedias(p.ultima) ? p.ultima : Object.keys(p.figuras).find(aMedias);
// Solo los nombres: el motor de plegado no se carga donde no hace falta.
const nombres: Record<string, string> = JSON.parse(document.querySelector('#nombres')!.textContent!);
const nombre = id && Object.hasOwn(nombres, id) ? nombres[id] : undefined;
const boton = document.querySelector<HTMLAnchorElement>('#retomar');
if (nombre && boton) {
  boton.href = ruta(`/figuras/${id}/`);
  boton.textContent = `Seguir con ${nombre.toLowerCase()}`;
}
