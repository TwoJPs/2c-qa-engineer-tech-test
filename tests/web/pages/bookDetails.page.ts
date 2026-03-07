import type { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class BookDetailsPage extends BasePage {
  readonly title: Locator;
  readonly author: Locator;
  readonly genre: Locator;
  readonly description: Locator;
  readonly backToLibraryLink: Locator;
  readonly addAnotherBookLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('h1, h2').first();
    this.author = page.getByText('by').locator('..');
    this.genre = page.getByText('Genre', { exact: false }).first().locator('//following-sibling::p');
    this.description = page.getByText('Description', { exact: false }).first().locator('//following-sibling::p');
    this.backToLibraryLink = page.getByRole('link', { name: 'Back to Library', exact: true });
    this.addAnotherBookLink = page.getByRole('link', { name: 'Add Another Book', exact: true });
  }

  async goto(id: number) {
    await this.page.goto(`/book/${id}`);
    await this.title.waitFor({ state: 'visible' });
  }

  async getTitle() {
    return await this.title.textContent();
  }

  async getAuthor() {
    const authorParagraph = this.page.getByText(/^by\s+/i);
    return await authorParagraph.textContent();
  }

  async goBackToLibrary() {
    await this.backToLibraryLink.click();
  }

  async addAnotherBook() {
    await this.addAnotherBookLink.click();
  }
}

