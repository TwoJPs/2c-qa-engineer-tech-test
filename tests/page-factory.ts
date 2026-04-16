import type { Page } from '@playwright/test';
import { AddBookPage, BookDetailPage, HomePage } from './pages';
import { BoundingBoxHelper } from './pages/add-book/bounding-box-helper';

export class PageFactory {
  readonly home: HomePage;
  readonly addBook: AddBookPage;
  readonly bookDetail: BookDetailPage;

  constructor(page: Page) {
    const boundingBoxHelper = new BoundingBoxHelper(page);
    this.home = new HomePage(page);
    this.addBook = new AddBookPage(page, boundingBoxHelper);
    this.bookDetail = new BookDetailPage(page);
  }
}
