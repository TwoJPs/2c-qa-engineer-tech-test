import { Page, Locator, expect } from '@playwright/test';
import { StepLogger } from './stepLogger';

export type SafeActionOptions = {
  retries?: number;           // how many times to retry (default 2)
  delayMs?: number;           // delay between retries (default 200ms)
  timeoutMs?: number;         // optional explicit timeout per action
};

export class SafeActions {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private async retry<T>(
    label: string,
    fn: () => Promise<T>,
    options?: SafeActionOptions
  ): Promise<T> {
    const retries = options?.retries ?? 2;
    const delayMs = options?.delayMs ?? 200;

    let lastError: unknown;

    for (let attempt = 1; attempt <= retries + 1; attempt++) {
      try {
        return await StepLogger.step(`${label} (attempt ${attempt})`, fn);
      } catch (err) {
        lastError = err;
        if (attempt > retries) break;

        // Small delay between retries
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }

    // On final failure, capture screenshot (per-action) & rethrow
    await this.page.screenshot({
      path: `test-results/safeaction-failure-${Date.now()}.png`,
      fullPage: true,
    });

    throw lastError;
  }

  async click(
    locator: Locator,
    label: string,
    options?: SafeActionOptions & { force?: boolean }
  ): Promise<void> {
    return this.retry(label, async () => {
      await locator.waitFor({ state: 'visible', timeout: options?.timeoutMs ?? 5000 });
      await locator.click({ force: options?.force });
    }, options);
  }

  async fill(
    locator: Locator,
    value: string,
    label: string,
    options?: SafeActionOptions
  ): Promise<void> {
    return this.retry(label, async () => {
      await locator.waitFor({ state: 'visible', timeout: options?.timeoutMs ?? 5000 });
      await locator.fill(value);
    }, options);
  }

  async selectOption(
    locator: Locator,
    option: string,
    label: string,
    options?: SafeActionOptions
  ): Promise<void> {
    return this.retry(label, async () => {
      await locator.waitFor({ state: 'visible', timeout: options?.timeoutMs ?? 5000 });
      await locator.selectOption({ label: option });
    }, options);
  }

  async expectVisible(
    locator: Locator,
    label: string,
    options?: SafeActionOptions
  ): Promise<void> {
    return this.retry(label, async () => {
      await expect(locator).toBeVisible({ timeout: options?.timeoutMs ?? 5000 });
    }, options);
  }
}
