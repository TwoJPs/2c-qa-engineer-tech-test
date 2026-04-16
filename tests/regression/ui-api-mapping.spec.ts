import { test } from '../fixtures';
import { captureBooksApi } from '../api-capture';
import { verifyHomeListMatchesApi } from '../ui-api-mapping';

test.describe('Home UI/API Mapping', { tag: '@regression' }, () => {
    test('Home page UI matches /api/books response', async ({ page, pages }) => {
        const apiBooks = await test.step('Open the home page and capture the books API response', async () => {
            const books = await captureBooksApi(page, async () => pages.home.goto());
            await pages.home.expectHomePageLoaded();
            return books;
        });

        await test.step('Verify the home page cards match the API response', async () => {
            await verifyHomeListMatchesApi(pages.home, apiBooks);
        });
    });
});
