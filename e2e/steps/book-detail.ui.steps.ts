import { createBdd } from 'playwright-bdd';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

import { test } from '../ui/support/test-fixtures';

const { When, Then, Before } = createBdd(test);

Before({ tags: '@book-detail' }, async () => {
  await allure.epic('Book Library Application');
  await allure.feature('Book Detail Error Handling');
  await allure.story('Handle invalid detail routes gracefully');
  await allure.subSuite('Book Details');
  await allure.severity(Severity.NORMAL);
  await allure.description('Validates the user-facing error handling for missing and malformed book detail routes.');
  await allure.tags('book-detail', 'negative', 'routing');
});

When('I open the book details page for id {string}', async ({ bookDetailPage }, bookId: string) => {
  await bookDetailPage.goto(bookId);
});

Then('I should see a book not found message', async ({ bookDetailPage }) => {
  await bookDetailPage.expectNotFound();
});
