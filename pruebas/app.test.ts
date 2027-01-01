import { test } from 'node:test';
import assert from 'node:assert/strict';
import { navegador, type Navegador } from '../src/lib/app.ts';
import { guias } from '../src/data/instalar.ts';

const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
const AND = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko)';
const WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15';
const casos: [string, string, Navegador, number?][] = [
  ['Safari en iPhone', `${IOS} Version/26.0 Mobile/15E148 Safari/604.1`, 'iphone-safari'],
  ['Safari en iPad', MAC, 'iphone-safari', 5],
  ['Chrome en iPhone', `${IOS} CriOS/144.0.0.0 Mobile/15E148 Safari/604.1`, 'iphone-otros'],
  ['Edge en iPhone', `${IOS} Version/26.0 EdgiOS/144.0.0.0 Mobile/15E148 Safari/605.1.15`, 'iphone-otros'],
  ['Firefox en iPhone', `${IOS} FxiOS/147.0 Mobile/15E148 Safari/605.1.15`, 'iphone-otros'],
  ['Instagram en iPhone', `${IOS} Mobile/15E148 Instagram 400.0.0`, 'integrado'],
  ['Instagram en Android', 'Mozilla/5.0 (Linux; Android 15; SM-S921B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/144.0.0.0 Mobile Safari/537.36 Instagram 400.0.0', 'integrado'],
  ['Chrome en Android', `${AND} Chrome/144.0.0.0 Mobile Safari/537.36`, 'android'],
  ['Edge en Android', `${AND} Chrome/144.0.0.0 Mobile Safari/537.36 EdgA/144.0.0.0`, 'android'],
  ['Samsung Internet', `${AND} SamsungBrowser/29.0 Chrome/136.0.0.0 Mobile Safari/537.36`, 'samsung'],
  ['Firefox en Android', 'Mozilla/5.0 (Android 15; Mobile; rv:147.0) Gecko/147.0 Firefox/147.0', 'android-firefox'],
  ['Chrome en Windows', WIN, 'ordenador'],
  ['Edge en Windows táctil', `${WIN} Edg/144.0.0.0`, 'ordenador', 10],
  ['Safari en Mac', MAC, 'mac-safari'],
  ['Firefox en Linux', 'Mozilla/5.0 (X11; Linux x86_64; rv:147.0) Gecko/20100101 Firefox/147.0', 'ordenador-firefox'],
];
for (const [nombre, ua, esperado, dedos] of casos) {
  test(`reconoce ${nombre}`, () => {
    assert.equal(navegador(ua, dedos), esperado);
    assert.equal(guias.filter((g) => g.id === esperado).length, 1);
  });
}
