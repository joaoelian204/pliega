/** Iconos de la app, hechos con la grulla de favicon.svg. Android recorta los «recortables» y iPhone redondea el suyo. */
import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import sharp from 'sharp';

/** Lado en píxeles y cuánto ocupa la grulla. */
const ICONOS: Record<string, [number, number]> = {
  '192': [192, 0.9], '512': [512, 0.9],
  'recortable-192': [192, 0.8], 'recortable-512': [512, 0.8],
  apple: [180, 0.84],
};
export const getStaticPaths = () => Object.keys(ICONOS).map((nombre) => ({ params: { nombre } }));

export const GET: APIRoute = async ({ params }) => {
  const [lado, parte] = ICONOS[params.nombre!];
  const dentro = Math.round(lado * parte);
  const grulla = await sharp(await readFile('public/favicon.svg'), { density: 400 }).resize(dentro, dentro).png().toBuffer();
  const icono = sharp({ create: { width: lado, height: lado, channels: 3, background: '#f7b90f' } }).composite([{ input: grulla }]);
  return new Response(new Uint8Array(await icono.png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};
