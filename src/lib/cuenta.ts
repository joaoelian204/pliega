/** Conteo anónimo: solo viaja qué pasó y con qué figura. Lo recibe functions/api/cuenta.ts. */
import { ruta } from './ruta.ts';

export const QUE = ['empezo', 'termino', 'gusto', 'no-gusto'] as const;
export type Que = (typeof QUE)[number];

/** Quien pide al navegador que no lo sigan no se cuenta. */
export const noSeguir = () =>
  navigator.doNotTrack === '1' || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export const cuenta = (que: Que, figura: string) => {
  fetch(ruta('/api/cuenta'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ que, figura }), keepalive: true })
    .catch(() => { /* contar nunca estorba a la lección */ });
};
