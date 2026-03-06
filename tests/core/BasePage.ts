import { expect, type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;
  protected abstract readonly marker: Locator;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(this.path);
    await this.waitForReady();
  }

  async waitForReady() {
    await expect(this.marker).toBeVisible();
  }

  async isAt(urlRegex?: RegExp) {
    if (urlRegex) await expect(this.page).toHaveURL(urlRegex);
    await expect(this.marker).toBeVisible();
  }
}
