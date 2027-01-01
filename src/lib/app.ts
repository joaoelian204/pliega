/** Pliega como app: saber si está instalada, qué navegador la abre y guardar las lecciones. */
import { ruta, type Idioma } from './ruta.ts';

export type Navegador = 'integrado' | 'iphone-safari' | 'iphone-otros' | 'android' | 'samsung' | 'android-firefox' | 'ordenador' | 'mac-safari' | 'ordenador-firefox';

/** `dedos` distingue el iPad, que se presenta como un Mac. */
export function navegador(ua: string, dedos = 0): Navegador {
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && dedos > 1);
  // Las redes sociales abren los enlaces en un navegador propio que no sabe instalar.
  if (/FBAN|FBAV|Instagram|BytedanceWebview|musical_ly|TikTok|LinkedInApp|Snapchat|; wv\)/.test(ua)) return 'integrado';
  if (apple) return /CriOS|EdgiOS|FxiOS|OPiOS|OPT\/|Brave/.test(ua) ? 'iphone-otros' : /Safari\//.test(ua) ? 'iphone-safari' : 'integrado';
  if (/Android/.test(ua)) return /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox/.test(ua) ? 'android-firefox' : 'android';
  if (/Firefox/.test(ua)) return 'ordenador-firefox';
  return /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrom|Edg/.test(ua) ? 'mac-safari' : 'ordenador';
}

export const instalada = () =>
  matchMedia('(display-mode: standalone), (display-mode: minimal-ui)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** En el navegador se guarda lo que se visita; en la app, todas las lecciones del idioma. */
export async function guardaLecciones(idioma: Idioma, todo = instalada()) {
  if (!('serviceWorker' in navigator)) return;
  const { active } = await navigator.serviceWorker.ready;
  active?.postMessage({ pagina: location.pathname, idioma, todo });
}

export function iniciaApp(idioma: Idioma) {
  // Al programar no se guarda nada: se verían versiones viejas.
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const registra = () => {
    navigator.serviceWorker.register(ruta('/sw.js'), { scope: ruta('/') })
      .then(() => guardaLecciones(idioma))
      .catch(() => { /* navegación privada o sin permiso: la página funciona igual con conexión */ });
  };
  if (document.readyState === 'complete') registra();
  else addEventListener('load', registra, { once: true });
}
