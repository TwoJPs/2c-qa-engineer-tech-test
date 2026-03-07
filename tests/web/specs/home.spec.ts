import { expect, test } from '@playwright/test';
import { createPageInstances } from '../fixtures/pages';
import type { HomePage } from '../pages/home.page';
import { initialBooks } from '../../test-data/books';
import { AddBookPage } from '../pages/addBook.page';
import { BookDetailsPage } from '../pages/bookDetails.page';

let home: HomePage;
let addBook: AddBookPage;
let bookDetails: BookDetailsPage;

test.describe('Home page UI', () => {
  test.beforeEach(async ({ page }) => {
    ({ home, addBook, bookDetails } = createPageInstances(page));
    await home.goto();
  });

  test('Verify Home Page component', async () => {
    await expect(home.heading).toBeVisible();
    await expect(home.addNewBookButton).toBeVisible();

    // Ensure at least one book tile is present (based on fixture data).
    const bookCount = await home.getBookCount();
    expect(bookCount).toBeGreaterThan(0);
  });

  test('Verify Add New Book navigation', async ({ page }) => {
    await home.clickAddNewBook();

    await page.waitForLoadState('load');

    await expect(page).toHaveURL('/add-book');
    await expect(addBook.titleInput).toBeVisible();
    expect(await addBook.backLink.isVisible()).toBeTruthy();
  });

  test('Verify book details navigation', async ({ page }) => {
    await home.openBookByIndex(1);

    await page.waitForLoadState('load');
    await expect(page).toHaveURL('/book/1');
    await expect(bookDetails.title).toBeVisible();
    expect(await bookDetails.backToLibraryLink.isVisible()).toBeTruthy();
  });

  test('Open book by title', async ({ page }) => {
    // Use the first book from fixture data for stable expectations.
    const expectedTitle = initialBooks[0].title;

    await home.openBookByTitle(expectedTitle);

    await page.waitForLoadState('load');
    await expect(page).toHaveURL(new RegExp('/book/\\d+'));
    await expect(bookDetails.title).toContainText(expectedTitle);
  });
});
