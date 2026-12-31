import { test } from 'node:test';
import assert from 'node:assert/strict';
import { figuras, estados } from '../src/data/figuras.ts';
import { contraste, sobre } from '../src/lib/color.ts';
import { roturas } from '../src/lib/medidas.ts';
import { lleva } from '../src/data/pliegues.ts';
import { escena } from '../src/lib/escena.ts';
import { aplicaPaso, area, hojaInicial } from '../src/lib/motor.ts';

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

test('el papel no se separa mientras se dobla', () => {
  // El paso de los pétalos de rana es la excepción: en papel, las capas se abren y se comban.
  for (const f of figuras) f.pasos.forEach((p, i) => {
    if (p.titulo === 'Levanta los cuatro pétalos.') return;
    for (const t of [0.2, 0.45, 0.7]) assert.ok(roturas(aplicaPaso(estados(f)[i], p.ops, t)) < 1.5, `${f.nombre}, paso ${i + 1}, ${t}`);
  });
});

test('por detrás se ve la otra cara y las capas al revés', () => {
  const f = figuras.find((x) => x.id === 'casa')!;
  const e = estados(f).at(-1)!;
  const [delante, detras] = [0, Math.PI].map((yaw) => escena(e, f.color, { pitch: 0, yaw }));
  assert.deepEqual(detras.map((c) => c.color), delante.map((c) => !c.color).reverse());
});

test('un doblez hacia delante se acerca y uno hacia atrás se aleja', () => {
  for (const [sentido, signo] of [['valle', 1], ['monte', -1]] as const) {
    const e = aplicaPaso(hojaInicial('rombo', 1), [lleva([0, -100], [0, 100], sentido)], 0.5);
    assert.ok(Math.max(...e.flatMap((q) => q.pos.map((v) => v[2] * signo))) > 20);
    assert.ok(Math.min(...e.flatMap((q) => q.pos.map((v) => v[2] * signo))) > -0.01);
  }
});

test('la base de rana enseña el mismo color a izquierda y derecha, por los dos lados', () => {
  const dentro = (p: number[][], x: number, y: number) => p.reduce((r, a, i) => {
    const b = p[(i + 1) % p.length];
    return a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !r : r;
  }, false);
  const e = estados(figuras.find((f) => f.id === 'rana')!)[4];
  for (let x = 1.03; x < 30; x += 1.9) for (let y = 1.3; y < 100; y += 1.9) {
    const [i, d] = [-x, x].map((v) => e.filter((q) => dentro(q.pos, v, y)));
    if (!i.length || !d.length) continue;
    assert.equal(i.at(-1)!.cara, d.at(-1)!.cara, `delante, ${x} ${y}`);
    assert.equal(i[0].cara, d[0].cara, `detrás, ${x} ${y}`);
  }
});
