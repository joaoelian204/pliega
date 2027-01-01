/** Ficha de la app: nombre, iconos y colores que usa el teléfono al instalarla. Una por idioma. */
import type { APIRoute } from 'astro';
import { enCadaIdioma, habla, type Idioma } from '../../lib/idioma.ts';
import { ruta } from '../../lib/ruta.ts';

export const getStaticPaths = enCadaIdioma;

export const GET: APIRoute = ({ params }) => {
  const idioma: Idioma = params.idioma === 'en' ? 'en' : 'es';
  const { t, ir } = habla(idioma);
  const icono = (nombre: string, lado: number, purpose: string) => ({ src: ruta(`/iconos/${nombre}.png`), sizes: `${lado}x${lado}`, type: 'image/png', purpose });
  return new Response(JSON.stringify({
    id: ir('/'),
    name: t('Pliega: origami paso a paso', 'Pliega: origami step by step'),
    short_name: 'Pliega',
    description: t('Figuras de origami que se doblan paso a paso delante de ti.', 'Origami models that fold step by step right in front of you.'),
    lang: idioma,
    dir: 'ltr',
    start_url: ir('/'),
    // La raíz en los dos: así cambiar de idioma no saca de la app.
    scope: ruta('/'),
    display: 'standalone',
    background_color: '#f7b90f',
    theme_color: '#f7b90f',
    categories: ['education', 'lifestyle'],
    icons: [icono('192', 192, 'any'), icono('512', 512, 'any'), icono('recortable-192', 192, 'maskable'), icono('recortable-512', 512, 'maskable')],
    shortcuts: [
      { name: t('Figuras', 'Models'), url: ir('/figuras/') },
      { name: t('Mi taller', 'My workshop'), url: ir('/taller/') },
    ],
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
};
