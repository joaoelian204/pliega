#!/usr/bin/env bash
# Descarga las fuentes recortadas a los caracteres que usa el sitio.
# Vuelve a ejecutarlo si agregas kanji nuevos: bash herramientas/fuentes.sh
set -euo pipefail
cd "$(dirname "$0")/.."
python3 - <<'PY'
import pathlib, re, urllib.parse, urllib.request
raiz = pathlib.Path('src')
texto = ''.join(p.read_text() for p in raiz.rglob('*') if p.suffix in {'.astro', '.ts'})
latin = ''.join(map(chr, range(0x20, 0x7f))) + 'áéíóúüñÁÉÍÓÚÜÑ¿¡«»“”‘’…°·×–—āīūēōĀĪŪĒŌ'
todo = ''.join(sorted(set(latin) | set(re.findall(r'[\u2e80-\u9fff\uff00-\uffef]', texto))))
for familia, pesos in (('Kaisei Tokumin', (800,)), ('Zen Kaku Gothic New', (400, 700))):
    for peso in pesos:
        url = 'https://fonts.googleapis.com/css2?' + urllib.parse.urlencode({'family': f'{familia}:wght@{peso}', 'text': todo})
        css = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'})).read().decode()
        enlace = re.search(r'url\((https://fonts\.gstatic\.com/[^)]+)\)', css).group(1)
        datos = urllib.request.urlopen(enlace).read()
        assert datos[:4] == b'wOF2', 'no es WOFF2'
        destino = raiz / 'assets/fonts' / f"{familia.lower().replace(' ', '-')}-{peso}.woff2"
        destino.write_bytes(datos)
        print(destino, len(datos) // 1024, 'KB')
PY
