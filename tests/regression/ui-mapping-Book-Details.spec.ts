import { expect, test } from '../fixtures';
import { captureBooksApi, captureBookDetailApi } from '../api-capture';
import { verifyBookDetailMatchesApi } from '../ui-api-mapping';
import { BOOK_TITLES } from '../constants';

test.describe('Book Detail Behavior and API Mapping', { tag: '@regression' }, () => {
  test('Opening a book shows UI details matching API response', async ({ page, pages }) => {
    const apiBooks = await test.step('Open the home page and capture the books API response', async () => {
      const books = await captureBooksApi(page, async () => pages.home.goto());
      await pages.home.expectHomePageLoaded();
      return books;
    });

    const apiBook = apiBooks.find(book => book.title === BOOK_TITLES.nineteenEightyFour) ?? apiBooks[0];

    const apiDetail = await test.step('Open the selected book and capture the detail API response', async () => {
      return captureBookDetailApi(page, async () => pages.home.openBook(apiBook.title));
    });

    await test.step('Verify the book detail UI matches the API response', async () => {
      await verifyBookDetailMatchesApi(pages.bookDetail, apiDetail);
    });

    await test.step('Verify the URL book id matches the API book id', async () => {
      const currentUrl = page.url();
      const urlBookId = currentUrl.split('/').pop();
      expect(urlBookId).toBe(apiDetail.id.toString());
    });
  });

  test('Book detail page displays all required fields from API', async ({ page, pages }) => {
    const apiBooks = await test.step('Open the home page and capture the books API response', async () => {
      const books = await captureBooksApi(page, async () => pages.home.goto());
      await pages.home.expectHomePageLoaded();
      return books;
    });

    const apiBook = apiBooks[0];
    const apiDetail = await test.step('Open the selected book and capture the detail API response', async () => {
      return captureBookDetailApi(page, async () => pages.home.openBook(apiBook.title));
    });

    await test.step('Verify all required book detail fields are displayed', async () => {
      await pages.bookDetail.expectPageLoaded();
      await pages.bookDetail.expectBookTitle(apiDetail.title);
      await pages.bookDetail.expectAuthor(apiDetail.author);
      await pages.bookDetail.expectGenre(apiDetail.genre);
      await pages.bookDetail.expectPublishedYear(apiDetail.publishedYear.toString());
      await pages.bookDetail.expectPages(`${apiDetail.pages} pages`);
      await pages.bookDetail.expectIsbn(apiDetail.isbn);
      await pages.bookDetail.expectHeaderRating(apiDetail.rating);
      await pages.bookDetail.expectStarRating(apiDetail.rating);
    });
  });

  test('Can navigate to add book page from book details', async ({ pages }) => {
    await test.step('Open the home page', async () => {
      await pages.home.goto();
      await pages.home.expectHomePageLoaded();
    });

    await test.step('Open a book detail page', async () => {
      await pages.home.openBook(BOOK_TITLES.nineteenEightyFour);
      await pages.bookDetail.expectPageLoaded();
    });

    await test.step('Navigate from book details to the Add Book page', async () => {
      await pages.bookDetail.clickAddAnotherBook();
      await pages.addBook.expectPageLoaded();
    });
  });
});
