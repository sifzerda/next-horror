import { test, expect } from './fixtures.js';
import { CATEGORY, SEARCHABLE_ARTICLES } from '../src/utils/articles.mjs';

test('topic filtering limits results and survives reload', async ({ page }) => {
  await page.goto('/search?q=horror');
  await expect(page.locator('main article').first()).toBeVisible();
  const filter = page.getByRole('combobox', { name: 'Topic:' });
  await filter.selectOption(CATEGORY.TECHNIQUES);
  await expect(page).toHaveURL(/topic=/);
  await expect(page.locator('main article h2 a')).toHaveCount(1);
  await expect(page.locator('main article h2 a').first()).toHaveAttribute('href', '/techniques');
  await page.reload();
  await expect(filter).toHaveValue(CATEGORY.TECHNIQUES);
  await expect(page.locator('main article h2 a').first()).toHaveAttribute('href', '/techniques');
});

test('search result routes are published articles only', async ({ page }) => {
  await page.goto('/search?q=horror');
  const links = page.locator('main article h2 a');
  await expect(links.first()).toBeVisible();
  const allowed = SEARCHABLE_ARTICLES.map(article => article.route);
  for (const link of await links.all()) expect(allowed).toContain(await link.getAttribute('href'));
});
