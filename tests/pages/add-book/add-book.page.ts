import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../base.page';
import { addBookSelectors } from './selectors';
import { BoundingBoxHelper } from './bounding-box-helper';
import { APP_TEXT, INPUT_LABELS } from '../../constants';
import type { NewBookData } from '../../types';

export class AddBookPage extends BasePage {
  readonly pageHeading: Locator;
  readonly titleField: Locator;
  readonly authorField: Locator;
  readonly genreField: Locator;
  readonly publishedYearField: Locator;
  readonly pagesField: Locator;
  readonly isbnField: Locator;
  readonly ratingField: Locator;
  readonly descriptionField: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;
  private boundingBoxHelper: BoundingBoxHelper;

  constructor(page: Page, boundingBoxHelper?: BoundingBoxHelper) {
    super(page);
    this.pageHeading = page.locator(addBookSelectors.pageHeading());
    this.titleField = page.getByLabel(INPUT_LABELS.title);
    this.authorField = page.getByLabel(INPUT_LABELS.author);
    this.genreField = page.getByLabel(INPUT_LABELS.genre);
    this.publishedYearField = page.getByLabel(INPUT_LABELS.publishedYear);
    this.pagesField = page.getByLabel(INPUT_LABELS.pages);
    this.isbnField = page.getByLabel(INPUT_LABELS.isbn);
    this.ratingField = page.getByLabel(INPUT_LABELS.rating);
    this.descriptionField = page.getByLabel(INPUT_LABELS.description);
    this.submitButton = page.getByRole('button', { name: APP_TEXT.addBookSubmitButton });
    this.successMessage = page.getByText(APP_TEXT.addBookSuccessMessage);
    this.errorMessage = page.locator(addBookSelectors.errorMessage());
    this.boundingBoxHelper = boundingBoxHelper || new BoundingBoxHelper(page);
  }

  async goto() {
    await this.navigateTo('/add-book');
  }

  async expectPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
  }

  async expectAccessibleFormControls() {
    await expect(this.page.getByRole('heading', { name: APP_TEXT.addBookPageHeading })).toBeVisible();
    await expect(this.titleField).toBeVisible();
    await expect(this.authorField).toBeVisible();
    await expect(this.genreField).toBeVisible();
    await expect(this.publishedYearField).toBeVisible();
    await expect(this.pagesField).toBeVisible();
    await expect(this.isbnField).toBeVisible();
    await expect(this.ratingField).toBeVisible();
    await expect(this.descriptionField).toBeVisible();
    await expect(this.submitButton).toBeEnabled();
  }

  async fillForm(book: NewBookData) {
    await this.titleField.fill(book.title);
    await this.authorField.fill(book.author);
    await this.genreField.selectOption({ label: book.genre });
    await this.publishedYearField.fill(book.publishedYear);
    await this.pagesField.fill(book.pages);
    await this.isbnField.fill(book.isbn);
    await this.ratingField.fill(book.rating);
    await this.descriptionField.fill(book.description);

    // Re-apply required fields last to avoid React hydration resets in WebKit/mobile projects.
    await this.titleField.fill(book.title);
    await this.authorField.fill(book.author);
    await expect(this.titleField).toHaveValue(book.title);
    await expect(this.authorField).toHaveValue(book.author);
  }

  private async expectNumericFieldKeyboardStep(field: Locator, startValue: string, upValue: string, downValue: string) {
    await field.fill(startValue);
    await field.focus();
    await field.press('ArrowUp');
    await expect(field).toHaveValue(upValue);
    await field.press('ArrowDown');
    await expect(field).toHaveValue(downValue);
  }

  async expectPagesStepperKeyboardWorks() {
    await this.expectNumericFieldKeyboardStep(this.pagesField, '4', '5', '4');
  }

  async expectPagesStepperMouseWorks() {
    await this.boundingBoxHelper.testNumericFieldSpinner(this.pagesField, '4', '5', '4');
  }

  async expectPublishedYearStepperKeyboardWorks() {
    await this.expectNumericFieldKeyboardStep(this.publishedYearField, '2024', '2025', '2024');
  }

  async expectPublishedYearStepperMouseWorks() {
    await this.boundingBoxHelper.testNumericFieldSpinner(this.publishedYearField, '2024', '2025', '2024');
  }

  async expectRatingStepperKeyboardWorks() {
    await this.expectNumericFieldKeyboardStep(this.ratingField, '3', '4', '3');
  }

  async expectRatingStepperMouseWorks() {
    await this.boundingBoxHelper.testNumericFieldSpinner(this.ratingField, '3', '4', '3');
  }

  private async getFieldValidationMessage(field: Locator): Promise<string> {
    return field.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => element.validationMessage);
  }

  async getTitleValidationMessage(): Promise<string> {
    await this.submitButton.click();
    return this.getFieldValidationMessage(this.titleField);
  }

  async getAuthorValidationMessage(): Promise<string> {
    await this.submitButton.click();
    return this.getFieldValidationMessage(this.authorField);
  }

  async getPagesValidationMessage(): Promise<string> {
    await this.submitButton.click();
    return this.getFieldValidationMessage(this.pagesField);
  }

  async getPublishedYearValidationMessage(): Promise<string> {
    await this.submitButton.click();
    return this.getFieldValidationMessage(this.publishedYearField);
  }

  async getIsbnValidationMessage(): Promise<string> {
    await this.submitButton.click();
    return this.getFieldValidationMessage(this.isbnField);
  }

  async expectTitleValidationMessage(expectedPattern: string | RegExp) {
    const message = await this.getTitleValidationMessage();
    if (expectedPattern instanceof RegExp) {
      await expect(message).toMatch(expectedPattern);
    } else {
      await expect(message).toContain(expectedPattern);
    }
  }

  async expectAuthorValidationMessage(expectedPattern: string | RegExp) {
    const message = await this.getAuthorValidationMessage();
    if (expectedPattern instanceof RegExp) {
      await expect(message).toMatch(expectedPattern);
    } else {
      await expect(message).toContain(expectedPattern);
    }
  }

  async expectPagesValidationMessage(expectedPattern: string | RegExp) {
    const message = await this.getPagesValidationMessage();
    if (expectedPattern instanceof RegExp) {
      await expect(message).toMatch(expectedPattern);
    } else {
      await expect(message).toContain(expectedPattern);
    }
  }

  async expectPublishedYearValidationMessage(expectedPattern: string | RegExp) {
    const message = await this.getPublishedYearValidationMessage();
    if (expectedPattern instanceof RegExp) {
      await expect(message).toMatch(expectedPattern);
    } else {
      await expect(message).toContain(expectedPattern);
    }
  }

  async expectIsbnValidationMessage(expectedPattern: string | RegExp) {
    const message = await this.getIsbnValidationMessage();
    if (expectedPattern instanceof RegExp) {
      await expect(message).toMatch(expectedPattern);
    } else {
      await expect(message).toContain(expectedPattern);
    }
  }

  async submit() {
    await this.submitButton.click();
  }

  async expectSuccessMessage() {
    await expect(this.successMessage).toBeVisible();
  }

  async expectErrorMessage(expectedPattern: string | RegExp) {
    await expect(this.errorMessage).toBeVisible();
    if (expectedPattern instanceof RegExp) {
      await expect(this.errorMessage).toHaveText(expectedPattern);
    } else {
      await expect(this.errorMessage).toContainText(expectedPattern);
    }
  }
}
