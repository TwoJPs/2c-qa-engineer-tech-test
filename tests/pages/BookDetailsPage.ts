import { Page } from '@playwright/test';

export class BookDetailsPage {
  constructor(private page: Page) {}

  async getTitle() {
    return this.page.locator('h1');
  }

  async getAuthor() {
    return this.page.locator('text=Author');
  }
}