/** Figuras fáciles: objetos, comida y paisaje. */
import { bolsillo, cometaAbajo, cometaArriba } from '../bases.ts';
import { abajoHoja, arribaHoja, type Figura, lados, lleva, mitad, mitadArriba, ojo, par, paso, recta, vuelta } from '../pliegues.ts';

export const facilesObjetos: Figura[] = [
  {
    id: 'fuji', nombre: 'Monte Fuji', ja: '富士山', romaji: 'fujisan', nivel: 'Fácil',
    color: '#2c5f9e', fondo: '#f2a9b8', trama: 'seigaiha', forma: 'rombo', cara: 0,
    nota: 'La nieve de la cima es el reverso blanco del papel.',
    pasos: [
      paso('Baja la cima.', 'Dobla la punta de arriba hacia delante. Aparece el blanco: ya nevó.', lleva([0, -100], [0, -12])),
      paso('Quiebra el borde de la nieve.', 'Sube solo la puntita blanca para que la nieve no termine en pico.', lleva([0, -12], [0, -44], 'valle', { solo: (c) => c[1] < -56 })),
      paso('Dobla la mitad de abajo hacia atrás.', 'Es un doblez de monte: la punta pasa por detrás y asoma arriba.', lleva([0, 100], [0, -92], 'monte')),
      paso('Esconde lo que asoma.', 'Dobla esa punta hacia atrás, al ras de la cima.', recta([-10, -56], [10, -56], [0, -92], 'monte', { solo: abajoHoja })),
    ],
  },
  {
    id: 'casa', nombre: 'Casa', ja: '家', romaji: 'ie', nivel: 'Fácil',
    color: '#c8324b', fondo: '#bfe0dc', trama: 'yagasuri', forma: 'cuadro', cara: 1,
    nota: 'Tres dobleces y un lápiz.',
    pasos: [
      paso('Lleva la esquina izquierda al centro.', 'El borde de arriba debe quedar pegado a la línea del medio.', lleva([-70, -70], [0, 0])),
      paso('Lleva la esquina derecha al centro.', 'Los dos bordes se tocan sin montarse. Ese es el tejado.', lleva([70, -70], [0, 0])),
      paso('Esconde el borde de abajo.', 'Dobla una franja hacia atrás para que la casa se apoye.', lleva([0, 70], [0, 34], 'monte')),
    ],
    trazos: [{ d: 'M-12 52V22H12V52' }, { d: 'M-50 14h20v18h-20zM30 14h20v18h-20zM-40 14v18M40 14v18' }],
  },
  {
    id: 'barco', nombre: 'Barco', ja: '船', romaji: 'fune', nivel: 'Fácil',
    color: '#177f8f', fondo: '#f7d9c4', trama: 'seigaiha', forma: 'cuadro', cara: 0,
    nota: 'Vela de color, casco blanco: las dos caras de la misma hoja.',
    pasos: [
      paso('Sube el borde de abajo.', 'Una franja ancha. Será el casco.', lleva([0, 70], [0, 6])),
      paso('Dobla hacia atrás la esquina izquierda.', 'El doblez va de la mitad de arriba hasta el borde del casco.', recta([10, -70], [-70, 6], [-70, -70], 'monte')),
      paso('Dobla hacia atrás la esquina derecha.', 'La vela queda en punta.', recta([10, -70], [70, 6], [70, -70], 'monte')),
      paso('Da forma al casco.', 'Dobla hacia atrás las dos esquinas de abajo.', par([-70, 6], [-42, 38], [-70, 38], 'monte')),
    ],
  },
  {
    id: 'onigiri', nombre: 'Onigiri', ja: 'おにぎり', romaji: 'onigiri', nivel: 'Fácil',
    color: '#2b3f3a', fondo: '#f3899b', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Arroz por el reverso, alga por el color.',
    pasos: [
      paso('Sube la punta de abajo.', 'El triángulo de color es el alga nori.', lleva([0, 100], [0, 0])),
      paso('Recorta el alga con un doblez.', 'Mete la punta del triángulo por debajo de sí misma.', lleva([0, 0], [0, 40], 'debajo', { solo: (c) => c[1] > 50 })),
      paso('Redondea los lados.', 'Dobla las dos esquinas hacia atrás.', par([-26, -74], [-76, 26], [-100, 0], 'monte')),
      paso('Redondea la punta de arriba.', 'Un doblez pequeño hacia atrás.', lleva([0, -100], [0, -66], 'monte')),
    ],
  },
  {
    id: 'tulipan', nombre: 'Tulipán', ja: 'チューリップ', romaji: 'chūrippu', nivel: 'Fácil',
    color: '#e0486f', fondo: '#8fb84a', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Con una tira verde detrás ya tienes el tallo.',
    pasos: [
      mitadArriba,
      paso('Sube el pétalo izquierdo.', 'La esquina apunta hacia arriba y un poco hacia fuera.', recta([-4, 0], [-62, -38], [-100, 0])),
      paso('Sube el pétalo derecho.', 'Repite en espejo. Entre los dos asoma la punta del centro.', recta([4, 0], [62, -38], [100, 0])),
      paso('Redondea la base.', 'Dobla hacia atrás la punta de abajo y los costados.', lleva([0, 0], [0, -22], 'monte'), par([-26, -4], [-56, -60], [-70, -20], 'monte')),
    ],
  },
  {
    id: 'vaso', nombre: 'Vaso', ja: 'コップ', romaji: 'koppu', nivel: 'Fácil',
    color: '#e89a1c', fondo: '#2f5fa3', trama: 'ichimatsu', forma: 'rombo', cara: 1,
    nota: 'Con papel limpio, de verdad se puede beber en él.',
    pasos: [
      mitadArriba,
      paso('Cruza la esquina izquierda.', 'Llévala hasta el borde contrario. Su lado de arriba queda horizontal.', lleva([-100, 0], [41.42, -58.58])),
      paso('Cruza la esquina derecha.', 'Repite hacia el otro lado, por encima.', lleva([100, 0], [-41.42, -58.58])),
      paso('Baja la primera solapa.', 'Dobla hacia delante solo la capa de delante de la punta.', recta([-10, -58.58], [10, -58.58], [0, -100], 'valle', { solo: abajoHoja })),
      paso('Baja la otra por detrás.', 'La segunda capa se dobla hacia atrás. Ábrelo y ya está.', recta([-10, -58.58], [10, -58.58], [0, -100], 'monte')),
    ],
  },
  {
    id: 'cometa', nombre: 'Cometa', ja: '凧', romaji: 'tako', nivel: 'Fácil',
    color: '#d5462f', fondo: '#a9d6ec', trama: 'shippo', forma: 'rombo', cara: 1,
    nota: 'En Año Nuevo se vuelan cometas para que los deseos suban al cielo.',
    pasos: [
      paso('Lleva el borde izquierdo al centro.', 'El doblez sale de la punta de abajo.', cometaAbajo[0]),
      paso('Lleva el borde derecho al centro.', 'Los dos bordes se tocan. Es la base de cometa: de ella salen muchas figuras.', cometaAbajo[1]),
    ],
    trazos: [{ d: 'M0 -100V100M-58 -41H58' }],
  },
  {
    id: 'helado', nombre: 'Helado', ja: 'アイス', romaji: 'aisu', nivel: 'Fácil',
    color: '#c98338', fondo: '#f4b9c8', trama: 'ichimatsu', forma: 'rombo', cara: 1,
    nota: 'El reverso blanco es la vainilla.',
    pasos: [
      paso('Forma el cucurucho.', 'Lleva los dos bordes de abajo al centro.', cometaAbajo),
      paso('Baja la punta de arriba.', 'Dóblala hacia atrás.', lleva([0, -100], [0, -62], 'monte')),
      paso('Redondea la bola.', 'Dobla un poco las dos esquinas hacia atrás.', par([-51.8, -25], [-42, -58], [-58.6, -41.4], 'monte')),
    ],
    trazos: [{ d: ojo(0, -84, 6), relleno: true }],
  },
  {
    id: 'pino', nombre: 'Pino en maceta', ja: '松', romaji: 'matsu', nivel: 'Fácil',
    color: '#2f7a4f', fondo: '#f6d98b', trama: 'asanoha', forma: 'rombo', cara: 1,
    nota: 'El pino no pierde las hojas: por eso trae buena suerte.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta de arriba.', cometaArriba),
      paso('Dobla hacia atrás la punta blanca.', 'Al ras del verde.', recta([-10, 41.42], [10, 41.42], [0, 100], 'monte')),
      paso('Vuelve a bajarla.', 'Dobla la misma punta hacia abajo para que asome. Será la maceta.', recta([-10, 28], [10, 28], [0, -17], 'monte', { solo: (c) => c[1] > 45 })),
      paso('Corta la punta con un doblez.', 'Escóndela por detrás para que la maceta se apoye.', recta([-10, 60], [10, 60], [0, 73], 'monte')),
    ],
  },
  {
    id: 'sobre', nombre: 'Sobre', ja: '封筒', romaji: 'fūtō', nivel: 'Fácil',
    color: '#3c7fb5', fondo: '#f7d3bd', trama: 'seigaiha', forma: 'rombo', cara: 1,
    nota: 'Escribe la carta por dentro, en el lado blanco.',
    pasos: [
      paso('Lleva los dos lados al centro.', 'Las puntas se tocan sin montarse.', lados([-100, 0], [-4, 0])),
      paso('Sube la punta de abajo.', 'Pasa un poco del centro para sujetar los lados.', lleva([0, 100], [0, -16])),
      paso('Baja la solapa.', 'La punta de arriba cierra el sobre.', lleva([0, -100], [0, 18])),
    ],
    trazos: [{ d: ojo(0, 8, 7), relleno: true }],
  },
  {
    id: 'gorro-papel', nombre: 'Gorro de papel', ja: '紙帽子', romaji: 'kami bōshi', nivel: 'Fácil',
    color: '#4f8f6b', fondo: '#f3c23c', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'Con una hoja de periódico sale a tu medida.',
    pasos: [
      paso('Estrecha la hoja.', 'Dobla una franja hacia dentro a cada lado.', par([-50, 0], [-50, 10], [-70, 0])),
      paso('Dobla por la mitad.', 'El borde de arriba baja sobre el de abajo.', lleva([0, -70], [0, 70])),
      paso('Baja las dos esquinas.', 'Se juntan en el centro. Abajo sobra una franja.', lados([-50, 0], [0, 50])),
      paso('Sube el ala de delante.', 'Solo la primera capa.', recta([-10, 50], [10, 50], [0, 70], 'valle', { solo: arribaHoja })),
      paso('Sube el ala de detrás.', 'Lo mismo por el otro lado. Ábrelo y póntelo.', recta([-10, 50], [10, 50], [0, 70], 'monte', { solo: abajoHoja })),
    ],
  },
  {
    id: 'joya', nombre: 'Joya', ja: '宝石', romaji: 'hōseki', nivel: 'Fácil',
    color: '#2ba6b8', fondo: '#f6e3ea', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Las facetas se marcan con lápiz y regla.',
    pasos: [
      mitad,
      paso('Dobla la esquina izquierda.', 'Hacia atrás, con el doblez inclinado.', recta([-52, 0], [-72, 28], [-100, 0], 'monte')),
      paso('Dobla la esquina derecha.', 'Repite en espejo.', recta([52, 0], [72, 28], [100, 0], 'monte')),
    ],
    trazos: [{ d: 'M-72 28H72M-28 28L0 100L28 28M-52 0L-28 28L0 0L28 28L52 0' }],
  },
  {
    id: 'sandia', nombre: 'Sandía', ja: '西瓜', romaji: 'suika', nivel: 'Fácil',
    color: '#d93a48', fondo: '#7db66a', trama: 'liso', forma: 'cuadro', cara: 0,
    nota: 'La corteza es el reverso blanco.',
    pasos: [
      paso('Baja una franja arriba.', 'Fina y pareja: es la corteza.', lleva([0, -70], [0, -42])),
      paso('Sube las esquinas de abajo.', 'Un poco, hacia atrás, desde el centro.', par([0, 70], [-70, 42], [-70, 70], 'monte')),
      paso('Corta el lado izquierdo con un doblez.', 'Hacia atrás, desde la esquina hasta el centro de abajo.', recta([-66, -56], [0, 70], [-70, 60], 'monte')),
      paso('Repite a la derecha.', 'Queda una tajada en punta.', recta([66, -56], [0, 70], [70, 60], 'monte')),
    ],
    trazos: [{ d: ojo(-20, -10, 3) + ojo(20, -10, 3) + ojo(0, 8, 3) + ojo(-14, 26, 3) + ojo(14, 26, 3) + ojo(0, 48, 3), relleno: true }],
  },
  {
    id: 'lapiz', nombre: 'Lápiz', ja: '鉛筆', romaji: 'enpitsu', nivel: 'Fácil',
    color: '#e0a21b', fondo: '#3f6fae', trama: 'liso', forma: 'cuadro', cara: 0,
    nota: 'Sirve de marcapáginas.',
    pasos: [
      paso('Lleva las esquinas de arriba al centro.', 'El blanco será la madera.', lados([-70, -70], [0, 0])),
      paso('Sube el borde de abajo.', 'Una franja fina: la goma.', lleva([0, 70], [0, 44])),
      paso('Dobla los dos lados hacia atrás.', 'Primero un poco, y otra vez, hasta que mida dos dedos.', par([-45, 0], [-45, 10], [-70, 0], 'monte'), par([-21, 0], [-21, 10], [-45, 0], 'monte')),
    ],
    trazos: [{ d: 'M0 -70L-8 -62Q0 -58 8 -62z', relleno: true }],
  },
  {
    id: 'comecocos', nombre: 'Comecocos', ja: 'パックンチョ', romaji: 'pakkuncho', nivel: 'Fácil',
    color: '#8c57b5', fondo: '#f7cf4a', trama: 'shippo', forma: 'cuadro', cara: 1,
    nota: 'Mete los dedos por detrás, pide un número y lee la suerte bajo la solapa.',
    pasos: [
      paso('Lleva las cuatro esquinas al centro.', 'Las puntas se tocan sin montarse.', [...lados([-70, -70], [0, 0]), ...lados([-70, 70], [0, 0])]),
      paso('Dale la vuelta.', 'El lado sin cortes queda delante.', vuelta),
      paso('Lleva otra vez las cuatro puntas al centro.', 'Quedan ocho triángulos. Escribe un número en cada uno.', [lleva([0, -70], [0, 0]), lleva([0, 70], [0, 0]), ...lados([-70, 0], [0, 0])]),
    ],
    trazos: [{ d: [[-12, -25], [12, -25], [25, -12], [25, 12], [12, 25], [-12, 25], [-25, 12], [-25, -12]].map(([a, b]) => ojo(a, b, 3.4)).join(''), relleno: true, blanco: true }, { d: 'M-35 -35L35 35M35 -35L-35 35' }],
  },
  {
    id: 'marcapaginas', nombre: 'Marcapáginas', ja: 'しおり', romaji: 'shiori', nivel: 'Fácil',
    color: '#2f9b8f', fondo: '#f6b7a2', trama: 'liso', forma: 'rombo', cara: 0,
    nota: 'Se encaja en la esquina de la página.',
    pasos: [
      mitadArriba,
      paso('Baja la primera capa.', 'La punta de delante toca el borde de abajo: es el bolsillo.', lleva([0, -100], [0, 0], 'valle', { solo: abajoHoja })),
      paso('Mete las dos esquinas.', 'Llévalas a la punta de arriba, pasando por dentro del bolsillo.', lados([-100, 0], [0, -100]).map((o) => ({ ...o, bajo: bolsillo }))),
      paso('Esconde las puntas.', 'Dobla lo que sobra hacia abajo, también dentro.', recta([-10, -50], [10, -50], [0, -100], 'valle', { solo: (c) => Math.abs(c[0]) > Math.abs(c[1]), bajo: bolsillo })),
    ],
    trazos: [{ d: ojo(-14, -62, 7) + ojo(14, -62, 7), relleno: true, blanco: true }, { d: ojo(-14, -62, 3) + ojo(14, -62, 3), relleno: true }],
  },
];
