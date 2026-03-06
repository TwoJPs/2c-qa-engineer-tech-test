import type { Locator, Page } from '@playwright/test';

export interface LocatorStrategy {
  bookLinkByTitle(page: Page, title: string): Locator;
}
