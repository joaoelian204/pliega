import { test } from 'node:test';
import assert from 'node:assert/strict';
import { figuras } from '../src/data/figuras.ts';
import { ingles } from '../src/data/ingles.ts';
import { figurasDe } from '../src/data/traducidas.ts';
import { sentido } from '../src/lib/camara.ts';

test('todas las figuras están en inglés, con los mismos pasos', () => {
  assert.deepEqual(Object.keys(ingles).sort(), figuras.map((f) => f.id).sort());
  for (const f of figuras) assert.equal(ingles[f.id].pasos.length, f.pasos.length, f.id);
});

test('al texto en inglés no le falta nada ni se le cuela español', () => {
  for (const f of figurasDe('en')) {
    for (const s of [f.nombre, f.nota, ...f.pasos.flatMap((p) => [p.titulo, p.ayuda])]) {
      assert.ok(s.trim(), `${f.id}: texto vacío`);
      assert.doesNotMatch(s, /[áéíóúñ¿¡«»]|\b(el|la|los|las|hacia|con|una|del)\b/i, `${f.id}: ${s}`);
    }
  }
});

test('los nombres en inglés no se repiten', () => {
  assert.equal(new Set(figurasDe('en').map((f) => f.nombre)).size, figuras.length);
});

test('hacia dónde va el doblez se dice en los dos idiomas', () => {
  const primero = figuras.find((f) => f.id === 'fuji')!.pasos[0];
  assert.equal(sentido(primero), 'hacia delante');
  assert.equal(sentido(primero, 'en'), 'toward you');
});
