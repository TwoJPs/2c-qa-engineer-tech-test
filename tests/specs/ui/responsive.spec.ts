import { test, expect } from '../../fixtures/baseTest';

test.describe('@sanity @regression UI: Responsive', () => {
  test('@sanity Home works on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Book Library' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Add New Book' })).toBeVisible();
  });

  test('@regression Add Book form works on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/add-book');

    await expect(page.getByRole('heading', { name: 'Add New Book' })).toBeVisible();
    await expect(page.getByLabel(/title/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /add book/i })).toBeVisible();
  });
});
