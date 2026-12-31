/** Figuras de dificultad media: objetos. */
import { baseMolinillo, cerca, cometaArriba, no, puntaBR, puntaTL } from '../bases.ts';
import { type Figura, lados, lleva, ojo, par, paso, recta, rota, vuelta } from '../pliegues.ts';

export const mediasObjetos: Figura[] = [
  {
    id: 'corazon', nombre: 'Corazón', ja: '心', romaji: 'kokoro', nivel: 'Medio',
    color: '#d02c4f', fondo: '#f9c9cf', trama: 'asanoha', forma: 'rombo', cara: 1,
    nota: 'Kokoro nombra a la vez el corazón, la mente y el ánimo.',
    pasos: [
      paso('Lleva la punta de arriba al centro.', 'Marca bien el borde horizontal.', lleva([0, -100], [0, 0])),
      paso('Lleva la punta de abajo al borde de arriba.', 'La punta toca justo el doblez anterior.', lleva([0, 100], [0, -50])),
      paso('Sube la mitad izquierda.', 'El borde de abajo queda vertical, pegado al centro.', recta([0, 25], [-60, -35], [-100, 0])),
      paso('Sube la mitad derecha.', 'Repite en espejo hasta que los dos lados se toquen.', recta([0, 25], [60, -35], [100, 0])),
      paso('Esconde las dos puntas.', 'Dobla los picos de arriba hacia atrás.', recta([-10, -62], [10, -62], [0, -90], 'monte')),
      paso('Redondea los costados.', 'Dobla un poco cada esquina hacia atrás.', par([-62, -22], [-50, -62], [-80, -50], 'monte')),
    ],
  },
  {
    id: 'carro', nombre: 'Carro', ja: '車', romaji: 'kuruma', nivel: 'Medio',
    color: '#d3412f', fondo: '#a8d3e6', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'La cabina es el reverso blanco.',
    pasos: [
      paso('Sube el borde de abajo.', 'Deja libre una franja arriba: será la cabina.', lleva([0, 70], [0, -22])),
      paso('Inclina el parabrisas.', 'Dobla hacia atrás la esquina izquierda, solo la capa blanca.', recta([-28, -70], [-52, -22], [-70, -70], 'monte')),
      paso('Inclina la parte trasera.', 'Dobla hacia atrás la esquina derecha.', recta([34, -70], [58, -22], [70, -70], 'monte')),
      paso('Baja el techo.', 'Dobla una franja fina hacia atrás.', lleva([0, -70], [0, -48], 'monte')),
      paso('Redondea los parachoques.', 'Dobla un poco las esquinas de abajo.', par([-70, 10], [-58, 24], [-70, 24], 'monte')),
    ],
    trazos: [{ d: ojo(-36, 24, 13) + ojo(36, 24, 13), relleno: true }, { d: ojo(-36, 24, 5) + ojo(36, 24, 5), relleno: true, blanco: true }, { d: 'M4 -54V-24' }],
  },
  {
    id: 'gorro', nombre: 'Gorro navideño', ja: '帽子', romaji: 'bōshi', nivel: 'Medio',
    color: '#c22a35', fondo: '#2e6b52', trama: 'liso', forma: 'cuadro', cara: 0,
    nota: 'El borde es el reverso blanco. La borla se dibuja.',
    pasos: [
      paso('Sube el borde de abajo.', 'Una franja blanca de dos dedos.', lleva([0, 70], [0, 18])),
      paso('Dobla el lado izquierdo hacia atrás.', 'Desde la mitad de arriba hasta la esquina de abajo.', recta([0, -70], [-70, 44], [-70, -70], 'monte')),
      paso('Dobla el lado derecho hacia atrás.', 'Repite en espejo: queda un cono.', recta([0, -70], [70, 44], [70, -70], 'monte')),
      paso('Deja caer la punta.', 'Dobla la punta hacia un lado.', recta([-30, -22], [24, -40], [0, -70])),
    ],
    trazos: [{ d: ojo(23, -2, 9), relleno: true, blanco: true }],
  },
  {
    id: 'cohete', nombre: 'Cohete', ja: 'ロケット', romaji: 'roketto', nivel: 'Medio',
    color: '#3f7fc1', fondo: '#1d2b52', trama: 'yagasuri', forma: 'cuadro', cara: 1,
    nota: 'Empieza igual que un avión de papel.',
    pasos: [
      paso('Lleva las esquinas de arriba al centro.', 'Los dos bordes se tocan en la línea del medio.', lados([-70, -70], [0, 0])),
      paso('Dobla el lado izquierdo al centro.', 'El borde queda vertical en el medio.', lleva([-70, 20], [-4, 20])),
      paso('Dobla el lado derecho al centro.', 'El cuerpo queda estrecho.', lleva([70, 20], [4, 20])),
      paso('Abre los alerones.', 'Dobla hacia fuera las esquinas de abajo.', par([-4, 0], [-37, 70], [-4, 70], 'valle', [(c) => c[0] < -37, (c) => c[0] > 37])),
    ],
    trazos: [{ d: ojo(0, -14, 8), relleno: true, blanco: true }],
  },
  {
    id: 'avion', nombre: 'Avión', ja: '紙飛行機', romaji: 'kamihikōki', nivel: 'Medio',
    color: '#e8563b', fondo: '#9fd0d8', trama: 'ichimatsu', forma: 'cuadro', cara: 1,
    nota: 'Marca fuerte los dobleces: vuela más recto.',
    vista: { pitch: 0.8, yaw: 0.25 },
    pasos: [
      paso('Lleva las esquinas de arriba al centro.', 'Los bordes se tocan sin montarse.', lados([-70, -70], [0, 0])),
      paso('Afila la punta.', 'Lleva otra vez los dos bordes inclinados al centro.', par([0, -70], [-58, 70], [-70, 0])),
      paso('Dobla por la mitad.', 'Un lado pasa por detrás del otro.', recta([0, -70], [0, 70], [40, 30], 'monte')),
      paso('Túmbalo.', 'La nariz mira a la derecha y el doblez queda abajo.', rota(90)),
      paso('Baja las dos alas.', 'Una hacia delante y otra hacia atrás, casi paralelas a la panza.', [recta([70, -3], [-70, -15], [0, -50], 'valle', { solo: (c) => c[0] < 0, giro: 0.55 }), recta([70, -3], [-70, -15], [0, -50], 'monte', { solo: (c) => c[0] > 0, giro: 0.45 })]),
    ],
  },
  {
    id: 'daruma', nombre: 'Daruma', ja: '達磨', romaji: 'daruma', nivel: 'Medio',
    color: '#c8262f', fondo: '#f0d9a4', trama: 'liso', forma: 'cuadro', cara: 1,
    nota: 'Se pinta un ojo al pedir el deseo y el otro cuando se cumple.',
    pasos: [
      paso('Baja el borde de arriba.', 'Una franja ancha: la frente.', lleva([0, -70], [0, -30])),
      paso('Sube el borde de abajo.', 'Un poco más ancha: la barriga.', lleva([0, 70], [0, 8])),
      paso('Dobla los dos lados.', 'La ventana blanca que queda es la cara.', lados([-70, 0], [-27, 0])),
      paso('Redondea las esquinas.', 'Las cuatro, hacia atrás.', [...par([-49, -24], [-22, -50], [-49, -50], 'monte'), ...par([-49, 16], [-24, 39], [-49, 39], 'monte')]),
    ],
    trazos: [{ d: 'M-22 -20Q-13 -28 -5 -20M22 -20Q13 -28 5 -20M-9 3H9M' + '-14 -10m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M14 -10m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0' }, { d: ojo(-14, -10, 3), relleno: true }],
  },
  {
    id: 'corbata', nombre: 'Corbata', ja: 'ネクタイ', romaji: 'nekutai', nivel: 'Medio',
    color: '#2b4f95', fondo: '#f0c9a0', trama: 'yagasuri', forma: 'rombo', cara: 1,
    nota: 'El regalo de papel del Día del Padre.',
    pasos: [
      paso('Lleva dos bordes al centro.', 'Los dobleces salen de la punta de arriba.', cometaArriba),
      paso('Dale la vuelta.', 'El lado liso queda delante.', vuelta),
      paso('Baja la punta.', 'Dóblala hacia delante.', recta([-10, -62], [10, -62], [0, -100])),
      paso('Vuelve a subirla.', 'Un poco más abajo del primer doblez: ese es el nudo.', recta([-10, -42], [10, -42], [0, -24], 'valle', { solo: cerca([0, -100], 38) })),
      paso('Estrecha la corbata.', 'Dobla los lados hacia atrás, desde el nudo.', par([-15.74, -62], [-27, 46], [-58, 41], 'monte', no(cerca([0, -100], 38)))),
    ],
  },
  {
    id: 'camisa', nombre: 'Camisa', ja: 'シャツ', romaji: 'shatsu', nivel: 'Medio',
    color: '#5b8fd0', fondo: '#f2e2c4', trama: 'ichimatsu', forma: 'cuadro', cara: 1,
    nota: 'También se hace con un billete, para regalar.',
    pasos: [
      paso('Lleva los lados al centro.', 'Como dos puertas.', lados([-70, 0], [0, 0])),
      paso('Abre las mangas.', 'Dobla hacia fuera las dos esquinas de abajo.', par([-35, 70], [0, 10], [0, 70], 'valle', [(c) => c[0] < -35, (c) => c[0] > 35])),
      paso('Dobla una tira arriba.', 'Fina y hacia atrás. Será el cuello.', recta([-10, -58], [10, -58], [0, -70], 'monte')),
      paso('Forma el cuello.', 'Lleva las dos esquinas de arriba al centro.', lados([-35, -58], [0, -38])),
      paso('Sube la parte de abajo por detrás.', 'Las mangas asoman a los lados, bajo el cuello.', recta([-10, 6], [10, 6], [0, 70], 'monte')),
    ],
    trazos: [{ d: ojo(5, -26, 1.8) + ojo(5, -12, 1.8), relleno: true }],
  },
  {
    id: 'planeador', nombre: 'Planeador', ja: 'グライダー', romaji: 'guraidā', nivel: 'Medio',
    color: '#2f8fc4', fondo: '#f7d98a', trama: 'yagasuri', forma: 'cuadro', cara: 1,
    nota: 'Lleva el peso delante: vuela lento y lejos.',
    vista: { pitch: 0.8, yaw: 0.25 },
    pasos: [
      paso('Baja el borde de arriba.', 'Una franja ancha: da peso al morro.', lleva([0, -70], [0, -14])),
      paso('Lleva las esquinas al centro.', 'Los bordes se tocan en la línea del medio.', lados([-70, -42], [0, 28])),
      paso('Achata el morro.', 'Dobla la punta hacia atrás.', recta([-10, -26], [10, -26], [0, -42], 'monte')),
      paso('Dobla por la mitad.', 'Un lado pasa por detrás del otro.', recta([0, -70], [0, 70], [40, 30], 'monte')),
      paso('Túmbalo.', 'El morro mira a la derecha.', rota(90)),
      paso('Baja las dos alas.', 'Una hacia delante y otra hacia atrás.', [recta([26, -14], [-70, -14], [0, -50], 'valle', { solo: (c) => c[0] < 0, giro: 0.55 }), recta([26, -14], [-70, -14], [0, -50], 'monte', { solo: (c) => c[0] > 0, giro: 0.45 })]),
    ],
  },
  {
    id: 'molinillo', nombre: 'Molinillo', ja: '風車', romaji: 'kazaguruma', nivel: 'Medio',
    color: '#e2543f', fondo: '#bfe3ea', trama: 'shippo', forma: 'cuadro', cara: 1,
    nota: 'Con un alfiler en el centro y un palito, gira con el viento.',
    pasos: [
      ...baseMolinillo,
      paso('Sube un aspa.', 'Dobla hacia arriba la punta de arriba a la izquierda.', puntaTL),
      paso('Baja la contraria.', 'La punta de abajo a la derecha va hacia abajo. Las cuatro giran en el mismo sentido.', puntaBR),
    ],
    trazos: [{ d: ojo(0, 0, 3.4), relleno: true }],
  },
];
