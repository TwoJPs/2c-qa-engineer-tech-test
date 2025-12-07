import { test } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { BookDetailsPage } from "./pages/BookDetailsPage";

test.describe("Book Details Test-Suite", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

test("Book details page shows correct information", async ({ page }) => {
  const home = new HomePage(page);
  const details = new BookDetailsPage(page);

  await home.clickBook("The Hobbit");

  await details.expectTitle("The Hobbit");
});
});