# docs — Decisiones

## Stack ya decidido

Estas decisiones ya están tomadas para todo PCD. Antes de instalar cualquier
cosa, revisa si el problema ya está resuelto aquí.

| Necesidad | Librería |
| --- | --- |
| Datos del servidor: caché, loading, error, revalidación | `@tanstack/react-query` |
| Formularios y validación | `react-hook-form` + `zod` + `@hookform/resolvers` |
| Tablas: orden, paginación, selección de filas | `@tanstack/react-table@^8` |
| Iconos | `lucide-react` |
| Fechas | `date-fns` |
| Clases de Tailwind | `clsx` + `tailwind-merge`, vía `@/shared/lib/cn` |
| Componentes visuales | `@laorozcoe/pcd-ui-components`, el design system |

Nada de Material-UI, Ant Design, Bootstrap, styled-components ni emotion:
Tailwind más el design system cubren el caso.

Si necesitas algo que no está en la tabla, escribe un ADR antes de instalarlo.

## Versiones fijadas a propósito

**`@tanstack/react-table` está fijado en `^8`, no en la última.** La v9 renombró
la API (`useTable` y `createCoreRowModel` en lugar de `useReactTable` y
`getCoreRowModel`). Toda la documentación existente, y lo que un agente de IA va
a escribir por defecto, es de v8. Actualizar a v9 es una migración deliberada
que necesita su ADR, no un `npm update`.

## Reglas de dependencias

- Una necesidad, una librería. Dos librerías para lo mismo es deuda inmediata.
- Nada que dependa de un componente visual: eso es del design system.
- Antes de agregar algo, pregúntate si `date-fns` o el propio Next ya lo hacen.

## ADRs

Un archivo por decisión: `NNN-titulo-corto.md`, numerado en orden
(`001-autenticacion.md`).

Estructura: Contexto / Decisión / Alternativas descartadas / Consecuencias.

Un ADR no se edita ni se borra. Si la decisión cambia, se escribe uno nuevo que
reemplace al anterior y el viejo se marca como *superseded por NNN*. El valor de
un ADR está en explicar por qué se descartó lo demás.
