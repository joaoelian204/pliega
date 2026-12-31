/** Bases tradicionales: los primeros pasos que comparten muchas figuras, y sus filtros de capas. */
import { abajoHoja, arribaHoja, cAba, cArr, cDer, cIzq, lleva, mitad, par, paso, petalo, recta, sube, vuelta, y } from './pliegues.ts';
import type { Filtro, Op, P2 } from '../lib/motor.ts';

export const cerca = (a: P2, r: number): Filtro => (c) => Math.hypot(c[0] - a[0], c[1] - a[1]) < r;
export const no = (f: Filtro): Filtro => (c, i, n) => !f(c, i, n);
/** Base de cometa: dos bordes al centro desde la punta de abajo, de arriba o de la izquierda. */
export const cometaAbajo = par([0, 100], [-41.42, 0], [-100, 0]);
export const cometaArriba = par([0, -100], [-41.42, 0], [-100, 0]);
export const cometaIzquierda: Op[] = [recta([-100, 0], [41.42, -58.58], [0, -100]), recta([-100, 0], [41.42, 58.58], [0, 100])];

// Base del molinillo: puertas, esquinas hundidas y laterales por debajo.
export const fuera: Filtro = (c) => Math.abs(c[1]) > 35;
export const panel: Filtro = (c) => Math.abs(c[1]) < 35;
export const fArr: Filtro = (c) => c[1] < -35;
export const fAba: Filtro = (c) => c[1] > 35;
export const baseMolinillo = [
  paso('Lleva dos bordes al centro.', 'El de arriba y el de abajo se tocan en la línea del medio, como dos puertas.', [lleva([0, -70], [0, 0]), lleva([0, 70], [0, 0])]),
  paso('Hunde las cuatro esquinas.', 'Empuja cada una hacia dentro, entre las capas. Salen dos puntas a los lados.', [...par([-35, -35], [-70, 0], [-70, -35], 'dentro'), ...par([-35, 35], [-70, 0], [-70, 35], 'dentro')]),
  paso('Recoge los laterales.', 'Mete la capa de atrás bajo las puertas. Quedan cuatro puntas sueltas: es la base del molinillo.', [
    recta([-35, 0], [-35, 10], [-70, 0], 'valle', { solo: panel, bajo: fuera }),
    recta([35, 0], [35, 10], [70, 0], 'valle', { solo: panel, bajo: fuera }),
  ]),
];
// Cada punta arrastra la puerta y el trocito de panel que quedó dentro.
export const conPanel = (f: Filtro, signo: number): Filtro => (c, i, n) => f(c, i, n) || (c[1] * signo > 0 && Math.abs(c[0]) + Math.abs(c[1]) > 70);
export const puntaTL = recta([-35, -35], [0, 0], [-70, 0], 'valle', { solo: conPanel(fArr, -1) });
export const puntaBR = recta([35, 35], [0, 0], [70, 0], 'valle', { solo: conPanel(fAba, 1) });

export const bolsillo: Filtro = (c) => c[1] > 50;
// Patas de la tortuga: la solapa que queda fuera de la diagonal.
export const pata: Filtro = (c) => {
  const x = Math.abs(c[0]) > 35 ? 70 - Math.abs(c[0]) : Math.abs(c[0]);
  return x > 70 - Math.abs(c[1]);
};

