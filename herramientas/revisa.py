#!/usr/bin/env python3
"""Repasa el HTML final y el tamaño del código. No toca nada.

    python3 revisa.py dist [--src src] [--lineas 200] [--base /subcarpeta]

ERROR: hay que arreglarlo (sale con código 1). AVISO: míralo y decide.
"""
import argparse, json, pathlib, sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument('sitio', type=pathlib.Path)
a.add_argument('--src', type=pathlib.Path)
a.add_argument('--lineas', type=int, default=200)
a.add_argument('--base', default='/')
a = a.parse_args()
FUERA = {'node_modules', 'dist', '.git', '.astro'}


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.enlaces, self.titulares, self.metas, self.json = [], [], [], {}, []
        self.titulo, self.idioma, self.main, self.mal, self.canonica = '', None, 0, [], False
        self._en = None

    def handle_starttag(self, t, atrs):
        d = dict(atrs)
        if d.get('id'): self.ids.append(d['id'])
        if t == 'html': self.idioma = d.get('lang')
        if t == 'main': self.main += 1
        if t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'): self.titulares.append(int(t[1]))
        if t == 'meta': self.metas[d.get('name') or d.get('property')] = d.get('content') or ''
        if t == 'link' and d.get('rel') == 'canonical': self.canonica = True
        for k in ('href', 'src'):
            if d.get(k): self.enlaces.append(d[k])
        if t == 'img' and 'alt' not in d: self.mal.append(f"imagen sin alt: {d.get('src', '')[:50]}")
        if t == 'title' and not self.titulo: self._en = 'titulo'
        if t == 'script' and d.get('type') == 'application/ld+json': self._en = 'json'; self.json.append('')

    def handle_endtag(self, t):
        if t in ('title', 'script'): self._en = None

    def handle_data(self, x):
        if self._en == 'titulo': self.titulo += x
        if self._en == 'json': self.json[-1] += x


errores, avisos, leidas, vistos = [], [], {}, {}


def lee(p):
    p = p.resolve()
    if p not in leidas:
        leidas[p] = Pagina()
        leidas[p].feed(p.read_text(errors='replace'))
    return leidas[p]


paginas = sorted(p for p in a.sitio.rglob('*.html') if not FUERA & set(p.relative_to(a.sitio).parts))
if not paginas:
    sys.exit(f'No hay HTML en {a.sitio}. ¿Falta construir el sitio?')
for f in paginas:
    p, n = lee(f), f.relative_to(a.sitio)
    E, A = (lambda m: errores.append(f'{n}: {m}')), (lambda m: avisos.append(f'{n}: {m}'))
    if p.titulares.count(1) != 1: E(f'{p.titulares.count(1)} h1 (debe haber uno)')
    if any(y - x > 1 for x, y in zip(p.titulares, p.titulares[1:])): A('un titular se salta un nivel')
    if not p.idioma: E('falta el idioma en <html>')
    if p.main != 1: E(f'{p.main} elementos main')
    if not p.titulo.strip(): E('sin título')
    if 'viewport' not in p.metas: E('sin viewport: en el móvil se verá diminuta')
    for m in p.mal: E(m)
    for i in sorted({i for i in p.ids if p.ids.count(i) > 1}): E(f'id repetido: {i}')
    for j in p.json:
        try: json.loads(j)
        except ValueError as x: E(f'datos estructurados mal escritos ({x})')
    if 'noindex' not in p.metas.get('robots', ''):
        d = p.metas.get('description', '')
        if not d: E('sin descripción')
        elif len(d) > 180: A(f'descripción de {len(d)} caracteres')
        if 'og:image' not in p.metas: A('sin imagen para compartir')
        if not p.canonica: A('sin dirección canónica (¿construiste con la dirección final?)')
        if p.titulo in vistos: E(f'mismo título que {vistos[p.titulo]}')
        vistos[p.titulo] = n
    for h in set(p.enlaces):
        u = urlsplit(h)
        if u.scheme or u.netloc: continue
        r = unquote(u.path)
        if r.startswith('/') and a.base != '/' and r.startswith(a.base): r = '/' + r[len(a.base):].lstrip('/')
        d = f if not r else (a.sitio / r.lstrip('/') if r.startswith('/') else f.parent / r)
        d = d / 'index.html' if d.is_dir() else d if d.is_file() else d.with_name(d.name + '.html')
        if not d.is_file(): E(f'enlace roto: {h}')
        elif u.fragment and d.suffix == '.html' and unquote(u.fragment) not in lee(d).ids: E(f'no existe el destino: {h}')

if a.src:
    for f in sorted(a.src.rglob('*')):
        if f.suffix not in {'.astro', '.ts', '.js', '.tsx', '.jsx', '.vue', '.svelte', '.css'} or FUERA & set(f.parts): continue
        t = f.read_text(errors='replace')
        if t.count('\n') > a.lineas: avisos.append(f'{f}: {t.count(chr(10))} líneas (guía: {a.lineas})')
        for caro in ('mask-image', 'filter: drop-shadow', 'filter: blur', 'backdrop-filter'):
            if caro in t: avisos.append(f'{f}: usa {caro}; caro si es grande o se repite')

for t, l in (('ERROR', errores), ('AVISO', avisos)):
    for x in l[:40]: print(f'{t}  {x}')
    if len(l) > 40: print(f'{t}  … y {len(l) - 40} más')
print(f'{len(paginas)} páginas, {len(errores)} errores, {len(avisos)} avisos')
sys.exit(1 if errores else 0)
