# Onboarding

Cómo dejar este proyecto corriendo.

Las reglas de desarrollo viven en **`REGLAS_DE_DESARROLLO.md`**. Léelo antes de
escribir código: es obligatorio, para personas y para agentes de IA.

## 1. Credencial de GitHub Packages (una vez por máquina)

El design system `@laorozcoe/pcd-ui-components` se distribuye por GitHub Packages, que exige
autenticación **incluso para paquetes públicos**. Sin esto, `npm install`
responde 401.

Genera un token con permiso `read:packages` en Settings -> Developer settings ->
Personal access tokens -> Tokens (classic). O con GitHub CLI:

```bash
gh auth refresh -s read:packages
gh auth token
```

Agrégalo a tu `.npmrc` **global** (`%USERPROFILE%\.npmrc` en Windows):

```
//npm.pkg.github.com/:_authToken=TU_TOKEN
```

El token va en el `.npmrc` global, **nunca** en el del repositorio. El `.npmrc`
de este proyecto solo mapea el scope, y por eso sí se versiona.

## 2. Arrancar

```bash
cp .env.example .env
npm install
npm run dev
```

## 3. Clonar el design system

Para poder aportar componentes, ténlo como carpeta hermana de este proyecto:

```bash
gh repo clone laorozcoe/pcd-ui-components ../ui-components
cd ../ui-components && npm install
```

## Dónde está cada cosa

| Documento | Para qué |
| --- | --- |
| `REGLAS_DE_DESARROLLO.md` | Reglamento obligatorio antes de escribir código |
| `README.md` | Mapa de carpetas y dónde va cada archivo |
| `docs/README.md` | Stack ya decidido y ADRs |
| `src/*/README.md` | Qué va y qué no va en cada carpeta |
