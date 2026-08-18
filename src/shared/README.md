# src/shared — Código transversal

Lo que usan **dos o más** features de este proyecto.

| Carpeta | Contenido |
| --- | --- |
| `components/` | Componentes de este proyecto, no reutilizables por otros |
| `hooks/` | Hooks que no pertenecen a ningún dominio |
| `lib/` | Utilidades puras y clientes de infraestructura |
| `providers/` | Providers de React que envuelven la app |
| `types/` | Tipos usados por varios features |

## Regla de oro

`shared/` **nunca** importa de `features/`. Si necesitas algo de un feature
para que esto funcione, entonces no era transversal.

## El umbral para subir algo aquí

Dos features usándolo de verdad, no uno "por si acaso". Lo que llega a
`shared/` antes de tiempo se vuelve difícil de borrar, porque ya nadie sabe
quién lo usa.
