import { expect, test } from '../fixtures';
import type { NewBookData } from '../pages';
import { createMockBooks, interceptBooksApi, interceptPostBookThenRejectDuplicate, interceptGetBooks } from '../api-intercepts';
import validationDataJson from '../test-data/add-book-validation.json';
import newBookJson from '../test-data/new-book.json';
import { API_ERROR_MESSAGES, ERROR_MESSAGE_PATTERNS, MOCK_LIBRARY, VALIDATION_MESSAGES } from '../constants';

const validationData = validationDataJson as Record<string, NewBookData>;
const newBook: NewBookData = newBookJson as NewBookData;

test.describe('API Error Scenarios', { tag: '@intercept' }, () => {
    test('Home page shows empty state when API returns no books', async ({ page, pages }) => {
        await test.step('Mock empty books API response', async () => {
            await interceptGetBooks(page, []);
        });

        await test.step('Open home page and verify empty state is displayed', async () => {
            await pages.home.goto();
            await pages.home.expectHomePageLoaded();
            await pages.home.expectEmptyLibraryMessage();
        });
    });

    test('Home page can render and navigate through 100 mocked books', async ({ page, pages }) => {
        const mockBooks = createMockBooks(MOCK_LIBRARY.largeBookCount);
        const lastMockBook = mockBooks[mockBooks.length - 1];

        await test.step('Mock the books API with 100 generated books', async () => {
            await interceptBooksApi(page, mockBooks);
        });

        await test.step('Open the home page and verify all mocked books are rendered', async () => {
            await pages.home.goto();
            await pages.home.expectHomePageLoaded();
            await expect(pages.home.bookCards).toHaveCount(MOCK_LIBRARY.largeBookCount);
            await pages.home.expectBookVisible(lastMockBook.title);
        });

        await test.step('Open the last generated book and verify its detail page', async () => {
            await pages.home.openBook(lastMockBook.title);
            await pages.bookDetail.expectPageLoaded();
            await pages.bookDetail.expectBookTitle(lastMockBook.title);
            await pages.bookDetail.expectAuthor(lastMockBook.author);
            await pages.bookDetail.expectGenre(lastMockBook.genre);
        });
    });

    test('Shows error when creating a book with duplicate ISBN', async ({ pages, page }) => {
        await test.step('Prepare duplicate ISBN scenario and open Add Book page', async () => {
            await interceptPostBookThenRejectDuplicate(page, {
                id: 999,
                title: newBook.title,
                author: newBook.author,
                genre: newBook.genre,
                publishedYear: Number(newBook.publishedYear),
                description: newBook.description,
                isbn: validationData.duplicateIsbn.isbn,
                pages: Number(newBook.pages),
                rating: Number(newBook.rating),
            });

            await pages.home.goto();
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();
        });

        await test.step('Create the first book successfully with the duplicate ISBN', async () => {
            await pages.addBook.fillForm({ ...newBook, isbn: validationData.duplicateIsbn.isbn });
            await pages.addBook.submit();
            await pages.bookDetail.expectPageLoaded();
        });

        await test.step('Attempt to create a second book with the same ISBN and verify duplicate error', async () => {
            await pages.home.goto();
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();

            await pages.addBook.fillForm(validationData.duplicateIsbn);
            await pages.addBook.submit();
            await pages.addBook.expectErrorMessage(VALIDATION_MESSAGES.duplicateIsbn);
        });
    });

    test('Handles 404 error when loading books on home page', async ({ pages, page }) => {
        await test.step('Mock 404 response for books API', async () => {
            await page.route('**/api/books', async route => {
                if (route.request().method() === 'GET') {
                    await route.fulfill({
                        status: 404,
                        contentType: 'application/json',
                        body: JSON.stringify({ error: API_ERROR_MESSAGES.booksNotFound })
                    });
                }
            });
        });

        await test.step('Open home page and verify error state is shown', async () => {
            await pages.home.goto();
            await pages.home.expectErrorMessage(ERROR_MESSAGE_PATTERNS.booksLoadFailure);
        });
    });

    test('Handles 500 error when loading books on home page', async ({ pages, page }) => {
        await test.step('Mock 500 response for books API', async () => {
            await page.route('**/api/books', async route => {
                if (route.request().method() === 'GET') {
                    await route.fulfill({
                        status: 500,
                        contentType: 'application/json',
                        body: JSON.stringify({ error: API_ERROR_MESSAGES.internalServerError })
                    });
                }
            });
        });

        await test.step('Open home page and verify internal server error state', async () => {
            await pages.home.goto();
            await pages.home.expectErrorMessage(ERROR_MESSAGE_PATTERNS.serverFailure);
        });
    });

    test('Handles 500 error when creating a book', async ({ pages, page }) => {
        await test.step('Open Add Book page', async () => {
            await pages.home.goto();
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();
        });

        await test.step('Mock server error for POST /api/books', async () => {
            await page.route('**/api/books', async route => {
                if (route.request().method() === 'POST') {
                    await route.fulfill({
                        status: 500,
                        contentType: 'application/json',
                        body: JSON.stringify({ error: API_ERROR_MESSAGES.internalServerError })
                    });
                }
            });
        });

        await test.step('Submit new book and verify error message', async () => {
            await pages.addBook.fillForm(newBook);
            await pages.addBook.submit();
            await pages.addBook.expectErrorMessage(ERROR_MESSAGE_PATTERNS.createBookFailure);
        });
    });

    test('Handles network failure when creating a book', async ({ pages, page }) => {
        await test.step('Open Add Book page', async () => {
            await pages.home.goto();
            await pages.home.clickAddBook();
            await pages.addBook.expectPageLoaded();
        });

        await test.step('Mock network failure for POST /api/books', async () => {
            await page.route('**/api/books', async route => {
                if (route.request().method() === 'POST') {
                    await route.abort();
                }
            });
        });

        await test.step('Submit new book and verify network failure message', async () => {
            await pages.addBook.fillForm(newBook);
            await pages.addBook.submit();
            await pages.addBook.expectErrorMessage(ERROR_MESSAGE_PATTERNS.networkFailure);
        });
    });
});
