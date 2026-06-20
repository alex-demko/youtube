# Skill Chain

Skills are reusable workflow modules. They should be chained so each step
produces an artifact that the next step can consume.

## Chain Order

1. `spec-builder`
2. `task-slicer`
3. `feature-builder`
4. `test-writer`
5. `i18n-observability`
6. `review-verifier`

## Contract

Each skill must define:

- Trigger: when to use it.
- Inputs: what it must read before acting.
- Procedure: ordered actions.
- Output: artifact handed to the next skill.
- Validation: how the result is checked.

## Handoff Artifacts

| Skill | Output |
| --- | --- |
| `spec-builder` | Product spec with acceptance criteria, non-goals, and constraints. |
| `task-slicer` | Ordered task list with files, risks, dependencies, and validation commands. |
| `feature-builder` | Scoped implementation using existing architecture and design-system patterns. |
| `test-writer` | Focused unit, integration, contract, or E2E coverage based on risk. |
| `i18n-observability` | User-facing strings, logs, analytics, and error metadata handled where useful. |
| `review-verifier` | Diff review, validation report, residual risks, and next action. |

## Rules

- Do not skip directly from a vague idea to implementation when the task is product-facing.
- Do not let every AI tool invent its own chain. The chain lives here.
- Do not duplicate skill definitions inside prompts. Reference the skill files.
- Keep skill output small enough that the next step can use it without rereading the world.
