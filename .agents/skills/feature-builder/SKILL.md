# feature-builder

## Trigger

Use this skill to implement an approved task slice.

## Inputs

- Task list from `task-slicer`.
- Nearby source files.
- Design-system components and tokens.
- Relevant tests.

## Procedure

1. Implement the smallest complete slice.
2. Reuse existing architecture, components, and naming.
3. Keep unrelated changes out of the diff.
4. Update docs or workflow data when the change affects user-facing guidance.
5. Hand implementation context to `test-writer`.

## Output

Scoped code or documentation changes that satisfy the current task slice.

## Validation

The diff should be explainable in a short summary and should not require
unrelated refactors to be understood.
