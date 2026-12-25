const { test, expect } = require('@playwright/test');
const { button, law } = require('./helpers');

test('copy a link to a law, and it leads back there', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/?q=citizenship');
  await law(page, 'Citizenship Law').getByRole('heading', { level: 4 }).click();
  await button(law(page, 'Citizenship Law'), 'Copy link').click();
  await expect(button(law(page, 'Citizenship Law'), 'Copied')).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto('about:blank');
  await page.goto(link);
  await expect(law(page, 'Citizenship Law').getByText('The case for it')).toBeVisible();
});
