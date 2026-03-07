import type { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly addNewBookButton: Locator;
  readonly bookCards: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Book Library' });
    this.addNewBookButton = page.getByRole('link', { name: 'Add New Book' });
    this.bookCards = page.locator('a:has(h2)');
  }

  async goto() {
    await this.page.goto('/');
    await this.heading.waitFor({ state: 'visible' });
  }

  async clickAddNewBook() {
    await this.addNewBookButton.click();
  }

  async getBookCount() {
    return await this.bookCards.count();
  }

  async openBookByTitle(title: string) {
    const card = this.page.getByRole('link').filter({ has: this.page.getByRole('heading', { name: title }) });
    await card.click();
  }

  /**
   * Opens a book card by its position in the list.
   *
   * @param index 1-based index (default is 1st book)
   */
  async openBookByIndex(index = 1) {
    await this.bookCards.nth(index - 1).click();
  }

  async hasBookWithTitle(title: string) {
    return await this.page.getByRole('heading', { name: title }).count() > 0;
  }
}
