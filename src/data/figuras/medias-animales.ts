/** Figuras de dificultad media: animales. */
import { cometaIzquierda, fAba, fArr, panel, pata, triangulo } from '../bases.ts';
import { arribaHoja, type Figura, lados, lleva, mitadArriba, ojo, par, paso, recta, rota, vuelta, y } from '../pliegues.ts';

export const mediasAnimales: Figura[] = [
  {
    id: 'pinguino', nombre: 'Pingüino', ja: 'ペンギン', romaji: 'pengin', nivel: 'Medio',
    color: '#27385f', fondo: '#7fc6cf', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'El reverso blanco hace de barriga.',
    pasos: [
      paso('Dobla los dos lados hacia dentro.', 'Los dobleces salen de la punta de arriba. Deja una franja blanca en el centro.', par([0, -100], [-70, 30], [-100, 0])),
      paso('Estrecha el cuerpo.', 'Dobla los costados hacia atrás, otra vez desde la punta.', par([0, -100], [-46, 40], [-70, 30], 'monte')),
      paso('Baja la cabeza.', 'Dobla la punta de arriba hacia delante: el pico mira abajo.', lleva([0, -100], [0, -18])),
      paso('Acorta el pico.', 'Mete la puntita por debajo.', lleva([0, -18], [0, -42], 'debajo', { solo: (c) => c[1] < -58 })),
      paso('Forma los pies.', 'Dobla la punta de abajo hacia atrás.', lleva([0, 100], [0, 36], 'monte')),
    ],
    trazos: [{ d: ojo(-6.5, -50, 2.2) + ojo(6.5, -50, 2.2), relleno: true, blanco: true }],
  },
  {
    id: 'conejo', nombre: 'Conejo', ja: '兎', romaji: 'usagi', nivel: 'Medio',
    color: '#dd86a0', fondo: '#3b3f7a', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'En Japón, la luna llena esconde un conejo que amasa mochi.',
    pasos: [
      mitadArriba,
      paso('Dobla una franja abajo.', 'Sube el borde largo, más o menos un dedo.', lleva([0, 0], [0, -30])),
      paso('Baja la punta de arriba.', 'Dóblala hacia delante: será la frente.', lleva([0, -100], [0, -30])),
      paso('Sube la oreja izquierda.', 'Dobla desde el centro. La tira queda casi vertical.', recta([-1, -15], [-41, -53], [-85, -20])),
      paso('Sube la oreja derecha.', 'Repite en espejo.', recta([1, -15], [41, -53], [85, -20])),
      paso('Dale la vuelta.', 'La cara limpia está del otro lado.', vuelta),
      paso('Esconde la barbilla.', 'Dobla la punta de abajo hacia atrás.', lleva([0, -15], [0, -37], 'monte')),
    ],
    trazos: [{ d: ojo(-13, -46, 3.2) + ojo(13, -46, 3.2) + 'M-3 -38h6l-3 4z', relleno: true }],
  },
  {
    id: 'cerdito', nombre: 'Cerdito', ja: '豚', romaji: 'buta', nivel: 'Medio',
    color: '#ee8fa2', fondo: '#4d7f4a', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'El hocico sale de doblar la misma punta dos veces.',
    pasos: [
      paso('Dobla la hoja en triángulo.', 'La esquina de arriba baja sobre la de abajo.', rota(45), lleva([0, -99], [0, 99])),
      paso('Baja las orejas.', 'Dobla las dos esquinas hacia abajo y hacia dentro.', par([-44, 0], [-66, 33], [-99, 0])),
      paso('Sube la punta de abajo.', 'Las dos capas juntas, hasta la mitad de la cara.', lleva([0, 99], [0, 14])),
      paso('Baja la puntita.', 'Dóblala de nuevo: ese es el hocico.', lleva([0, 14], [0, 50], 'valle', { solo: (c) => Math.abs(c[0] + c[1]) > 56 })),
    ],
    trazos: [{ d: ojo(-24, 18) + ojo(24, 18) + ojo(-5, 38, 2.2) + ojo(5, 38, 2.2), relleno: true }],
  },
  {
    id: 'mariposa', nombre: 'Mariposa', ja: '蝶', romaji: 'chō', nivel: 'Medio',
    color: '#8a5fc0', fondo: '#f7b90f', trama: 'asanoha', forma: 'cuadro', cara: 1,
    nota: 'Una pareja de mariposas de papel adorna el sake de las bodas.',
    pasos: [
      paso('Dobla la hoja por la mitad.', 'El borde de arriba baja sobre el de abajo.', lleva([0, -70], [0, 70])),
      paso('Hunde las dos esquinas.', 'Empuja cada esquina hacia dentro, entre las capas. Queda un triángulo.', par([0, 0], [-70, 70], [-70, 0], 'dentro')),
      paso('Gira el triángulo.', 'El lado largo va arriba.', rota(180)),
      paso('Esconde la punta de abajo.', 'Dobla todas las capas hacia atrás.', lleva([0, 0], [0, -44], 'monte')),
      paso('Baja las alas de delante.', 'Dobla las dos solapas de la primera capa, desde el centro de arriba.', par([0, -70], [-60, -35], [-70, -70], 'valle', [y(arribaHoja, (c) => c[0] > 0), y(arribaHoja, (c) => c[0] < 0)])),
    ],
    trazos: [{ d: 'M-3 -70C-6 -84 -14 -88 -20 -90M3 -70C6 -84 14 -88 20 -90' }],
  },
  {
    id: 'pato', nombre: 'Pato', ja: '家鴨', romaji: 'ahiru', nivel: 'Medio',
    color: '#f2b71f', fondo: '#5aa9c9', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Es el primo sencillo del cisne.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta izquierda.', cometaIzquierda),
      paso('Dale la vuelta.', 'Deja la punta larga a la izquierda.', vuelta, rota(180)),
      paso('Dobla por la mitad.', 'La parte de arriba pasa por detrás.', recta([-10, 0], [10, 0], [0, -50], 'monte')),
      paso('Levanta el cuello.', 'Mete la punta entre las dos capas y súbela.', recta([-34, 0], [-6, 40], [-100, 0], 'dentro')),
      paso('Dobla el pico.', 'Otro doblez hacia dentro, cerca de la punta.', lleva([-11, -62], [-46, -46], 'dentro', { solo: (c) => c[0] < -45 })),
    ],
  },
  {
    id: 'raton', nombre: 'Ratón', ja: '鼠', romaji: 'nezumi', nivel: 'Medio',
    color: '#7d8597', fondo: '#f5cf6b', trama: 'liso', forma: 'rombo', cara: 1,
    nota: 'Es el primer animal del calendario: llegó a la carrera subido en el buey.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta izquierda: el hocico.', cometaIzquierda),
      paso('Esconde la punta blanca.', 'Dóblala hacia atrás, al ras del color.', recta([41.42, -10], [41.42, 10], [100, 0], 'monte')),
      paso('Dobla por la mitad.', 'La parte de abajo pasa por detrás.', recta([-10, 0], [10, 0], [0, 50], 'monte')),
      paso('Levanta las orejas.', 'Dobla la solapa suelta de cada lado hacia arriba.', [
        recta([12, 0], [41.42, -40], [41.42, 0], 'valle', { solo: (c) => c[1] < -40 && c[0] < 41 }),
        recta([12, 0], [41.42, -40], [41.42, 0], 'monte', { solo: (c) => c[1] > 40 && c[0] < 41 }),
      ]),
    ],
    trazos: [{ d: ojo(-60, -8, 3), relleno: true }, { d: 'M41 -3C58 2 62 -22 84 -14' }],
  },
  {
    id: 'cangrejo', nombre: 'Cangrejo', ja: '蟹', romaji: 'kani', nivel: 'Medio',
    color: '#d9452b', fondo: '#f3dfb5', trama: 'seigaiha', forma: 'cuadro', cara: 1,
    nota: 'Camina de lado, claro.',
    pasos: [
      ...triangulo,
      paso('Aplana el caparazón.', 'Dobla la punta de arriba hacia atrás.', lleva([0, 0], [0, 50], 'monte')),
      paso('Sube las dos pinzas.', 'Dobla las solapas de delante hacia arriba, desde el centro de abajo.', par([0, 70], [-60, 45], [-70, 70], 'valle', arribaHoja)),
    ],
    trazos: [{ d: ojo(-9, 40, 3) + ojo(9, 40, 3), relleno: true }],
  },
  {
    id: 'serpiente', nombre: 'Serpiente', ja: '蛇', romaji: 'hebi', nivel: 'Medio',
    color: '#6d9a2f', fondo: '#f4b04a', trama: 'ichimatsu', forma: 'rombo', cara: 1,
    nota: 'Una muda de serpiente en la cartera atrae el dinero.',
    pasos: [
      paso('Lleva dos puntas al centro.', 'La de arriba y la de abajo.', [lleva([0, -100], [0, 0]), lleva([0, 100], [0, 0])]),
      paso('Repite con los bordes.', 'Otra vez al centro.', [lleva([0, -50], [0, 0]), lleva([0, 50], [0, 0])]),
      paso('Y una vez más.', 'Queda una tira larga con dos puntas.', [lleva([0, -25], [0, 0]), lleva([0, 25], [0, 0])]),
      paso('Levanta la mitad izquierda.', 'Dóblala en diagonal, hacia arriba.', recta([-35, -12.5], [-10, 12.5], [-100, 0])),
      paso('Gira la cabeza.', 'Otra diagonal: la punta mira a la izquierda.', recta([-35, -52.5], [-10, -27.5], [-22.5, -77.5], 'valle', { solo: (c) => c[0] < -25 })),
      paso('Baja la mitad derecha.', 'La misma diagonal, pero por detrás.', recta([10, -12.5], [35, 12.5], [100, 0], 'monte', { solo: (c) => c[0] > -25 })),
      paso('Enrosca la cola.', 'Un último doblez hacia el otro lado.', recta([10, 52.5], [35, 27.5], [22.5, 77.5], 'monte', { solo: (c) => c[0] > -25 })),
    ],
    trazos: [{ d: ojo(-48, -44, 2.4), relleno: true }],
  },
  {
    id: 'tortuga', nombre: 'Tortuga', ja: '亀', romaji: 'kame', nivel: 'Medio',
    color: '#3b8f6a', fondo: '#f7e08a', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'La grulla vive mil años, dice el refrán; la tortuga, diez mil.',
    pasos: [
      paso('Lleva los lados al centro.', 'Como dos puertas.', lados([-70, 0], [0, 0])),
      paso('Lleva arriba y abajo al centro.', 'Queda un cuadrado pequeño.', [lleva([0, -70], [0, 0]), lleva([0, 70], [0, 0])]),
      paso('Hunde las cuatro esquinas.', 'Empuja cada una hacia dentro, entre las capas.', [...par([0, -35], [-35, 0], [-35, -35], 'dentro'), ...par([0, 35], [-35, 0], [-35, 35], 'dentro')]),
      paso('Sube las patas de delante.', 'Lleva las dos solapas de arriba a la punta de arriba.', par([0, 0], [-17.5, -17.5], [-35, 0], 'valle', fArr)),
      paso('Ábrelas hacia fuera.', 'Dobla cada pata sobre sí misma.', par([0, -2], [-12, -23], [0, -35], 'valle', [y(fArr, pata, (c) => c[0] < 0), y(fArr, pata, (c) => c[0] > 0)])),
      paso('Repite con las de atrás.', 'Hacia abajo y luego hacia fuera, un poco más abiertas.', par([0, 0], [-17.5, 17.5], [-35, 0], 'valle', fAba), par([0, 2], [-14, 21], [0, 35], 'valle', [y(fAba, pata, (c) => c[0] < 0), y(fAba, pata, (c) => c[0] > 0)])),
      paso('Estrecha la panza.', 'Dobla hacia atrás las puntas de los lados.', par([-21, 0], [-21, 10], [-35, 0], 'monte', panel)),
    ],
    trazos: [{ d: ojo(-6, -23, 2.6) + ojo(6, -23, 2.6), relleno: true }],
  },
];
