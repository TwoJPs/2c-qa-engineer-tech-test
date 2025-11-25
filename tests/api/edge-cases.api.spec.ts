import { test, expect } from '@playwright/test';

/**
 * API Edge Cases Tests
 * Tests to verify edge cases and potential issues in API
 */
test.describe('API Edge Cases Tests', () => {
  const BASE_URL = 'http://localhost:3000';
  const API_BOOKS_ENDPOINT = `${BASE_URL}/api/books`;

  // Priority: LOW | Criticality: MEDIUM
  // BUG #5: Tests ID generation with edge cases
  test('BUG #5: ID generation edge case documentation', async ({ request }) => {
    // This test documents the potential issue with Math.max on empty array
    // In normal operation, this won't occur as we have seed data
    
    const response = await request.get(API_BOOKS_ENDPOINT);
    const books = await response.json();
    
    // Verify we have books (seed data exists)
    expect(books.length).toBeGreaterThan(0);
    
    // Document: If books array were empty, Math.max would return -Infinity
    // This is an edge case that could occur if all books were deleted
  });

  // Priority: LOW | Criticality: MEDIUM
  // Tests rating validation at API level
  test('API accepts invalid rating values without validation', async ({ request }) => {
    const testCases = [
      { rating: 10, description: 'rating above maximum' },
      { rating: -5, description: 'negative rating' },
      { rating: 100, description: 'extremely high rating' },
      { rating: 0, description: 'zero rating (valid but edge case)' }
    ];

    for (const testCase of testCases) {
      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: {
          title: `Rating Test ${testCase.rating}`,
          author: 'Test Author',
          rating: testCase.rating
        }
      });

      expect(response.status()).toBe(201);
      const book = await response.json();
      expect(book.rating).toBe(testCase.rating);
      
      console.log(`API accepted ${testCase.description}: ${testCase.rating}`);
    }
  });

  // Priority: LOW | Criticality: MEDIUM
  // Tests pages validation at API level
  test('API accepts invalid page values without validation', async ({ request }) => {
    const testCases = [
      { pages: 0, description: 'zero pages' },
      { pages: -100, description: 'negative pages' },
      { pages: -1, description: 'minus one page' }
    ];

    for (const testCase of testCases) {
      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: {
          title: `Pages Test ${testCase.pages}`,
          author: 'Test Author',
          pages: testCase.pages
        }
      });

      expect(response.status()).toBe(201);
      const book = await response.json();
      expect(book.pages).toBe(testCase.pages);
      
      console.log(`API accepted ${testCase.description}: ${testCase.pages}`);
    }
  });

  // Priority: LOW | Criticality: LOW
  // Tests publishedYear edge cases
  test('API accepts unrealistic published years', async ({ request }) => {
    const currentYear = new Date().getFullYear();
    
    const testCases = [
      { year: 999, description: 'year before 1000', expected: 999 },
      { year: 3000, description: 'far future year', expected: 3000 },
      { year: 0, description: 'year zero', expected: currentYear },
      { year: -500, description: 'negative year', expected: -500 } // API accepts negative years
    ];
  
    for (const testCase of testCases) {
      const response = await request.post(API_BOOKS_ENDPOINT, {
        data: {
          title: `Year Test ${testCase.year}`,
          author: 'Test Author',
          publishedYear: testCase.year
        }
      });
  
      expect(response.status()).toBe(201);
      const book = await response.json();
      expect(book.publishedYear).toBe(testCase.expected);
      
      console.log(`API accepted ${testCase.description}: ${testCase.year}`);
    }
  });
  
  // Priority: LOW | Criticality: LOW
  // Tests very long string inputs
  test('API accepts very long string values', async ({ request }) => {
    const longTitle = 'A'.repeat(10000);
    const longAuthor = 'B'.repeat(10000);
    const longDescription = 'C'.repeat(50000);

    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: longTitle,
        author: longAuthor,
        description: longDescription
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    expect(book.title.length).toBe(10000);
    expect(book.author.length).toBe(10000);
    expect(book.description.length).toBe(50000);
  });

  // Priority: LOW | Criticality: LOW
  // Tests special characters in inputs
  test('API accepts special characters and HTML tags', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: '<script>alert("XSS")</script>',
        author: 'Author & Co. "Quotes"',
        description: '<html><body>Test</body></html>'
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    expect(book.title).toContain('<script>');
    expect(book.author).toContain('&');
    expect(book.description).toContain('<html>');
  });

  // Priority: LOW | Criticality: LOW
  // Tests empty strings for optional fields
  test('API handles empty strings for optional fields', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'Empty Fields Test',
        author: 'Test Author',
        genre: '',
        description: '',
        isbn: ''
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    // Empty genre defaults to "Unknown"
    expect(book.genre).toBe('Unknown');
    
    // Empty description defaults to "No description available."
    expect(book.description).toBe('No description available.');
    
    // Empty ISBN defaults to "N/A"
    expect(book.isbn).toBe('N/A');
  });

  // Priority: LOW | Criticality: LOW
  // Tests null values for optional fields
  test('API handles null values for optional fields', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'Null Fields Test',
        author: 'Test Author',
        genre: null,
        description: null,
        isbn: null,
        pages: null,
        rating: null
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    // Null values should be handled with defaults
    expect(book.genre).toBe('Unknown');
    expect(book.description).toBe('No description available.');
    expect(book.isbn).toBe('N/A');
    expect(book.pages).toBe(0);
    expect(book.rating).toBe(0);
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests undefined values for optional fields
  test('API handles undefined values for optional fields', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'Undefined Fields Test',
        author: 'Test Author'
        // All optional fields are undefined (not sent)
      }
    });

    expect(response.status()).toBe(201);
    const book = await response.json();
    
    expect(book.genre).toBe('Unknown');
    expect(book.description).toBe('No description available.');
    expect(book.isbn).toBe('N/A');
    expect(book.pages).toBe(0);
    expect(book.rating).toBe(0);
  });

  // Priority: LOW | Criticality: LOW
  // Tests numeric strings for numeric fields
  test('API handles numeric strings correctly', async ({ request }) => {
    const response = await request.post(API_BOOKS_ENDPOINT, {
      data: {
        title: 'Numeric String Test',
        author: 'Test Author',
        publishedYear: '2024',  // String instead of number
        pages: '300',           // String instead of number
        rating: '4.5'           // String instead of number
      }
    });
  
    expect(response.status()).toBe(201);
    const book = await response.json();
    
    // API doesn't convert numeric strings - they remain as strings
    expect(typeof book.publishedYear).toBe('string');
    expect(typeof book.pages).toBe('string');
    expect(typeof book.rating).toBe('string');
    
    // But values are preserved correctly
    expect(book.publishedYear).toBe('2024');
    expect(book.pages).toBe('300');
    expect(book.rating).toBe('4.5');
  });
  
});
