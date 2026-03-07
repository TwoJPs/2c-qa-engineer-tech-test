import type { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class AddBookPage extends BasePage {
  readonly titleInput: Locator;
  readonly authorInput: Locator;
  readonly genreSelect: Locator;
  readonly publishedYearInput: Locator;
  readonly pagesInput: Locator;
  readonly ratingInput: Locator;
  readonly descriptionInput: Locator;
  readonly isbnInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly backLink: Locator;

  constructor(page: Page) {
    super(page);
    this.titleInput = page.getByLabel('Title *');
    this.authorInput = page.getByLabel('Author *');
    this.genreSelect = page.getByLabel('Genre');
    this.publishedYearInput = page.getByLabel('Published Year');
    this.pagesInput = page.getByLabel('Pages');
    this.ratingInput = page.getByLabel('Rating');
    this.descriptionInput = page.getByLabel('Description');
    this.isbnInput = page.getByLabel('ISBN');
    this.submitButton = page.getByRole('button', { name: /add book/i });
    this.successMessage = page.getByText(/Book Added Successfully/i);
    this.backLink = page.getByRole('link', { name: 'Back to Library' });
  }

  async fillForm(book: { title: string; author: string; genre?: string; publishedYear?: number; pages?: number; rating?: number; description?: string; isbn?: string }) {
    await this.titleInput.fill(book.title);
    await this.authorInput.fill(book.author);

    if (book.genre) {
      await this.genreSelect.selectOption(book.genre);
    }

    if (book.publishedYear !== undefined) {
      await this.publishedYearInput.fill(String(book.publishedYear));
    }

    if (book.pages !== undefined) {
      await this.pagesInput.fill(String(book.pages));
    }

    if (book.rating !== undefined) {
      await this.ratingInput.fill(String(book.rating));
    }

    if (book.description !== undefined) {
      await this.descriptionInput.fill(book.description);
    }

    if (book.isbn !== undefined) {
      await this.isbnInput.fill(book.isbn);
    }
  }

  async goto() {
    await this.page.goto('/add-book');
    await this.titleInput.waitFor({ state: 'visible' });
  }

  async fillRequiredFields(title: string, author: string) {
    await this.titleInput.fill(title);
    await this.authorInput.fill(author);
  }

  async submit() {
    await this.submitButton.click();
  }

  async getSuccessText() {
    return await this.successMessage.textContent();
  }

  async checkIfFieldIsRequired(field: 'title' | 'author') {
    const input = field === 'title' ? this.titleInput : this.authorInput;
    return await input.getAttribute('required');
  }
}
