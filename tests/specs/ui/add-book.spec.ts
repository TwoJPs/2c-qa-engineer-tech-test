import { test, expect } from '../../fixtures/baseTest';
import { PageFactory } from '../../core/PageFactory';
import { BookBuilder } from '../../core/BookBuilder';

test.describe('@sanity @regression UI: Add Book', () => {
  test.describe.configure({ mode: 'serial' });

  test('@sanity blocks submit for required fields + pages min constraint', async ({ page }) => {
    const pages = new PageFactory(page);
    const add = pages.addBook();

    await add.goto();
    await add.submitForm();

    await add.expectRequiredValidationTriggered();
    await add.expectPagesRangeUnderflow();
    await expect(page).toHaveURL(/\/add-book/i);
  });

  test('@smoke adds book successfully and redirects to details', async ({ page }) => {
    const pages = new PageFactory(page);
    const home = pages.home();
    const add = pages.addBook();
    const details = pages.details();

    const book = new BookBuilder().withPages(10).build();

    await home.goto();
    await home.goToAddBook();

    await add.fillBook(book);
    await add.submitForm();
    await add.expectSuccessAndRedirect();

    await details.waitForLoadedOrError();
    await details.expectBookBasics(book.title, book.author);
  });

  test('@regression shows API error banner when POST fails', async ({ page }) => {
    const pages = new PageFactory(page);
    const add = pages.addBook();

    await page.route('**/api/books', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Failed to add book' }),
      });
    });

    const book = new BookBuilder().withPages(5).build();

    await add.goto();
    await add.fillBook(book);
    await add.submitForm();

    await expect(page.getByText(/failed to add book/i)).toBeVisible();
  });
});
