# Testing Policy

Validation is the finish line for AI-assisted work.

## Commands

```bash
npm run test:unit
npm run test:integration
npm run test:e2e
npm run build
```

## When To Run What

- Use unit tests for pure data, helpers, and small behavior contracts.
- Use integration tests for rendered Vue behavior and user interactions.
- Use E2E tests for browser-level flows, layout risks, and routing behavior.
- Use `npm run build` when imports, bundling, assets, or production output may be affected.

## Coverage Expectations

- Add regression coverage for bug fixes when practical.
- Broaden validation when touching shared workflow data, design-system primitives,
  test setup, or visible navigation.
- If validation is skipped, report the reason and the risk.

## Handoff

Every completed task should report:

- Changed files.
- Validation commands run.
- Failures or skipped checks.
- Remaining risks, if any.
