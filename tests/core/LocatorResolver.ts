import type { Locator, Page } from '@playwright/test';
import type { LocatorStrategy } from './LocatorStrategy';

export class LocatorResolver {
  constructor(private readonly strategies: LocatorStrategy[]) {}

  async resolveBookLinkByTitle(page: Page, title: string): Promise<Locator> {
    for (const s of this.strategies) {
      const loc = s.bookLinkByTitle(page, title);
      if (await loc.isVisible().catch(() => false)) return loc;
    }
    return this.strategies[this.strategies.length - 1].bookLinkByTitle(page, title);
  }
}
