/** Los dos idiomas del sitio: el español vive en la raíz y el inglés en /en/. */
export type Idioma = 'es' | 'en';
/** Ruta interna que respeta la carpeta donde se publique el sitio y el idioma de la página. */
export const ruta = (p = '/', idioma: Idioma = 'es') => import.meta.env.BASE_URL.replace(/\/$/, '') + (idioma === 'en' ? '/en' : '') + p;
