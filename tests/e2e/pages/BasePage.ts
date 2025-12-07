import { Locator, Page, expect } from "@playwright/test";

export class BasePage {
  constructor(public page: Page) { }

  async waitForLoader() {
    await this.page.waitForLoadState("networkidle");
  }

  async expectTextVisible(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async expectHeaderVisible(text: string) {
    await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
  }

  async expectValidationMessage(fieldLocator: Locator, expectedMsg: string) {
    await expect(fieldLocator).toBeVisible();

    const message = await fieldLocator.evaluate(
      el => (el as HTMLInputElement).validationMessage);

    expect(message).toBe(expectedMsg);
  }

}
