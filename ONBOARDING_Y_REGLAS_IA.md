# Onboarding PCD y reglas para agentes de IA

Este proyecto nace de la plantilla oficial `laorozcoe/pcd-nextjs-template` y
consume el design system central `@laorozcoe/pcd-ui-components`.

---

## Requisitos previos (una sola vez por maquina)

El design system se distribuye por **GitHub Packages**, que exige autenticacion
incluso para paquetes publicos. Sin este paso, `npm install` responde 401.

1. Genera un token en GitHub: Settings -> Developer settings -> Personal access
   tokens -> Tokens (classic), con el permiso **`read:packages`**.
   (O bien, si tienes GitHub CLI: `gh auth refresh -s read:packages` y luego
   `gh auth token`.)
2. Agregalo a tu `.npmrc` **global** (`%USERPROFILE%\.npmrc` en Windows):

   ```
   //npm.pkg.github.com/:_authToken=TU_TOKEN
   ```

El token va en el `.npmrc` global, **nunca** en el del repositorio. El `.npmrc`
de este proyecto solo contiene el mapeo de scope y por eso si se commitea.

---

## REGLA PCD (obligatoria)

> **Todo componente reutilizable nuevo NO debe crearse en este proyecto**, sino
> en el repositorio del core (`pcd-ui-components`), dentro de
> `src/components/`, exportarse en `src/index.ts`, y debe ser **100% agnostico**
> (sin logica de negocio).

### Que significa "agnostico"

Un componente del core:

- recibe **todo** por props;
- no hace `fetch`, no llama APIs, no lee variables de entorno;
- no conoce rutas, ni el modelo de datos, ni el cliente para el que se hizo;
- no importa nada de este proyecto.

### Arbol de decision

| Lo que vas a construir | Donde vive |
| --- | --- |
| Boton, card, input, modal, tabla, badge, tabs | **core** (`pcd-ui-components`) |
| Pantalla, ruta, layout de negocio | este proyecto (`src/app/`) |
| Componente que hace fetch o conoce el dominio | este proyecto (`src/components/`) |
| Wrapper que arma props para un componente del core | este proyecto |

Si dudas: si otro proyecto de PCD podria usarlo tal cual, va al core.

---

## Flujo para aportar un componente al core

```bash
cd ../ui-components
# 1. crear src/components/MiComponente.tsx
# 2. exportarlo en src/index.ts (componente + tipos)
npm run typecheck && npm run build
git add . && git commit -m "feat: agrega MiComponente al core"
npm version minor          # crea el commit de version y el tag
git push --follow-tags     # el tag dispara la publicacion
```

Luego, en este proyecto:

```bash
npm install @laorozcoe/pcd-ui-components@latest
```

## Desarrollo local sin publicar (bucle rapido)

Para iterar sin publicar una version en cada cambio:

```bash
cd ../ui-components && npm link && npm run dev   # tsup en watch
cd ../proyecto-cliente && npm link @laorozcoe/pcd-ui-components
```

Al terminar: `npm unlink @laorozcoe/pcd-ui-components && npm install`. **El link es solo local**: el
componente no existe para el resto de PCD hasta que se publica una version.

## Tailwind

Tailwind no escanea `node_modules`. La plantilla ya declara el `@source` (v4) o
el glob en `content` (v3) apuntando a `@laorozcoe/pcd-ui-components/dist`. Si las clases de un
componente del core aparecen sin estilos, eso es lo primero que hay que revisar.

## Instrucciones para agentes de IA

1. Antes de crear un componente, aplica el arbol de decision de arriba.
2. Nunca dupliques en este proyecto un componente que ya exista en el core:
   revisa primero los exports de `@laorozcoe/pcd-ui-components`.
3. No edites archivos dentro de `node_modules/@laorozcoe/pcd-ui-components`; los cambios se pierden.
   Edita el repositorio del core.
4. Respeta semver al versionar el core: `patch` correccion, `minor` API nueva
   retrocompatible, `major` ruptura.
5. Los componentes del core no llevan textos de negocio hardcodeados: todo
   entra por props.