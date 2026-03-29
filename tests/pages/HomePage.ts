import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/');
  }

  async clickAddBook() {
    await this.page.click('text=Add Book');
  }

  getBookByTitle(title: string): Locator {
    return this.page.locator(`text=${title}`);
  }

  async clickBook(title: string) {
    await this.page.click(`text=${title}`);
  }
}