# OpenSpec Workflow

Use this workflow for product changes, new features, or unclear requests.
The exact OpenSpec tool is optional; the discipline is required.

## Principle

The spec is the source of truth, not the chat history. The assistant can help
write and update the spec, but implementation should be checked against the
latest accepted spec.

## Steps

1. Capture the rough idea.
   - Identify users, business goal, non-goals, constraints, and success signal.
   - Keep the language close to how the product team describes the problem.
2. Specify behavior.
   - Define UI states, data contracts, permissions, edge cases, i18n, logging,
     analytics, and acceptance criteria.
   - Write testable statements instead of vague preferences.
3. Inspect the repository.
   - Read only relevant docs, nearby code, existing components, and tests.
   - Note existing patterns that should be reused.
4. Slice the work.
   - Break the change into ordered tasks with clear files, risks, and validation.
   - Keep each slice reviewable.
5. Implement one slice at a time.
   - Preserve public contracts unless the spec explicitly changes them.
   - Update the spec if implementation reveals a real product decision.
6. Verify against acceptance criteria.
   - Run tests, build, E2E, screenshots, logs, or manual checks as appropriate.
   - Report evidence, not confidence.

## Done Means

- The implemented behavior matches the accepted spec.
- The smallest useful validation has passed.
- Any skipped validation has a concrete reason.
- Follow-up work is explicit and separate from the completed slice.
