/** Figuras fáciles: animales y criaturas. */
import { cometaAbajo, triangulo } from '../bases.ts';
import { abajoHoja, arribaHoja, type Figura, lados, lleva, mitad, ojo, par, paso, recta, rota, vuelta } from '../pliegues.ts';

export const facilesAnimales: Figura[] = [
  {
    id: 'zorro', nombre: 'Zorro', ja: '狐', romaji: 'kitsune', nivel: 'Fácil',
    color: '#d9622b', fondo: '#24406f', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'En los santuarios de Inari, los zorros son mensajeros.',
    pasos: [
      mitad,
      paso('Levanta la esquina izquierda.', 'El doblez sale de la punta de abajo. Esa será la primera oreja.', recta([0, 100], [-62, 0], [-100, 0])),
      paso('Levanta la esquina derecha.', 'Busca que las dos orejas queden a la misma altura.', recta([0, 100], [62, 0], [100, 0])),
      paso('Asoma el hocico.', 'Sube únicamente la primera capa de la punta: se ve el blanco.', lleva([0, 100], [0, 44], 'valle', { solo: arribaHoja })),
    ],
    trazos: [{ d: ojo(-22, 30, 4) + ojo(22, 30, 4), relleno: true }],
  },
  {
    id: 'gato', nombre: 'Gato', ja: '猫', romaji: 'neko', nivel: 'Fácil',
    color: '#6d5bab', fondo: '#f6c640', trama: 'shippo', forma: 'rombo', cara: 1,
    nota: 'La cara se dibuja al final. Cada gato sale distinto.',
    pasos: [
      mitad,
      paso('Levanta la esquina izquierda.', 'Dóblala en diagonal, un poco más abierta que la del zorro.', recta([-38, 62], [-60, 0], [-100, 0])),
      paso('Levanta la esquina derecha.', 'Repite en espejo.', recta([38, 62], [60, 0], [100, 0])),
      paso('Esconde la barbilla.', 'Dobla la punta de abajo hacia atrás para redondear la cara.', lleva([0, 100], [0, 28], 'monte')),
    ],
    trazos: [{ d: ojo(-20, 26) + ojo(20, 26) + 'M-5 38h10l-5 6z', relleno: true }, { d: 'M-32 40l-24 -4M-32 46l-24 4M32 40l24 -4M32 46l24 4' }],
  },
  {
    id: 'perro', nombre: 'Perro', ja: '犬', romaji: 'inu', nivel: 'Fácil',
    color: '#a5673a', fondo: '#cfe3a4', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Mueve las orejas y cambia de raza.',
    pasos: [
      mitad,
      paso('Baja la oreja izquierda.', 'Dobla la esquina hacia abajo, un poco inclinada hacia fuera.', recta([-34, 0], [-62, 38], [-100, 0])),
      paso('Baja la oreja derecha.', 'Repite en espejo.', recta([34, 0], [62, 38], [100, 0])),
      paso('Sube el hocico.', 'Dobla solo la primera capa de la punta hacia arriba.', lleva([0, 100], [0, 50], 'valle', { solo: arribaHoja })),
      paso('Esconde la barbilla.', 'La capa de detrás se dobla hacia atrás.', lleva([0, 100], [0, 50], 'monte', { solo: abajoHoja })),
    ],
    trazos: [{ d: ojo(-19, 32) + ojo(19, 32) + 'M-8 53h16l-8 9z', relleno: true }],
  },
  {
    id: 'ballena', nombre: 'Ballena', ja: '鯨', romaji: 'kujira', nivel: 'Fácil',
    color: '#2a6f97', fondo: '#f4efe0', trama: 'seigaiha', forma: 'rombo', cara: 1,
    nota: 'Parte de la base de cometa, la misma del cisne.',
    pasos: [
      paso('Lleva el borde de arriba al centro.', 'El doblez sale de la punta derecha.', recta([100, 0], [-41.42, -58.58], [0, -100])),
      paso('Lleva el borde de abajo al centro.', 'Los dos bordes se tocan: es la base de cometa.', recta([100, 0], [-41.42, 58.58], [0, 100])),
      paso('Mete la punta izquierda.', 'Dóblala hasta tocar los bordes. Será la frente.', recta([-58, -10], [-58, 10], [-100, 0])),
      paso('Dobla por la mitad, hacia atrás.', 'La parte de abajo pasa por detrás de la de arriba.', recta([-10, 0], [10, 0], [0, 50], 'monte')),
      paso('Levanta la cola.', 'Dobla la punta derecha hacia arriba.', recta([52, 0], [66, -20], [100, 0])),
    ],
    trazos: [{ d: ojo(-36, -16, 3.4), relleno: true }],
  },
  {
    id: 'pez', nombre: 'Pez', ja: '魚', romaji: 'sakana', nivel: 'Fácil',
    color: '#ef7b30', fondo: '#1f6f9c', trama: 'seigaiha', forma: 'cuadro', cara: 1,
    nota: 'La cola son las dos solapas de delante, cruzadas.',
    pasos: [
      ...triangulo,
      paso('Túmbalo.', 'La punta cerrada mira a la izquierda: es la boca.', rota(-90)),
      paso('Cruza la solapa de arriba.', 'Baja la primera capa hasta que la punta salga por detrás.', lleva([70, -70], [98, 14], 'valle', { solo: arribaHoja })),
      paso('Cruza la solapa de abajo.', 'Repite en espejo. Las dos puntas son la cola.', lleva([70, 70], [98, -14], 'valle', { solo: arribaHoja })),
    ],
    trazos: [{ d: ojo(24, -5, 3.6), relleno: true }],
  },
  {
    id: 'panda', nombre: 'Panda', ja: 'パンダ', romaji: 'panda', nivel: 'Fácil',
    color: '#272b3b', fondo: '#8cc084', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'Un papel negro por un lado y blanco por el otro: no hace falta más.',
    pasos: [
      paso('Dobla las dos esquinas de arriba.', 'Los triángulos oscuros son las orejas.', lados([-70, -70], [-32, -32])),
      paso('Redondea la barbilla.', 'Dobla hacia atrás las dos esquinas de abajo.', par([-70, 22], [-26, 70], [-70, 70], 'monte')),
      paso('Estrecha la cara.', 'Un doblez fino hacia atrás a cada lado.', par([-62, 0], [-62, 10], [-70, 0], 'monte')),
    ],
    trazos: [{ d: 'M-38 0a11 14 25 1 0 20 8a11 14 25 1 0 -20 -8zM38 0a11 14 -25 1 1 -20 8a11 14 -25 1 1 20 -8zM-8 24h16l-8 9z', relleno: true }, { d: ojo(-27, 2, 3) + ojo(27, 2, 3), relleno: true, blanco: true }, { d: 'M0 33v7M-9 44q9 6 18 0' }],
  },
  {
    id: 'buho', nombre: 'Búho', ja: '梟', romaji: 'fukurō', nivel: 'Fácil',
    color: '#8a5a36', fondo: '#27345f', trama: 'yagasuri', forma: 'rombo', cara: 1,
    nota: 'Fukurō suena como «sin penas», así que se regala para dar suerte.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta de abajo.', cometaAbajo),
      paso('Dale la vuelta.', 'El lado liso queda delante.', vuelta),
      paso('Baja la punta de arriba.', 'El triángulo blanco es la cara, y su punta, el pico.', lleva([0, -100], [0, -4])),
      paso('Esconde la punta de abajo.', 'Dóblala hacia atrás para que se pose.', lleva([0, 100], [0, 36], 'monte')),
    ],
    trazos: [{ d: ojo(-15, -39, 9) + ojo(15, -39, 9), relleno: true }, { d: ojo(-15, -39, 4) + ojo(15, -39, 4), relleno: true, blanco: true }],
  },
  {
    id: 'fantasma', nombre: 'Fantasma', ja: 'お化け', romaji: 'obake', nivel: 'Fácil',
    color: '#f1f3f6', fondo: '#43356f', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Los fantasmas japoneses no tienen pies.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta de abajo.', cometaAbajo),
      paso('Dale la vuelta.', 'La cara limpia queda delante.', vuelta),
      paso('Redondea la cabeza.', 'Dobla la punta de arriba y las esquinas hacia atrás.', lleva([0, -100], [0, -48], 'monte'), par([-49, -18], [-40, -62], [-58, -41], 'monte')),
      paso('Tuerce la cola.', 'Dobla la punta de abajo hacia un lado.', recta([-30, 42], [30, 66], [0, 100])),
    ],
    trazos: [{ d: 'M-20 -34a5 8 0 1 0 10 0a5 8 0 1 0 -10 0zM10 -34a5 8 0 1 0 10 0a5 8 0 1 0 -10 0zM-6 -12a6 7 0 1 0 12 0a6 7 0 1 0 -12 0z', relleno: true }],
  },
  {
    id: 'ranita', nombre: 'Cara de rana', ja: '蛙の顔', romaji: 'kaeru no kao', nivel: 'Fácil',
    color: '#5da345', fondo: '#f9c8d2', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Kaeru es «rana» y también «volver»: se lleva una en la cartera para que el dinero vuelva.',
    pasos: [
      mitad,
      paso('Levanta las dos esquinas.', 'Asoman por arriba: serán los ojos.', par([-46, 54], [-64, 0], [-100, 0])),
      paso('Redondea los ojos.', 'Dobla cada puntita hacia atrás.', par([-60, -9], [-20, -9], [-35, -21], 'monte')),
      paso('Esconde la barbilla.', 'Dobla la punta de abajo hacia atrás.', lleva([0, 100], [0, 12], 'monte')),
    ],
    trazos: [{ d: ojo(-42, 5, 10) + ojo(42, 5, 10), relleno: true, blanco: true }, { d: ojo(-42, 5, 5) + ojo(42, 5, 5) + ojo(-4, 24, 1.6) + ojo(4, 24, 1.6), relleno: true }, { d: 'M-34 32Q0 54 34 32' }],
  },
  {
    id: 'murcielago', nombre: 'Murciélago', ja: '蝙蝠', romaji: 'kōmori', nivel: 'Fácil',
    color: '#4a3c74', fondo: '#f2a03d', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Su nombre antiguo lleva el carácter de la buena fortuna.',
    pasos: [
      mitad,
      paso('Sube la punta de abajo.', 'Las dos capas juntas, hasta que asome por arriba: es la cabeza.', lleva([0, 100], [0, -30])),
      paso('Baja el ala izquierda.', 'Dobla la punta hacia abajo.', lleva([-100, 0], [-80, 44], 'valle', { solo: (c) => Math.abs(c[1]) < 35 })),
      paso('Baja el ala derecha.', 'Repite en espejo.', lleva([100, 0], [80, 44], 'valle', { solo: (c) => Math.abs(c[1]) < 35 })),
    ],
    trazos: [{ d: ojo(-7, -3, 3.4) + ojo(7, -3, 3.4), relleno: true, blanco: true }],
  },
  {
    id: 'mariquita', nombre: 'Mariquita', ja: '天道虫', romaji: 'tentōmushi', nivel: 'Fácil',
    color: '#d6352f', fondo: '#bfdc8e', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Se llama «insecto del sol» porque siempre trepa hacia la luz.',
    pasos: [
      mitad,
      paso('Baja las dos alas.', 'Lleva las esquinas hacia la punta de abajo, un poco separadas.', lados([-100, 0], [-16, 96])),
      paso('Forma la cabeza.', 'Dobla la punta de arriba hacia atrás.', lleva([0, 0], [0, 30], 'monte')),
      paso('Redondea los costados.', 'Dobla un poco las esquinas de los lados hacia atrás.', par([-44, 30], [-44, 60], [-60, 45], 'monte')),
    ],
    trazos: [{ d: ojo(-24, 42, 5) + ojo(24, 42, 5) + ojo(-16, 66, 4.5) + ojo(16, 66, 4.5) + ojo(-34, 58, 3.5) + ojo(34, 58, 3.5), relleno: true }],
  },
];