// Base de rana. La hoja se reparte en ocho páginas de 45° unidas por el eje central.
export const pag = (...n: number[]): Filtro => (c) => n.includes(Math.floor((Math.atan2(c[1], c[0]) * 4) / Math.PI + 8) % 8);
/** Mitad de cada página que toca la diagonal. */
export const externa: Filtro = (c) => Math.abs((((Math.atan2(c[1], c[0]) * 180) / Math.PI + 360) % 90) - 45) < 22.5;
export const lejos = (r: number): Filtro => (c) => Math.hypot(c[0], c[1]) > r;
/** El mismo pliegue en las ocho páginas, siempre hacia su cara blanca. `blancas` son las que la muestran. */
export const hojas = (blancas: number[], izquierda: number[], f: (e: (p: P2) => P2, solo: Filtro, s: 'encima' | 'debajo') => Op): Op[] =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((n) => f(izquierda.includes(n) ? ([a, b]) => [-a, b] : (p) => p, pag(n), blancas.includes(n) ? 'encima' : 'debajo'));
// Al aplastar, la página 6 pasa a la izquierda y la 2 a la derecha.
export const cada = (f: Parameters<typeof hojas>[2]) => hojas([6, 7, 1, 4], [3, 4, 5, 6], f);
export const S: P2 = [20.71, 50];
export const baseRana = [
  mitad,
  paso('Hunde las dos esquinas.', 'Empuja cada esquina hacia dentro, entre las capas, hasta la punta de abajo. Es la base cuadrada.', par([0, 0], [-50, 50], [-100, 0], 'dentro')),
  paso('Aplasta las cuatro solapas.', 'Abre cada una con el dedo y aplánala sobre su centro, como una cometa.',
    { tipo: 'marca', p: [0, 0], q: [0, 10] },
    hojas([7, 1, 2, 4], [2, 3, 4, 5], (e, solo, s) => recta([0, 0], e([29.29, 70.71]), e([50, 50]), s, { solo })),
    [recta([0, 0], [0, 10], [50, 0], 'valle', { solo: pag(6) }), recta([0, 0], [0, 10], [-50, 0], 'monte', { solo: pag(2) })]),
  paso('Levanta los cuatro pétalos.', 'En cada cara, lleva los bordes de abajo al centro y sube el borde suelto. Es la base de rana.',
    [
      ...cada((e, solo, s) => {
        // El sentido de la marca decide qué trozo queda más afuera: tiene que ser el del borde, que es el que se ve.
        const [a, b] = [e([70.71, 0]), e([0, 70.71])];
        const [p, q] = (s === 'encima') === a[0] < 0 ? [b, a] : [a, b];
        return { tipo: 'marca', p, q, solo: y(solo, externa) };
      }),
      ...cada((e, solo, s) => recta([0, 0], e([29.29, 70.71]), e([0, 50]), s, { solo: y(solo, externa, lejos(62)) })),
    ],
    cada((e, solo, s) => recta([0, 100], e(S), e([29.29, 70.71]), s, { solo })),
    cada((_, solo, s) => recta([-10, 50], [10, 50], [0, 60], s, { solo: y(solo, externa, no(lejos(62))) }))),
];
export const afinaRana = paso('Afina las cuatro patas.', 'Lleva los bordes de cada página hacia el centro.', cada((e, solo, s) => recta([0, 100], e([17.4, 42]), e(S), s, { solo })));
export const rumbo = (o: P2, grados: number, r: number): P2 => [o[0] + r * Math.cos((grados * Math.PI) / 180), o[1] + r * Math.sin((grados * Math.PI) / 180)];
/** Gira una pata alrededor de `o`: de un rumbo a otro, con el largo que le queda. */
export const gira = (o: P2, de: number, a: number, largo: number, sentido: 'valle' | 'monte' | 'dentro', izq: Filtro, der: Filtro): Op[] => [
  lleva(rumbo(o, de, largo), rumbo(o, a, largo), sentido, { solo: izq }),
  lleva(rumbo([-o[0], o[1]], 180 - de, largo), rumbo([-o[0], o[1]], 180 - a, largo), sentido, { solo: der }),
];
export const RAIZ: P2 = [0, 52];
export const delante: [Filtro, Filtro] = [pag(5, 6), pag(7, 0)];
export const detras: [Filtro, Filtro] = [pag(3, 4), pag(1, 2)];

export const basePajaro = [
  mitad,
  paso('Hunde las dos esquinas.', 'Empuja cada esquina hacia dentro, entre las capas, hasta la punta de abajo. Es la base cuadrada.', par([0, 0], [-50, 50], [-100, 0], 'dentro')),
  paso('Levanta el primer pétalo.', 'Lleva los bordes de delante al centro y sube la punta de la primera capa.', petalo(cArr, y(cIzq, arribaHoja), y(cDer, arribaHoja)), sube(cArr)),
  paso('Dale la vuelta y repite.', 'El mismo pétalo por detrás. Ya tienes la base de pájaro.', vuelta, petalo(cAba, y(cDer, abajoHoja), y(cIzq, abajoHoja)), sube(cAba)),
];
export const triangulo = [
  paso('Dobla la hoja por la mitad.', 'El borde de arriba baja sobre el de abajo.', lleva([0, -70], [0, 70])),
  paso('Hunde las dos esquinas.', 'Empuja cada esquina hacia dentro, entre las capas. Queda un triángulo de cuatro solapas.', par([0, 0], [-70, 70], [-70, 0], 'dentro')),
];
