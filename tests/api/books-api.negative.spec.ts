import { expect, test } from '@playwright/test';
import { API_BOOKS, GET_BOOK_BY_ID } from './endpoints';
import { BOOK_NOT_FOUND_RESPONSE, POST_MISSING_REQUIRED_RESPONSE } from '../constants';

test.describe('Books API (negative cases)', () => {
  test('GET /api/books/[id] returns 404 for missing book', async ({ request }) => {
    const missingId = 9999;
    const response = await request.get(GET_BOOK_BY_ID(missingId));

    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body).toEqual(BOOK_NOT_FOUND_RESPONSE);
  });

  test('POST /api/books returns 400 when title is missing', async ({ request }) => {
    const payload = { author: 'Author Only' };
    const response = await request.post(API_BOOKS, { data: payload });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toEqual(POST_MISSING_REQUIRED_RESPONSE);
  });

  test('POST /api/books returns 400 when author is missing', async ({ request }) => {
    const payload = { title: 'Title Only' };
    const response = await request.post(API_BOOKS, { data: payload });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toEqual(POST_MISSING_REQUIRED_RESPONSE);
  });

  test('POST /api/books returns 400 when required fields are missing', async ({ request }) => {
    const payload = { genre: 'Test' };
    const response = await request.post(API_BOOKS, { data: payload });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).toEqual(POST_MISSING_REQUIRED_RESPONSE);
  });
});
