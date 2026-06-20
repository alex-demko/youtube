# AI Workflow Demo

A Vue demo project for a video about practical AI-assisted development workflows.

The project explains how to make AI work faster and more consistently by keeping context reusable, splitting work into clear task pipelines, and making testing, i18n, logging, and validation part of the normal development path.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tests

```bash
npm run test:unit
npm run test:integration
npm run test:e2e
```

## Main Ideas

- Keep human documentation in `README.md` and `docs/`.
- Keep shared AI instructions in `.agents/` as the single source of truth.
- Keep tool-specific files thin and point them to the shared specs.
- Treat feature work, bug fixing, and refactoring as separate workflows.
- Include tests, translations, logs, and validation in the first implementation pass.
- Use the smallest useful context instead of pasting the entire product history into every prompt.
- Prefer spec-first delivery over prompt-first delivery for new product work.
- Chain reusable skills step by step so each skill produces the input for the next skill.
- Treat MCP tools and external connectors as privileged capabilities that need review.
- Support mixed AI tools with thin adapters such as `CLAUDE.md`, `.cursor/rules/`, and `.github/copilot-instructions.md`.

## Shared AI Contract

The canonical workflow lives in `.agents/`.

- `.agents/AGENTS.md` explains how an assistant should enter the project.
- `.agents/specs/` contains stable rules for OpenSpec-style work, skill chaining, coding, testing, model routing, and workflow types.
- `.agents/skills/*/SKILL.md` contains reusable step-by-step skill examples.
- `CLAUDE.md`, `.cursor/rules/ai-workflow.mdc`, and `.github/copilot-instructions.md` are thin adapters that point back to the shared contract.

## Suggested Repository Contract

```text
project/
  README.md
  docs/
    product.md
    architecture.md
    glossary.md
    modern-ai-development.md
  .agents/
    AGENTS.md
    specs/
      openspec-workflow.md
      skill-chain.md
      model-routing.md
      ai-workflows.md
      coding-standards.md
      testing-policy.md
    skills/
      spec-builder/
      task-slicer/
      feature-builder/
      test-writer/
      i18n-observability/
      review-verifier/
  src/
    design-system/
  src/
  tests/
  e2e/
```
