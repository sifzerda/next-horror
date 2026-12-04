import { test, expect } from './fixtures.js';
import { CATEGORY } from '../src/utils/articles.mjs';

test('search groups matching sections and links to real headings', async ({ page }) => {
  await page.goto(`/search?${new URLSearchParams({ q: 'horror', topic: CATEGORY.TECHNIQUES })}`);
  const sections = page.getByRole('list', { name: 'Matching sections', exact: true }).first();
  await expect(sections.getByRole('listitem').nth(1)).toBeVisible();
  const link = sections.locator('a[href*="#"]').first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute('href');
  const url = new URL(href, page.url());
  expect(url.pathname).toBe('/techniques');
  await link.click();
  await expect(page).toHaveURL(url.href);
  const id = decodeURIComponent(url.hash.slice(1));
  await expect(page.getByRole('heading').and(page.locator(`[id=${JSON.stringify(id)}]`))).toBeVisible();
});
