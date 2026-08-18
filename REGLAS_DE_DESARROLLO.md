# Reglas de desarrollo PCD

Obligatorio para cualquier persona o agente de IA que escriba código en este
proyecto. Si una regla choca con lo que pide el usuario, gana la regla: dilo y
pregunta antes de romperla.

Cinco reglas, en el orden en que se aplican:

| | Regla | Cuándo |
| --- | --- | --- |
| 0 | El design system al día | Antes de escribir cualquier código |
| 1 | Analiza el JSX antes de escribirlo | Antes de escribir cualquier JSX |
| 2 | Pregunta antes de tocar el design system | Cuando el análisis da un candidato |
| 3 | Flujo para publicar en el design system | Si el desarrollador dijo que sí |
| 4 | Reporta lo que hiciste | Al terminar, siempre |

---

## Regla 0 — El design system al día

**Antes de escribir código, verifica que el design system esté actualizado.** No
empieces sin esto. Trabajar sobre una versión vieja produce dos daños: reescribes
un componente que ya existe, o versionas el core desde una base obsoleta y pisas
el trabajo de alguien más.

### A. La versión instalada en este proyecto

```bash
# Qué versión tengo instalada
npm ls @laorozcoe/pcd-ui-components

# Cuál es la última publicada
npm view @laorozcoe/pcd-ui-components version

# Si el registro no responde a `view`, via GitHub CLI:
gh api /user/packages/npm/pcd-ui-components/versions --jq '.[0].name'
```

Si no coinciden, mira **de qué tamaño es el salto** antes de actualizar:

| Salto | Qué hacer |
| --- | --- |
| `patch` o `minor` (0.3.1, 0.4.0) | Actualiza y sigue. Es retrocompatible. |
| `major` (1.0.0) | **Pregunta primero.** Puede romper este proyecto. |

```bash
npm install @laorozcoe/pcd-ui-components@<última>
```

Y revisa qué trae de nuevo: puede que el componente que ibas a escribir ya
exista.

### Por qué esto no rompe otros proyectos

Este proyecto compila contra `node_modules/@laorozcoe/pcd-ui-components`, con la versión fijada en su
`package.json`. Que alguien publique una versión nueva del core **no toca a
ningún proyecto** hasta que alguien corra `npm install` dentro de ese proyecto.

Por lo mismo, el clon de `../ui-components` puede ser uno solo compartido por
todos tus proyectos: es el repositorio fuente donde se *escriben* componentes,
no la dependencia que se *consume*. Hacer `git pull` ahí no afecta a nada que
esté compilando.

La única forma de romper esa separación es `npm link`, y de ahí viene la
prohibición: enlazar hace que el proyecto deje de usar la versión publicada y
empiece a usar lo que haya en tu disco en ese momento.

### B. El clon local del core

Solo aplica si vas a aportar un componente. El core vive como carpeta hermana,
en `../ui-components`:

```bash
cd ../ui-components
git status          # debe estar limpio; si no, resuélvelo antes
git pull --ff-only origin main
npm install         # por si entraron dependencias nuevas
cd -
```

**Nunca hagas `npm version` sobre un clon sin sincronizar.** El número de versión
saldría de un `package.json` viejo y el push chocaría, o peor, revertiría
componentes que otro dev ya publicó.

### C. Reporta el estado

Di en qué versión estás trabajando antes de escribir nada:

```
DESIGN SYSTEM
  Instalada aquí:   0.2.0
  Última publicada: 0.3.0
  Acción:           actualizado a 0.3.0  (trae <Nombre>, revisado)
  Clon del core:    ../ui-components sincronizado en main
```

---

## Regla 1 — Analiza el JSX antes de escribirlo

**Nunca escribas JSX sin ejecutar primero el análisis de componentes.** No es
opcional y no depende del tamaño del cambio.

El objetivo del análisis es extraer todo lo que pueda servirle a **cualquier
proyecto de PCD**, no solo a este.

### El análisis, en tres pasos

