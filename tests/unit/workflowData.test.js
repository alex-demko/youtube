import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getSkillByName, getWorkflowSteps, modelGuidance, skillChain } from '../../src/workflowData'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')

describe('workflow data', () => {
  it('returns feature workflow steps', () => {
    expect(getWorkflowSteps('feature')).toContain('Write or update the spec first.')
  })

  it('returns an empty list for unknown workflows', () => {
    expect(getWorkflowSteps('unknown')).toEqual([])
  })

  it('keeps skills chained in delivery order', () => {
    expect(skillChain.map((item) => item.skill)).toEqual([
      'spec-builder',
      'task-slicer',
      'feature-builder',
      'test-writer',
      'i18n-observability',
      'review-verifier',
    ])
  })

  it('finds a skill by name', () => {
    expect(getSkillByName('test-writer')?.output).toContain('coverage')
  })

  it('documents that AGENTS.md is not universal', () => {
    expect(modelGuidance[0].answer).toContain('No.')
  })

  it('keeps the shared AI contract files available', () => {
    const contractFiles = [
      '.agents/AGENTS.md',
      '.agents/specs/openspec-workflow.md',
      '.agents/specs/skill-chain.md',
      '.agents/specs/ai-workflows.md',
      '.agents/specs/coding-standards.md',
      '.agents/specs/testing-policy.md',
      '.agents/specs/model-routing.md',
    ]

    expect(contractFiles.every((file) => existsSync(resolve(repoRoot, file)))).toBe(true)
  })

  it('keeps every rendered skill backed by a skill file', () => {
    expect(
      skillChain.every((item) =>
        existsSync(resolve(repoRoot, `.agents/skills/${item.skill}/SKILL.md`)),
      ),
    ).toBe(true)
  })
})
