# test-writer

## Trigger

Use this skill when implementation changes behavior, contracts, or user-visible
flows.

## Inputs

- Implementation diff.
- Existing tests in `tests/` and `e2e/`.
- `.agents/specs/testing-policy.md`.

## Procedure

1. Choose the closest useful test layer.
2. Add regression coverage for bugs when practical.
3. Add integration or E2E coverage for user-visible workflow changes.
4. Keep tests focused on behavior, not implementation details.
5. Hand validation needs to `review-verifier`.

## Output

Focused tests or a concrete reason why existing validation is sufficient.

## Validation

The selected command should fail before the fix when a regression is present and
pass after the fix.
