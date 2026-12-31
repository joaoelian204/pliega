/** Secciones del sitio: identificador, texto y ruta. */
export type Seccion = 'inicio' | 'figuras' | 'taller';
export const menu: [Seccion, string, string][] = [['inicio', 'Inicio', '/'], ['figuras', 'Figuras', '/figuras/'], ['taller', 'Mi taller', '/taller/']];
