# review-verifier

## Trigger

Use this skill before handing work back to a human.

## Inputs

- Final diff.
- Spec and task list.
- Tests and validation output.

## Procedure

1. Review the diff for regressions, missed requirements, and unrelated changes.
2. Run the closest useful validation commands.
3. Check the implementation against acceptance criteria.
4. Report changed files, validation results, and residual risks.
5. Suggest only follow-ups that build on the completed task.

## Output

A concise handoff with evidence.

## Validation

The handoff should let a reviewer understand what changed and how it was checked
without rereading the full conversation.
