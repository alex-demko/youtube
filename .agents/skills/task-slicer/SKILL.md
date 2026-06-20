# task-slicer

## Trigger

Use this skill after a spec exists and before implementation starts.

## Inputs

- Accepted spec from `spec-builder`.
- Relevant repository files, tests, and design-system docs.

## Procedure

1. Inspect only files needed for the requested change.
2. Identify existing patterns to reuse.
3. Split work into ordered reviewable slices.
4. Attach likely files, risks, and validation commands to each slice.
5. Hand the task list to `feature-builder`.

## Output

An ordered task list with scope, dependencies, and validation commands.

## Validation

The first task should be small enough to implement without re-planning the whole
feature.
