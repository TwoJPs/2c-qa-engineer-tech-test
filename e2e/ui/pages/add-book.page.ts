import { expect, type Page } from '@playwright/test';

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  publishedYear: string;
  pages: string;
  isbn: string;
  rating: string;
  description: string;
}

export class AddBookPage {
  constructor(private readonly page: Page) {}

  readonly titleInput = this.page.getByLabel('Title *');
  readonly authorInput = this.page.getByLabel('Author *');
  readonly genreSelect = this.page.getByLabel('Genre');
  readonly publishedYearInput = this.page.getByLabel('Published Year');
  readonly pagesInput = this.page.getByLabel('Pages');
  readonly isbnInput = this.page.getByLabel('ISBN');
  readonly ratingInput = this.page.getByLabel('Rating (1-5)');
  readonly descriptionInput = this.page.getByLabel('Description');
  readonly submitButton = this.page.getByRole('button', { name: 'Add Book' });

  async goto() {
    await this.page.goto('/add-book');
  }

  async submitEmptyForm() {
    await this.submitButton.click();
  }

  async fillRequiredFields(title: string, author: string) {
    await this.fillTextInput(this.titleInput, title);
    await this.fillTextInput(this.authorInput, author);
  }

  async fillWhitespaceOnlyRequiredFields() {
    await this.titleInput.click();
    await this.titleInput.pressSequentially('   ');
    await this.authorInput.click();
    await this.authorInput.pressSequentially('   ');
  }

  async fillForm(book: BookFormData) {
    await this.fillTextInput(this.titleInput, book.title);
    await this.fillTextInput(this.authorInput, book.author);
    await this.genreSelect.selectOption(book.genre);
    await this.publishedYearInput.fill(book.publishedYear);
    await this.pagesInput.fill(book.pages);
    await this.isbnInput.fill(book.isbn);
    await this.ratingInput.fill(book.rating);
    await this.descriptionInput.fill(book.description);
  }

  async submit() {
    await this.submitButton.click();
  }

  errorAlert(message: string) {
    return this.page.getByRole('alert').filter({ hasText: message });
  }

  successStatus(message: string) {
    return this.page.getByRole('status').filter({ hasText: message });
  }

  async expectValidationFocusOnTitle() {
    await expect(this.titleInput).toBeFocused();
  }

  private async fillTextInput(locator: ReturnType<Page['getByLabel']>, value: string) {
    await locator.click();
    await locator.fill('');
    await locator.pressSequentially(value);
    await expect(locator).toHaveValue(value);
  }
}
