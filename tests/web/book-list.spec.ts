import { test } from '../../support/fixtures/my-fixtures';
import { expect } from "@playwright/test";


test.describe('Book List Home Page Tests', () => {

    test('UI-TC-001: Verify whether user is able to navigate to homepage', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page, homePage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('load');
        await expect(homePage.bookLibraryHeader).toBeVisible();
    });

    test('UI-TC-002: Verify whether user is able to see book list on home page', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page, homePage }) => {
        await homePage.navigateToBookListPage();
        await page.waitForLoadState('networkidle');
        const bookList = await homePage.bookListCards.count();
        expect(bookList).toBeGreaterThan(0);
    });
});