/** Mapa del sitio en los dos idiomas. Necesita la dirección final (`SITIO`); sin ella sale vacío, porque no admite rutas relativas. */
import type { APIRoute } from 'astro';
import { figuras } from '../data/figuras.ts';
import { enlace } from '../lib/datos.ts';
import { IDIOMAS } from '../lib/idioma.ts';

export const GET: APIRoute = ({ site }) => {
  const paginas = site ? ['/', '/figuras/', '/instalar/', '/privacidad/', ...figuras.map((f) => `/figuras/${f.id}/`)] : [];
  const urls = paginas.flatMap((p) => {
    const versiones = IDIOMAS.map((i) => `<xhtml:link rel="alternate" hreflang="${i}" href="${enlace(site, p, i)}"/>`).join('');
    return IDIOMAS.map((i) => `  <url><loc>${enlace(site, p, i)}</loc>${versiones}</url>`);
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
