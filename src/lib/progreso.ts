/** Progreso guardado en este navegador. */
import type { Que } from './cuenta.ts';

export interface Avance { paso: number; lista?: boolean; color?: string; trama?: string; /** Lo que ya se sumó, para no repetirlo. */ contado?: Que[] }
export interface Progreso { ultima?: string; figuras: Record<string, Avance> }
const CLAVE = 'pliega-progreso-v3';

export function lee(): Progreso {
  try {
    const p = JSON.parse(localStorage.getItem(CLAVE) ?? 'null');
    if (p && typeof p.figuras === 'object' && p.figuras) return p;
    // Versión anterior: una sola figura. Los pasos cambiaron, así que se retoma desde el principio.
    const v2 = JSON.parse(localStorage.getItem('pliega-progress-v2') ?? 'null');
    if (typeof v2?.id === 'string') return { ultima: v2.id, figuras: { [v2.id]: { paso: 0, color: v2.color } } };
  } catch { /* almacenamiento bloqueado o dañado: se empieza de cero */ }
  return { figuras: {} };
}
export function guarda(id: string, cambio: Partial<Avance>) {
  const p = lee();
  p.ultima = id;
  p.figuras[id] = { ...(p.figuras[id] ?? { paso: 0 }), ...cambio };
  try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch { /* sin almacenamiento, la sesión sigue */ }
}
