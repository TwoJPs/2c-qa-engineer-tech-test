import { expect, test } from '@playwright/test';
import type { Book } from './models/book.model';
import { initialBooks, newBookPayloadAPI, requiredFieldsBookPayload } from '../test-data/books';
import { API_BOOKS, GET_BOOK_BY_ID } from './endpoints';
import { getNextBookId } from '../utils';
import { Ajv } from 'ajv';
import * as schema from '../api/schemas/book.schema.json';

const ajv = new Ajv();

test.describe.serial('Books API', () => {
  test('Verify Get /api/books response schema', async ({ request }) => {
    const response = await request.get(API_BOOKS);
    const body = (await response.json()) as Book[];
    const valid = ajv.validate(schema, body);

    if (!valid) {
      console.error('Schema Validation Errors:', ajv.errorsText());
    }

    expect(valid).toBe(true);
    expect(body.length).toBeGreaterThanOrEqual(initialBooks.length);
  });

  test('GET /api/books/[id] returns the correct book', async ({ request }) => {
    const expected = initialBooks.find((b) => b.id === 1)!;

    const response = await request.get(GET_BOOK_BY_ID(expected.id));
    expect(response.ok()).toBe(true);
    const book = (await response.json()) as Book;

    expect(book.author).toEqual(expected.author);
    expect(book.title).toEqual(expected.title);
  });

  test('POST /api/books is successful when required fields are provided', async ({ request }) => {
    const expectedId = await getNextBookId(request);

    const postResp = await request.post(API_BOOKS, { data: requiredFieldsBookPayload });
    expect(postResp.status()).toBe(201);

    const created = (await postResp.json()) as Book;
    expect(created.id).toBe(expectedId);
    expect(created.title).toBe(requiredFieldsBookPayload.title);
    expect(created.author).toBe(requiredFieldsBookPayload.author);

    // verify server defaults are applied
    expect(created.genre).toBe('Unknown');
    expect(created.description).toBe('No description available.');
    expect(created.isbn).toBe('N/A');
    expect(created.pages).toBe(0);
    expect(created.rating).toBe(0);
    expect(created.publishedYear).toBeGreaterThanOrEqual(new Date().getFullYear() - 1);

    const getResp = await request.get(GET_BOOK_BY_ID(expectedId));
    expect(getResp.ok()).toBe(true);
    const fetched = (await getResp.json()) as Book;
    expect(fetched).toEqual(created);
  });

  test('POST /api/books creates a new book with the next id', async ({ request }) => {
    const expectedId = await getNextBookId(request);

    const postResp = await request.post(API_BOOKS, { data: newBookPayloadAPI });
    expect(postResp.ok()).toBe(true);

    const created = (await postResp.json()) as Book;
    expect(created.id).toBe(expectedId);
    expect(created).toEqual({ ...newBookPayloadAPI, id: expectedId });

    const getResp = await request.get(GET_BOOK_BY_ID(expectedId));
    expect(getResp.ok()).toBe(true);
    const fetched = (await getResp.json()) as Book;
    expect(fetched).toEqual(created);
  });
});
