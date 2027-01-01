import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sinConexion from './src/pwa/integra.mjs';

/**
 * Dirección pública, necesaria para el SEO (canónicas, mapa del sitio, imágenes al compartir).
 * Cloudflare Pages, Vercel y Netlify la dan solos; en otro alojamiento: SITIO=https://midominio.com npm run build
 */
const { SITIO, CF_PAGES_BRANCH, CF_PAGES_URL, VERCEL_PROJECT_PRODUCTION_URL, NETLIFY, URL: netlify, BASE } = process.env;
// Cloudflare da la dirección de cada publicación (abc123.pliega.pages.dev): sin la primera parte es la oficial.
const cloudflare = CF_PAGES_BRANCH === 'main' ? CF_PAGES_URL?.replace(/^https:\/\/[^.]+\./, 'https://') : undefined;
const vercel = VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`;
const site = SITIO || cloudflare || vercel || (NETLIFY ? netlify : undefined);
if (!site && process.argv.includes('build')) console.warn('\n⚠ Sin SITIO no hay direcciones canónicas ni mapa del sitio. Úsalo al publicar.\n');

/** Las protecciones viven en protecciones.json; Cloudflare Pages y Netlify las leen de un archivo _headers. */
const protecciones = {
  name: 'protecciones',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const reglas = JSON.parse(await readFile(new URL('./protecciones.json', import.meta.url), 'utf8'));
      const texto = Object.entries(reglas).map(([ruta, r]) => [ruta, ...Object.entries(r).map(([k, v]) => `  ${k}: ${v}`)].join('\n'));
      await writeFile(new URL('_headers', dir), `${texto.join('\n')}\n`);
    },
  },
};

export default defineConfig({
  site,
  // Subcarpeta, por ejemplo en GitHub Pages: BASE=/pliega
  base: BASE ?? '/',
  // La página siguiente se pide al acercar el puntero o el dedo.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  integrations: [protecciones, sinConexion(BASE)],
});
