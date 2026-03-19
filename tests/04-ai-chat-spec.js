// tests/04-ai-chat.spec.js
const { test, expect } = require('@playwright/test');

test('AI chat returns a visible non-trivial response', async ({ page }) => {
  // Replace with your actual local or deployed AI app URL
  await page.goto('http://localhost:3000');

  // Enter prompt
  await page.getByRole('textbox').fill('Explain what Playwright is in 3 bullet points');

  // Click send
  await page.getByRole('button', { name: /send/i }).click();

  // Check the response container appears
  const response = page.locator('.ai-response');
  await expect(response).toBeVisible();

  // Heuristic validation instead of exact string match
  const text = await response.textContent();

  expect(text).toBeTruthy();
  expect(text.length).toBeGreaterThan(40);
  expect(text.toLowerCase()).toContain('playwright');
});