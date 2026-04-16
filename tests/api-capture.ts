import type { Page } from '@playwright/test';
import type { ApiBook } from './types';

async function waitForApiResponse<T>(
  page: Page,
  urlPredicate: (url: URL) => boolean,
  method = 'GET'
): Promise<T> {
  const response = await page.waitForResponse(response => {
    if (response.request().method() !== method) return false;
    const url = new URL(response.url());
    return urlPredicate(url);
  });

  return response.json() as Promise<T>;
}

export async function captureBooksApi(
  page: Page,
  action: () => Promise<void>
): Promise<ApiBook[]> {
  const responsePromise = waitForApiResponse<ApiBook[]>(
    page,
    url => url.pathname === '/api/books'
  );

  await Promise.all([action(), responsePromise]);
  return responsePromise;
}

export async function captureBookDetailApi(
  page: Page,
  action: () => Promise<void>
): Promise<ApiBook> {
  const responsePromise = waitForApiResponse<ApiBook>(
    page,
    url => {
      if (!url.pathname.startsWith('/api/books/')) return false;
      const id = url.pathname.split('/').pop() ?? '';
      return /^[0-9]+$/.test(id);
    }
  );

  await Promise.all([action(), responsePromise]);
  return responsePromise;
}
