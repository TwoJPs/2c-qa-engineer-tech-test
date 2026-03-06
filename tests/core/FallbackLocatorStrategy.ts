import type { Locator, Page } from '@playwright/test';
import { LocatorStrategy } from './LocatorStrategy';

export class FallbackLocatorStrategy implements LocatorStrategy {
  bookLinkByTitle(page: Page, title: string): Locator {
    return page.locator('a[href^="/book/"]', { hasText: title });
  }
}
