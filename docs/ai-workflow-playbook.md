# AI Workflow Playbook

## Goal

Use AI as a repeatable engineering operator, not as a one-off chat window. The assistant should know where project context lives, what quality gates are required, and which workflow applies to the task.

## Recommended Setup

1. Write human-readable product and architecture docs.
2. Create shared AI specs for coding standards, testing policy, task workflows, and model routing.
3. Keep assistant-specific files thin. They should link to shared specs instead of duplicating rules.
4. Add reusable skill files for repeatable tasks such as spec writing, task slicing, implementation, testing, i18n, observability, and review.
5. Add validation commands that can be run automatically.
6. Review model choice regularly because AI tools change quickly.

## Modern Direction

The useful shift is from prompt-first work to process-first work.

Prompt-first work says: "Here is a big request, figure it out."

Process-first work says: "Here is the spec, here are the project rules, here is the skill chain, here are the validation commands, and here is the acceptance criteria."

This is more reliable because the agent does not need to rediscover the team's standards on every task.

## Single Source Contract

Store durable instructions once in `.agents/`.

- `.agents/AGENTS.md` is the entrypoint.
- `.agents/specs/` contains shared workflow rules.
- `.agents/skills/*/SKILL.md` contains reusable step-by-step procedures.
- `CLAUDE.md`, `.cursor/rules/ai-workflow.mdc`, and `.github/copilot-instructions.md` should stay as adapters that link back to `.agents/`.

When rules change, update `.agents/` first. Update adapters only when their references change.

## Feature Workflow

1. Clarify the business goal and acceptance criteria.
2. Read only the relevant docs, specs, code, and tests.
3. Reuse existing components and design-system tokens.
4. Implement the smallest complete feature slice.
5. Add tests based on risk and blast radius.
6. Extract user-facing strings into i18n.
7. Add logs, analytics, or error metadata where useful.
8. Run validation and report results.

## Skill Chain

Use skills as a linear delivery path:

1. `spec-builder` turns a rough idea into acceptance criteria.
2. `task-slicer` turns the spec into ordered implementation tasks.
3. `feature-builder` implements one scoped slice using existing patterns.
4. `test-writer` adds the closest useful coverage.
5. `i18n-observability` handles strings, logs, analytics, and error metadata where useful.
6. `review-verifier` checks the diff and reports validation evidence.

## Bug Workflow

1. Identify the bug source: report, failed E2E scenario, Sentry event, logs, or screenshot.
2. Reproduce the issue.
3. Isolate the failing layer.
4. Add a regression test.
5. Fix the root cause.
6. Verify the original scenario.

## Refactor Workflow

1. Define the behavior that must stay unchanged.
2. Add or identify tests that lock the current contract.
3. Move in small reviewable slices.
4. Preserve public interfaces unless the migration explicitly changes them.
5. Run broad validation at the end.
6. Document the new pattern.

## What To Avoid

- Do not paste the entire repository context into every prompt.
- Do not duplicate instructions across many agent files.
- Do not let AI create new UI patterns when a design system already exists.
- Do not accept generated code without a validation report.
- Do not connect unknown tools, skills, or MCP servers without reviewing their access.
