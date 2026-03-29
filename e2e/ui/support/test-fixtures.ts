import { expect } from '@playwright/test';
import { test as base } from 'playwright-bdd';

import { AddBookPage } from '../pages/add-book.page';
import { BookDetailPage } from '../pages/book-detail.page';
import { HomePage } from '../pages/home.page';

type PageObjectFixtures = {
  homePage: HomePage;
  addBookPage: AddBookPage;
  bookDetailPage: BookDetailPage;
};

export const test = base.extend<PageObjectFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  addBookPage: async ({ page }, use) => {
    await use(new AddBookPage(page));
  },
  bookDetailPage: async ({ page }, use) => {
    await use(new BookDetailPage(page));
  },
});

export { expect };
