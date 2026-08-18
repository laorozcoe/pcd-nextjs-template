# src/shared/providers — Providers de React

Contextos que envuelven toda la aplicación. Se montan una sola vez, en
`src/app/layout.tsx`, a través de `<Providers>`.

## Qué hay

- `query-provider.tsx` — cliente de TanStack Query con los defaults del proyecto
- `index.tsx` — `<Providers>`, que compone todos los demás

## Cómo agregar uno

Créalo en esta carpeta con `'use client'` en la primera línea y añádelo dentro
de `<Providers>`. **No** lo montes por separado en `layout.tsx`: hay un único
punto de entrada, y así se ve el orden de anidamiento de un vistazo.

## Regla

Un provider por preocupación. Si contiene lógica de negocio, no es un provider:
es un hook de feature.
