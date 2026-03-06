import { test, expect } from '../../fixtures/baseTest';

test.describe('@regression UI: Empty State', () => {
  test('@regression shows "No books found" when API returns empty list', async ({ page }) => {
    await page.route('**/api/books', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Book Library' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'No books found' })).toBeVisible();
    await expect(page.getByText(/Start by adding your first book!/i)).toBeVisible();
  });
});
