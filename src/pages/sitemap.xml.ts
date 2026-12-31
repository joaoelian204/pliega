/** Mapa del sitio. Necesita la dirección final (`SITIO`); sin ella sale vacío, porque no admite rutas relativas. */
import type { APIRoute } from 'astro';
import { figuras } from '../data/figuras.ts';
import { enlace } from '../lib/datos.ts';

export const GET: APIRoute = ({ site }) => {
  const paginas = site ? ['/', '/figuras/', '/privacidad/', ...figuras.map((f) => `/figuras/${f.id}/`)] : [];
  const urls = paginas.map((p) => `  <url><loc>${enlace(site, p)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
