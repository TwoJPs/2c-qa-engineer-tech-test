import { test, expect } from '@playwright/test';

/**
 * Bug UI Display Tests
 * Verifies that books with invalid data (created via API) display on UI
 */
test.describe('Bug UI Display - Invalid Data Shows on UI', () => {
  
  // Priority: HIGH | Criticality: CRITICAL
  // Demonstrates that invalid data created via API appears on UI
  test('Invalid book created via API displays on home page', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Look for the bug demo book with invalid data
    const bugDemoBook = page.locator('text=BUG DEMO: Invalid Data Book');
    
    // Verify the invalid book is visible on home page
    await expect(bugDemoBook).toBeVisible();
    
    // Verify it shows the invalid rating (15)
    const bookCard = page.locator('a:has-text("BUG DEMO: Invalid Data Book")');
    await expect(bookCard).toContainText('15');
    
    // Verify it shows negative pages (-50)
    await expect(bookCard).toContainText('-50 pages');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Verifies invalid data displays on book detail page
  test('Invalid book displays on detail page with wrong values', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Click on the bug demo book
    await page.locator('a:has-text("BUG DEMO: Invalid Data Book")').click();
    
    // Wait for detail page
    await page.waitForURL(/\/book\/\d+/);
    
    // Verify title
    await expect(page.locator('h1')).toContainText('BUG DEMO: Invalid Data Book');
    
    // Verify author
    await expect(page.getByText('QA Tester')).toBeVisible();
    
    // Verify invalid rating (15) is displayed
    await expect(page.locator('div').filter({ hasText: 'Rating' }).getByText('15/5')).toBeVisible();
    
    // Verify negative pages (-50) is displayed
    await expect(page.getByText('-50 pages')).toBeVisible();
    
    // Verify description mentions the bug
    await expect(page.getByText(/invalid rating.*negative pages/i)).toBeVisible();
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Verifies that star rating display breaks with invalid ratings
  test('Star rating display may break with invalid rating values', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Click on bug demo book with rating 15
    await page.locator('a:has-text("BUG DEMO: Invalid Data Book")').click();
    await page.waitForURL(/\/book\/\d+/);
    
    // Check the star rating section
    const stars = page.locator('span:has-text("★")').first();
    await expect(stars).toBeVisible();
    
    // With rating 15, Math.floor(15) = 15 stars should be attempted
    // This may cause UI issues or display incorrectly
    console.log('Star rating display with invalid rating (15) may show unexpected behavior');
  });
});
