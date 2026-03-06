import type { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AddBookPage } from '../pages/AddBookPage';
import { BookDetailsPage } from '../pages/BookDetailsPage';

export class PageFactory {
  constructor(private readonly page: Page) {}
  home() { return new HomePage(this.page); }
  addBook() { return new AddBookPage(this.page); }
  details() { return new BookDetailsPage(this.page); }
}
