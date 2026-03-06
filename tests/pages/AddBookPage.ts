import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import { BackToLibraryNav } from '../components/BackToLibraryNav';
import type { BookInput } from '../core/BookBuilder';
import { StepLogger } from '../core/stepLogger';
import { SafeActions } from '../core/SafeActions';

export class AddBookPage extends BasePage {
  protected readonly path = '/add-book';
  readonly nav: BackToLibraryNav;

  readonly heading: Locator;

  readonly title: Locator;
  readonly author: Locator;
  readonly genre: Locator;
  readonly publishedYear: Locator;
  readonly pages: Locator;
  readonly isbn: Locator;
  readonly rating: Locator;
  readonly description: Locator;

  readonly submit: Locator;
  readonly successHeading: Locator;

  protected readonly marker: Locator;
  private readonly safe: SafeActions;

  constructor(page: Page) {
    super(page);
    this.nav = new BackToLibraryNav(page);
    this.safe = new SafeActions(page);

    this.heading = page.getByRole('heading', { name: 'Add New Book' });

    this.title = page.getByLabel(/title/i);
    this.author = page.getByLabel(/author/i);
    this.genre = page.getByLabel(/genre/i);
    this.publishedYear = page.getByLabel(/published year/i);
    this.pages = page.getByLabel(/pages/i);
    this.isbn = page.getByLabel(/isbn/i);
    this.rating = page.getByLabel(/rating/i);
    this.description = page.getByLabel(/description/i);

    this.submit = page.getByRole('button', { name: /add book|adding book/i });
    this.successHeading = page.getByRole('heading', { name: /book added successfully/i });

    this.marker = this.heading;
  }

  override async waitForReady() {
    await StepLogger.step('AddBookPage: Verify form ready', async () => {
      await this.safe.expectVisible(this.heading, 'Add New Book heading visible');
      await this.safe.expectVisible(this.submit, 'Submit button visible');
    });
  }

  async fillBook(book: BookInput) {
    await StepLogger.step(`AddBookPage: Fill form (${book.title})`, async () => {
      await this.safe.fill(this.title, book.title, 'Fill Title');
      await this.safe.fill(this.author, book.author, 'Fill Author');

      if (book.genre) {
        await this.safe.selectOption(this.genre, book.genre, 'Select Genre');
      }
      if (book.publishedYear) {
        await this.safe.fill(this.publishedYear, String(book.publishedYear), 'Fill Published Year');
      }

      await this.safe.fill(this.pages, String(book.pages ?? 1), 'Fill Pages');

      if (book.isbn) {
        await this.safe.fill(this.isbn, book.isbn, 'Fill ISBN');
      }
      if (book.rating !== undefined) {
        await this.safe.fill(this.rating, String(book.rating), 'Fill Rating');
      }
      if (book.description) {
        await this.safe.fill(this.description, book.description, 'Fill Description');
      }
    });
  }

  async submitForm() {
    await StepLogger.step('AddBookPage: Submit form', async () => {
      await this.safe.click(this.submit, 'Click Add Book submit button');
    });
  }

  async expectRequiredValidationTriggered() {
    await StepLogger.step('AddBookPage: Assert HTML required validation triggered', async () => {
      const titleMissing = await this.title.evaluate((el) => (el as HTMLInputElement).validity.valueMissing);
      const authorMissing = await this.author.evaluate((el) => (el as HTMLInputElement).validity.valueMissing);

      expect(titleMissing).toBeTruthy();
      expect(authorMissing).toBeTruthy();
    });
  }

  async expectPagesRangeUnderflow() {
    await StepLogger.step('AddBookPage: Assert pages min=1 rangeUnderflow', async () => {
      const underflow = await this.pages.evaluate((el) => (el as HTMLInputElement).validity.rangeUnderflow);
      expect(underflow).toBeTruthy();
    });
  }

  async expectSuccessAndRedirect() {
    await StepLogger.step('AddBookPage: Verify success and redirect to details', async () => {
      await this.safe.expectVisible(this.successHeading, 'Success heading visible');
      await this.page.waitForURL(/\/book\/.+/, { timeout: 10_000 });
    });
  }
}
``