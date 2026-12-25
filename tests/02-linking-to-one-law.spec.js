const { test, expect } = require('@playwright/test');
const { law, laws } = require('./helpers');

test('a link to one law opens it, even when a filter would hide it', async ({ page }) => {
  await page.goto('/#citizenship-law');
  await expect(law(page, 'Citizenship Law').getByText('The case for it')).toBeVisible();
  await expect(law(page, 'Citizenship Law')).toBeInViewport();
  await expect(law(page, 'Law of Return').getByText('The case for it')).toBeHidden();

  await page.goto('/?topic=land#law-of-return');
  await expect(law(page, 'Law of Return').getByText('The case for it')).toBeVisible();
  await expect(page.getByRole('combobox', { name: 'Subject' })).toHaveValue('');
  await law(page, 'Law of Return').getByRole('heading', { level: 4 }).click(); // and it closes
  await expect(law(page, 'Law of Return').getByText('The case for it')).toBeHidden();
});
