<script setup>
import { computed, ref } from 'vue'
import BaseButton from './design-system/BaseButton.vue'
import BaseCard from './design-system/BaseCard.vue'
import {
  agentConcepts,
  guardrails,
  modelGuidance,
  openSpecSteps,
  skillChain,
  tabs,
  trends,
  workflows,
} from './workflowData'

const activeTab = ref('trends')
const activeWorkflow = ref('feature')

const activeWorkflowData = computed(() => workflows[activeWorkflow.value])
</script>

<template>
  <div class="app-shell">
    <aside class="side-nav" aria-label="AI workflow sections">
      <div class="brand-mark" aria-hidden="true">AI</div>
      <nav>
        <BaseButton
          v-for="tab in tabs"
          :key="tab.id"
          class="nav-button"
          :active="activeTab === tab.id"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </BaseButton>
      </nav>
    </aside>

    <main>
      <section class="hero-section">
        <div class="hero-copy">
          <p class="eyebrow">Modern AI Development</p>
          <h1>Stop writing giant prompts. Build a workflow the agent can follow.</h1>
          <p class="hero-text">
            Practical guidance for building new apps with AI: spec-driven development, thin agent
            manifests, reusable skills, MCP-based tools, strict verification, and smaller context.
          </p>
        </div>

        <div class="workflow-visual" aria-label="Simple AI workflow">
          <div class="flow-step">Request</div>
          <div class="flow-arrow" aria-hidden="true"></div>
          <div class="flow-step accent">Spec</div>
          <div class="flow-arrow" aria-hidden="true"></div>
          <div class="flow-step">Plan</div>
          <div class="flow-arrow" aria-hidden="true"></div>
          <div class="flow-step">Build</div>
          <div class="flow-arrow" aria-hidden="true"></div>
          <div class="flow-step success">Verify</div>
          <div class="context-strip">Shared context: docs, specs, tests, commands, business glossary</div>
        </div>
      </section>

      <section class="tab-panel" aria-live="polite">
        <div class="tabs" role="tablist" aria-label="Workflow content">
          <BaseButton
            v-for="tab in tabs"
            :key="tab.id"
            class="tab-button"
            :active="activeTab === tab.id"
            role="tab"
            :aria-selected="activeTab === tab.id"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </BaseButton>
        </div>

        <div v-if="activeTab === 'trends'" class="content-grid">
          <BaseCard v-for="item in trends" :key="item.title" class="info-card">
            <h2>{{ item.title }}</h2>
            <p>{{ item.text }}</p>
          </BaseCard>
        </div>

        <div v-else-if="activeTab === 'openspec'" class="split-layout">
          <div class="section-heading">
            <h2>OpenSpec Style Workflow</h2>
            <p>
              If you mean OpenSpeak, the useful practical idea is usually OpenSpec: make the spec
              the first-class artifact, then let the agent plan, implement, and verify against it.
            </p>
          </div>
          <div class="timeline">
            <BaseCard v-for="step in openSpecSteps" :key="step.name" class="timeline-row">
              <strong>{{ step.name }}</strong>
              <p>{{ step.detail }}</p>
            </BaseCard>
          </div>
          <pre class="code-block"><code>spec/
  feature-name.md

Required sections:
  Goal
  Non-goals
  Users
  UI states
  Data and permissions
  i18n and logging
  Test plan
  Acceptance criteria</code></pre>
        </div>

        <div v-else-if="activeTab === 'agents'" class="definition-list">
          <BaseCard v-for="item in agentConcepts" :key="item.term" class="definition-row">
            <h2>{{ item.term }}</h2>
            <p>{{ item.meaning }}</p>
          </BaseCard>
        </div>

        <div v-else-if="activeTab === 'skills'" class="chain-layout">
          <div class="section-heading">
            <h2>Skills Should Chain Into A Linear Delivery Path</h2>
            <p>
              The point is not to create many random prompts. The point is to make each skill
              produce the exact input needed by the next skill.
            </p>
          </div>
          <div class="chain-list">
            <BaseCard v-for="(item, index) in skillChain" :key="item.skill" class="chain-card">
              <span>{{ index + 1 }}</span>
              <div>
                <h3>{{ item.skill }}</h3>
                <p>{{ item.output }}</p>
              </div>
            </BaseCard>
          </div>
        </div>

        <div v-else-if="activeTab === 'workflow'" class="workflow-layout">
          <div class="segmented-control" aria-label="Task workflow">
            <BaseButton
              v-for="(workflow, key) in workflows"
              :key="key"
              :active="activeWorkflow === key"
              @click="activeWorkflow = key"
            >
              {{ workflow.title }}
            </BaseButton>
          </div>
          <BaseCard class="workflow-detail">
            <h2>{{ activeWorkflowData.title }} Workflow</h2>
            <ol class="step-list">
              <li v-for="step in activeWorkflowData.steps" :key="step">{{ step }}</li>
            </ol>
          </BaseCard>
        </div>

        <div v-else-if="activeTab === 'models'" class="definition-list">
          <BaseCard v-for="item in modelGuidance" :key="item.topic" class="definition-row">
            <h2>{{ item.topic }}</h2>
            <p>{{ item.answer }}</p>
          </BaseCard>
        </div>

        <div v-else class="guardrail-list">
          <BaseCard v-for="item in guardrails" :key="item.use" class="guardrail-row">
            <div>
              <span class="label-good">Use</span>
              <p>{{ item.use }}</p>
            </div>
            <div>
              <span class="label-bad">Avoid</span>
              <p>{{ item.avoid }}</p>
            </div>
          </BaseCard>
        </div>
      </section>
    </main>
  </div>
</template>
