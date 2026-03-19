// tests/01-basic.spec.js
const { test, expect } = require('@playwright/test');

test('homepage has correct title', async ({ page }) => {
  // Open the website
  await page.goto('https://example.com');

  // Verify title contains "Example"
  await expect(page).toHaveTitle(/Example/);

  // Verify visible heading
  await expect(page.getByRole('heading', { name: 'Example Domain' })).toBeVisible();
});
