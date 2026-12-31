import { dePagina } from '../lib/idioma.ts';
import { lee } from '../lib/progreso.ts';
const { t: di } = dePagina();
const p = lee();
const cuenta = { medias: 0, hechas: 0 };
const piezas = [...document.querySelectorAll<HTMLElement>('#piezas > li')];
for (const li of piezas) {
  const a = p.figuras[li.dataset.id!];
  if (!a || (!a.lista && !(a.paso > 0))) continue;
  const donde = a.lista ? 'hechas' : 'medias';
  const t = li.querySelector<HTMLElement>('[data-total]')!;
  if (donde === 'medias') t.textContent = di(`${a.paso} de ${t.dataset.total} pasos`, `${a.paso} of ${t.dataset.total} steps`);
  document.querySelector(`#${donde} ul`)!.append(li);
  document.querySelector<HTMLElement>(`#${donde}`)!.hidden = false;
  cuenta[donde]++;
}
if (cuenta.medias + cuenta.hechas) {
  document.querySelector<HTMLElement>('#vacio')!.hidden = true;
  const total = piezas.length;
  document.querySelector('#resumen')!.textContent = cuenta.hechas
    ? di(`Llevas ${cuenta.hechas} de ${total} figuras terminadas.`, `You have finished ${cuenta.hechas} of ${total} models.`)
    : di('Todavía no has terminado ninguna. Te falta poco.', 'You haven’t finished one yet. You’re almost there.');
}
