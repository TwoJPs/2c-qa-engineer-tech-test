import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import { StepLogger } from '../core/stepLogger';
import { SafeActions } from '../core/SafeActions';

export class HomePage extends BasePage {
  protected readonly path = '/';

  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly addNewBookLink: Locator;

  readonly errorTitle: Locator;
  readonly tryAgainButton: Locator;

  readonly emptyStateTitle: Locator;
  readonly bookCards: Locator;

  protected readonly marker: Locator;
  private readonly safe: SafeActions;

  constructor(page: Page) {
    super(page);
    this.safe = new SafeActions(page);

    this.heading = page.getByRole('heading', { name: 'Book Library' });
    this.subtitle = page.getByText('Discover amazing books from various genres');
    this.addNewBookLink = page.getByRole('link', { name: 'Add New Book' });

    this.errorTitle = page.getByText('Error');
    this.tryAgainButton = page.getByRole('button', { name: 'Try Again' });

    this.emptyStateTitle = page.getByRole('heading', { name: 'No books found' });
    this.bookCards = page.locator('a[href^="/book/"]');

    this.marker = this.heading;
  }

  override async waitForReady() {
    await StepLogger.step('HomePage: Wait for page body', async () => {
      await expect(this.page.locator('body')).toBeVisible();
    });
  }

  async expectLoaded() {
    await StepLogger.step('HomePage: Verify header and CTA visible', async () => {
      await this.safe.expectVisible(this.heading, 'Home heading visible');
      await this.safe.expectVisible(this.addNewBookLink, '"Add New Book" link visible');
    });
  }

  async goToAddBook() {
    await StepLogger.step('HomePage: Click "Add New Book"', async () => {
      await this.safe.click(this.addNewBookLink, 'Click Add New Book link');
      await expect(this.page).toHaveURL(/\/add-book/i);
    });
  }

  async openFirstBook() {
    await StepLogger.step('HomePage: Open first book card', async () => {
      const firstCard = this.bookCards.first();
      await this.safe.click(firstCard, 'Click first book card');
      await expect(this.page).toHaveURL(/\/book\/.+/);
    });
  }

  async expectErrorState(message?: string | RegExp) {
    await StepLogger.step('HomePage: Verify error state', async () => {
      await this.safe.expectVisible(this.errorTitle, 'Error title visible');
      if (message) await expect(this.page.getByText(message)).toBeVisible();
      await this.safe.expectVisible(this.tryAgainButton, '"Try Again" button visible');
    });
  }

  async tryAgain() {
    await StepLogger.step('HomePage: Click "Try Again"', async () => {
      await this.safe.click(this.tryAgainButton, 'Click Try Again button');
    });
  }

  async expectEmptyState() {
    await StepLogger.step('HomePage: Verify empty state', async () => {
      await this.expectLoaded();
      await this.safe.expectVisible(this.emptyStateTitle, '"No books found" heading visible');
    });
  }
}
