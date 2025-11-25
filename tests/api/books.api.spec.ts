import { test, expect } from '@playwright/test';

/**
 * API Tests for Book Library Application
 * Tests all API endpoints for proper request/response handling
 */
test.describe('Books API Tests', () => {
  const BASE_URL = 'http://localhost:3000';
  const API_BOOKS_ENDPOINT = `${BASE_URL}/api/books`;

  test.describe('GET /api/books - Fetch all books', () => {
    // Priority: HIGH | Criticality: CRITICAL
    // Verifies the main endpoint returns book list successfully
    test('should return 200 and array of books', async ({ request }) => {
      const response = await request.get(API_BOOKS_ENDPOINT);

      expect(response.status()).toBe(200);
      
      const books = await response.json();
      expect(Array.isArray(books)).toBeTruthy();
      expect(books.length).toBeGreaterThan(0);
    });

    // Priority: HIGH | Criticality: HIGH
    // Validates API response contains all required book fields
    test('should return books with correct structure', async ({ request }) => {
      const response = await request.get(API_BOOKS_ENDPOINT);
      const books = await response.json();
      
      const firstBook = books[0];
      expect(firstBook).toHaveProperty('id');
      expect(firstBook).toHaveProperty('title');
      expect(firstBook).toHaveProperty('author');
      expect(firstBook).toHaveProperty('genre');
      expect(firstBook).toHaveProperty('publishedYear');
      expect(firstBook).toHaveProperty('description');
      expect(firstBook).toHaveProperty('isbn');
      expect(firstBook).toHaveProperty('pages');
      expect(firstBook).toHaveProperty('rating');
    });
  });

  test.describe('GET /api/books/[id] - Fetch book by ID', () => {
    // Priority: HIGH | Criticality: CRITICAL
    // Tests fetching individual book by valid ID
    test('should return 200 and book object for valid ID', async ({ request }) => {
      const response = await request.get(`${API_BOOKS_ENDPOINT}/1`);

      expect(response.status()).toBe(200);
      
      const book = await response.json();
      expect(book).toHaveProperty('id', 1);
      expect(book).toHaveProperty('title');
      expect(book).toHaveProperty('author');
    });

    // Priority: HIGH | Criticality: HIGH
    // Ensures proper error handling for invalid book IDs
    test('should return 404 for non-existent book ID', async ({ request }) => {
      const response = await request.get(`${API_BOOKS_ENDPOINT}/999`);

      expect(response.status()).toBe(404);
      
      const errorResponse = await response.json();
      expect(errorResponse).toHaveProperty('error');
      expect(errorResponse.error).toBe('Book not found');
    });

    // Priority: MEDIUM | Criticality: MEDIUM
    // Tests API behavior with malformed ID parameter
    test('should return 404 for invalid ID format', async ({ request }) => {
      const response = await request.get(`${API_BOOKS_ENDPOINT}/invalid`);

      expect(response.status()).toBe(404);
    });
  });

  test.describe('POST /api/books - Create new book', () => {
    // Priority: HIGH | Criticality: CRITICAL
    // Validates book creation with complete data
    test('should create book with all fields and return 201', async ({ request }) => {
      const newBook = {
        title: 'Test Book Complete',
        author: 'Test Author',
        genre: 'Fiction',
        publishedYear: 2024,
        description: 'A comprehensive test book',
        isbn: '978-1234567890',
        pages: 300,
        rating: 4.5
      };

      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: newBook
      });

      expect(response.status()).toBe(201);
      
      const createdBook = await response.json();
      expect(createdBook).toHaveProperty('id');
      expect(createdBook.title).toBe(newBook.title);
      expect(createdBook.author).toBe(newBook.author);
      expect(createdBook.genre).toBe(newBook.genre);
      expect(createdBook.publishedYear).toBe(newBook.publishedYear);
      expect(createdBook.isbn).toBe(newBook.isbn);
      expect(createdBook.pages).toBe(newBook.pages);
      expect(createdBook.rating).toBe(newBook.rating);
    });

    // Priority: HIGH | Criticality: CRITICAL
    // Tests minimum required fields for book creation
    test('should create book with only required fields', async ({ request }) => {
      const newBook = {
        title: 'Minimal Book',
        author: 'Minimal Author'
      };

      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: newBook
      });

      expect(response.status()).toBe(201);
      
      const createdBook = await response.json();
      expect(createdBook).toHaveProperty('id');
      expect(createdBook.title).toBe(newBook.title);
      expect(createdBook.author).toBe(newBook.author);
      expect(createdBook.genre).toBe('Unknown');
      expect(createdBook.description).toBe('No description available.');
    });

    // Priority: HIGH | Criticality: CRITICAL
    // Validates required field validation for title
    test('should return 400 when title is missing', async ({ request }) => {
      const invalidBook = {
        author: 'Test Author'
      };

      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: invalidBook
      });

      expect(response.status()).toBe(400);
      
      const errorResponse = await response.json();
      expect(errorResponse).toHaveProperty('error');
      expect(errorResponse.error).toBe('Title and author are required');
    });

    // Priority: HIGH | Criticality: CRITICAL
    // Validates required field validation for author
    test('should return 400 when author is missing', async ({ request }) => {
      const invalidBook = {
        title: 'Test Book'
      };

      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: invalidBook
      });

      expect(response.status()).toBe(400);
      
      const errorResponse = await response.json();
      expect(errorResponse).toHaveProperty('error');
      expect(errorResponse.error).toBe('Title and author are required');
    });

    // Priority: MEDIUM | Criticality: HIGH
    // Tests validation when all required fields are missing
    test('should return 400 when both title and author are missing', async ({ request }) => {
      const invalidBook = {
        genre: 'Fiction'
      };

      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: invalidBook
      });

      expect(response.status()).toBe(400);
      
      const errorResponse = await response.json();
      expect(errorResponse.error).toBe('Title and author are required');
    });

    // Priority: MEDIUM | Criticality: MEDIUM
    // Ensures API handles invalid JSON gracefully
    test('should return 400 for malformed JSON', async ({ request }) => {
      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: 'invalid json string',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(400);
    });

    // Priority: MEDIUM | Criticality: HIGH
    // Verifies ID auto-generation and increment logic
    test('should auto-generate incremental book ID', async ({ request }) => {
      const book1 = {
        title: 'First Test Book',
        author: 'Test Author 1'
      };

      const book2 = {
        title: 'Second Test Book',
        author: 'Test Author 2'
      };

      const response1 = await request.post(API_BOOKS_ENDPOINT, { data: book1 });
      const createdBook1 = await response1.json();

      const response2 = await request.post(API_BOOKS_ENDPOINT, { data: book2 });
      const createdBook2 = await response2.json();

      expect(createdBook2.id).toBeGreaterThan(createdBook1.id);
    });
  });
});
