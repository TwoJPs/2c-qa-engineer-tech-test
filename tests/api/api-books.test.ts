import { test, expect } from '@playwright/test';

test.describe('Books API', () => {
  // GET all books
  test('GET /api/books returns list of books', async ({ request }) => {
    const res = await request.get('/api/books');
    // debug if failing:
    if (!res.ok()) {
      console.log('GET /api/books status', res.status(), await res.text());
    }
    expect(res.ok()).toBeTruthy();
    const data = await res.json();
    expect(Array.isArray(data)).toBeTruthy();
    // basic schema checks:
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty('id');
    expect(data[0]).toHaveProperty('title');
  });

  // POST create book
  test('POST /api/books creates a new book', async ({ request }) => {
    const payload = {
      title: 'Playwright Test Book',
      author: 'QA Bot',
      genre: 'Test',
      publishedYear: 2025,
      description: 'Created by Playwright test',
      isbn: '978-0000000000',
      pages: 100,
      rating: 4.5
    };

    const res = await request.post('/api/books', {
      data: payload,
    });

    // debug if unexpected status
    if (res.status() !== 201) {
      console.log('POST /api/books status', res.status(), await res.text());
    }
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
  });

  // GET specific book
  test('GET /api/books/:id returns a specific book', async ({ request }) => {
    const bookId = 1;

    const res = await request.get(`/api/books/${bookId}`);

    if (!res.ok()) {
      console.error('Status:', res.status(), '\nBody:', await res.text());
    }

    expect(res.ok()).toBeTruthy();

    const data = await res.json();

    // Validate exact known structure
    expect(data).toMatchObject({
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      genre: "Classic",
      publishedYear: 1925,
      description: expect.any(String),
      isbn: "978-0743273565",
      pages: 180,
      rating: 4.2
    });

    // Extra safety checks
    expect(typeof data.title).toBe("string");
    expect(data.id).toBe(1);
  });

  test('POST /api/books → should return 400 when title and author are null', async ({ request }) => {
    const payload = {
      title: null,
      author: null,
      genre: "Fiction",
      publishedYear: 2024,
      description: "Book description",
      isbn: "978-1234567890",
      pages: 300,
      rating: 4.5
    };

    // Send request
    const response = await request.post('http://localhost:3000/api/books', {
      data: payload
    });

    // Validate status
    expect(response.status()).toBe(400);

    // Validate error message
    const body = await response.json();
    expect(body).toEqual({
      error: "Title and author are required"
    });
  });

});
