/**
 * Pliega sin conexión. Al construir, `integra.mjs` pone delante LISTA: cada archivo del sitio y su huella.
 * La huella va en la clave guardada, así que un archivo que no cambia no se vuelve a descargar.
 * Las páginas se piden primero a la red, para ver siempre lo último; lo demás sale de lo guardado.
 */
// @ts-nocheck: LISTA y RAIZ se añaden al construir.
const CAJA = 'pliega';
const ESPERA = 4000;
const clave = (p) => `${p}?v=${LISTA[p]}`;
const deIdioma = (p) => (p.startsWith(`${RAIZ}en/`) ? 'en' : 'es');
const base = (idioma) => (idioma === 'en' ? `${RAIZ}en/` : RAIZ);
const esPagina = (p) => p.endsWith('/');
const sinConexion = (idioma) => `${base(idioma)}sin-conexion/`;
const rutas = Object.keys(LISTA);
/** Lo que hace falta siempre: estilos, guiones, letras y el aviso de que no hay conexión. */
const FIJAS = rutas.filter((p) => !esPagina(p) || p === sinConexion(deIdioma(p)));

/** Descarga lo que falte, de seis en seis. Devuelve cuántas no se pudieron guardar. */
async function guarda(lista) {
  const caja = await caches.open(CAJA);
  const hay = new Set((await caja.keys()).map((r) => new URL(r.url).pathname + new URL(r.url).search));
  const faltan = lista.filter((p) => LISTA[p] && !hay.has(clave(p)));
  let fallos = 0;
  const uno = async (p) => {
    try {
      const r = await fetch(p, { cache: 'no-cache' });
      if (!r.ok || r.redirected) throw new Error(String(r.status));
      await caja.put(clave(p), r);
    } catch { fallos++; }
  };
  for (let i = 0; i < faltan.length; i += 6) await Promise.all(faltan.slice(i, i + 6).map(uno));
  return fallos;
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const caja = await caches.open(CAJA);
    const antes = new Set((await caja.keys()).map((r) => new URL(r.url).pathname));
    if (await guarda(FIJAS)) throw new Error('No se pudo guardar lo necesario');
    // Las lecciones que ya se tenían se renuevan con la versión nueva.
    await guarda(rutas.filter((p) => antes.has(p)));
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    await self.clients.claim();
    const caja = await caches.open(CAJA);
    const valen = new Set(rutas.map(clave));
    for (const r of await caja.keys()) {
      const u = new URL(r.url);
      if (!valen.has(u.pathname + u.search)) await caja.delete(r);
    }
  })());
});

/** La página avisa de dónde está. Si es la app instalada, se guardan todas las lecciones de su idioma. */
self.addEventListener('message', (e) => {
  const { pagina, idioma, todo } = e.data ?? {};
  if (idioma !== 'es' && idioma !== 'en') return;
  const secciones = ['', 'figuras/', 'taller/'].map((s) => base(idioma) + s);
  const lecciones = todo ? rutas.filter((p) => esPagina(p) && deIdioma(p) === idioma) : [];
  e.waitUntil(guarda([...new Set([pagina, ...secciones, ...lecciones])]));
});

async function sirvePagina(e, p) {
  const caja = await caches.open(CAJA);
  const guardada = p && (await caja.match(clave(p)));
  const red = fetch(e.request).then((r) => {
    if (r.status >= 500 && guardada) return guardada;
    if (p && r.ok && !r.redirected && !guardada) e.waitUntil(caja.put(clave(p), r.clone()));
    return r;
  });
  red.catch(() => { /* se resuelve abajo */ });
  try {
    // Con mala señal no se espera para siempre si la página ya está guardada.
    return await (guardada ? Promise.race([red, new Promise((si) => { setTimeout(si, ESPERA, guardada); })]) : red);
  } catch {
    return guardada || (await caja.match(clave(sinConexion(deIdioma(new URL(e.request.url).pathname))))) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    const p = [u.pathname, `${u.pathname}/`].find((x) => LISTA[x]);
    e.respondWith(sirvePagina(e, p));
  } else if (LISTA[u.pathname] && !esPagina(u.pathname)) {
    e.respondWith(caches.match(clave(u.pathname)).then((r) => r || fetch(e.request)));
  }
});
