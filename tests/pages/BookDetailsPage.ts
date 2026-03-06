import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import { BackToLibraryNav } from '../components/BackToLibraryNav';
import { StepLogger } from '../core/stepLogger';
import { SafeActions } from '../core/SafeActions';

export class BookDetailsPage extends BasePage {
  protected readonly path = '/book/';
  protected readonly marker: Locator;

  readonly nav: BackToLibraryNav;

  readonly loadingText: Locator;
  readonly errorTitle: Locator;
  readonly titleH1: Locator;
  readonly addAnotherBook: Locator;

  private readonly safe: SafeActions;

  constructor(page: Page) {
    super(page);
    this.nav = new BackToLibraryNav(page);
    this.safe = new SafeActions(page);

    this.loadingText = page.getByText('Loading book details...');
    this.errorTitle = page.getByText('Error');

    this.titleH1 = page.locator('h1');
    this.addAnotherBook = page.getByRole('link', { name: /add another book/i });

    this.marker = this.titleH1;
  }

  async waitForLoadedOrError() {
    await StepLogger.step('BookDetailsPage: Wait for loaded or error state', async () => {
      await this.page.waitForLoadState('domcontentloaded');
      await Promise.race([
        this.titleH1.waitFor({ state: 'visible' }),
        this.errorTitle.waitFor({ state: 'visible' }),
      ]);
    });
  }

  async expectError(text: string | RegExp) {
    await StepLogger.step('BookDetailsPage: Verify error message', async () => {
      await this.safe.expectVisible(this.errorTitle, 'Error title visible');
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }

  async expectBookBasics(title: string, author: string) {
    await StepLogger.step('BookDetailsPage: Verify title & author', async () => {
      await this.safe.expectVisible(this.titleH1, 'Book title visible');
      await expect(this.titleH1).toHaveText(title);
      await expect(this.page.getByText(new RegExp(`by\\s+${escapeRegExp(author)}`, 'i'))).toBeVisible();
    });
  }

  async goToAddAnotherBook() {
    await StepLogger.step('BookDetailsPage: Click "Add Another Book"', async () => {
      await this.safe.click(this.addAnotherBook, 'Click Add Another Book link');
      await expect(this.page).toHaveURL(/\/add-book/i);
    });
  }
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}