import { test } from "@playwright/test";
import { HomePage } from "./pages/HomePage";

test.describe("Book Library Test-Suite", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

test("Validate page header is visible", async ({ page }) => {
  const home = new HomePage(page);
  await home.expectHeaderVisible("Book Library");
});

test("Validate text is visible", async ({ page }) => {
  const home = new HomePage(page);

  await home.expectTextVisible("Discover amazing books from various genres");
});

test("Validate Home page loads and shows books", async ({ page }) => {
  const home = new HomePage(page);

  await home.expectBookListVisible();
});

test("Validate Home page loads and shows book", async ({ page }) => {
  const home = new HomePage(page);

  await home.expectBookVisibleInList("The Great Gatsby");
});
});