# AI Workflows

Use different workflows for different kinds of engineering work.

## Feature Workflow

1. Write or update the spec first.
2. Read related docs, components, routes, stores, and tests.
3. Implement the smallest complete product slice.
4. Add tests, i18n, observability, and docs in the same pass when relevant.
5. Run validation and compare the result with acceptance criteria.

## Bug Workflow

1. Start from evidence: report, failed E2E, Sentry event, logs, or screenshot.
2. Reproduce the issue or explain why it cannot be reproduced locally.
3. Isolate the failing layer.
4. Add a regression test when practical.
5. Fix the root cause.
6. Verify the original scenario.

## Refactor Workflow

1. Define behavior that must stay unchanged.
2. Add or identify tests that lock the current contract.
3. Move in small reviewable slices.
4. Preserve public interfaces until the migration is complete.
5. Run broad validation at the end.
6. Document the new pattern.

## Review Workflow

1. Read the diff and closest tests.
2. Look first for bugs, regressions, security issues, and missing validation.
3. Give findings with file and line references.
4. Keep summaries secondary to actionable findings.
