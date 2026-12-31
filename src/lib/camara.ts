/** Desde dónde se mira el papel, hacia dónde va cada doblez y cuánto tarda. */
import type { Figura, Paso } from '../data/pliegues.ts';
import type { Vista } from './escena.ts';
import { habla, type Idioma } from './idioma.ts';
import { type Accion, movimientos, normal, type P2, reloj } from './motor.ts';

export const INCLINADA: Vista = { pitch: 0.3, yaw: -0.16 };
export const DETRAS: Vista = { pitch: 0.22, yaw: Math.PI - 0.3 };
/** Cuánto se asoma la cámara al costado en los dobleces hacia atrás. */
const ASOMA = 1.15;

const suave = (t: number) => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u); };
export const entre = (a: Vista, b: Vista, t: number): Vista => ({ pitch: a.pitch + (b.pitch - a.pitch) * t, yaw: a.yaw + (b.yaw - a.yaw) * t });

/** Un doblez hacia atrás se esconde tras la hoja: hay que mirarlo desde el lado que se mueve. */
function mirador(accion: Accion | undefined, base: Vista): Vista {
  const ops = [accion ?? []].flat();
  const atras = ops.filter((op) => op.tipo === 'pliegue' && op.sentido === 'monte');
  if (!atras.length || ops.some((op) => op.tipo === 'pliegue' && op.sentido === 'valle')) return base;
  const d = atras.reduce<P2>((s, op) => {
    const n = op.tipo === 'pliegue' ? normal(op) : [0, 0];
    return [s[0] + n[0], s[1] + n[1]];
  }, [0, 0]);
  const l = Math.hypot(d[0], d[1]);
  // Si se doblan los dos costados a la vez, se mira desde la derecha.
  const [x, y] = l < 0.3 * atras.length ? [1, 0] : [d[0] / l, d[1] / l];
  return { pitch: y * ASOMA + (1 - Math.abs(y)) * base.pitch, yaw: -x * ASOMA + (1 - Math.abs(x)) * base.yaw };
}

/** La cámara que acompaña a la lección en cada momento. */
export function vistaDe(f: Figura, pos: number): Vista {
  const n = f.pasos.length;
  const fin = f.vista ?? INCLINADA;
  const i = Math.min(n, Math.floor(pos + 1e-6));
  const t = pos - i;
  if (i >= n) return fin;
  if (t < 1e-3) return INCLINADA;
  const ops = f.pasos[i].ops;
  const { i: j, u } = reloj(ops, t);
  const antes = j > 0 ? mirador(ops[j - 1], INCLINADA) : INCLINADA;
  const v = entre(antes, mirador(ops[j], INCLINADA), suave(u / 0.35));
  return j >= ops.length - 1 ? entre(v, i === n - 1 ? fin : INCLINADA, suave((u - 0.75) / 0.25)) : v;
}

/** Milisegundos que tarda un paso en verse con calma. */
export const dura = (p: Paso) => 700 + 2100 * movimientos(p.ops);

/** Hacia dónde se dobla, en palabras. */
export function sentido(p: Paso, idioma: Idioma = 'es'): string {
  const { t } = habla(idioma);
  const ops = p.ops.flat();
  const hay = (s: string) => ops.some((op) => op.tipo === 'pliegue' && op.sentido === s);
  const va = [
    ops.some((op) => op.tipo === 'vuelta') && t('dale la vuelta', 'turn it over'),
    hay('dentro') && t('hacia dentro', 'inside'),
    hay('valle') && t('hacia delante', 'toward you'),
    hay('monte') && t('hacia atrás', 'behind'),
  ].filter((x): x is string => !!x);
  return va.length < 2 ? va.join('') : `${va.slice(0, -1).join(', ')} ${t('y', 'and')} ${va.at(-1)}`;
}
