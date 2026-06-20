import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../../src/App.vue'

describe('App integration', () => {
  it('renders the trends tab by default', () => {
    const wrapper = mount(App)

    expect(wrapper.text()).toContain('Spec-first beats prompt-first')
    expect(wrapper.text()).toContain('Trust comes from verification')
  })

  it('switches to the skills tab', async () => {
    const wrapper = mount(App)

    await wrapper.get('button.nav-button:nth-of-type(4)').trigger('click')

    expect(wrapper.text()).toContain('Skills Should Chain Into A Linear Delivery Path')
    expect(wrapper.text()).toContain('review-verifier')
  })

  it('switches workflow modes inside the workflow tab', async () => {
    const wrapper = mount(App)

    await wrapper.get('button.nav-button:nth-of-type(5)').trigger('click')
    expect(wrapper.text()).toContain('Feature Workflow')

    await wrapper.findAll('.segmented-control button')[1].trigger('click')
    expect(wrapper.text()).toContain('Bug Workflow')
    expect(wrapper.text()).toContain('Reproduce the bug')
  })
})
