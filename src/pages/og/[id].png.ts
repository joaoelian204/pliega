/** Imagen de 1200 × 630 de cada figura, para cuando alguien comparte su enlace. */
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { estados, figuras, type Figura } from '../../data/figuras.ts';
import { BLANCO, TINTA, sobre } from '../../lib/color.ts';
import { PLANA, encuadre, escena, proyecta, visibles } from '../../lib/escena.ts';
import { TRAMAS } from '../../lib/tramas.ts';

export const getStaticPaths = () => figuras.map((f) => ({ params: { id: f.id }, props: { f } }));

const puntos = (p: [number, number][]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'z';

function dibuja(f: Figura) {
  const vista = f.vista ?? PLANA;
  const papel = estados(f).at(-1)!;
  const caras = visibles(escena(papel, f.color, vista));
  const { cx, cy, r } = encuadre(papel, vista);
  const k = 250 / r;
  const pr = proyecta(vista);
  const [o, x, y] = [pr([0, 0, 0]), pr([1, 0, 0]), pr([0, 1, 0])];
  const plano = [x[0] - o[0], x[1] - o[1], y[0] - o[0], y[1] - o[1], o[0], o[1]].join(' ');
  const t = TRAMAS[f.trama === 'liso' ? 'asanoha' : f.trama];
  const tinta = sobre(f.fondo);
  const trama = t.modo === 'relleno' ? `fill="${tinta}"` : `fill="none" stroke="${tinta}" stroke-width=".7"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><pattern id="t" width="${t.w}" height="${t.h}" patternUnits="userSpaceOnUse" patternTransform="scale(4)"><path d="${t.d}" ${trama}/></pattern></defs>
    <rect width="1200" height="630" fill="${f.fondo}"/><rect width="1200" height="630" fill="url(#t)" opacity=".12"/>
    <g transform="translate(600 315) scale(${k}) translate(${-cx} ${-cy})">
      <path d="${caras.map((c) => puntos(c.puntos)).join('')}" fill="#17264b" opacity=".22" transform="translate(1.5 4)"/>
      ${caras.map((c) => `<path d="${puntos(c.puntos)}" fill="${c.relleno}" stroke="${c.relleno}" stroke-width=".4"/>${c.cantos.map(([a, b]) => `<path d="M${a.join(' ')}L${b.join(' ')}" stroke="#101a38" stroke-opacity=".45" stroke-width=".7"/>`).join('')}`).join('')}
      ${(f.trazos ?? []).map((q) => `<path transform="matrix(${plano})" d="${q.d}" fill="${q.relleno ? (q.blanco ? BLANCO : TINTA) : 'none'}" stroke="${q.relleno ? 'none' : TINTA}" stroke-width="1.6" stroke-linecap="round"/>`).join('')}
    </g></svg>`;
}

export const GET: APIRoute<{ f: Figura }> = async ({ props }) =>
  new Response(new Uint8Array(await sharp(Buffer.from(dibuja(props.f))).png({ palette: true }).toBuffer()), { headers: { 'Content-Type': 'image/png' } });
