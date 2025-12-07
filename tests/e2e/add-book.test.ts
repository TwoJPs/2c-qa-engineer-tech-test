import { test } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { AddBookPage } from "./pages/AddBookPage";
import { randomBookTitle } from "./utils/random";


test.describe("Add Book Test-Suite", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });


test("User can add a new book", async ({ page }) => {
    const home = new HomePage(page);
    const add = new AddBookPage(page);
   const title = randomBookTitle();

    await home.clickAddBook();

    await add.fillForm(title, "Sapna Mishra", "10", "1234567890", "5", "A fascinating new book.");
    await add.addBook();
    await add.expectSuccessMessage("Book added successfully!");

    await home.expectBookVisibleInList(title);
});

test("Shows validation errors when required fields are empty", async ({ page }) => {
    const home = new HomePage(page);
    const add = new AddBookPage(page);

    await home.clickAddBook();

    // Check validation message when all fields are empty
    await add.addBook();
    await add.expectValidationMessage(add.titleInput, "Please fill out this field.");

    //enter text into title and check author validation
    await add.enterTitle("Title");
    await add.addBook();
    await add.expectValidationMessage(add.authorInput, "Please fill out this field.");

    //enter text into author and check pages validation
    await add.enterAuthor("Author");
    await add.addBook();
    await add.expectValidationMessage(add.pagesInput,"Value must be greater than or equal to 1.");

});
});