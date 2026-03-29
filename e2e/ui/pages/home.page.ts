import { expect, type Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  readonly heading = this.page.getByRole('heading', { name: 'Book Library' });
  readonly addNewBookLink = this.page.getByRole('link', { name: 'Add New Book' });
  readonly retryButton = this.page.getByRole('button', { name: 'Try Again' });

  async goto() {
    await this.page.goto('/');
  }

  bookLink(title: string | RegExp) {
    return this.page.getByRole('link', { name: title });
  }

  errorAlert(message: string) {
    return this.page.getByRole('alert').filter({ hasText: message });
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async expectBookVisible(title: string | RegExp) {
    await expect(this.bookLink(title)).toBeVisible();
  }

  async openBook(title: string | RegExp) {
    await this.bookLink(title).click();
  }

  async retryAfterError(message: string) {
    await expect(this.errorAlert(message)).toContainText(message);
    await this.retryButton.click();
  }
}
