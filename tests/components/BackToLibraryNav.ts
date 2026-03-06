import { expect, type Locator, type Page } from '@playwright/test';
import { StepLogger } from '../core/stepLogger';

export class BackToLibraryNav {
  readonly backLink: Locator;

  constructor(private readonly page: Page) {
    this.backLink = page.getByRole('link', { name: /back to library/i });
  }

  async goBack() {
    await StepLogger.step('Nav: Click "Back to Library"', async () => {
      await expect(this.backLink).toBeVisible();
      await this.backLink.click();
    });
  }
}
