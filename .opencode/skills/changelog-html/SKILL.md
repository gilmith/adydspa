---
name: changelog-html
description: Usa esta skill cuando el usuario pida "actualizar el CHANGELOG", "escribir el último commit en el changelog", "reflejar el último commit en default-intro.html" o "regenerar la intro". Lee el último commit de git, añade una entrada a CHANGELOG.md (raíz del repo) y regenera el HTML estático de front/src/app/components/default-intro/default-intro.html.
---

# Skill: changelog-html

Sincroniza el registro de cambios del proyecto con el **último commit de git**.
Genera dos artefactos derivados de la misma fuente:

1. Una entrada nueva en `CHANGELOG.md` (raíz del repositorio).
2. El HTML estático de la introducción (`front/src/app/components/default-intro/default-intro.html`).

Reglas de oro:

- **No inventar cambios.** Todo lo que se escribe sale del commit real.
- **No sobrescribir historial.** Las entradas nuevas se añaden al principio.
- **Idempotencia.** Si el commit ya está en el CHANGELOG, no se duplica.
- Esta skill **solo** edita `CHANGELOG.md` y `default-intro.html`
  (y, opcionalmente, `default-intro.css` si hiciera falta estilo propio).

## Rutas (portables)

No codifiques rutas absolutas. Resuelve la raíz del repo y deriva desde ahí:

```bash
REPO_ROOT="$(git rev-parse --show-toplevel)"
CHANGELOG="$REPO_ROOT/CHANGELOG.md"
DEFAULT_HTML="$REPO_ROOT/front/src/app/components/default-intro/default-intro.html"
DEFAULT_CSS="$REPO_ROOT/front/src/app/components/default-intro/default-intro.css"
```

## Paso 1 — Metadatos del último commit

```bash
git log -1 --date=short --pretty=format:'FECHA=%ad%nHASH=%h%nASUNTO=%s%nCUERPO_INICIO%n%b%nCUERPO_FIN'
```

- `FECHA` (`YYYY-MM-DD`) y `HASH` corto forman el encabezado de la entrada.
- `ASUNTO` y `CUERPO` describen el commit. No interpretes más de lo que dicen.

## Paso 2 — Ficheros cambiados (merge-safe)

**Importante:** en un commit de *merge*, `git show --name-status HEAD` devuelve
**vacío**. Es el error más habitual. Usa siempre esta lógica:

```bash
# Nº de palabras de "hash padre1 padre2...": 2 = commit normal; >2 = merge
if [ "$(git rev-list --parents -n 1 HEAD | wc -w)" -le 2 ]; then
  git show --name-status --format='' HEAD
else
  git diff --name-status HEAD^1 HEAD
fi
```

Interpreta cada línea (`ESTADO<TAB>ruta` o `ESTADO<TAB>origen<TAB>destino`):

| Estado | Significado | Cómo redactarlo |
|---|---|---|
| `A` | añadido | `añadido` |
| `M` | modificado | `modificado` |
| `D` | eliminado | `eliminado` |
| `R###` | renombrado/movido | `renombrado de <origen> a <destino>` |
| `C###` | copiado | `copiado de <origen> a <destino>` |

Los `R` son habituales al reorganizar carpetas; **no** los cuentes como un `D` + `A`.

## Paso 3 — Clasificar por ruta

Asigna cada fichero a **una** sección. Precedencia: primero tests, luego por ruta.

| Patrón | Sección |
|---|---|
| `**/*.spec.ts`, `**/*.test.ts` | Tests |
| `front/src/app/components/**` | Componentes |
| `front/src/app/service/**`, `**/service(s)/**`, `**/interactor(s)/**`, `**/resolver(s)/**`, `**/gateway/**` | Servicios y lógica de negocio |
| `front/src/app/models/**`, `front/src/app/types/**`, `front/src/app/utils/**` | Utilidades y tipos |
| `front/src/app/app.ts`, `front/src/app/app.config.ts`, `front/src/app/app-routing.ts`, `front/angular.json`, `front/package.json`, `**/.gitignore`, `**/*.jsonc` | Configuración y dependencias |
| Cualquier otra ruta | Otros |

No omitas ningún fichero. Si algo no encaja, va a "Otros".

## Paso 4 — Actualizar CHANGELOG.md

