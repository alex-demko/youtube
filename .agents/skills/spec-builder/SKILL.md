# spec-builder

## Trigger

Use this skill when a task starts as a rough product idea or broad request.

## Inputs

- User request.
- Relevant docs in `README.md`, `docs/`, and `.agents/specs/`.
- Existing app behavior when the change touches current UI.

## Procedure

1. Restate the goal in product language.
2. Define users, problem, non-goals, constraints, and success signal.
3. Write acceptance criteria that can be tested or manually verified.
4. Identify risks, edge cases, i18n, logging, and analytics needs.
5. Hand the spec to `task-slicer`.

## Output

A concise implementation spec with acceptance criteria and explicit non-goals.

## Validation

The spec is actionable when another agent can create tasks from it without
guessing the business intent.
