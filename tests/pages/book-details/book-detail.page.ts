import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../base.page';
import { bookDetailSelectors } from './selectors';
import { APP_TEXT } from '../../constants';

export class BookDetailPage extends BasePage {
  readonly titleHeading: Locator;
  readonly authorLine: Locator;
  readonly genreValue: Locator;
  readonly publishedYearValue: Locator;
  readonly pagesValue: Locator;
  readonly isbnValue: Locator;
  readonly headerRating: Locator;
  readonly ratingStars: Locator;
  readonly ratingText: Locator;
  readonly addAnotherBookButton: Locator;

  constructor(page: Page) {
    super(page);
    this.titleHeading = page.locator(bookDetailSelectors.titleHeading());
    this.authorLine = page.locator(bookDetailSelectors.authorLine());
    this.genreValue = page.locator(bookDetailSelectors.genreValue());
    this.publishedYearValue = page.locator(bookDetailSelectors.publishedYearValue());
    this.pagesValue = page.locator(bookDetailSelectors.pagesValue());
    this.isbnValue = page.locator(bookDetailSelectors.isbnValue());
    this.headerRating = page.locator(bookDetailSelectors.headerRating());
    this.ratingStars = page.locator(bookDetailSelectors.ratingStars());
    this.ratingText = page.locator(bookDetailSelectors.ratingText());
    this.addAnotherBookButton = page.locator(bookDetailSelectors.addAnotherBookButton());
  }

  async expectPageLoaded() {
    await expect(this.titleHeading).toBeVisible();
  }

  async expectAccessibleNavigationControls() {
    await expect(this.page.getByRole('link', { name: APP_TEXT.backToLibraryLink, exact: true })).toBeVisible();
    await expect(this.page.getByRole('link', { name: APP_TEXT.addAnotherBookButton })).toBeVisible();
  }

  async expectBookTitle(title: string) {
    await expect(this.titleHeading).toHaveText(title);
  }

  async expectAuthor(author: string) {
    await expect(this.authorLine).toContainText(author);
  }

  async expectGenre(genre: string) {
    await expect(this.genreValue).toHaveText(genre);
  }

  async expectPublishedYear(year: string) {
    await expect(this.publishedYearValue).toHaveText(year);
  }

  async expectPages(pages: string) {
    await expect(this.pagesValue).toHaveText(pages);
  }

  async expectIsbn(isbn: string) {
    await expect(this.isbnValue).toHaveText(isbn);
  }

  async expectHeaderRating(rating: number) {
    await expect(this.headerRating).toHaveText(rating.toString());
  }

  async expectStarRating(rating: number) {
    // Verify the star display: filled stars are yellow, unfilled are gray
    const filledStars = Math.floor(rating);
    const totalStars = 5;

    // Get all star elements
    const stars = this.ratingStars;
    await expect(stars).toHaveCount(totalStars);

    // Check each star's color
    for (let i = 0; i < totalStars; i++) {
      const star = stars.nth(i);
      if (i < filledStars) {
        // Filled stars should be yellow
        await expect(star).toHaveClass(/text-yellow-400/);
      } else {
        // Unfilled stars should be gray
        await expect(star).toHaveClass(/text-gray-300/);
      }
    }

    // Verify the rating text
    await expect(this.ratingText).toHaveText(`(${rating}/5)`);
  }

  async clickAddAnotherBook() {
    await this.addAnotherBookButton.click();
  }
}
