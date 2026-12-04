import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(url => url.pathname === '/api/comments', route => route.request().method() === 'GET'
      ? route.fulfill({ json: [] })
      : route.fulfill({ status: 401, json: { error: 'Unauthorized' } }));
    await use(page);
  }
});
export { expect };
