import { test, expect } from '@playwright/test';

/**
 * End-to-End Navigation Flow Tests
 * Tests complete user journeys and navigation paths
 */
test.describe('End-to-End Navigation Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Tests complete user workflow from browsing to adding book
  test('should complete full user journey: browse -> view details -> add book -> view new book', async ({ page }) => {
    // Step 1: Verify home page loads with books
    await expect(page.locator('h1')).toContainText('Book Library');
    const bookCards = page.locator('a[href^="/book/"]');
    await expect(bookCards.first()).toBeVisible();

    // Step 2: Click on first book to view details
    await page.locator('a[href="/book/1"]').first().click();
    await expect(page).toHaveURL('http://localhost:3000/book/1');
    await expect(page.locator('h1')).toContainText('The Great Gatsby');

    // Step 3: Navigate to add book form
    await page.locator('a[href="/add-book"]', { hasText: 'Add Another Book' }).click();
    await expect(page).toHaveURL('http://localhost:3000/add-book');
    await expect(page.locator('h1')).toContainText('Add New Book');

    // Step 4: Fill and submit form
    await page.locator('#title').fill('Journey Test Book');
    await page.locator('#author').fill('Journey Author');
    await page.locator('#genre').selectOption('Fiction');
    await page.locator('#pages').fill('250');
    await page.locator('#rating').fill('4');
    await page.locator('button[type="submit"]').click();

    // Step 5: Verify success and redirect to new book
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
    await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
    await expect(page.locator('h1')).toContainText('Journey Test Book');


    // Step 6: Return to home and verify new book appears
    await page.locator('a[href="/"]', { hasText: 'Back to Library' }).first().click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.getByText('Journey Test Book').first()).toBeVisible({ timeout: 5000 });
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Validates cancel flow returns to home
  test('should navigate from home -> add book -> cancel -> home', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Book Library');

    await page.locator('a[href="/add-book"]', { hasText: 'Add New Book' }).click();
    await expect(page).toHaveURL('http://localhost:3000/add-book');

    await page.locator('a[href="/"]', { hasText: 'Cancel' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests sequential book detail navigation
  test('should navigate through multiple books sequentially', async ({ page }) => {
    const bookIds = [1, 2, 3];
    const expectedTitles = ['The Great Gatsby', 'To Kill a Mockingbird', '1984'];

    for (let i = 0; i < bookIds.length; i++) {
      await page.goto(`http://localhost:3000/book/${bookIds[i]}`);
      await expect(page.locator('h1')).toContainText(expectedTitles[i]);
    }
  });

  // Priority: MEDIUM | Criticality: HIGH
  // Verifies browser back button functionality
  test('should handle back navigation using browser back button', async ({ page }) => {
    await page.locator('a[href="/book/1"]').click();
    await expect(page).toHaveURL('http://localhost:3000/book/1');

    await page.goBack();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Ensures data persists during navigation
  test('should maintain state when navigating between pages', async ({ page }) => {
    const initialBookCount = await page.locator('a[href^="/book/"]').count();

    await page.locator('a[href="/book/1"]').click();
    await page.locator('a[href="/"]').first().click();

    const finalBookCount = await page.locator('a[href^="/book/"]').count();
    expect(finalBookCount).toBe(initialBookCount);
  });

  // Priority: HIGH | Criticality: HIGH
  // Tests navigation flow from detail to add to new detail
  test('should navigate from book detail -> add book -> submit -> new book detail', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    await page.locator('a[href="/add-book"]', { hasText: 'Add Another Book' }).click();
    await expect(page).toHaveURL('http://localhost:3000/add-book');
  
    await page.locator('#title').fill('Navigation Flow Book');
    await page.locator('#author').fill('Flow Author');
    await page.locator('#pages').fill('200');
    await page.locator('button[type="submit"]').click();

    await expect(page.getByRole('heading', { name: 'Book Added Successfully!' })).toBeVisible({ timeout: 10000 });
    await page.waitForURL(/\/book\/\d+/, { timeout: 10000 });
    await expect(page.locator('h1')).toContainText('Navigation Flow Book');

  });
  

  // Priority: MEDIUM | Criticality: HIGH
  // Validates navigation from error state
  test('should handle error page navigation correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/book/999');
    await expect(page.getByText('Book not found')).toBeVisible();

    await page.locator('a[href="/"]', { hasText: 'Back to Library' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests multiple consecutive book additions
  test('should allow multiple add book operations in sequence', async ({ page }) => {
    for (let i = 1; i <= 2; i++) {
      await page.goto('http://localhost:3000/add-book');
      
      await page.locator('#title').fill(`Sequential Book ${i}`);
      await page.locator('#author').fill(`Sequential Author ${i}`);
      await page.locator('#pages').fill('150');
      await page.locator('button[type="submit"]').click();
      
      await expect(page.getByRole('heading', { name: 'Book Added Successfully!' })).toBeVisible({ timeout: 10000 });
      await page.waitForURL(/\/book\/\d+/, { timeout: 10000 });
      await expect(page.locator('h1')).toContainText(`Sequential Book ${i}`);
    }
  });
  
  

  // Priority: LOW | Criticality: LOW
  // Verifies all navigation links work on detail page
  test('should navigate correctly using all available links on book detail page', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    // Wait for page to load
    await expect(page.locator('h1')).toBeVisible();
  
    const backToLibraryLinks = page.locator('a[href="/"]');
    const linkCount = await backToLibraryLinks.count();
    expect(linkCount).toBeGreaterThan(0);
  
    await backToLibraryLinks.first().click();
    await expect(page).toHaveURL('http://localhost:3000/');
  });
  
});
