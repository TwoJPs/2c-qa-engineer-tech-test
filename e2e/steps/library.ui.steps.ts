import { createBdd } from 'playwright-bdd';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

import { expect, test } from '../ui/support/test-fixtures';

const { Given, When, Then, Before } = createBdd(test);

Before({ tags: '@library' }, async () => {
  await allure.epic('Book Library Application');
  await allure.feature('Library Browsing');
  await allure.story('Browse books and recover from listing failures');
  await allure.subSuite('Library Home Page');
  await allure.severity(Severity.NORMAL);
  await allure.description('Validates seeded book browsing, retry behavior after API failures, and mobile viewport coverage for the library landing page.');
  await allure.tags('library', 'browsing', 'resilience', 'responsive');
});

Given('I open the library home page', async ({ homePage }) => {
  await homePage.goto();
});

Given('the books API fails once', async ({ page }) => {
  let failedOnce = false;

  await page.route('**/api/books', async (route) => {
    if (route.request().method() === 'GET' && !failedOnce) {
      failedOnce = true;
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Temporary failure' }),
      });
      return;
    }

    await route.continue();
  });
});

Given('I use a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
});

When('I open the book {string}', async ({ homePage }, title: string) => {
  await homePage.openBook(title);
});

When('I retry loading books', async ({ homePage }) => {
  await homePage.retryButton.click();
});

Then('I should see the library heading', async ({ homePage }) => {
  await homePage.expectLoaded();
});

Then('I should see the add new book action', async ({ homePage }) => {
  await expect(homePage.addNewBookLink).toBeVisible();
});

Then('I should see the book {string}', async ({ homePage }, title: string) => {
  await homePage.expectBookVisible(title);
});

Then('I should see a home page error {string}', async ({ homePage }, message: string) => {
  await expect(homePage.errorAlert(message)).toContainText(message);
});

Then('I should be on the seeded book details page for {string}', async ({ page, bookDetailPage }, title: string) => {
  await expect(page).toHaveURL(/\/book\/1$/);
  await bookDetailPage.expectBookVisible(title);
});

Then('I should see {string} on the book details page', async ({ bookDetailPage }, text: string) => {
  await bookDetailPage.expectTextVisible(text);
});
