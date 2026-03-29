import { Page } from '@playwright/test';
import { Book } from '@/lib/books-data';

export class AddBookPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addBook(book: Omit<Book, 'id'>) {
    await this.page.fill('#title', book.title);
    await this.page.fill('#author', book.author);
    await this.page.selectOption('#genre', book.genre);
    await this.page.fill('#publishedYear', String(book.publishedYear));
    await this.page.fill('#description', book.description);
    await this.page.fill('#isbn', book.isbn);
    await this.page.fill('#pages', String(book.pages));
    await this.page.fill('#rating', String(book.rating));

    await this.page.click('button[type="submit"]');
  }
}