# src/app — Rutas

Rutas, layouts y páginas del App Router de Next.

## Qué va aquí

- `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`
- Route handlers (`route.ts`)
- Grupos de rutas (`(dashboard)/`, `(auth)/`)

## Qué NO va aquí

Lógica de negocio, llamadas a la API, validaciones, componentes reutilizables.

Una página es un **ensamblador**: importa de `src/features/` y compone. Si un
archivo de esta carpeta pasa de unas 80 líneas, la lógica se está filtrando
hacia la capa de rutas. Muévela al feature.

## Convención

Carpetas en kebab-case (`ordenes-compra/`). Los archivos especiales llevan el
nombre exacto que exige Next. Toda ruta que cargue datos debe tener su
`loading.tsx` y su `error.tsx`: son parte de la ruta, no un extra.
