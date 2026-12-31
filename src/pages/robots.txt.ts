/** Permiso para los buscadores y dirección del mapa del sitio. */
import type { APIRoute } from 'astro';
import { enlace } from '../lib/datos.ts';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n${site ? `\nSitemap: ${enlace(site, '/sitemap.xml')}\n` : ''}`);
