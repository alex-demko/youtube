# Model Routing

Models do not automatically read project files. The AI product or IDE decides
which files to load, then sends that context to the model.

## Mixed Tool Setup

Keep durable rules in `.agents/` and use thin adapters:

- `CLAUDE.md` for Claude-oriented tools.
- `.cursor/rules/*.mdc` for Cursor.
- `.github/copilot-instructions.md` for GitHub Copilot.
- `AGENTS.md` or `.agents/AGENTS.md` for Codex-style agents.

## Routing Guidance

- Use faster models for small mechanical edits with clear tests.
- Use stronger reasoning models for specs, architecture, migrations, and ambiguous product work.
- Use browser-capable agents for UI checks, screenshots, and interaction flows.
- Use security-focused review for sensitive data, permissions, auth, payments, or secrets.

## Drift Prevention

- Update shared specs first.
- Keep adapter files short.
- Review model and tool behavior regularly because AI products change quickly.
- Treat MCP servers, plugins, and external connectors as privileged capabilities.
