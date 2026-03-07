import type { Page } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { BookDetailsPage } from '../pages/bookDetails.page';
import { AddBookPage } from '../pages/addBook.page';

/**
 * Factory helper for creating page objects used across web tests.
 */
export function createPageInstances(page: Page) {
  return {
    home: new HomePage(page),
    bookDetails: new BookDetailsPage(page),
    addBook: new AddBookPage(page),
  };
}
