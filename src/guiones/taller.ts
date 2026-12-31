import { lee } from '../lib/progreso.ts';
const p = lee();
const cuenta = { medias: 0, hechas: 0 };
const piezas = [...document.querySelectorAll<HTMLElement>('#piezas > li')];
for (const li of piezas) {
  const a = p.figuras[li.dataset.id!];
  if (!a || (!a.lista && !(a.paso > 0))) continue;
  const donde = a.lista ? 'hechas' : 'medias';
  const t = li.querySelector<HTMLElement>('[data-total]')!;
  if (donde === 'medias') t.textContent = `${a.paso} de ${t.dataset.total} pasos`;
  document.querySelector(`#${donde} ul`)!.append(li);
  document.querySelector<HTMLElement>(`#${donde}`)!.hidden = false;
  cuenta[donde]++;
}
if (cuenta.medias + cuenta.hechas) {
  document.querySelector<HTMLElement>('#vacio')!.hidden = true;
  const total = piezas.length;
  document.querySelector('#resumen')!.textContent = cuenta.hechas
    ? `Llevas ${cuenta.hechas} de ${total} figuras terminadas.`
    : 'Todavía no has terminado ninguna. Te falta poco.';
}
