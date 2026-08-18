# src/shared/lib — Utilidades y clientes

Funciones puras y clientes de infraestructura. Sin JSX, sin hooks, sin estado
de React.

## Qué hay

- `cn.ts` — combina clases de Tailwind resolviendo conflictos
- `api-client.ts` — cliente HTTP: base URL, headers y errores en un solo lugar

## Regla

Si el archivo necesita importar `react`, no pertenece aquí: va a `hooks/` o a
`components/`.

## Convención

kebab-case (`format-fecha.ts`), una responsabilidad por archivo. Todo lo de
esta carpeta debe poder probarse sin montar un componente.
