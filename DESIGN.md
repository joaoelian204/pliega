# Diseño

**Idea:** la interfaz es un paquete de papel origami. Hojas de color intenso por delante, blancas por detrás.

**Evita:** fondo crema con serif y bermellón, soles nacientes, cerezos decorativos, tarjetas redondeadas con sombra.

## Color
| Nombre | Valor | Uso |
| --- | --- | --- |
| Gofun 胡粉 | `#fbfcfa` | Reverso del papel, fondo de lectura |
| Ai 藍 | `#17264b` | Tinta y campos oscuros |
| Yamabuki 山吹 | `#f7b90f` | Portada, paso actual |
| Beni 紅 | `#c9283e` | Acción y líneas de pliegue |
| Sakura 桜 | `#f6b5c1` | Detalle sobre índigo |

Cada figura tiene su papel (`color`) y su fondo (`fondo`). Las pruebas exigen contraste de 4.5:1 en los textos.

## Tipografía
Kaisei Tokumin 800 para títulos y kanji. Zen Kaku Gothic New 400 y 700 para el resto. El japonés va en vertical cuando es título.

## Lenguaje
- **Esquina doblada:** solo en el botón principal y en la portada.
- **Líneas:** rayas para valle, raya y dos puntos para monte, como en los diagramas de Yoshizawa.
- **Flechas:** punta llena y trazo continuo si el papel pasa por delante; punta hueca y puntos si pasa por detrás.
- **Patrón de pliegues:** es el dibujo de fondo de la portada y el reverso de cada pieza del catálogo.
- **Tramas:** asanoha, seigaiha, shippō, ichimatsu y yagasuri. Van sobre el papel y, a gran escala y tono sobre tono, en las franjas del inicio. Cada una se elige por su significado.
- **Adornos por sección:** cada uno tiene su motivo y no se repite (`src/components/adornos/`). Sashiko 刺し子, puntadas blancas sobre índigo, en «El idioma del papel». Shimenawa 注連縄 con shide de papel en «Del altar al recreo». Senbazuru 千羽鶴, grullas en hilos, en «Mil grullas, un deseo».
- **Sonido:** papel que se dobla o se rasga, solo al pulsar, de menos de medio segundo y con botón para callarlo. Nunca al desplazarse.
- **Rotura:** pulsar rasga. Las hojas se abren por donde se tocan y los botones pierden la esquina doblada (`src/lib/rasga.ts`).
- **Entradas y salidas:** el papel y las letras se despliegan al llegar a la pantalla y se pliegan al irse. Al desplazarse deprisa, lo que ya salió se queda abierto.
- **Movimiento:** se mueve el papel. El doblez empieza por la punta y se marca al final. Lo que viene hacia quien mira crece y da sombra; en los dobleces hacia atrás, la cámara se asoma al costado (`src/lib/camara.ts`). Entre páginas, la hoja se pliega en diagonal. Con movimiento reducido, nada se anima.

## Rendimiento
- Nada de `filter` ni `mask-image` en piezas grandes: la sombra es un trazo del SVG y el velo es un degradado.
- Las tramas de fondo son mosaicos CSS y los SVG no incluyen las capas de papel que nadie ve.
- El lienzo de la portada se detiene cuando sale de la pantalla.
