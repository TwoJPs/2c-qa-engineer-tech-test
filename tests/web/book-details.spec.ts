import { test } from '../../support/fixtures/my-fixtures';
import { expect } from "@playwright/test";
import { StringUtil } from '../../support/utils/string-util';
import { Book, booksData } from '../../src/lib/books-data';

let stringUtil: StringUtil;
let book: Book;

test.beforeEach('Before Each Sceanrio', async () => {
    stringUtil = new StringUtil();
    book = booksData[await stringUtil.getRandomValue(booksData.length)];
});

test.describe('Book Details Page Tests', () => {

    test('UI-TC-003: Verify navigation to book detail page and validate book details', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page, homePage, bookDetailsPage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('load');
        await homePage.getBookListCard(book.title).click();
        await page.waitForURL(`**/book/${book.id}`);
        expect(page).toHaveURL(`/book/${book.id}`);
        await page.waitForLoadState('networkidle');
        await bookDetailsPage.backToLibraryButton.waitFor({ state: 'visible' });
        expect(await bookDetailsPage.bookName(book.title)).toBeVisible();
        expect(await bookDetailsPage.bookGenre(book.genre)).toBeVisible();
        expect(await bookDetailsPage.bookPages(`${book.pages} pages`)).toBeVisible();
        expect(await bookDetailsPage.bookDescription(book.description)).toBeVisible();
        expect(await bookDetailsPage.bookISBN(book.isbn)).toBeVisible();
        expect(await bookDetailsPage.bookPublishedYear(book.publishedYear.toString())).toBeVisible();
    });

    test('UI-TC-004: Verify whether user is able to see error message on loading the book details page with invalid book Id.', { tag: ['@regression', '@ui'] }, async ({ page, homePage, bookDetailsPage }) => {
        await page.goto('/book/12345678');
        await page.waitForLoadState('load');
        await expect(bookDetailsPage.errorMessage).toBeVisible();
        await expect(bookDetailsPage.backToLibraryButton).toBeVisible();
        await bookDetailsPage.backToLibraryButton.click();
        await page.waitForLoadState('load');
        await expect(homePage.bookLibraryHeader).toBeVisible();
    });
});