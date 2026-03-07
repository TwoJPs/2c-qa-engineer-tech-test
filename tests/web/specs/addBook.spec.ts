import { expect, test } from '@playwright/test';
import { createPageInstances } from '../fixtures/pages';
import { newBookDetailsUI } from '../../test-data/books';
import { AddBookPage } from '../pages/addBook.page';
import { not } from 'ajv/dist/compile/codegen';

export let addBook: AddBookPage;

test.describe('Add Book page', () => {
    test.beforeEach(async ({ page }) => {
        ({ addBook } = createPageInstances(page));
        await addBook.goto();

    });

    test('Verify add book form is displayed', async () => {
        await expect(addBook.titleInput).toBeVisible();
        await expect(addBook.authorInput).toBeVisible();
        await expect(addBook.submitButton).toBeVisible();
    });

    test('Verify title and author are required', async () => {
        expect(await addBook.checkIfFieldIsRequired('title')).not.toBeNull();
        expect(await addBook.checkIfFieldIsRequired('author')).not.toBeNull();
    });

    test('Verify new book can be submitted successfully', async () => {
        await addBook.fillForm(newBookDetailsUI);
        await addBook.submit();

        await addBook.page.waitForLoadState();
        expect(addBook.successMessage).toBeVisible();
        await expect(addBook.page).toHaveURL(/\/book\/\d+/, { timeout: 5000 });
        await expect(addBook.page.locator('h1, h2')).toContainText(newBookDetailsUI.title);
    });
});
