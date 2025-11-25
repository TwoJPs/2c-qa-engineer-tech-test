import { test, expect } from '@playwright/test';

/**
 * Bug Demonstration - Invalid Data via API
 * Creates books with invalid parameters that bypass UI validation
 */
test.describe('Bug: API Accepts Invalid Data', () => {
  const BASE_URL = 'http://localhost:3000';
  const API_BOOKS_ENDPOINT = `${BASE_URL}/api/books`;

  // Priority: HIGH | Criticality: CRITICAL
  // BUG: API accepts rating above maximum (5)
  test('Create book with rating > 5', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Rating Above Max',
        author: 'QA Engineer',
        rating: 10
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('BUG CONFIRMED: Created book with rating =', book.rating);
    expect(book.rating).toBe(10);
    expect(book.id).toBeDefined();
  });

  // Priority: HIGH | Criticality: CRITICAL
  // BUG: API accepts negative rating
  test('Create book with negative rating', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Negative Rating',
        author: 'QA Engineer',
        rating: -5
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('BUG CONFIRMED: Created book with rating =', book.rating);
    expect(book.rating).toBe(-5);
  });

  // Priority: HIGH | Criticality: CRITICAL
  // BUG: API accepts zero pages
  test('Create book with zero pages', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Zero Pages',
        author: 'QA Engineer',
        pages: 0
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('BUG CONFIRMED: Created book with pages =', book.pages);
    expect(book.pages).toBe(0);
  });

  // Priority: HIGH | Criticality: CRITICAL
  // BUG: API accepts negative pages
  test('Create book with negative pages', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Negative Pages',
        author: 'QA Engineer',
        pages: -100
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('BUG CONFIRMED: Created book with pages =', book.pages);
    expect(book.pages).toBe(-100);
  });

  // Priority: HIGH | Criticality: CRITICAL
  // BUG: API accepts extreme rating value
  test('Create book with extreme rating value', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Extreme Rating',
        author: 'QA Engineer',
        rating: 999
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('BUG CONFIRMED: Created book with rating =', book.rating);
    expect(book.rating).toBe(999);
  });

  // Priority: MEDIUM | Criticality: HIGH
  // BUG: API accepts multiple invalid parameters together
  test('Create book with multiple invalid parameters', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'BUG: Multiple Invalid Fields',
        author: 'QA Engineer',
        rating: 50,
        pages: -200,
        publishedYear: -1000
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log(' BUG CONFIRMED: Created book with:');
    console.log('   - rating =', book.rating);
    console.log('   - pages =', book.pages);
    console.log('   - publishedYear =', book.publishedYear);
    
    expect(book.rating).toBe(50);
    expect(book.pages).toBe(-200);
    expect(book.publishedYear).toBe(-1000);
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Creates a comprehensive bug demonstration book
  test('Create comprehensive bug demonstration book', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: '🐛 BUG DEMO: All Invalid Fields',
        author: 'QA Test Engineer',
        genre: 'Bug Testing',
        rating: 15,
        pages: -50,
        publishedYear: 3000,
        description: 'This book demonstrates all API validation bugs: rating=15 (max is 5), pages=-50 (must be positive), year=3000 (unrealistic future)',
        isbn: 'BUG-TEST-001'
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    console.log('\n🐛 COMPREHENSIVE BUG DEMONSTRATION:');
    console.log('Book ID:', book.id);
    console.log('Title:', book.title);
    console.log('Rating:', book.rating, '(should be 0-5)');
    console.log('Pages:', book.pages, '(should be positive)');
    console.log('Year:', book.publishedYear, '(should be realistic)');
    console.log('\n All invalid values accepted by API');
    
    expect(book.rating).toBe(15);
    expect(book.pages).toBe(-50);
    expect(book.publishedYear).toBe(3000);
  });

  // Priority: LOW | Criticality: LOW
  // Verifies all invalid books are retrievable
  test('Verify invalid books are stored and retrievable', async ({ request }) => {
    const response = await request.get(API_BOOKS_ENDPOINT);
    expect(response.status()).toBe(200);
    
    const books = await response.json();
    const invalidBooks = books.filter((book: any) => 
      book.rating > 5 || book.rating < 0 || book.pages < 1
    );
    
    console.log(`\n📊 Found ${invalidBooks.length} books with invalid data in database`);
    invalidBooks.forEach((book: any) => {
      console.log(`- ID ${book.id}: "${book.title}" (rating: ${book.rating}, pages: ${book.pages})`);
    });
    
    expect(invalidBooks.length).toBeGreaterThan(0);
  });
});
