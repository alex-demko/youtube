# Shared AI Contract

This directory is the source of truth for AI-assisted work in this repository.
Tool-specific files such as `CLAUDE.md`, `.cursor/rules/ai-workflow.mdc`, and
`.github/copilot-instructions.md` are adapters. Keep them short and point them
back here.

## Operating Model

AI should work as a repeatable engineering process, not as a one-off prompt.
Every task should start from the smallest useful context, follow the relevant
workflow, and finish with validation evidence.

Default order:

1. Read this file.
2. Read only the relevant specs in `.agents/specs/`.
3. If the task matches a reusable skill, read the matching `.agents/skills/*/SKILL.md`.
4. Inspect nearby code, tests, docs, and design-system files.
5. Implement the smallest complete slice.
6. Run the closest useful validation and report the result.

## Single Source Rule

Stable team rules live in `.agents/` and project docs. Do not duplicate long
instructions in IDE-specific files. If a rule changes, update the shared source
first, then update adapters only when their list of references changes.

Primary files:

- `.agents/specs/openspec-workflow.md`
- `.agents/specs/skill-chain.md`
- `.agents/specs/ai-workflows.md`
- `.agents/specs/coding-standards.md`
- `.agents/specs/testing-policy.md`
- `.agents/specs/model-routing.md`

## Required Mindset

- Treat specs and acceptance criteria as the source of truth.
- Keep context curated; do not paste or load the whole repository by default.
- Reuse the design system before adding new UI patterns.
- Prefer small ordered tasks over broad rewrites.
- Add or update tests based on risk and blast radius.
- Validate work with commands, screenshots, or manual checks before handoff.
- Report what changed, what was validated, and any residual risk.

## Validation Commands

Use the closest useful command:

```bash
npm run test:unit
npm run test:integration
npm run test:e2e
npm run build
```

Run broader checks when the change touches shared behavior, routing, core data,
or user-visible flows.
