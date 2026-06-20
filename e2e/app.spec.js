import { expect, test } from '@playwright/test'

test('shows model guidance and skill chain', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Models' }).first().click()
  await expect(page.getByText('Do all models read AGENTS.md?')).toBeVisible()
  await expect(page.getByText('No. Models do not read files by themselves.')).toBeVisible()

  await page.getByRole('button', { name: 'Skills' }).first().click()
  await expect(page.getByText('spec-builder')).toBeVisible()
  await expect(page.getByText('review-verifier')).toBeVisible()
})
