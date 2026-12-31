import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/cuenta.ts';

const pide = async (cuerpo: string, origen = 'https://pliega.test', falla = false) => {
  const filas: string[][] = [];
  const TOTALES = { prepare: () => ({ bind: (...v: string[]) => ({ run: async () => { if (falla) throw new Error('sin base'); filas.push(v); } }) }) };
  const request = new Request('https://pliega.test/api/cuenta', { method: 'POST', headers: { Origin: origen }, body: cuerpo });
  return { estado: (await onRequestPost({ request, env: { TOTALES } })).status, filas };
};
const bueno = JSON.stringify({ que: 'termino', figura: 'grulla', ip: 'no debe guardarse' });

test('el conteo guarda solo el día, la acción y la figura', async () => {
  const { estado, filas } = await pide(bueno);
  assert.equal(estado, 204);
  assert.deepEqual(filas, [[new Date().toISOString().slice(0, 10), 'termino', 'grulla']]);
});
test('el conteo rechaza lo que no existe, lo roto y lo de otras páginas', async () => {
  for (const c of ['{', 'null', '{}', '{"que":"borra","figura":"grulla"}', '{"que":"gusto","figura":"dragon-falso"}', '{"que":"gusto","figura":7}']) {
    const r = await pide(c);
    assert.deepEqual([r.estado, r.filas.length], [400, 0], c);
  }
  assert.equal((await pide(bueno, 'https://otra.test')).estado, 403);
  const error = console.error; console.error = () => {};
  assert.equal((await pide(bueno, undefined, true)).estado, 500);
  console.error = error;
});
