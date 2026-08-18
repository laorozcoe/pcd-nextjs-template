# src/shared/types — Tipos compartidos

Tipos que usan varios features: paginación, forma estándar de las respuestas de
la API, roles, identificadores.

## Qué NO va aquí

- Tipos de un solo dominio → `features/<dominio>/types.ts`
- Tipos derivados de un schema Zod → junto al schema, con `z.infer`. Un tipo
  escrito a mano que duplica un schema se desincroniza el primer día.

## Regla

No crees un tipo aquí para "tenerlo todo junto". Un tipo compartido que solo
usa un feature es deuda: nadie se atreve a borrarlo porque el nombre de la
carpeta sugiere que alguien más lo usa.
