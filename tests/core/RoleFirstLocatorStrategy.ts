import type { Locator, Page } from '@playwright/test';
import { LocatorStrategy } from './LocatorStrategy';

const escape = (s: string) =>
  s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class RoleFirstLocatorStrategy implements LocatorStrategy {
  bookLinkByTitle(page: Page, title: string): Locator {
    return page.getByRole('link', { name: new RegExp(escape(title), 'i') });
  }
}