Si `CHANGELOG.md` no existe, créalo con esta cabecera:

```markdown
# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Versionado Semántico](https://semver.org/).
```

**Idempotencia:** si ya existe una entrada con el mismo hash en el fichero,
no añadas nada (termina informando de que ya estaba registrado).

Inserta la entrada nueva **justo después de la cabecera** (más reciente primero):

```markdown
## [YYYY-MM-DD] - <hash>

<asunto del commit>. <cuerpo, si aporta información.>

### <Sección>

- **<ruta corta>** — añadido.
- **<ruta corta>** — modificado.
- **<ruta corta>** — renombrado de `<origen>` a `<destino>`.
```

Reglas de los bullets:

- Un bullet por fichero cambiado.
- Resumen derivado **solo** del nombre/ruta; no describas lógica interna.
- Ordena los bullets por ruta para que el resultado sea determinista.
- Omite secciones vacías.

## Paso 5 — Regenerar default-intro.html (HTML estático puro)

`default-intro` es un componente standalone con `templateUrl: './default-intro.html'`.
El fichero debe contener **HTML estático puro**:

- **Prohibido** binding Angular: `{{ }}`, `[prop]`, `(event)`, `*ngIf`, `*ngFor`,
  `@if`, `@for`, `<ng-container>`…
- **No** incluyas `<style>` dentro del template: el componente usa
  `styleUrl: './default-intro.css'`. Si necesitas estilos propios, escríbelos en
  ese CSS; si no, usa clases de **Bootstrap 5** (ya está cargado globalmente).

Reproduce el **CHANGELOG completo** (todas las entradas, más reciente primero)
para que el HTML sea determinista y quede siempre sincronizado:

```html
<section class="container py-4">
  <header class="mb-4">
    <h1 class="h3 mb-1">Registro de cambios</h1>
    <p class="text-body-secondary mb-0">Proyecto <strong>adydspa</strong></p>
  </header>

  <article class="mb-4">
    <h2 class="h5">YYYY-MM-DD · hash</h2>
    <p class="mb-3">Asunto y cuerpo del commit.</p>

    <h3 class="h6 text-uppercase text-body-secondary">Sección</h3>
    <ul class="list-unstyled mb-3">
      <li class="mb-1"><code>ruta</code> — modificado.</li>
    </ul>
  </article>
</section>
```

Reglas:

- **Escapa** `&`, `<`, `>` en asuntos, rutas y textos.
- Deriva el título del proyecto del campo `name` de `front/package.json`; si es
  genérico (`front`), usa el nombre del directorio raíz del repo.
- Genera un `<article>` por entrada del CHANGELOG y un `<ul>` por sección.
- No elimines entradas antiguas del HTML: se regenera desde el CHANGELOG completo.

## Paso 6 — Validar

Comprueba que no se colaron bindings Angular:

```bash
grep -nE '\{\{|\[[a-zA-Z][a-zA-Z0-9_-]*\]|\([a-zA-Z][a-zA-Z0-9_-]*\)|\*ng(If|For|Switch)|@(if|for|switch)' \
  "$DEFAULT_HTML" && echo 'ERROR: hay bindings Angular' || echo 'OK: HTML estático'
```

Opcional (recomendado): compila la app para confirmar que el template es válido:

```bash
cd "$REPO_ROOT/front" && npx ng build
```

## Ejemplo de uso

Usuario: *"ejecuta changelog-html"* o *"pasa el último commit al changelog y a la intro"*.

1. Resuelve `REPO_ROOT` y rutas.
2. Lee metadatos del commit (Paso 1).
3. Lista ficheros con la lógica merge-safe (Paso 2).
4. Clasifica por ruta (Paso 3).
5. Añade la entrada al principio de `CHANGELOG.md` (Paso 4), sin duplicar.
6. Regenera `default-intro.html` desde el CHANGELOG completo (Paso 5).
7. Valida (Paso 6) e informa: fecha, hash, nº de ficheros, secciones y resultado.

## Limitaciones conocidas

- No hace build, commit ni push; solo edita los ficheros de texto indicados.
- No interpreta el *porqué* de un cambio: se limita a reflejar ficheros y asunto.
- En commits de merge muestra los cambios respecto al **primer padre**
  (`HEAD^1`), que es lo aportado por la rama fusionada.
