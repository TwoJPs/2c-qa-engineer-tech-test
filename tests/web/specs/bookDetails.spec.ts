import { expect, test } from '@playwright/test';
import { createPageInstances } from '../fixtures/pages';
import { HomePage } from '../pages/home.page';
import { BookDetailsPage } from '../pages/bookDetails.page';
import { initialBooks } from '../../test-data/books';

let home: HomePage;
let bookDetails: BookDetailsPage;

test.describe('Book Details page', () => {
  test.beforeEach(async ({ page }) => {
    ({ home, bookDetails } = createPageInstances(page));
    await home.goto();
  });

  test('Verify book details are displayed correctly', async () => {
    const book = initialBooks.find((b) => b.title === 'The Great Gatsby');
    expect(book).toBeDefined();

      expect(await home.hasBookWithTitle(book!.title)).toBeTruthy();
      await home.openBookByTitle(book!.title);

      await bookDetails.page.waitForLoadState('networkidle');

      await expect(async () => { expect(await bookDetails.getTitle()).toBe(book!.title); }).toPass({
          timeout: 10000,
          intervals: [500, 1000, 5000]
      });
      expect(await bookDetails.getAuthor()).toContain(book!.author);
      expect(await bookDetails.genre.textContent()).toContain(book!.genre);
      expect(await bookDetails.description.textContent()).toContain(book!.description);
  });

  test('Add Another Book navigates to add-book page', async ({ page }) => {
    const book = initialBooks.find((b) => b.title === 'The Great Gatsby');
    expect(book).toBeDefined();

    await home.openBookByTitle(book!.title);
    await bookDetails.addAnotherBook();

    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL('/add-book', { timeout: 5000 });
    await expect(page.locator('h1, h2')).toContainText('Add New Book');
  });
});
