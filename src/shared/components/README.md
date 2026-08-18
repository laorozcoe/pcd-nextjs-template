# src/shared/components — Componentes de este proyecto

Componentes que usan varios features de este proyecto pero que **no** son
reutilizables por otros proyectos de PCD.

## La pregunta antes de crear algo aquí

¿Otro proyecto de PCD podría usarlo tal cual, sin saber nada de este negocio?

- **Sí** → va al design system `@laorozcoe/pcd-ui-components`, no aquí.
- **No** → aquí.

Sí van aquí: el shell de navegación con los módulos de este cliente, una
cabecera con su logo, un widget que combina componentes del core con datos del
dominio.

No van aquí: `Button`, `Modal`, `DataTable`, `EmptyState`, `StatusBadge`. Esos
son del core, y duplicarlos aquí es el error más común.

## Convención

Un archivo por componente, PascalCase (`AppShell.tsx`). Props tipadas y
exportadas. Exports nombrados, sin `export default`.
