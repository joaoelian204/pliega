/** Color: luz, contraste y papeles tradicionales. */

export const BLANCO = '#fdfdfb';
export const TINTA = '#17264b';

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const luminancia = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a: string, b: string) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/** Tinta o blanco, lo que mejor se lea sobre el fondo. */
export const sobre = (fondo: string) => (contraste(fondo, TINTA) >= contraste(fondo, BLANCO) ? TINTA : BLANCO);
export const matiz = (hex: string, k: number) =>
  '#' + rgb(hex).map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0')).join('');

/** Nombre en español, en japonés, color y nombre en inglés. */
export const PAPELES: [string, string, string, string][] = [
  ['Rojo beni', '紅', '#c9283e', 'Beni red'],
  ['Amarillo yamabuki', '山吹', '#f2ac12', 'Yamabuki yellow'],
  ['Verde moegi', '萌黄', '#7da53a', 'Moegi green'],
  ['Azul asagi', '浅葱', '#1b8a96', 'Asagi blue'],
  ['Índigo ai', '藍', '#22407c', 'Ai indigo'],
  ['Glicina fuji', '藤', '#8568b8', 'Fuji wisteria'],
  ['Cerezo sakura', '桜', '#ee8fa2', 'Sakura pink'],
];
