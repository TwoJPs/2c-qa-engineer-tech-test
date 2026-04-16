import { expect } from '@playwright/test';
import type { ApiBook } from './types';
import type { HomePage, BookDetailPage } from './pages';

export async function verifyHomeListMatchesApi(
  homePage: HomePage,
  apiBooks: ApiBook[]
): Promise<void> {
  expect(apiBooks.length).toBeGreaterThan(0);

  for (const book of apiBooks) {
    const bookCard = homePage.bookCardById(book.title, book.id);
    await expect(bookCard).toBeVisible();
    
    const badge = homePage.bookRatingBadgeById(book.title, book.id);
    await expect(badge).toBeVisible();
    await expect(badge).toHaveClass(/text-yellow-500/);
    await expect(badge.locator('span').first()).toHaveText(book.rating.toString());
    await expect(badge.locator('span').nth(1)).toHaveText('⭐');
  }
}

export async function verifyBookDetailMatchesApi(
  bookDetailPage: BookDetailPage,
  book: ApiBook
): Promise<void> {
  await bookDetailPage.expectPageLoaded();
  await bookDetailPage.expectBookTitle(book.title);
  await bookDetailPage.expectAuthor(book.author);
  await bookDetailPage.expectGenre(book.genre);
  await bookDetailPage.expectPublishedYear(book.publishedYear.toString());
  await bookDetailPage.expectPages(`${book.pages} pages`);
  await bookDetailPage.expectIsbn(book.isbn);
  await bookDetailPage.expectHeaderRating(book.rating);
  await bookDetailPage.expectStarRating(book.rating);
}
