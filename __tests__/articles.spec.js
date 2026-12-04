import { test, expect } from './fixtures.js';
import { ARTICLES, ARTICLE_ROUTES, CATEGORY, SEARCHABLE_ARTICLES, SIDEBAR_LINKS, TOPICS, getArticle } from '../src/utils/articles.mjs';

test('article routes are unique', () => {
  expect(new Set(ARTICLE_ROUTES).size).toBe(ARTICLE_ROUTES.length);
});

test('each article has valid metadata and exactly one topic', () => {
  for (const article of ARTICLES) {
    expect(article.route).toMatch(/^\//);
    expect(article.title.trim().length).toBeGreaterThan(0);
    expect(Object.values(CATEGORY)).toContain(article.category);
    expect(Object.values(TOPICS).filter(routes => routes.includes(article.route))).toHaveLength(1);
  }
});

test('search registry excludes drafts', () => {
  expect(SEARCHABLE_ARTICLES.map(article => article.route)).toEqual(ARTICLES.filter(article => !article.draft).map(article => article.route));
  expect(SEARCHABLE_ARTICLES.map(article => article.route)).toContain('/techniques');
});

test('sidebar displays registered navigation links in order', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('aside nav a');
  await expect(links).toHaveCount(SIDEBAR_LINKS.length);
  for (const [index, { href, label }] of SIDEBAR_LINKS.entries()) {
    expect(getArticle(href)?.title).toBe(label);
    await expect(links.nth(index)).toHaveAttribute('href', href);
    await expect(links.nth(index)).toHaveText(label);
  }
});
