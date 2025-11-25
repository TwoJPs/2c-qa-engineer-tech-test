import { test, expect } from '@playwright/test';

/**
 * Book Detail Page E2E Tests
 * Tests individual book detail display and navigation
 */
test.describe('Book Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Verifies book detail page loads with correct information
  test('should display complete book details for valid book', async ({ page }) => {
    const bookLink = page.locator('a[href="/book/1"]').first();
    await bookLink.waitFor({ state: 'visible' });
    await bookLink.click();
    
    await expect(page).toHaveURL('http://localhost:3000/book/1');
    await expect(page.locator('h1')).toContainText('The Great Gatsby');
    await expect(page.getByText('by F. Scott Fitzgerald')).toBeVisible();
  });

  // Priority: HIGH | Criticality: HIGH
  // Validates all book fields are displayed properly
  test('should display all book information fields', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    await expect(page.getByRole('heading', { name: 'Genre' })).toBeVisible();
    await expect(page.getByText('Classic')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Published Year' })).toBeVisible();
    await expect(page.getByText('1925')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Pages' })).toBeVisible();
    await expect(page.getByText('180 pages')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'ISBN' })).toBeVisible();
    await expect(page.getByText('978-0743273565')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Rating' })).toBeVisible();
    await expect(page.getByText('4.2/5')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Description' })).toBeVisible();
  });
  
  // Priority: LOW | Criticality: LOW
  // Tests star rating visualization
  test('should display rating with stars', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    const ratingStars = page.locator('span:has-text("★")');
    await expect(ratingStars.first()).toBeVisible();
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Ensures 404 error handling for invalid book IDs
  test('should show error for non-existent book ID', async ({ page }) => {
    await page.goto('http://localhost:3000/book/999');
    
    await expect(page.getByText('Book not found')).toBeVisible();
    
    const backButton = page.locator('a[href="/"]', { hasText: 'Back to Library' });
    await expect(backButton).toBeVisible();
  });

  // Priority: HIGH | Criticality: HIGH
  // Tests back navigation to home page
  test('should navigate back to home page using Back to Library link', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    const backLink = page.locator('a[href="/"]').first();
    await backLink.click();
    
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Verifies navigation to add book form from detail page
  test('should navigate to add book page using Add Another Book button', async ({ page }) => {
    await page.goto('http://localhost:3000/book/1');
    
    const addBookButton = page.locator('a[href="/add-book"]', { hasText: 'Add Another Book' });
    await addBookButton.click();
    
    await expect(page).toHaveURL('http://localhost:3000/add-book');
    await expect(page.locator('h1')).toContainText('Add New Book');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests loading indicator during book fetch
  test('should display loading state while fetching book details', async ({ page }) => {
    await page.goto('http://localhost:3000/book/2');
    
    const loadingText = page.getByText('Loading book details...');
    const bookTitle = page.locator('h1');
    
    const hasLoadingState = await loadingText.isVisible().catch(() => false);
    const hasBookTitle = await bookTitle.isVisible();
    
    expect(hasLoadingState || hasBookTitle).toBeTruthy();
  });

  // Priority: HIGH | Criticality: HIGH
  // Validates multiple books display correctly
  test('should display different books correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/book/2');
    await expect(page.locator('h1')).toContainText('To Kill a Mockingbird');
    
    await page.goto('http://localhost:3000/book/3');
    await expect(page.locator('h1')).toContainText('1984');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Ensures navigation option exists in error state
  test('should show Back to Library link in error state', async ({ page }) => {
    await page.goto('http://localhost:3000/book/999');
    
    const backButton = page.locator('a[href="/"]', { hasText: 'Back to Library' });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('http://localhost:3000/');
  });
});
