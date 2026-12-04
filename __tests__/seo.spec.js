import { test, expect } from './fixtures.js';
import { ARTICLES } from '../src/utils/articles.mjs';
import { SITE } from '../src/utils/site.mjs';

test('sitemap includes published articles and excludes drafts and auth routes', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  for (const { route, draft } of ARTICLES) {
    const location = `<loc>${new URL(route, SITE.url).href}</loc>`;
    if (draft) expect(xml).not.toContain(location);
    else expect(xml).toContain(location);
  }
  for (const route of ['/login', '/signup', '/search']) expect(xml).not.toContain(`<loc>${new URL(route, SITE.url).href}</loc>`);
});

test('robots.txt references sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt');
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain(`Sitemap: ${new URL('/sitemap.xml', SITE.url).href}`);
});

test('published article has correct SEO metadata', async ({ page }) => {
  await page.goto('/techniques');
  await expect(page).toHaveTitle(`Techniques | ${SITE.name}`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /techniques/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL('/techniques', SITE.url).href);
});

test('draft article instructs search engines not to index', async ({ page }) => {
  await page.goto('/genre');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
