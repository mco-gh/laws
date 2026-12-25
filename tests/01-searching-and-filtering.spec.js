const { test, expect } = require('@playwright/test');
const { button, laws } = require('./helpers');

test('narrow the laws down by words, subject and group', async ({ page }) => {
  await page.goto('/');
  const result = page.getByRole('search').getByRole('status');
  const total = await laws(page).count();
  await expect(result).toHaveText(`${total} laws`);
  await page.getByLabel('Search the text').fill('oleh stateless');
  await expect(laws(page)).toHaveCount(0);
  await expect(result).toHaveText(`0 of ${total} laws`);
  await button(page, 'Clear filters').click();
  await expect(laws(page)).toHaveCount(total);
  await page.getByLabel('Search the text').fill('Every jew has the RIGHT to come');
  await expect(laws(page).first()).toHaveText('Law of Return');
  await page.getByLabel('Search the text').fill('');

  await page.getByRole('combobox', { name: 'Subject' }).selectOption('Citizenship, residency and family');
  await expect(laws(page)).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Land and housing', level: 3 })).toBeHidden();
  await page.getByLabel('Who it affects').selectOption('Palestinians in Gaza');
  await page.getByLabel('How it discriminates').selectOption('Written into the law');
  const shown = await laws(page).count();
  expect(shown).toBeLessThan(8);
  await expect(result).toHaveText(`${shown} of ${total} laws`);
});
