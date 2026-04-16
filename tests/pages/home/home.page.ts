import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../base.page';
import { homeSelectors } from './selectors';
import { APP_TEXT, EMPTY_STATE_TEXT } from '../../constants';

export class HomePage extends BasePage {
  readonly pageHeading: Locator;
  readonly addBookButton: Locator;
  readonly bookCards: Locator;
  readonly emptyLibraryMessage: Locator;
  readonly emptyLibraryDescription: Locator;
  readonly errorMessage: Locator;
  readonly errorDescription: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator(homeSelectors.pageHeading());
    this.addBookButton = page.getByRole('link', { name: APP_TEXT.addBookButtonLabel });
    this.bookCards = page.locator(homeSelectors.bookCards());
    this.emptyLibraryMessage = page.locator(homeSelectors.emptyLibraryMessage());
    this.emptyLibraryDescription = page.locator(homeSelectors.emptyLibraryDescription());
    this.errorMessage = page.locator(homeSelectors.errorMessage());
    this.errorDescription = page.locator(homeSelectors.errorDescription());
  }

  async goto() {
    await this.navigateTo('/');
  }

  async expectHomePageLoaded() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.addBookButton).toBeVisible();
  }

  async expectAccessibleLandmarksAndControls() {
    await expect(this.page.getByRole('heading', { name: APP_TEXT.homePageHeading })).toBeVisible();
    await expect(this.page.getByRole('link', { name: APP_TEXT.addBookButtonLabel })).toBeVisible();
  }

  async clickAddBook() {
    await this.addBookButton.click();
  }

  bookCard(title: string) {
    return this.page.getByRole('link', { name: title });
  }

  bookCardById(title: string, bookId: number) {
    return this.page.locator(`a[href="/book/${bookId}"]`).filter({ hasText: title });
  }

  bookRatingBadge(title: string) {
    return this.bookCard(title).locator('.flex.items-center.text-yellow-500');
  }

  bookRatingBadgeById(title: string, bookId: number) {
    return this.bookCardById(title, bookId).locator('.flex.items-center.text-yellow-500');
  }

  async expectBookRatingWithStar(title: string, expectedRating: string) {
    const badge = this.bookRatingBadge(title);
    await expect(badge).toBeVisible();
    await expect(badge).toHaveClass(/text-yellow-500/);
    await expect(badge.locator('span').first()).toHaveText(expectedRating);
    await expect(badge.locator('span').nth(1)).toHaveText('⭐');
  }

  async openBook(title: string) {
    await this.bookCard(title).click();
  }

  async expectBookVisible(title: string) {
    await expect(this.bookCard(title)).toBeVisible();
  }

  async expectEmptyLibraryMessage() {
    await expect(this.emptyLibraryMessage).toBeVisible();
    await expect(this.emptyLibraryMessage).toHaveText(EMPTY_STATE_TEXT.title);
    await expect(this.emptyLibraryDescription).toBeVisible();
    await expect(this.emptyLibraryDescription).toHaveText(EMPTY_STATE_TEXT.description);
  }

  async expectErrorMessage(expectedPattern: string | RegExp) {
    await expect(this.errorMessage).toBeVisible();
    const message = await this.errorDescription.textContent();
    if (expectedPattern instanceof RegExp) {
      expect(message).toMatch(expectedPattern);
    } else {
      expect(message).toContain(expectedPattern);
    }
  }
}
