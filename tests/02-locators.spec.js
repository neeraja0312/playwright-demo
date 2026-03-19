// tests/02-locators.spec.js
const { test, expect } = require('@playwright/test');

test('locator examples on playwright site', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Role-based locator
  const getStartedLink = page.getByRole('link', { name: /get started/i });
  await expect(getStartedLink).toBeVisible();

  // Click the link
  await getStartedLink.click();

  // Assert URL changed
  await expect(page).toHaveURL(/.*docs.*/);

  // Assert a heading exists
  await expect(page.getByRole('heading')).toBeVisible();
});