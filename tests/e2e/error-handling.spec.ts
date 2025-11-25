import { test, expect } from '@playwright/test';

/**
 * Error Handling and Edge Cases Tests
 * Tests application behavior under error conditions and edge cases
 */
test.describe('Error Handling and Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Tests error display when API fails
  test('should display error message when API fails on home page', async ({ page }) => {
    await page.route('**/api/books', route => {
      route.abort('failed');
    });
  
    await page.reload();
  
    await expect(page.getByText('Error')).toBeVisible();
    await expect(page.getByText(/failed/i)).toBeVisible();
  });
  

  // Priority: HIGH | Criticality: HIGH
  // Tests retry functionality after error
  test('should show Try Again button and retry successfully', async ({ page }) => {
    let requestCount = 0;

    await page.route('**/api/books', route => {
      requestCount++;
      if (requestCount === 1) {
        route.abort('failed');
      } else {
        route.continue();
      }
    });

    await page.reload();
    
    // Verify error state
    await expect(page.getByText('Error')).toBeVisible();
    await expect(page.getByText(/failed/i)).toBeVisible();
    
    // Verify Try Again button exists
    const tryAgainButton = page.locator('button', { hasText: 'Try Again' });
    await expect(tryAgainButton).toBeVisible();
    
    // Test retry functionality
    await tryAgainButton.click();
    await expect(page.locator('a[href^="/book/"]').first()).toBeVisible();
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Validates 404 error handling
  test('should handle 404 error for non-existent book gracefully', async ({ page }) => {
    await page.goto('http://localhost:3000/book/999');

    await expect(page.getByText('Book not found')).toBeVisible();
    await expect(page.locator('a[href="/"]', { hasText: 'Back to Library' })).toBeVisible();
  });

  // Priority: HIGH | Criticality: HIGH
  // Tests error handling on book detail page
  test('should display error when book detail API fails', async ({ page }) => {
    await page.route('**/api/books/1', route => {
      route.abort('failed');
    });

    await page.goto('http://localhost:3000/book/1');

    await expect(page.getByText('Error')).toBeVisible();
    await expect(page.getByText(/failed/i)).toBeVisible();
  });

  // Priority: HIGH | Criticality: HIGH
  // Validates error display on form submission failure
  test('should show error message when form submission fails', async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');
  
    await page.route('**/api/books', route => {
      if (route.request().method() === 'POST') {
        route.fulfill({
          status: 500,
          body: JSON.stringify({ error: 'Internal server error' })
        });
      } else {
        route.continue();
      }
    });
  
    await page.locator('#title').fill('Error Test Book');
    await page.locator('#author').fill('Error Author');
    await page.locator('#pages').fill('100');
    await page.locator('button[type="submit"]').click();
  
    await expect(page.getByText(/error/i)).toBeVisible();
  });
  
  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests handling of malformed book IDs
  test('should handle invalid book ID formats', async ({ page }) => {
    await page.goto('http://localhost:3000/book/invalid-id');
  
    await expect(page.getByText('Book not found')).toBeVisible();
  });  

  // Priority: MEDIUM | Criticality: MEDIUM
  // Validates empty state display
  test('should handle empty book list gracefully', async ({ page }) => {
    await page.route('**/api/books', route => {
      route.fulfill({
        status: 200,
        body: JSON.stringify([])
      });
    });

    await page.reload();

    await expect(page.getByText('No books found')).toBeVisible();
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests special character handling in input
  test('should handle special characters in book title', async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');
  
    await page.locator('#title').fill('Test & Book: "Special" Characters!');
    await page.locator('#author').fill('Test Author');
    await page.locator('#pages').fill('100');
    await page.locator('button[type="submit"]').click();
  
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
  });
  

  // Priority: LOW | Criticality: LOW
  // Tests boundary condition for title length
  test('should handle very long book titles', async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');
  
    const longTitle = 'A'.repeat(200);
    await page.locator('#title').fill(longTitle);
    await page.locator('#author').fill('Test Author');
    await page.locator('#pages').fill('100');
    await page.locator('button[type="submit"]').click();
  
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
  });
  

  // Priority: MEDIUM | Criticality: MEDIUM
  // Ensures form data persists after error
  test('should maintain form data when submission fails', async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');

    await page.route('**/api/books', route => {
      if (route.request().method() === 'POST') {
        route.fulfill({
          status: 400,
          body: JSON.stringify({ error: 'Validation error' })
        });
      } else {
        route.continue();
      }
    });

    await page.locator('#title').fill('Persist Test Book');
    await page.locator('#author').fill('Persist Author');
    await page.locator('button[type="submit"]').click();

    await page.waitForTimeout(500);

    const titleValue = await page.locator('#title').inputValue();
    const authorValue = await page.locator('#author').inputValue();

    expect(titleValue).toBe('Persist Test Book');
    expect(authorValue).toBe('Persist Author');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Validates direct URL navigation works
  test('should handle direct URL access to all pages', async ({ page }) => {
    const urls = [
      'http://localhost:3000/',
      'http://localhost:3000/book/1',
      'http://localhost:3000/add-book'
    ];

    for (const url of urls) {
      await page.goto(url);
      await expect(page.locator('h1')).toBeVisible();
    }
  });
});
