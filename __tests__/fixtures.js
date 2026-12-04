import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, useFixture) => {
    await page.route(url => url.pathname === '/api/comments', route => route.request().method() === 'GET'
      ? route.fulfill({ json: [] })
      : route.fulfill({ status: 401, json: { error: 'Unauthorized' } }));
    await useFixture(page);
  }
});
export { expect };
