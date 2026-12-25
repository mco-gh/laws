const { test, expect } = require('@playwright/test');
const { law, laws } = require('./helpers');

test.use({ javaScriptEnabled: false });

test('every law can be read without JavaScript, and nothing is shown that wouldn’t work', async ({ page }) => {
  await page.goto('/');
  await expect(laws(page)).toHaveCount(49);
  await law(page, 'Law of Return').getByRole('heading', { level: 4 }).click();
  await expect(law(page, 'Law of Return').getByText('Every Jew has the right')).toBeVisible();
  await expect(law(page, 'Law of Return').getByRole('link', { name: 'Adalah database entry' })).toBeVisible();
  await expect(page.getByLabel('Search the text')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Copy link' })).toHaveCount(0);
});
