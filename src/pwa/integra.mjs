import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Al terminar de construir, escribe sw.js con la lista de lo que puede verse sin conexión. */
export default function sinConexion(base = '/') {
  const raiz = `${base.replace(/\/$/, '')}/`;
  return {
    name: 'sin-conexion',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const archivos = (await readdir(fileURLToPath(dir), { recursive: true })).map((f) => f.split(sep).join('/')).sort();
        const lista = {};
        for (const f of archivos) {
          if (!/^_astro\/.+\.\w+$|(^|\/)index\.html$|^favicon\.svg$/.test(f)) continue;
          const huella = createHash('sha256').update(await readFile(new URL(f, dir))).digest('hex').slice(0, 10);
          lista[raiz + f.replace(/index\.html$/, '')] = huella;
        }
        const guion = await readFile(new URL('./sw.js', import.meta.url), 'utf8');
        await writeFile(new URL('sw.js', dir), `const RAIZ = ${JSON.stringify(raiz)};\nconst LISTA = ${JSON.stringify(lista)};\n${guion}`);
      },
    },
  };
}
