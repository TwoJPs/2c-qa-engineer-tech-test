import { test } from '../fixtures';
import type { NewBookData } from '../pages';
import newBookJson from '../test-data/new-book.json';
import { createUniqueBookData } from '../test-data/book-data-factory';
import { BOOK_AUTHORS, BOOK_TITLES } from '../constants';

const baseNewBook: NewBookData = newBookJson as NewBookData;

test.describe('Book Library - Core Functionality', { tag: '@smoke' }, () => {
    test('Home page loads and shows library cards', async ({ pages }) => {
        await pages.home.goto();
        await pages.home.expectHomePageLoaded();
        await pages.home.expectBookVisible(BOOK_TITLES.greatGatsby);
    });

    test('Can navigate to add book page and submit a new book', async ({ pages, page }) => {
        const newBook = createUniqueBookData(baseNewBook, 'submit flow');

        await pages.home.goto();
        await pages.home.clickAddBook();

        await pages.addBook.expectPageLoaded();
        await pages.addBook.fillForm(newBook);
        await pages.addBook.submit();

        await pages.addBook.expectSuccessMessage();
        await page.waitForURL(/\/book\/\d+/);

        await pages.bookDetail.expectPageLoaded();
        await pages.bookDetail.expectBookTitle(newBook.title);
        await pages.bookDetail.expectAuthor(newBook.author);
        await pages.bookDetail.expectGenre(newBook.genre);
    });

    test('Core pages expose accessible headings labels and controls', async ({ pages }) => {
        await test.step('Verify accessible home page controls', async () => {
            await pages.home.goto();
            await pages.home.expectHomePageLoaded();
            await pages.home.expectAccessibleLandmarksAndControls();
        });

        await test.step('Verify accessible Add Book form controls', async () => {
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();
            await pages.addBook.expectAccessibleFormControls();
        });

        await test.step('Verify accessible book detail navigation controls', async () => {
            await pages.home.goto();
            await pages.home.openBook(BOOK_TITLES.nineteenEightyFour);
            await pages.bookDetail.expectPageLoaded();
            await pages.bookDetail.expectAccessibleNavigationControls();
        });
    });

    test('Created book is visible on the home page', async ({ pages, page }) => {
        const newBook = createUniqueBookData(baseNewBook, 'home visibility');

        await pages.addBook.goto();
        await pages.addBook.expectPageLoaded();
        await pages.addBook.fillForm(newBook);
        await pages.addBook.submit();

        await pages.addBook.expectSuccessMessage();
        await page.waitForURL(/\/book\/\d+/);
        await pages.bookDetail.expectPageLoaded();

        await pages.home.goto();
        await pages.home.expectHomePageLoaded();
        await pages.home.expectBookVisible(newBook.title);
    });

    test('Created book can be reopened from the home page and shows correct details', async ({ pages, page }) => {
        const newBook = createUniqueBookData(baseNewBook, 'reopen details');

        await pages.addBook.goto();
        await pages.addBook.expectPageLoaded();
        await pages.addBook.fillForm(newBook);
        await pages.addBook.submit();

        await pages.addBook.expectSuccessMessage();
        await page.waitForURL(/\/book\/\d+/);
        await pages.bookDetail.expectPageLoaded();

        await pages.home.goto();
        await pages.home.expectHomePageLoaded();
        await pages.home.openBook(newBook.title);

        await pages.bookDetail.expectPageLoaded();
        await pages.bookDetail.expectBookTitle(newBook.title);
        await pages.bookDetail.expectAuthor(newBook.author);
        await pages.bookDetail.expectGenre(newBook.genre);
    });

    test('Can open a book detail page from the home library', async ({ pages }) => {
        await pages.home.goto();
        await pages.home.openBook(BOOK_TITLES.nineteenEightyFour);

        await pages.bookDetail.expectPageLoaded();
        await pages.bookDetail.expectBookTitle(BOOK_TITLES.nineteenEightyFour);
        await pages.bookDetail.expectAuthor(BOOK_AUTHORS.nineteenEightyFour);
    });
});
