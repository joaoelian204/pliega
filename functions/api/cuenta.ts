/**
 * Suma uno a un total del día: figuras empezadas, terminadas y opiniones.
 * No guarda la dirección, el navegador ni nada que distinga a quien visita la página.
 * Cloudflare Pages la publica en /api/cuenta; la tabla está en herramientas/totales.sql.
 */
import { figura } from '../../src/data/figuras.ts';
import { QUE } from '../../src/lib/cuenta.ts';

interface Consulta { bind(...valores: string[]): { run(): Promise<unknown> } }
interface Contexto { request: Request; env: { TOTALES?: { prepare(sql: string): Consulta } } }

const SUMA = 'INSERT INTO totales (dia, que, figura, total) VALUES (?, ?, ?, 1) ON CONFLICT (dia, que, figura) DO UPDATE SET total = total + 1';
const responde = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }: Contexto) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return responde(403);
  if (Number(request.headers.get('Content-Length') ?? 0) > 200) return responde(413);
  let dato: { que?: unknown; figura?: unknown } | null;
  try { dato = await request.json(); } catch { return responde(400); }
  const que = QUE.find((q) => q === dato?.que);
  // Solo lo que existe en el catálogo: así la tabla no puede llenarse de inventos.
  const f = typeof dato?.figura === 'string' ? figura(dato.figura) : undefined;
  if (!que || !f) return responde(400);
  if (!env.TOTALES) return responde(503);
  try {
    await env.TOTALES.prepare(SUMA).bind(new Date().toISOString().slice(0, 10), que, f.id).run();
  } catch (e) {
    console.error('No se pudo sumar', que, f.id, e);
    return responde(500);
  }
  return responde(204);
}
