import { test, expect } from '../../fixtures/baseTest';
import { PageFactory } from '../../core/PageFactory';

test.describe('@smoke @regression UI: Book Details', () => {
  test('@regression shows "Book not found" when API returns 404', async ({ page }) => {
    const pages = new PageFactory(page);
    const details = pages.details();

    await page.route('**/api/books/**', async (route) => {
      await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Book not found' }),
      });
    });

    await page.goto('/book/999999');
    await details.waitForLoadedOrError();
    await details.expectError(/book not found/i);
  });

  test('@sanity shows loading state while request is pending', async ({ page }) => {
    const pages = new PageFactory(page);
    const details = pages.details();

    await page.route('**/api/books/**', async (route) => {
      await new Promise((r) => setTimeout(r, 1200));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 1,
          title: 'Delayed Book',
          author: 'Slow Author',
          genre: 'Fiction',
          publishedYear: 2024,
          description: 'Delayed response',
          isbn: 'ISBN-123',
          pages: 100,
          rating: 4.5,
        }),
      });
    });

    await page.goto('/book/1');
    await expect(page.getByText('Loading book details...')).toBeVisible();

    await details.waitForLoadedOrError();
    await details.expectBookBasics('Delayed Book', 'Slow Author');
  });
});
