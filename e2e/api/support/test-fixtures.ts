import { expect } from '@playwright/test';
import { test as base } from 'playwright-bdd';

import { BooksApiClient } from '../clients/books-api.client';

type ApiScenarioState = {
  response?: {
    status(): number;
  };
  body?: unknown;
  requestPayload?: Record<string, unknown>;
};

type ApiFixtures = {
  apiScenario: ApiScenarioState;
  booksApiClient: BooksApiClient;
};

export const test = base.extend<ApiFixtures>({
  apiScenario: async ({}, use) => {
    await use({});
  },
  booksApiClient: async ({ request }, use) => {
    await use(new BooksApiClient(request));
  },
});

export { expect };
