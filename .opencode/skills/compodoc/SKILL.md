---
name: compodoc
description: Usa esta skill cuando el usuario pida "generar la documentación del proyecto", "generar compodoc", "crear la docs", "documentación de la API" o "regenerar la documentación". Instala Compodoc (si falta) y genera la documentación estática del workspace Angular de front/ con Compodoc v2 (compatible con Angular 22 y standalone, según compodoc.app, jun 2026).
---

# Skill: compodoc

Genera la documentación estática del proyecto Angular (`front/`) con
**Compodoc**.

## Compatibilidad verificada (jun 2026, fuente: compodoc.app)

- Compodoc v2.x compatible con **Angular 22** y componentes standalone.
- Node requerido: `^22.22.3 || ^24.15.0 || ^26.x` (Angular 22) y
  engines de compodoc `^20.19.0 || ^22.12.0 || >=24.0.0`.
- El workspace tiene Angular 22.2.6 y TS 6.0.2 (`front/package.json`).

## Procedimiento

1. **Comprueba instalación**: `npm ls @compodoc/compodoc` (en `front/`).
   - Si falta: `ng add @compodoc/compodoc` (preferido; añade dependencia
     dev y esquema) o `npm i -D @compodoc/compodoc`.
2. **Comprueba Node**: `node -v` debe cumplir los rangos de arriba.
3. **Genera** (ejecutar en `front/`):
   `npx compodoc -p tsconfig.app.json --output docs`
4. **Añade script** en `front/package.json` si no existe:
   `"docs": "compodoc -p tsconfig.app.json --output docs"`.
5. **Verifica**: existe `front/docs/index.html`; reporta la ruta de salida.

## Reglas de oro

- **No modificar código fuente** para generar la doc.
- Si Compodoc falla por incompatibilidad (TS/Angular nuevos), **reporta el
  error sin forzar**; no degradar a otras herramientas sin pedirlo.
- No subir `docs/` a git salvo que el usuario lo pida; si se commitea,
  avisar de que es contenido generado.
- No duplicar dependencias: si ya está instalado, solo regenerar.

## Validación

- Comprobar salida (`front/docs/index.html`) y versión instalada
  (`npm ls @compodoc/compodoc`).
- No ejecutar `ng test` (specs preexistentes rotos, ajenos).
- Reportar en español las decisiones y validaciones ejecutadas.