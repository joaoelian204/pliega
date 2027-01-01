<div align="center">

<img src="docs/logo.png" alt="pliega, 折り紙: una hoja, tus manos y 54 figuras de origami" width="100%">

<br><br>

[![Revisión](https://github.com/joaoelian204/pliega/actions/workflows/revision.yml/badge.svg?branch=main)](https://github.com/joaoelian204/pliega/actions/workflows/revision.yml)
[![Seguridad](https://github.com/joaoelian204/pliega/actions/workflows/seguridad.yml/badge.svg?branch=main)](https://github.com/joaoelian204/pliega/actions/workflows/seguridad.yml)
[![Astro 7](https://img.shields.io/badge/Astro-7-17264b?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6-17264b?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-c9283e)](LICENSE)

**Un taller de origami en español e inglés donde el papel se dobla de verdad, paso a paso, en tu navegador.**

### [Probar la demo en vivo](https://pliega.pages.dev) · [In English](https://pliega.pages.dev/en/)

[Ver las 54 figuras](https://pliega.pages.dev/figuras/) · [Doblar una grulla](https://pliega.pages.dev/figuras/grulla/) · [Descargar el código](https://github.com/joaoelian204/pliega/archive/refs/heads/main.zip)

<a href="https://pliega.pages.dev"><img src="docs/demo.gif" alt="Recorrido: la portada dobla una grulla, una hoja se rasga al pulsarla y la lección de la mariposa se pliega paso a paso" width="760"></a>

</div>

## Para qué se creó

Aprender origami con dibujos fijos cuesta: entre un paso y el siguiente falta justo lo que hacen las manos. Pliega enseña ese movimiento. Pones una hoja cuadrada en la mesa, miras cómo se dobla en la pantalla, lo repites y sigues cuando quieras.

- **Cada doblez en movimiento.** Se ve si el papel va hacia delante o hacia atrás. Avanza, retrocede, ve más despacio o gira la figura por todos sus lados con el dedo.
- **54 figuras por dificultad.** 27 fáciles, 19 medias y 8 difíciles, de la cara de zorro a la grulla, la rana y el lirio.
- **Una sola hoja, sin cortes ni pegamento.** Las pruebas comprueban que el papel nunca se rasga.
- **Tu papel.** Siete colores, además del original, y tramas japonesas como asanoha o seigaiha.
- **Sin cuentas.** El progreso se guarda en tu navegador.
- **Se instala como app y funciona sin internet.** En Android, iPhone, Windows, Mac y Linux, con [los pasos de cada navegador](https://pliega.pages.dev/instalar/).
- **También por escrito.** Cada figura incluye sus pasos en texto.

## Cómo se ve

| Portada | Lección |
| :---: | :---: |
| <img src="docs/inicio.png" alt="Portada amarilla con una hoja roja a medio doblar"> | <img src="docs/leccion.png" alt="Lección de la rana, paso 6 de 8, con flechas que indican el doblez"> |

<div align="center">
<img src="docs/movil-inicio.png" alt="Portada en un teléfono" width="30%">
<img src="docs/movil-catalogo.png" alt="Catálogo en un teléfono" width="30%">
<img src="docs/movil-leccion.png" alt="Lección del zorro en un teléfono" width="30%">
</div>

## Tecnologías

| Parte | Con qué está hecha |
| --- | --- |
| Sitio | [Astro 7](https://astro.build), generado como páginas estáticas |
| Lenguaje | TypeScript 6, sin marcos de trabajo en el navegador |
| Plegado | Motor geométrico propio: cada pliegue es una reflexión de las capas de papel |
| Dibujo | Canvas 2D para animar y SVG creado al construir |
| Sonido | Web Audio, sin archivos: el papel suena con ruido generado |
| Imágenes para compartir | [sharp](https://sharp.pixelplumbing.com), al construir |
| App instalable | PWA con service worker propio, sin librerías |
| Pruebas | Las de Node, sobre las 54 figuras |
| Publicación | Cloudflare Pages, con GitHub Actions para revisar cada cambio |

**¿Usa un modelo de inteligencia artificial?** No. La página no llama a ningún modelo ni servicio: las figuras las calcula el motor a partir de sus dobleces.

## Descargar y ejecutar

Con [Node](https://nodejs.org) 22.23.4 o superior:

```bash
git clone https://github.com/joaoelian204/pliega.git
cd pliega
npm install
npm run dev
```

Abre <http://localhost:4321>. Si prefieres Docker, sin instalar Node:

```bash
docker run --rm -it -u $(id -u):$(id -g) -e HOME=/tmp -p 4321:4321 -v "$PWD":/app -w /app node:24-alpine sh -c "npm install && npm run dev -- --host"
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el taller y recarga al guardar |
| `npm test` | Dobla todas las figuras y avisa si alguna rasga el papel |
| `npm run check` | Revisa los tipos |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run preview` | Sirve `dist/` tal como se publicará |

## Cómo está organizado

```text
src/
├── components/     piezas de la interfaz
│   ├── adornos/    sashiko, shimenawa y senbazuru
│   ├── inicio/     una sección de la portada por archivo
│   └── leccion/    ajustes y pasos por escrito
├── data/
│   ├── figuras/    las figuras, agrupadas por nivel
│   ├── bases.ts    bases tradicionales que comparten varias figuras
│   ├── figuras.ts  catálogo completo
│   ├── ingles.ts   nombres y pasos en inglés
│   └── pliegues.ts vocabulario para describir dobleces
├── guiones/        lo que se ejecuta en el navegador, uno por página
├── layouts/        armazón común
├── lib/            motor de plegado, dibujo, sonido, SEO y progreso
├── pwa/            lo que guarda el sitio para usarlo sin conexión
├── pages/          en `[...idioma]`, las que salen en español y en inglés (/en/): inicio, catálogo, lecciones, taller, sitemap e imágenes
└── styles/         estilos por zona
```

El corazón es `src/lib/motor.ts`: cada trozo de papel recuerda su lugar en la hoja original y cada pliegue es una reflexión de algunas capas. `escena.ts` lo convierte en caras con luz, y `lienzo.ts` lo anima.

Las decisiones de diseño están en [DESIGN.md](DESIGN.md) y las de producto en [PRODUCT.md](PRODUCT.md).

## Agregar una figura

Añádela en el archivo de su nivel, dentro de `src/data/figuras/`:

```ts
{
  id: 'casa', nombre: 'Casa', ja: '家', romaji: 'ie', nivel: 'Fácil',
  color: '#c8324b', fondo: '#bfe0dc', trama: 'yagasuri', forma: 'cuadro', cara: 1,
  nota: 'Tres dobleces y un lápiz.',
  pasos: [
    paso('Lleva la esquina izquierda al centro.', 'Pega el borde a la línea del medio.', lleva([-70, -70], [0, 0])),
    // …
  ],
}
```

1. `lleva(a, b)` lleva un punto a otro; `recta(p, q, lado)` dobla por una recta.
2. Ejecuta `npm test`. Si un doblez es imposible, dice en qué paso se rasga el papel.
3. Pruébala con papel: el motor no detecta capas que se atraviesan.
4. Si usas kanji nuevos, ejecuta `bash herramientas/fuentes.sh`.
5. Al cambiar el número de figuras, revisa las piezas grandes en `src/pages/[...idioma]/figuras/index.astro`.
6. Traduce su nombre, su nota y sus pasos en `src/data/ingles.ts`. Si falta algo, `npm test` lo dice.

El resto de los textos lleva los dos idiomas juntos, donde se usan: `t('Hoja', 'Sheet')`.

## Publicar tu copia

`dist/` funciona en cualquier alojamiento estático. Cloudflare Pages, Vercel y Netlify dan la dirección solos; en otro sitio, indícala para que salgan bien las direcciones canónicas, el mapa del sitio y las imágenes al compartir:

```bash
SITIO=https://midominio.com npm run build
```

- Para una subcarpeta, añade `BASE=/pliega`.
- Para contar visitas con Cloudflare Web Analytics, sin cookies, pon la clave pública de tu sitio en `CONTADOR`. Sin ella no se carga nada.
- Con `CONTADOR`, la lección también suma figuras empezadas, terminadas y respuestas a «¿Te gustó?». Son totales por día en una base D1 de Cloudflare: créala con `herramientas/totales.sql` y enlázala al proyecto de Pages con el nombre `TOTALES`.
- Las cabeceras de seguridad están en `protecciones.json`.

## Participar

¿Falta una figura o un paso no se entiende? [Abre un issue](https://github.com/joaoelian204/pliega/issues/new/choose). Los fallos de seguridad se avisan en privado: [SECURITY.md](SECURITY.md).

## Créditos y licencia

Hecho por [joaoelian204](https://github.com/joaoelian204). El código tiene [licencia MIT](LICENSE).

Las figuras son modelos tradicionales o formas sencillas de uso común; no hay diseños de autores actuales. Para elegirlas se consultaron la [galería del Origami Museum](https://origamimuseum.org/traditional-models-gallery/) y [origami.me](https://origami.me/traditional-origami/). Tipografías Kaisei Tokumin y Zen Kaku Gothic New, con licencia OFL (en `src/assets/fonts/`).
