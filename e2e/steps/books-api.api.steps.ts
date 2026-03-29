import { createBdd, type DataTable } from 'playwright-bdd';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

import {
  validNewBookPayload,
  whitespaceOnlyRequiredFieldsPayload,
} from '../api/test-data/books-api';
import { expect, test } from '../api/support/test-fixtures';

const { Given, When, Then, Before } = createBdd(test);

Before({ tags: '@books-api' }, async () => {
  await allure.epic('Book Library Application');
  await allure.feature('Books API');
  await allure.story('Validate collection retrieval, single-book lookup, and book creation rules');
  await allure.subSuite('Books API');
  await allure.severity(Severity.CRITICAL);
  await allure.description('Validates the documented books API endpoints in BDD form using Playwright request-level automation.');
  await allure.tags('api', 'books-api', 'contract', 'validation');
});

When('I request the books collection', async ({ apiScenario, booksApiClient }) => {
  Object.assign(apiScenario, await booksApiClient.getBooks());
});

When('I request the book with id {string}', async ({ apiScenario, booksApiClient }, id: string) => {
  Object.assign(apiScenario, await booksApiClient.getBookById(id));
});

Given('I have a valid new book payload', async ({ apiScenario }) => {
  apiScenario.requestPayload = validNewBookPayload;
});

Given('I have a whitespace-only required fields payload', async ({ apiScenario }) => {
  apiScenario.requestPayload = whitespaceOnlyRequiredFieldsPayload;
});

When('I submit the book payload to the books API', async ({ apiScenario, booksApiClient }) => {
  Object.assign(apiScenario, await booksApiClient.createBook(apiScenario.requestPayload ?? {}));
});

Then('the API response status should be {int}', async ({ apiScenario }, statusCode: number) => {
  expect(apiScenario.response, 'Expected an API response to be captured in the scenario state').toBeDefined();
  expect(apiScenario.response?.status()).toBe(statusCode);
});

Then('the books response should include the seeded title {string}', async ({ apiScenario }, title: string) => {
  expect(apiScenario.body).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        title,
      }),
    ]),
  );
});

Then('the book response should contain:', async ({ apiScenario }, table: DataTable) => {
  const expectedBook = table.rowsHash();

  expect(apiScenario.body).toMatchObject({
    id: Number(expectedBook.id),
    title: expectedBook.title,
    author: expectedBook.author,
  });
});

Then('the created book should match the submitted payload', async ({ apiScenario }) => {
  expect(apiScenario.body).toMatchObject(apiScenario.requestPayload ?? {});
  expect(apiScenario.body).toMatchObject({
    id: expect.any(Number),
  });
});

Then('the API error message should be {string}', async ({ apiScenario }, errorMessage: string) => {
  expect(apiScenario.body).toEqual({ error: errorMessage });
});
