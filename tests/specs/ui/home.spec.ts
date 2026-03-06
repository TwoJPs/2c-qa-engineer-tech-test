import { test, expect } from '../../fixtures/baseTest';
import { PageFactory } from '../../core/PageFactory';

test.describe('@smoke @regression UI: Home', () => {
  test('@smoke loads home and shows header + CTA', async ({ page }) => {
    const pages = new PageFactory(page);
    const home = pages.home();

    await home.goto();
    await home.expectLoaded();
    await expect(home.subtitle).toBeVisible();
  });

  test('@sanity navigates to Add Book via CTA', async ({ page }) => {
    const pages = new PageFactory(page);
    const home = pages.home();

    await home.goto();
    await home.expectLoaded();
    await home.goToAddBook();

    await expect(page.getByRole('heading', { name: 'Add New Book' })).toBeVisible();
  });

  test('@regression shows error UI when /api/books fails then Try Again recovers', async ({ page }) => {
    const pages = new PageFactory(page);
    const home = pages.home();

    await page.route('**/api/books', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Failed to fetch books' }),
      });
    });

    await home.goto();
    await home.expectErrorState(/failed to fetch books|an error occurred/i);

    await page.unroute('**/api/books');
    await home.tryAgain();
    await home.expectLoaded();

    const cardCount = await home.bookCards.count();
    if (cardCount === 0) await home.expectEmptyState();
    else await expect(home.bookCards.first()).toBeVisible();
  });
});
