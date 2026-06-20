# Coding Standards

## Repository Shape

This is a Vue demo project for practical AI-assisted development workflows.
Favor the existing architecture and keep changes scoped.

## UI

- Reuse `src/design-system/` components and tokens before adding new styles.
- Keep UI patterns consistent with `src/App.vue` and `src/style.css`.
- Avoid one-off visual systems for a single feature.
- Keep text clear, compact, and useful for the workflow being demonstrated.

## Data

- Keep workflow content in `src/workflowData.js` when it is rendered by the app.
- Keep deeper project rules in `.agents/` and docs.
- Avoid duplicating the same rule across app data, docs, and adapter files unless
  the duplication is intentional user-facing content.

## Implementation

- Prefer small, readable functions over clever abstractions.
- Add an abstraction only when it removes real duplication or matches an
  established local pattern.
- Keep comments rare and useful.
- Do not change unrelated files while completing a focused task.

## Documentation

- Shared AI behavior belongs in `.agents/`.
- Human-readable explanation belongs in `docs/` and `README.md`.
- Tool adapters should only link to shared sources.
