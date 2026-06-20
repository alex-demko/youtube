# i18n-observability

## Trigger

Use this skill when a feature adds user-facing text, errors, analytics, logs, or
operational states.

## Inputs

- Implemented feature slice.
- Product spec.
- Existing localization, logging, and analytics patterns.

## Procedure

1. Identify new user-facing strings.
2. Extract or organize strings according to the local project pattern.
3. Add logs, analytics, or error metadata where they help operate the feature.
4. Avoid noisy telemetry and sensitive data exposure.
5. Hand final behavior to `review-verifier`.

## Output

Strings and operational signals handled consistently with the repository.

## Validation

User-visible states should be understandable and operational events should be
useful without exposing private data.
