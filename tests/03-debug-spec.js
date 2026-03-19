// tests/03-debug.spec.js
const { test, expect } = require('@playwright/test');

test('take a screenshot', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page.getByRole('heading', { name: 'Example Domain' })).toBeVisible();

  await page.screenshot({
    path: 'example-page.png',
    fullPage: true
  });
});