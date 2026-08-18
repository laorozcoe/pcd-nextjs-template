# Proyecto PCD

Proyecto Next.js creado desde la plantilla oficial `pcd-nextjs-template`.
Consume el design system central `@laorozcoe/pcd-ui-components`.

> **Antes de escribir código, lee `REGLAS_DE_DESARROLLO.md`.** Es obligatorio,
> para personas y para agentes de IA. Para arrancar el proyecto,
> `ONBOARDING_Y_REGLAS_IA.md`.

## Arranque

```bash
cp .env.example .env
npm install
npm run dev
```

## Cómo se organiza este proyecto

Regla única: **el código vive junto al dominio al que pertenece.**

| Carpeta | Qué contiene |
| --- | --- |
| `src/app/` | Rutas, layouts y páginas (App Router). Ensamblan, no razonan. |
| `src/features/<dominio>/` | Todo lo de un dominio: componentes, hooks, API, schemas, tipos. |
| `src/shared/` | Lo transversal que usan dos o más features. |
| `src/config/` | Variables de entorno validadas y configuración. |
| `docs/` | Decisiones de arquitectura (ADR) y el stack ya decidido. |

Cada carpeta tiene su propio `README.md` con qué va y qué no va ahí.

## ¿Dónde pongo este archivo?

Recorre el árbol en orden y detente en la primera respuesta afirmativa.

1. ¿Es un elemento de UI (card, botón, input, modal, alerta, tabla...)?
   → **Para. Ejecuta la Regla 1 de `REGLAS_DE_DESARROLLO.md`** antes de
   escribirlo. Puede pertenecer al design system, y en ese caso hay que
   preguntar antes de crearlo aquí.
2. ¿Pertenece a un dominio de negocio? → `src/features/<dominio>/`
3. ¿Lo usan dos o más features de este proyecto? → `src/shared/`
4. ¿Es una ruta o una página? → `src/app/`

Si dudas, empieza dentro del feature. Mover algo de un feature a `shared/`
después es trivial; sacarlo de `shared/` cuando ya lo importan seis archivos,
no.

## Reglas para agentes de IA

Dos pasos obligatorios de `REGLAS_DE_DESARROLLO.md`, en este orden:

1. **Antes de escribir código** — Regla 0: verifica que el design system esté en
   su última versión, y que el clon local del core esté sincronizado.
2. **Antes de escribir JSX** — Regla 1: ejecuta el análisis de componentes. Si
   sale un candidato al design system, pregúntale al desarrollador antes de
   crear nada.

- Lee el `README.md` de la carpeta antes de escribir un archivo dentro de ella.
- Un feature **nunca** importa de otro feature. Si dos lo necesitan, súbelo a
  `src/shared/`.
- `src/shared/` **nunca** importa de `src/features/`.
- No crees carpetas nuevas dentro de `src/` sin su `README.md`.
- Antes de instalar una librería, revisa la tabla de `docs/README.md`. Para casi
  todo ya hay una decisión tomada.
- Importa con el alias `@/` (`@/shared/lib/cn`). Nunca rutas relativas que
  suban de carpeta (`../../`).
- No uses `process.env` directamente: importa de `@/config/env`.
- Al terminar, reporta lo que hiciste con el formato de la Regla 4.
