# Seguridad

## Avisar de un fallo

**No abras un issue público.** Usa [Report a vulnerability](../../security/advisories/new), en la pestaña Security: es privado. Es un proyecto personal y no hay un plazo garantizado de respuesta.

## Cómo se protege

- No hay cuentas, servidor ni cookies. El progreso y tus preferencias se guardan en tu navegador.
- Lo único de terceros es Cloudflare Web Analytics, que cuenta visitas sin cookies. Solo está en la página oficial.
- `functions/api/cuenta.ts` suma totales por día y figura. No guarda la dirección, el navegador ni ningún identificador.
- El navegador bloquea lo que no venga de la página o de ese contador (`protecciones.json`).
- El código y las bibliotecas se analizan con cada cambio y cada lunes.
