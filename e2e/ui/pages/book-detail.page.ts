import { expect, type Page } from '@playwright/test';

export class BookDetailPage {
  constructor(private readonly page: Page) {}

  readonly loadingStatus = this.page.getByRole('status').filter({ hasText: 'Loading book details...' });
  heading(title: string) {
    return this.page.getByRole('heading', { name: title });
  }

  backToLibraryLink = this.page.getByRole('link', { name: 'Back to Library' });

  async goto(id: string | number) {
    await this.page.goto(`/book/${id}`);
  }

  async expectUrlForBookId() {
    await expect(this.page).toHaveURL('add-book', { timeout: 7000 });
  }

  async expectBookVisible(title: string) {
    await this.waitForContentReady();
    await expect(this.heading(title)).toBeVisible({ timeout: 15000 });
  }

  async expectTextVisible(text: string) {
    await this.waitForContentReady();
    await expect(this.page.getByText(text)).toBeVisible({ timeout: 15000 });
  }

  async expectNotFound() {
    await expect(this.page.getByRole('alert').filter({ hasText: 'Book not found' })).toContainText('Book not found');
    await expect(this.backToLibraryLink).toBeVisible();
  }

  private async waitForContentReady() {
    await expect(this.loadingStatus).not.toBeVisible({ timeout: 15000 });
  }
}
