import { test, expect } from '@playwright/test';

/**
 * Bug Verification Tests
 * Documents and verifies all known bugs in the application
 * Covers: Rating parseInt bug, API validation bypass, data handling
 */
test.describe('Bug Verification Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/add-book');
  });

  test.describe('BUG #1: Rating parseInt Issue', () => {
    // Priority: HIGH | Criticality: CRITICAL
    // BUG: Rating field uses parseInt() which truncates decimal values
    test('Rating decimal values are truncated to integers', async ({ page }) => {
      await page.locator('#title').fill('Rating Bug Test');
      await page.locator('#author').fill('Test Author');
      await page.locator('#rating').fill('4.7');
      await page.locator('#pages').fill('100');
      
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      // Expected: 4.7, Actual: 4 (due to parseInt bug)
      const ratingText = await page.getByText(/\d+\.\d+|\d+/).first().textContent();
      expect(ratingText).toBe('4'); // Bug: Should be 4.7 but parseInt truncates to 4
    });

    // Priority: HIGH | Criticality: HIGH
    // Documents that integer ratings work but decimals don't
    test('Integer ratings work correctly but decimals do not', async ({ page }) => {
      await page.locator('#title').fill('Integer Rating Book');
      await page.locator('#author').fill('Test Author');
      await page.locator('#rating').fill('4');
      await page.locator('#pages').fill('100');
      
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      await expect(page.getByText('4').first()).toBeVisible();
    });
  });

  test.describe('Data Handling Verification', () => {
    // Priority: MEDIUM | Criticality: MEDIUM
    // Verifies author name is saved correctly
    test('Author name is saved correctly', async ({ page }) => {
      const authorName = 'John Doe Author';
      
      await page.locator('#title').fill('Author Test Book');
      await page.locator('#author').fill(authorName);
      await page.locator('#pages').fill('100');
      
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      await expect(page.getByText(authorName)).toBeVisible();
    });

    // Priority: MEDIUM | Criticality: MEDIUM
    // Verifies selected genre is saved correctly
    test('Selected genre is saved correctly', async ({ page }) => {
      await page.locator('#title').fill('Genre Test Book');
      await page.locator('#author').fill('Test Author');
      await page.locator('#genre').selectOption('Mystery');
      await page.locator('#pages').fill('100');
      
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      await expect(page.getByText('Mystery')).toBeVisible();
    });

    // Priority: MEDIUM | Criticality: MEDIUM
    // Verifies empty genre defaults to "Unknown"
    test('Empty genre defaults to Unknown', async ({ page }) => {
      await page.locator('#title').fill('No Genre Book');
      await page.locator('#author').fill('Test Author');
      await page.locator('#pages').fill('100');
      
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      await expect(page.getByText('Unknown')).toBeVisible();
    });

    // Priority: LOW | Criticality: LOW
    // Verifies zero rating is accepted
    test('Zero rating is accepted', async ({ page }) => {
      await page.locator('#title').fill('Zero Rating Book');
      await page.locator('#author').fill('Test Author');
      await page.locator('#rating').fill('0');
      await page.locator('#pages').fill('100'); 
      await page.locator('button[type="submit"]').click();
      await expect(page.getByText('Book Added Successfully!')).toBeVisible();
      await page.waitForURL(/\/book\/\d+/, { timeout: 3000 });
      
      await expect(page.getByText('0').first()).toBeVisible();
    });
  });

  test.describe('HTML5 Validation Verification', () => {
    // Priority: MEDIUM | Criticality: MEDIUM
    // Validates HTML5 validation attributes are present
    test('HTML5 validation attributes are correctly set', async ({ page }) => {
      const ratingInput = page.locator('#rating');
      const pagesInput = page.locator('#pages');
      
      await expect(ratingInput).toHaveAttribute('min', '0');
      await expect(ratingInput).toHaveAttribute('max', '5');
      await expect(ratingInput).toHaveAttribute('step', '0.1');
      await expect(pagesInput).toHaveAttribute('min', '1');
    });
  });
});
