import { test } from '../../support/fixtures/my-fixtures';
import { expect } from "@playwright/test";
import { StringUtil } from '../../support/utils/string-util';

const stringUtil = new StringUtil();

test.describe('Add New Book Tests', () => {

    test('UI-TC-005: Verify user is able to add new book with valid data', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page, homePage, bookDetailsPage, addBookFormPage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('load');
        await expect(homePage.bookLibraryHeader).toBeVisible();
        await homePage.addNewBookBtn.click();
        const title = `Automation Testing ${(await stringUtil.randomString(5, 'alpha'))}`;
        await addBookFormPage.title.fill(title);
        await addBookFormPage.authorName.fill('Charan');
        const genreCount = await addBookFormPage.genreOptions.count();
        await addBookFormPage.genre.selectOption({ index: await stringUtil.getRandomValue(genreCount) });
        await addBookFormPage.isbn.fill(`978-${(await stringUtil.randomString(10, 'numeric'))}`);
        await addBookFormPage.publishedYear.fill((await stringUtil.randomIntBetween(1800, 2025)).toString());
        await addBookFormPage.pages.fill((await stringUtil.randomIntBetween(100, 1000)).toString());
        await addBookFormPage.rating.fill((await stringUtil.randomFloatBetween(1, 5)).toString());
        await addBookFormPage.description.fill('This is a test automation book creation');
        await addBookFormPage.addBook.click();
        await page.waitForLoadState('networkidle');
        await expect(addBookFormPage.successMessage).toBeVisible();
        await expect(await bookDetailsPage.bookName(title)).toBeVisible();
    });

    test('UI-TC-007: Verify user is able to add new book with only required fields', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page, homePage, bookDetailsPage, addBookFormPage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('load');
        await expect(homePage.bookLibraryHeader).toBeVisible();
        await homePage.addNewBookBtn.click();
        const title = `Automation Testing ${(await stringUtil.randomString(5, 'alpha'))}`;
        await addBookFormPage.title.fill(title);
        await addBookFormPage.authorName.fill('Charan');
        await addBookFormPage.pages.fill((await stringUtil.randomIntBetween(100, 1000)).toString());
        await addBookFormPage.addBook.click();
        await page.waitForLoadState('networkidle');
        await expect(addBookFormPage.successMessage).toBeVisible();
        await expect(await bookDetailsPage.bookName(title)).toBeVisible();
    });

    test('UI-TC-013: Verify user is able to enter decimal value into rating field', { tag: ['@regression', '@ui', '@fail'] }, async ({ page, homePage, addBookFormPage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('load');
        await expect(homePage.bookLibraryHeader).toBeVisible();
        await homePage.addNewBookBtn.click();
        await addBookFormPage.rating.fill('4.5');
        await expect(addBookFormPage.rating).toHaveValue('4.5');
    });
});