import { test, expect } from '@playwright/test';

test('GET all books', async ({ request }) => {
  const response = await request.get('/api/books');

  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data.length).toBeGreaterThan(0);
});

test('GET book by ID', async ({ request }) => {
  const response = await request.get('/api/books/1');

  expect(response.status()).toBe(200);

  const book = await response.json();
  expect(book.id).toBe(1);
});

test('POST create book', async ({ request }) => {
  const newBook = {
    title: 'API Book',
    author: 'QA',
    genre: 'Test',
    publishedYear: 2024,
    isbn: '1234567890',
    pages: 200,
    rating: 4.5
  };

  const response = await request.post('/api/books', {
    data: newBook
  });

  expect(response.status()).toBe(201);
});