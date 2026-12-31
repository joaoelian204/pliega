import { test } from 'node:test';
import assert from 'node:assert/strict';
import { figuras, estados } from '../src/data/figuras.ts';
import { contraste, sobre } from '../src/lib/color.ts';
import { roturas } from '../src/lib/medidas.ts';
import { area } from '../src/lib/motor.ts';

test('los identificadores no se repiten', () => {
  assert.equal(new Set(figuras.map((f) => f.id)).size, figuras.length);
});

for (const f of figuras) {
  test(`${f.nombre}: el texto se lee sobre su fondo`, () => {
    assert.ok(contraste(f.fondo, sobre(f.fondo)) >= 4.5, contraste(f.fondo, sobre(f.fondo)).toFixed(2));
  });
  test(`${f.nombre}: el papel no se rasga ni pierde superficie`, () => {
    const e = estados(f);
    const total = area(e[0][0].hoja);
    e.forEach((estado, i) => {
      assert.ok(roturas(estado) < 0.01, `se rasga en el paso ${i} (${roturas(estado).toFixed(1)})`);
      const suma = estado.reduce((s, q) => s + area(q.hoja), 0);
      assert.ok(Math.abs(suma - total) < total * 0.002, `falta papel en el paso ${i}`);
    });
  });
  test(`${f.nombre}: cada paso cambia algo`, () => {
    const e = estados(f);
    const huella = (i: number) => JSON.stringify(e[i].map((q) => q.pos.map((v) => v.map((n) => Math.round(n)))));
    for (let i = 1; i < e.length; i++) assert.notEqual(huella(i), huella(i - 1), `el paso ${i} no hace nada`);
  });
}
