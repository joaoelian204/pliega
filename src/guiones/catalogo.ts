import { dePagina } from '../lib/idioma.ts';
import { lee } from '../lib/progreso.ts';
const { t: di } = dePagina();
const llano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const piezas = [...document.querySelectorAll<HTMLElement>('#catalogo > li')];
const busca = document.querySelector<HTMLInputElement>('#busca')!;
const botones = [...document.querySelectorAll<HTMLButtonElement>('button[data-nivel]')];
let nivel = 'Todas';
const filtra = () => {
  const q = llano(busca.value);
  let n = 0;
  for (const p of piezas) {
    const ve = (nivel === 'Todas' || p.dataset.nivel === nivel) && llano(p.dataset.texto!).includes(q);
    p.hidden = !ve;
    if (ve) n++;
  }
  document.querySelector('#catalogo')!.classList.toggle('filtrado', n !== piezas.length);
  document.querySelector('#cuenta')!.textContent = `${n} ${n === 1 ? di('figura', 'model') : di('figuras', 'models')}`;
  document.querySelector<HTMLElement>('#vacio')!.hidden = n > 0;
  for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.nivel === nivel));
};
for (const b of botones) b.addEventListener('click', () => { nivel = b.dataset.nivel!; filtra(); });
busca.addEventListener('input', filtra);
document.querySelector('#limpia')!.addEventListener('click', () => { nivel = 'Todas'; busca.value = ''; filtra(); busca.focus(); });
filtra();
const { figuras } = lee();
for (const p of piezas) if (figuras[p.dataset.id!]?.lista) p.querySelector<HTMLElement>('.sello')!.hidden = false;
