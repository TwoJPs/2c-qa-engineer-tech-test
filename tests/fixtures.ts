import base, { expect as baseExpect, type Page } from '@playwright/test';
import { PageFactory } from './page-factory';

type TestFixtures = {
  pages: PageFactory;
};

export const test = base.extend<TestFixtures>({
  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },
});

export const expect = baseExpect;
