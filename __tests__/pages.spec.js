import { test, expect } from './fixtures.js';
import { ARTICLE_ROUTES } from '../src/utils/articles.mjs';

for (const route of [...ARTICLE_ROUTES, '/login', '/signup', '/search']) {
  test(`${route} loads without uncaught JavaScript errors`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(route);
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('banner')).toHaveCount(1);
    await expect(page.getByRole('complementary')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test('sidebar navigates between articles', async ({ page }) => {
  await page.goto('/');
  await page.locator('aside').getByRole('link', { name: 'Techniques', exact: true }).click();
  await expect(page).toHaveURL(/\/techniques$/);
  await expect(page.getByRole('heading', { name: 'Techniques', exact: true })).toBeVisible();
});
