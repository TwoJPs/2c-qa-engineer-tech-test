import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path = '/') {
    await this.page.goto(path);
  }

  async clickLinkByText(linkText: string) {
    await this.page.locator(`a:has-text("${linkText}")`).click();
  }

  async expectTextVisible(text: string) {
    await expect(this.page.locator(`text=${text}`)).toBeVisible();
  }

  locatorById(id: string): Locator {
    return this.page.locator(`#${id}`);
  }
}
