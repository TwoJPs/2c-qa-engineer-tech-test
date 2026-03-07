import type { Locator, Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('h1, h2');
  }
}
