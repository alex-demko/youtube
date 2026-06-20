export const tabs = [
  { id: 'trends', label: 'Trends' },
  { id: 'openspec', label: 'OpenSpec' },
  { id: 'agents', label: 'Agents' },
  { id: 'skills', label: 'Skills' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'models', label: 'Models' },
  { id: 'guardrails', label: 'Guardrails' },
]

export const trends = [
  {
    title: 'Spec-first beats prompt-first',
    text: 'Modern AI coding is moving from long prompts to persistent specs: goal, constraints, data model, UI states, test plan, rollout, and acceptance criteria.',
  },
  {
    title: 'Context engineering matters',
    text: 'The best teams curate context instead of dumping the whole repo. Stable knowledge lives in files, while the prompt only states the current task.',
  },
  {
    title: 'Agents need permissions',
    text: 'Agents can edit files and run commands, so the workflow needs approvals, sandboxing, validation commands, and a clear stop condition.',
  },
  {
    title: 'Skills are reusable procedures',
    text: 'A skill is a repeatable playbook stored as a file for one task type: build a feature, fix a bug, write tests, migrate styles, prepare a PR, or review security.',
  },
  {
    title: 'MCP is the tool layer',
    text: 'Model Context Protocol standardizes how AI clients connect to files, APIs, databases, search, design tools, and internal systems.',
  },
  {
    title: 'Trust comes from verification',
    text: 'Do not judge AI work by how confident it sounds. Judge it by tests, logs, diffs, screenshots, type checks, and reproducible validation.',
  },
]

export const openSpecSteps = [
  {
    name: 'Capture',
    detail: 'Turn a rough idea into a short product brief with users, goal, non-goals, and business language.',
  },
  {
    name: 'Specify',
    detail: 'Write a structured spec before code: behavior, UI states, data, permissions, i18n, logging, and acceptance criteria.',
  },
  {
    name: 'Plan',
    detail: 'Ask the agent to inspect the repo and create a small implementation plan grounded in existing files.',
  },
  {
    name: 'Tasks',
    detail: 'Split the plan into ordered tasks: contracts, UI, state, tests, docs, rollout, and cleanup.',
  },
  {
    name: 'Implement',
    detail: 'Let the coding agent execute one slice at a time and keep the spec updated when reality changes.',
  },
  {
    name: 'Verify',
    detail: 'Run the required checks and compare the result with the original acceptance criteria.',
  },
]

export const agentConcepts = [
  {
    term: 'Agent',
    meaning: 'An AI worker that can inspect a repository, edit files, run commands, call tools, and continue until a task is complete.',
  },
  {
    term: 'Agent manifest',
    meaning: 'A project file such as .agents/AGENTS.md or CLAUDE.md that tells the agent how this repo works, which commands to run, and what rules are non-negotiable.',
  },
  {
    term: 'Skill',
    meaning: 'A focused instruction pack for one workflow. It should include when to use it, required inputs, steps, references, and validation.',
  },
  {
    term: 'MCP server',
    meaning: 'A connector that exposes tools, resources, or prompts to an AI client through a standard interface.',
  },
  {
    term: 'Context budget',
    meaning: 'The limited attention window of the model. Spend it on relevant specs, nearby code, and tests instead of repeated background text.',
  },
]

export const skillChain = [
  {
    skill: 'spec-builder',
    output: 'A verified implementation spec with acceptance criteria.',
  },
  {
    skill: 'task-slicer',
    output: 'A small ordered task list with files, risks, and validation commands.',
  },
  {
    skill: 'feature-builder',
    output: 'Scoped implementation using existing architecture and design-system patterns.',
  },
  {
    skill: 'test-writer',
    output: 'Unit, integration, contract, or E2E coverage based on blast radius.',
  },
  {
    skill: 'i18n-observability',
    output: 'User-facing strings extracted, logs or analytics added where useful.',
  },
  {
    skill: 'review-verifier',
    output: 'Diff review, validation report, residual risks, and next recommended action.',
  },
]

export const workflows = {
  feature: {
    title: 'Feature',
    steps: [
      'Write or update the spec first.',
      'Ask the agent to read only related docs, components, routes, stores, and tests.',
      'Implement the smallest complete slice.',
      'Add tests, i18n, logging, and docs in the same pass.',
      'Run validation and update the spec if the product decision changed.',
    ],
  },
  bug: {
    title: 'Bug',
    steps: [
      'Start from evidence: report, failing E2E test, Sentry event, logs, or screenshot.',
      'Reproduce the bug and write the expected behavior.',
      'Find the smallest failing layer.',
      'Add a regression test when practical.',
      'Fix the root cause and rerun the original scenario.',
    ],
  },
  refactor: {
    title: 'Refactor',
    steps: [
      'Define behavior that must not change.',
      'Lock it with tests, screenshots, type checks, or snapshots.',
      'Move in small mechanical slices.',
      'Keep old public contracts until the migration is complete.',
      'Document the new pattern and remove obsolete paths.',
    ],
  },
}

export const modelGuidance = [
  {
    topic: 'Do all models read AGENTS.md?',
    answer: 'No. Models do not read files by themselves. The coding tool decides which project instruction files are loaded and then sends that context to the model.',
  },
  {
    topic: 'How to support mixed tools',
    answer: 'Keep shared rules in .agents/AGENTS.md, .agents/specs, and .agents/skills. Then create thin adapters: CLAUDE.md for Claude Code, Cursor rules for Cursor, and Copilot instructions for GitHub Copilot.',
  },
  {
    topic: 'How to choose models',
    answer: 'Route by task risk: cheap models for small edits, stronger reasoning models for specs and architecture, browser-capable agents for UI, and security-focused workflows for sensitive code.',
  },
  {
    topic: 'How to prevent drift',
    answer: 'Do not duplicate long rules across tools. Every tool-specific file should point to the same shared specs and validation commands.',
  },
]

export const guardrails = [
  {
    use: 'Use specs as source of truth',
    avoid: 'Avoid asking AI to infer business rules from scattered code.',
  },
  {
    use: 'Use small task scopes',
    avoid: 'Avoid giving a broad "rewrite the app" request without acceptance criteria.',
  },
  {
    use: 'Use existing components',
    avoid: 'Avoid one-off CSS and duplicated UI patterns in every feature.',
  },
  {
    use: 'Use approved tools and MCP servers',
    avoid: 'Avoid giving unknown connectors broad filesystem, token, or network access.',
  },
  {
    use: 'Use validation as the finish line',
    avoid: 'Avoid accepting an answer that has no test, build, or manual verification report.',
  },
]

export function getWorkflowSteps(type) {
  return workflows[type]?.steps ?? []
}

export function getSkillByName(name) {
  return skillChain.find((item) => item.skill === name)
}
