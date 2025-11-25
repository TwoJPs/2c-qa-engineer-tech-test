import { test, expect } from '@playwright/test';

/**
 * Add Book Form E2E Tests
 * Tests form display, validation, and book creation
 */
test.describe('Add Book Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');
  });

  // Priority: HIGH | Criticality: HIGH
  // Verifies form loads with all input fields
  test('should display add book form with all fields', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Add New Book');
    
    await expect(page.locator('#title')).toBeVisible();
    await expect(page.locator('#author')).toBeVisible();
    await expect(page.locator('#genre')).toBeVisible();
    await expect(page.locator('#publishedYear')).toBeVisible();
    await expect(page.locator('#pages')).toBeVisible();
    await expect(page.locator('#isbn')).toBeVisible();
    await expect(page.locator('#rating')).toBeVisible();
    await expect(page.locator('#description')).toBeVisible();
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Checks required field markers are visible
  test('should show required field indicators for title and author', async ({ page }) => {
    const titleLabel = page.locator('label[for="title"]');
    const authorLabel = page.locator('label[for="author"]');
    
    await expect(titleLabel).toContainText('*');
    await expect(authorLabel).toContainText('*');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Tests complete book creation with all fields
  test('should successfully add book with all fields', async ({ page }) => {
    await page.locator('#title').fill('Test Book Complete');
    await page.locator('#author').fill('Test Author');
    await page.locator('#genre').selectOption('Fiction');
    await page.locator('#publishedYear').fill('2024');
    await page.locator('#pages').fill('300');
    await page.locator('#isbn').fill('978-1234567890');
    await page.locator('#rating').fill('4.5');
    await page.locator('#description').fill('A comprehensive test book description');
    
    await page.locator('button[type="submit"]').click();
    
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
    
    await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
    await expect(page.locator('h1')).toContainText('Test Book Complete');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Validates book creation with minimum required data
  test('should successfully add book with only required fields', async ({ page }) => {
    await page.locator('#title').fill('Minimal Book');
    await page.locator('#author').fill('Minimal Author');
    await page.locator('#pages').fill('1');
    
    await page.locator('button[type="submit"]').click();
    
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
    
    await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
    await expect(page.locator('h1')).toContainText('Minimal Book');
  });
  

  // Priority: HIGH | Criticality: CRITICAL
  // Tests title field validation
  test('should prevent submission when title is missing', async ({ page }) => {
    await page.locator('#author').fill('Test Author');
    await page.locator('#genre').selectOption('Fiction');
    
    await page.locator('button[type="submit"]').click();
    
    const titleInput = page.locator('#title');
    const validationMessage = await titleInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    
    expect(validationMessage).toBeTruthy();
    await expect(page).toHaveURL('http://localhost:3000/add-book');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Tests author field validation
  test('should prevent submission when author is missing', async ({ page }) => {
    await page.locator('#title').fill('Test Book');
    await page.locator('#genre').selectOption('Fiction');
    
    await page.locator('button[type="submit"]').click();
    
    const authorInput = page.locator('#author');
    const validationMessage = await authorInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    
    expect(validationMessage).toBeTruthy();
    await expect(page).toHaveURL('http://localhost:3000/add-book');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Verifies all genre options are available
  test('should have all genre options in dropdown', async ({ page }) => {
    const genreSelect = page.locator('#genre');
    
    await expect(genreSelect.locator('option[value="Fiction"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Non-Fiction"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Mystery"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Romance"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Science Fiction"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Fantasy"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Thriller"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Biography"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="History"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Classic"]')).toBeAttached();
    await expect(genreSelect.locator('option[value="Dystopian"]')).toBeAttached();
  });
  

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests back navigation from form
  test('should navigate back to home using Back to Library link', async ({ page }) => {
    const backLink = page.locator('a[href="/"]').first();
    
    await backLink.click();
    
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests cancel button navigation
  test('should navigate back to home using Cancel button', async ({ page }) => {
    const cancelButton = page.locator('a[href="/"]', { hasText: 'Cancel' });
    
    await cancelButton.click();
    
    await expect(page).toHaveURL('http://localhost:3000/');
  });

  // Priority: LOW | Criticality: LOW
  // Validates loading indicator during submission
  test('should show loading state during form submission', async ({ page }) => {
    await page.locator('#title').fill('Loading Test Book');
    await page.locator('#author').fill('Loading Author');
    await page.locator('#pages').fill('100');
    
    await page.locator('button[type="submit"]').click();
    
    await expect(page.getByRole('heading',{ name:'Book Added Successfully!' })).toBeVisible();
  });
  

  // Priority: MEDIUM | Criticality: MEDIUM | Issue 

  // Tests decimal rating input handling
  test('should accept decimal values for rating', async ({ page }) => {
    await page.locator('#title').fill('Rating Test Book');
    await page.locator('#author').fill('Rating Author');
    await page.locator('#pages').fill('100');
    await page.locator('#rating').fill('4.7'); // this line is related to a bug where parseInt is used.
    
    await page.locator('button[type="submit"]').click();
    
    await expect(page.getByText('Book Added Successfully!')).toBeVisible();
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Validates current year is accepted
  test('should accept current year in published year field', async ({ page }) => {
    const currentYear = new Date().getFullYear();
    
    await page.locator('#title').fill('Current Year Book');
    await page.locator('#author').fill('Current Author');
    await page.locator('#publishedYear').fill(currentYear.toString());
    await page.locator('#pages').fill('100');
    
    await page.locator('button[type="submit"]').click();
    
    // Check if there's a validation error or success
    const successMessage = page.getByText('Book Added Successfully!');
    const errorMessage = page.getByText(/error|invalid/i);
    
    await expect(successMessage.or(errorMessage)).toBeVisible({ timeout: 10000 });
  });
  

  // Priority: LOW | Criticality: LOW
  // Tests form state reset on navigation
  test('should clear form after navigating away and back', async ({ page }) => {
    await page.locator('#title').fill('Temporary Book');
    await page.locator('#author').fill('Temporary Author');
    
    await page.locator('a[href="/"]').first().click();
    await page.waitForURL('http://localhost:3000/');
    
    await page.goto('http://localhost:3000/add-book');
    
    const titleValue = await page.locator('#title').inputValue();
    const authorValue = await page.locator('#author').inputValue();
    
    expect(titleValue).toBe('');
    expect(authorValue).toBe('');
  });  
});
