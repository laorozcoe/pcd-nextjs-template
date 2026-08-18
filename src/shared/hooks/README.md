# src/shared/hooks — Hooks transversales

Hooks que no pertenecen a ningún dominio: `useDebounce`, `useMediaQuery`,
`useLocalStorage`, `usePermisos`.

## Qué NO va aquí

Hooks que consultan una entidad de negocio, como `useEmpleados`. Esos viven en
`features/<dominio>/hooks/`, junto a su dominio.

## Convención

Un archivo por hook. Nombre de archivo en kebab-case con prefijo `use-`
(`use-debounce.ts`) y export nombrado en camelCase (`useDebounce`).
