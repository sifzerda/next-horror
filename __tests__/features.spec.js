import { test, expect } from './fixtures.js';

const comment = { id: 'mock-1', content: 'A useful horror writing tip.', createdAt: '2026-01-01T00:00:00Z', user: { username: 'TestWriter' } };
const token = 'mock-browser-token';

test('header search returns real indexed articles', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search by keyword' }).fill('horror');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/\/search\?q=horror/);
  await expect(page.locator('main article').first()).toBeVisible();
});

test('short query shows guidance', async ({ page }) => {
  await page.goto('/search?q=x');
  await expect(page.getByText('Please enter a longer search query.')).toBeVisible();
});

test('unmatched query shows no results', async ({ page }) => {
  await page.goto('/search?q=zzzxqvnotaword');
  await expect(page.getByText(/No results found/)).toBeVisible();
});

test('Pagefind assets are served', async ({ request }) => {
  expect((await request.get('/_next/static/pagefind/pagefind.js')).ok()).toBe(true);
});

test('guest sees comments but cannot submit', async ({ page }) => {
  await page.route(url => url.pathname === '/api/comments', route => route.fulfill({ json: [comment] }));
  await page.goto('/techniques');
  await expect(page.getByText(comment.content, { exact: true })).toBeVisible();
  await expect(page.getByText('Please log in to leave a comment.')).toBeVisible();
  await expect(page.getByPlaceholder('Write your comment...')).toHaveCount(0);
});

test('comment fetch failure can be retried', async ({ page }) => {
  let calls = 0;
  await page.route(url => url.pathname === '/api/comments', route => ++calls === 1
    ? route.fulfill({ status: 500, json: { error: 'Test failure' } })
    : route.fulfill({ json: [comment] }));
  await page.goto('/techniques');
  await expect(page.getByRole('alert').filter({ hasText: 'Unable to load comments' })).toBeVisible();
  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page.getByText(comment.content, { exact: true })).toBeVisible();
});

test('login error is displayed', async ({ page }) => {
  await page.route('**/api/login', route => route.fulfill({ status: 401, json: { error: 'Invalid credentials' } }));
  await page.goto('/login');
  await page.getByLabel('Email', { exact: true }).fill('writer@example.test');
  await page.getByLabel('Password', { exact: true }).fill('Incorrect123');
  await page.getByRole('main').getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Invalid credentials' })).toBeVisible();
});

test('mock login, submit comment without reload, and logout', async ({ page }) => {
  await page.route('**/api/login', route => route.fulfill({ json: { token } }));
  await page.route(url => url.pathname === '/api/comments', async route => {
    if (route.request().method() === 'GET') return route.fulfill({ json: [] });
    expect(route.request().postDataJSON()).toEqual({ content: comment.content });
    expect(route.request().headers().authorization).toBe(`Bearer ${token}`);
    await route.fulfill({ status: 201, json: comment });
  });
  await page.goto('/login');
  await page.getByLabel('Email', { exact: true }).fill('writer@example.test');
  await page.getByLabel('Password', { exact: true }).fill('TestPassword123');
  await page.getByRole('main').getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  await page.locator('aside').getByRole('link', { name: 'Techniques', exact: true }).click();
  await expect(page.getByText('No comments yet.')).toBeVisible();
  await page.evaluate(() => { window.__commentTest = true; });
  await page.getByPlaceholder('Write your comment...').fill(comment.content);
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  await expect(page.getByText(comment.content, { exact: true })).toBeVisible();
  await expect(page.getByPlaceholder('Write your comment...')).toHaveValue('');
  expect(await page.evaluate(() => window.__commentTest)).toBe(true);
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByRole('link', { name: 'Login', exact: true })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('token'))).toBeNull();
});

test('mock signup updates authentication', async ({ page }) => {
  await page.route('**/api/signup', async route => {
    expect(route.request().postDataJSON()).toEqual({ username: 'Writer', email: 'writer@example.test', password: 'TestPassword123' });
    await route.fulfill({ status: 201, json: { token } });
  });
  await page.goto('/signup');
  await page.getByLabel('Username').fill('Writer');
  await page.getByLabel('Email').fill('writer@example.test');
  await page.getByLabel('Password').fill('TestPassword123');
  await page.getByRole('main').getByRole('button', { name: 'Sign Up', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
});

test('unsafe database endpoint is removed', async ({ request }) => {
  expect((await request.get('/api/test')).status()).toBe(404);
});

test('unauthenticated comment API rejects submission', async ({ request }) => {
  expect((await request.post('/api/comments', { data: { content: 'Unauthorized' } })).status()).toBe(401);
});