**1. Inventaria** los elementos de UI que vas a escribir y recórrelos contra
esta lista. Si aparece cualquiera de ellos, hay algo que analizar:

botón · card · input · textarea · select · checkbox · radio · switch ·
modal / dialog · drawer · alerta · toast · badge / chip · tabla · fila de tabla ·
tabs · breadcrumb · paginación · tooltip · popover · menú desplegable · avatar ·
spinner · skeleton · empty state · barra de progreso · stepper / wizard ·
acordeón · date picker · file upload · barra de filtros · KPI card

**2. Revisa si ya existe.** Abre lo que exporta el design system antes de crear
nada:

```bash
cat node_modules/@laorozcoe/pcd-ui-components/dist/index.d.ts
```

Si ya existe, úsalo. Duplicar un componente del core es el error más caro de
este proyecto: las dos copias divergen y al mes nadie sabe cuál es la buena.

**3. Aplica los tres criterios.** Un elemento va al design system solo si
cumple **los tres**:

| Criterio | Qué significa | Cómo se verifica |
| --- | --- | --- |
| **Reutilizable** | Otro proyecto de PCD lo usaría tal cual | ¿Funciona sin saber nada de este cliente? |
| **Sin lógica de negocio** | Recibe todo por props | ¿Cero `fetch`, cero reglas del dominio, cero textos del cliente escritos dentro? |
| **Escalable** | Crece por props, no por copias | ¿Tiene variantes, tamaños y estados, en lugar de una versión por caso? |

- Cumple los tres → **candidato al core**. Aplica la Regla 2.
- Falla alguno → va en este proyecto: `src/features/<dominio>/components/` si
  pertenece a un dominio, `src/shared/components/` si lo usan varios.

### Cómo separar lo reutilizable de lo que no lo es

Cuando un bloque es mitad y mitad, no lo descartes: **pártelo**. La parte visual
va al core y la parte de negocio se queda aquí.

Ejemplo: una tarjeta de empleado con su foto, su puesto y un botón para
desactivarlo. Al core va una `PersonCard` que recibe `nombre`, `rol`, `avatar` y
`acciones` por props. Aquí se queda el wrapper que trae al empleado de la API,
decide si el usuario puede desactivarlo y arma esas props.

---

## Regla 2 — Pregunta antes de tocar el design system

Cuando el análisis da un candidato, **detente y pregúntale al desarrollador.**

Nunca modifiques el design system por iniciativa propia. Publicar una versión
afecta a todos los proyectos de PCD, y esa decisión no le corresponde al agente.

Usa este formato:

```
COMPONENTE CANDIDATO AL DESIGN SYSTEM

  Componente:   <Nombre>
  Lo necesito:  <dónde y para qué, aquí y ahora>
  Ya existe:    no  /  sí (<nombre del export>)

  Reutilizable:           sí — <por qué otro proyecto lo usaría>
  Sin lógica de negocio:  sí — recibe <props> y no consulta nada
  Escalable:              sí — variantes: <...>  tamaños: <...>  estados: <...>

  Propongo:     crear <Nombre> en el core, publicar <x.y.z> y consumirlo aquí.
  Se queda aquí: <la parte de negocio que no sube>
  Alternativa:  dejarlo todo local en este proyecto.

  ¿Lo subo al design system?  (sí / no / dejarlo local)
```

Si son varios componentes, pregunta por todos en un solo mensaje. No hagas seis
preguntas seguidas.

Espera la respuesta. No avances mientras no la tengas.

- **no** o **dejarlo local** → créalo en este proyecto y continúa.
- **sí** → aplica la Regla 3 completa, sin saltarte pasos.

---

## Regla 3 — Flujo para publicar en el design system

Requisito: la Regla 0.B ya se cumplió y `../ui-components` está sincronizado.

Los ocho pasos, en orden y sin omitir ninguno:

**1. Crear** el componente en `../ui-components/src/components/<Nombre>.tsx`.

**2. Documentar** con JSDoc: qué es el componente, y en cada prop no obvia qué
formato espera y quién se encarga de formatearla.

