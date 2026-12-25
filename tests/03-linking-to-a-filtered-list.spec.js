const { test, expect } = require('@playwright/test');
const { laws } = require('./helpers');

test('a filtered list has its own address, and Back undoes it', async ({ page }) => {
  await page.goto('/');
  const total = await laws(page).count();
  await page.getByRole('link', { name: /Unequal in practice/ }).first().click();
  await expect(page.getByLabel('How it discriminates')).toHaveValue('effect');
  const count = await laws(page).count();
  expect(count).toBeLessThan(total);
  await expect(page.getByRole('link', { name: `${count} Unequal in practice` })).toBeAttached(); // the number it promised
  await page.getByRole('combobox', { name: 'Subject' }).selectOption('Land and housing');
  const names = await laws(page).allTextContents();
  expect(names.length).toBeGreaterThan(0);

  const other = await page.context().newPage();
  await other.goto(page.url());
  await expect(laws(other)).toHaveText(names);
  await other.close();
  await page.goBack();
  await expect(laws(page)).toHaveCount(total);
});
