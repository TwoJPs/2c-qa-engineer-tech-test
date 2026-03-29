import { expect, type Page } from '@playwright/test';

export class BookDetailPage {
  constructor(private readonly page: Page) {}

  heading(title: string) {
    return this.page.getByRole('heading', { name: title });
  }

  backToLibraryLink = this.page.getByRole('link', { name: 'Back to Library' });

  async goto(id: string | number) {
    await this.page.goto(`/book/${id}`);
  }

  async expectUrlForBookId() {
    await expect(this.page).toHaveURL(/\/book\/\d+$/, { timeout: 7000 });
  }

  async expectBookVisible(title: string) {
    await expect(this.heading(title)).toBeVisible();
  }

  async expectTextVisible(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async expectNotFound() {
    await expect(this.page.getByRole('alert').filter({ hasText: 'Book not found' })).toContainText('Book not found');
    await expect(this.backToLibraryLink).toBeVisible();
  }
}
