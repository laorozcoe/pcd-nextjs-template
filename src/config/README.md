# src/config — Configuración

Variables de entorno validadas y constantes de configuración.

## Qué hay

- `env.ts` — valida `process.env` con Zod al arrancar y exporta un objeto tipado

## Reglas

- **Nunca** uses `process.env` directamente en el resto del código. Importa de
  `@/config/env`. Así una variable faltante rompe al arrancar y no en
  producción a media operación.
- Solo las variables con prefijo `NEXT_PUBLIC_` llegan al navegador. Cualquier
  cosa que pongas con ese prefijo es pública: ahí no van secretos.
- Si agregas una variable a `env.ts`, agrégala también a `.env.example`. Un
  `.env.example` desactualizado es la causa número uno de que a un dev nuevo no
  le arranque el proyecto.
