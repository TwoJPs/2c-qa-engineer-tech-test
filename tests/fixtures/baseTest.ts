import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const consoleErrors: string[] = [];
    const requestFailures: string[] = [];
    const httpErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[console:error] ${msg.text()}`);
    });

    page.on('requestfailed', (req) => {
      requestFailures.push(
        `[request:failed] ${req.method()} ${req.url()} :: ${req.failure()?.errorText}`
      );
    });

    page.on('response', (res) => {
      if (res.status() >= 400) {
        httpErrors.push(`[http:${res.status()}] ${res.request().method()} ${res.url()}`);
      }
    });

    await use(page);

    if (testInfo.status !== testInfo.expectedStatus) {
      if (consoleErrors.length) {
        await testInfo.attach('console-errors', {
          body: consoleErrors.join(''),
          contentType: 'text/plain',
        });
      }
      if (requestFailures.length) {
        await testInfo.attach('request-failures', {
          body: requestFailures.join(''),
          contentType: 'text/plain',
        });
      }
      if (httpErrors.length) {
        await testInfo.attach('http-errors', {
          body: httpErrors.join(''),
          contentType: 'text/plain',
        });
      }
    }
  },
});

export { expect };
