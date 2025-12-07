import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class BookDetailsPage extends BasePage {
  constructor(page: Page) { super(page); }

  titleHeader = this.page.locator("h1");

  async expectTitle(title: string) {
    await expect(this.titleHeader).toHaveText(title);
  }
}
