import { URL } from 'node:url';
import { expect, test } from '@playwright/test';

// Exercise the built application without relying on the live feed order.
test.beforeEach(async ({ page }) => {
  await page.route('https://hacker-news.firebaseio.com/v0/**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/v0/topstories.json') {
      await route.fulfill({ json: Array.from({ length: 31 }, (_, i) => i + 1) });

      return;
    }
    const id = Number(path.match(/item\/(\d+)\.json/)?.[1]);
    const item = { id, title: 'Story ' + id, by: 'reader', time: 1700000000 };
    if (id === 31) {
      item.kids = [40];
    }
    if (id === 40) {
      Object.assign(item, { type: 'comment', text: 'Example reply' });
    }
    await route.fulfill({ json: item });
  });
});

test('paginates, opens a discussion and collapses a comment', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Story 1', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'More' }).click();
  await expect(page).toHaveURL(/\/top\/2$/);
  await expect(page.getByText('Story 31')).toBeVisible();
  await page
    .getByRole('link', { name: /comments$/ })
    .last()
    .click();
  await expect(page).toHaveURL(/\/item\/31$/);
  const reply = page.getByText('Example reply');
  await expect(reply).toBeVisible();
  await page.getByRole('button', { name: 'Toggle replies' }).click();
  await expect(reply).toBeHidden();
});

test('serves a deep link directly', async ({ page }) => {
  await page.goto('/item/31');
  await expect(page.getByText('Example reply')).toBeVisible();
});
