import { createBdd } from 'playwright-bdd';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

import { testingPyramidBook } from '../ui/test-data/books';
import { expect, test } from '../ui/support/test-fixtures';

const { Given, When, Then, Before } = createBdd(test);

Before({ tags: '@add-book' }, async () => {
  await allure.epic('Book Library Application');
  await allure.feature('Book Creation');
  await allure.story('Add books with clear validation and success feedback');
  await allure.subSuite('Add Book Form');
  await allure.severity(Severity.CRITICAL);
  await allure.description('Validates successful book creation, native required-field validation, and whitespace-only input handling for the add-book journey.');
  await allure.tags('add-book', 'validation', 'form-submission');
});

Given('I open the add book page', async ({ addBookPage }) => {
  await addBookPage.goto();
});

When('I submit the new testing pyramid book', async ({ addBookPage }) => {
  await addBookPage.fillForm(testingPyramidBook);
  await addBookPage.submit();
});

When('I submit the add book form without entering any values', async ({ addBookPage }) => {
  await addBookPage.submitEmptyForm();
});

When('I fill only whitespace into the required book fields', async ({ addBookPage }) => {
  await addBookPage.fillWhitespaceOnlyRequiredFields();
});

When('I submit the add book form', async ({ addBookPage }) => {
  await addBookPage.submit();
});

Then('I should see a successful book submission message', async ({ addBookPage }) => {
  await expect(addBookPage.successStatus('Book Added Successfully!')).toContainText('Book Added Successfully!');
});

Then('I should be redirected to the created book details page', async ({ bookDetailPage }) => {
  await bookDetailPage.expectUrlForBookId();
});

Then('I should see the created book details', async ({ bookDetailPage }) => {
  await bookDetailPage.expectBookVisible(testingPyramidBook.title);
  await bookDetailPage.expectTextVisible(testingPyramidBook.author);
  await bookDetailPage.expectTextVisible(testingPyramidBook.description);
});

Then('I should remain on the add book page', async ({ page }) => {
  await expect(page).toHaveURL(/\/add-book$/);
});

Then('the title field should be focused for validation', async ({ addBookPage }) => {
  await addBookPage.expectValidationFocusOnTitle();
});

Then('I should see an add book error {string}', async ({ addBookPage }, message: string) => {
  await expect(addBookPage.errorAlert(message)).toContainText(message);
});
