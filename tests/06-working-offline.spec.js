const { test, expect } = require('@playwright/test');
const { law, laws } = require('./helpers');

test.use({ serviceWorkers: 'allow' });

test('the laws can be read and searched without a network', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready); // the offline copy is saved
  await context.setOffline(true);
  await page.reload();
  await page.getByLabel('Search the text').fill('law of return');
  await expect(laws(page).first()).toHaveText('Law of Return');
  await law(page, 'Law of Return').getByRole('heading', { level: 4 }).click();
  await expect(law(page, 'Law of Return').getByText('The case for it')).toBeVisible();
});
