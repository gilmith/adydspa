---
name: class-member-order
description: Usa esta skill cuando el usuario pida "ordenar las clases", "ordenar los miembros de las clases", "reordenar clases", "aplicar el orden de clase" o "dejar las clases ordenadas" en ficheros .ts. Reordena los miembros de las clases según el orden canónico del proyecto: campos → constructor → signals computed → métodos públicos → protected → privados.
---

# Skill: class-member-order

Reordena los miembros de las clases de los ficheros `.ts` del workspace
`front/` siguiendo el orden canónico. **Solo reordena; no cambia lógica.**

## Orden canónico

Dentro de cada clase, los miembros se ordenan así:

1. **Campos y propiedades** (incluidas estáticas y getters/setters; **excluidas** las signal computed).
2. **Constructor**.
3. **Signals computed** (miembros definidos con `computed(...)`).
4. **Métodos públicos** (`public` o sin modificador de acceso).
5. **Métodos protected**.
6. **Métodos privados** (`private` y `#` privados).

Nota: el usuario solo especificó públicos y privados; los `protected` se
ubican entre públicos y privados (decisión documentada, confirmar si se
desea otra posición).

## Reglas de oro

- **Solo reordenar.** No modificar firma, decoradores, JSDoc, modificadores
  ni cuerpo de ningún miembro.
- Cada miembro conserva **sus comentarios y decoradores pegados** al miembro.
- No reordenar entre clases distintas: cada clase se ordena por separado.
- Interfaces, enums, type aliases y funciones sueltas fuera de clase:
  **no tocar**.
- **Idempotencia.** Si una clase ya está en el orden canónico, no se modifica.

## Alcance

Ficheros `.ts` bajo `front/src/` que contengan clases (componentes,
servicios, gates, interactors, etc.).

## Procedimiento

1. Localizar las clases a reordenar (ficheros concretos del usuario, o
   todas las bajo `front/src/` si pide "todas").
2. Para cada clase, reordenar los miembros con `edit` (bloques
   completos: comentario + decorador + firma + cuerpo).
3. No introducir nuevas abstracciones ni cambios de estilo ajenos al orden.

## Validación

- Build de **development** vía Angular MCP (`list_projects` → `run_target`).
- **No ejecutar `ng test`**: los specs preexistentes están rotos (ajenos).
- Reportar en español las decisiones tomadas y las validaciones ejecutadas.