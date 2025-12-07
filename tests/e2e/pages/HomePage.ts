import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  constructor(page: Page) { super(page); }

  booksList = this.page.locator('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3.gap-6');
  addBookBtn = this.page.getByRole('link', { name: 'Add New Book' });

  async goto() {
    await this.page.goto("/");
    await this.waitForLoader();
  }

  async clickAddBook() {
    await this.addBookBtn.click();
  }

  async clickBook(title: string) {
    await this.page.getByRole("link", { name: title }).click();
  }

  async expectBookListVisible() {
    await expect(this.booksList).toBeVisible();
  }

  async expectBookVisibleInList(title: string) {
    await this.goto();
    await expect(
    this.booksList.getByRole("heading", { name: title }).last()
    ).toBeVisible();
  }
}
