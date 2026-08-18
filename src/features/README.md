# src/features — Dominios de negocio

Un subdirectorio por dominio. Todo lo que pertenece a un dominio vive junto,
no repartido entre seis carpetas técnicas.

## Forma de un feature

```
features/empleados/
  components/     UI específica de este dominio
  hooks/          lógica de React del dominio
  api/            llamadas HTTP y queries de TanStack Query
  schemas/        validaciones Zod y los tipos derivados con z.infer
  types.ts        tipos que no salen de un schema
  index.ts        API pública: lo único que otros archivos pueden importar
```

No hace falta crear todas las carpetas de entrada. Agrega cada una cuando la
necesites.

## Reglas duras

- **Un feature nunca importa de otro feature.** Si dos lo necesitan, ese código
  no era de un dominio: súbelo a `src/shared/`.
- Desde fuera del feature solo se importa su `index.ts`, nunca un archivo
  interno. Eso es lo que permite reorganizar el interior sin romper nada.
- Nada de componentes visuales genéricos (botón, card, modal, tabla): son del
  design system.

## Convención

kebab-case, en plural cuando es una entidad: `empleados`, `ordenes-compra`.
El nombre debe ser lenguaje del negocio, no técnico: `nomina`, no
`payroll-utils`.