**3. Exportar** en `../ui-components/src/index.ts` — el componente **y** sus
tipos.

**4. Verificar** en el core: `npm run typecheck && npm run build`.

**5. Commitear** con conventional commits, desde el core:

```bash
git add . && git commit -m "feat: agrega <Nombre> al core"
```

**6. Versionar** con semver, desde el core:

| Comando | Cuándo |
| --- | --- |
| `npm version patch` | Corrección, sin cambios de API |
| `npm version minor` | Componente nuevo, o prop nueva opcional |
| `npm version major` | Prop obligatoria nueva, renombre, o cambio de comportamiento |

**7. Publicar**: `git push --follow-tags`. El tag dispara el workflow que publica
en GitHub Packages.

**8. Consumir** aquí: `npm install @laorozcoe/pcd-ui-components@<nueva-versión>` y usar el
componente. Deja la versión exacta en `package.json`, no un rango que arrastre
cambios sin que nadie los pida.

---

## Regla 4 — Reporta lo que hiciste

Al terminar, resume para el desarrollador. No des por hecho que vio pasar los
comandos:

```
HECHO

  Design system (laorozcoe/pcd-ui-components)
    + <Nombre>       src/components/<Nombre>.tsx
    ~ index.ts       exporta <Nombre> y sus tipos
    Versión          0.2.0 -> 0.3.0   (minor: componente nuevo)
    Commit           feat: agrega <Nombre> al core
    Publicado        sí, tag v0.3.0

  Este proyecto
    ~ package.json   @laorozcoe/pcd-ui-components 0.3.0
    ~ <archivo>      usa <Nombre>

  Se quedó local
    <Componente>     <por qué no era reutilizable>

  Pendiente para ti
    - <nada, o lo que quedó fuera y por qué>
```

Si algo del flujo falló, dilo en el reporte. Un componente creado en el core
pero sin publicar no existe para el resto de PCD, y callarlo deja a todos
creyendo que ya está disponible.

---

## Definición de "componente terminado"

Un componente del core no está listo hasta que cumple todo esto:

- [ ] Props tipadas y exportadas. Sin `any`, sin `export default`
- [ ] Acepta `className` y lo **combina**, no lo reemplaza
- [ ] Variantes y tamaños por props, con valores por defecto
- [ ] Cubre sus estados: normal, hover, focus visible, disabled, loading, error
- [ ] Accesible: rol correcto, navegable por teclado, `aria-label` en iconos sin texto
- [ ] Cero textos de negocio dentro. Todo entra por props
- [ ] JSDoc en el componente y en las props no obvias
- [ ] `npm run typecheck && npm run build` en verde

---

## Prohibido

- **Escribir código sin verificar la versión del design system** (Regla 0).
- **Escribir JSX sin el análisis de componentes** (Regla 1).
- **Editar `node_modules/@laorozcoe/pcd-ui-components`.** Se pierde en el siguiente `npm install`.
- **Duplicar** en este proyecto un componente que ya existe en el core.
- Hacer `npm version` en un clon del core sin sincronizar.
- Dejar `npm link` como solución permanente. Sirve para iterar en local, pero un
  componente no existe para PCD hasta que hay una versión publicada.
- Usar `process.env` directo. Importa de `@/config/env`.
- Instalar una librería que ya tenga sustituto en `docs/README.md`.
- Publicar una versión `major` sin preguntar.

---

## Reglas generales del proyecto

- TypeScript estricto. Un `any` necesita un comentario que lo justifique.
- Imports con el alias `@/`. Nunca rutas relativas que suban de carpeta.
- Toda vista que cargue datos resuelve sus **cuatro estados**: con datos,
  cargando, vacía y con error. Una pantalla que solo tiene el caso feliz no está
  terminada.
- Nombres en el lenguaje del negocio, y en español cuando el dominio lo está:
  `ordenes-compra`, no `purchase-orders`.
- Commits en conventional commits: `feat`, `fix`, `refactor`, `chore`, `docs`.
- Lee el `README.md` de la carpeta antes de crear un archivo dentro de ella.
