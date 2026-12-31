/** Ruta interna que respeta la carpeta donde se publique el sitio. */
export const ruta = (p = '/') => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
