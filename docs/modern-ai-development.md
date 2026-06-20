# Modern AI Development Notes

## Practical Trends

1. Spec-driven development is becoming more useful than one-off prompting. A spec gives the agent a stable contract and makes acceptance criteria testable.
2. Context engineering matters more than prompt length. Keep stable knowledge in files and ask the agent to read only what is relevant.
3. Agents are becoming operational workers. They can edit files, run commands, use tools, and continue across steps, so they need permissions and validation.
4. Skills are becoming reusable workflow modules. A good skill has a trigger, required inputs, procedure, references, and expected output.
5. MCP is becoming the common tool layer for connecting agents to external data, APIs, design tools, and internal systems.
6. Verification is the finish line. Tests, builds, screenshots, logs, and manual checks are more important than the model's confidence.

## OpenSpec Style

Use OpenSpec as a workflow pattern:

1. Capture the rough idea.
2. Convert it into a structured spec.
3. Ask the agent to inspect the repository and plan from real context.
4. Split implementation into ordered tasks.
5. Implement one slice at a time.
6. Validate against the original acceptance criteria.

The exact tool name matters less than the discipline: the spec should be the source of truth, not the chat history.

## Agents

An agent is not just a chatbot. It can inspect files, edit code, run commands, use tools, and return a result with evidence. This is powerful, but it means every project needs clear rules:

- What files contain project context
- Which commands validate the project
- Which tools require approval
- What the agent must report before handoff
- When the agent should stop and ask a human

## Mixed Models And Tools

Not every AI tool reads the same instruction files.

The model itself does not decide to read `AGENTS.md`. The product around the model decides which files to load and pass into context.

Practical setup:

- Keep shared rules in `.agents/AGENTS.md` and `.agents/specs/`.
- Add `CLAUDE.md` for Claude-style tools.
- Add `.cursor/rules/*.mdc` for Cursor.
- Add `.github/copilot-instructions.md` for GitHub Copilot.
- Keep those adapter files short and point them back to the shared specs.

This prevents drift when a team uses different models or IDEs.

## Skills

A skill is a reusable procedure for a task category. Examples:

- `spec-builder`
- `task-slicer`
- `feature-builder`
- `test-writer`
- `i18n-observability`
- `review-verifier`

Skills should chain together. Each skill should produce an artifact that the next skill can use.

In this repository, the concrete examples live in `.agents/skills/*/SKILL.md`.
The chain itself is documented in `.agents/specs/skill-chain.md`, and every
AI tool should read that shared source instead of carrying its own private copy.

## Sources

- Model Context Protocol documentation: https://modelcontextprotocol.io/docs/getting-started/intro
- MCP Agent Skills documentation: https://modelcontextprotocol.io/docs/develop/build-with-agent-skills
- From Prompt to Process, 2026: https://arxiv.org/abs/2606.04967
- Spec-Driven Development in the Age of AI Coding Assistants, 2026: https://arxiv.org/abs/2602.00180
