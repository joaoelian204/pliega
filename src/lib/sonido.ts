/**
 * Sonidos de papel hechos con ruido, sin archivos que descargar.
 * Suenan solo como respuesta a una pulsación y se callan con el botón de la cabecera.
 */
const CLAVE = 'pliega-sonido';
type Ruido = 'doblez' | 'esquina' | 'rasgado';
/** Duración en segundos, volumen, tono del filtro (de, a) y cuántas fibras se rompen. */
const RUIDOS: Record<Ruido, { dura: number; volumen: number; tono: [number, number]; fibras: number }> = {
  doblez: { dura: 0.07, volumen: 0.1, tono: [2600, 1500], fibras: 3 },
  esquina: { dura: 0.2, volumen: 0.16, tono: [2400, 4200], fibras: 16 },
  rasgado: { dura: 0.42, volumen: 0.2, tono: [1700, 4200], fibras: 44 },
};
let contexto: AudioContext | undefined;
const hechos = new Map<Ruido, AudioBuffer>();

export const conSonido = () => {
  try { return localStorage.getItem(CLAVE) !== 'no'; } catch { return true; }
};
export const ponSonido = (si: boolean) => {
  try { localStorage.setItem(CLAVE, si ? 'si' : 'no'); } catch { /* sin almacenamiento, vale para esta página */ }
};

/** Soplo de fondo más chasquidos sueltos: las fibras del papel al romperse. */
const teje = (c: AudioContext, r: Ruido) => {
  const { dura, fibras } = RUIDOS[r];
  const n = Math.round(c.sampleRate * dura);
  const b = c.createBuffer(1, n, c.sampleRate);
  const d = b.getChannelData(0);
  const golpes = Array.from({ length: fibras }, () => ({ en: Math.random() * n * 0.85, f: 0.4 + Math.random() * 0.6 }));
  for (let i = 0; i < n; i++) {
    const u = i / n;
    d[i] = (Math.random() * 2 - 1) * 0.28 * Math.min(1, u * 14) * (1 - u) ** 1.4;
  }
  const largo = c.sampleRate * 0.006;
  for (const { en, f } of golpes) {
    for (let i = Math.floor(en), k = 0; k < largo && i < n; i++, k++) d[i] += (Math.random() * 2 - 1) * f * Math.exp((-5 * k) / largo) * (1 - i / n);
  }
  return b;
};

export const suena = (r: Ruido) => {
  if (!conSonido() || typeof AudioContext === 'undefined') return;
  try {
    contexto ??= new AudioContext({ latencyHint: 'interactive' });
    if (contexto.state === 'suspended') void contexto.resume();
    if (!hechos.has(r)) hechos.set(r, teje(contexto, r));
    const { dura, volumen, tono } = RUIDOS[r];
    const t = contexto.currentTime;
    const fuente = contexto.createBufferSource();
    fuente.buffer = hechos.get(r)!;
    fuente.playbackRate.value = 0.92 + Math.random() * 0.16;
    const filtro = contexto.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.Q.value = 0.6;
    filtro.frequency.setValueAtTime(tono[0], t);
    filtro.frequency.linearRampToValueAtTime(tono[1], t + dura);
    const nivel = contexto.createGain();
    nivel.gain.value = volumen;
    fuente.connect(filtro).connect(nivel).connect(contexto.destination);
    fuente.start(t);
  } catch { /* sin audio, la página sigue igual */ }
};
