import { lee } from '../lib/progreso.ts';
import { iniciaApp } from '../lib/app.ts';
import { dePagina } from '../lib/idioma.ts';
import { iniciaEntradas } from '../lib/entradas.ts';
import { iniciaRasgado } from '../lib/rasga.ts';
import { conSonido, ponSonido, suena } from '../lib/sonido.ts';
const { t: di, ir, idioma } = dePagina();
const altavoz = document.querySelector<HTMLButtonElement>('#sonido')!;
altavoz.setAttribute('aria-pressed', String(conSonido()));
altavoz.addEventListener('click', () => {
  const si = altavoz.getAttribute('aria-pressed') !== 'true';
  ponSonido(si);
  altavoz.setAttribute('aria-pressed', String(si));
  if (si) suena('esquina');
});
iniciaApp(idioma);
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
  boton.href = ir(`/figuras/${id}/`);
  boton.textContent = di(`Seguir con ${nombre.toLowerCase()}`, `Continue: ${nombre}`);
}
