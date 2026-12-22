import { test } from '@playwright/test';

// Seed test for the Playwright test agents (planner_setup_page, generator_setup_page).
// It only prepares a page context. Switch to the shared fixtures from tests/fixtures once they exist.
test.describe('Seed', () => {
  test('seed', async ({ page }) => {
    await page.goto('/');
  });
});
