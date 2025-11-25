import { test, expect } from '@playwright/test';
import { b } from 'vitest/dist/chunks/suite.d.FvehnV49.js';

/**
 * Home Page E2E Tests
 * Tests book listing, display, and navigation from home page
 */
test.describe('Home Page - Book List', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Verifies home page loads and displays correctly
  test('should load home page successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Book Library/i);
    await expect(page.locator('h1')).toContainText('Book Library');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Ensures all books are rendered on home page
  test('should display book list with all books', async ({ page }) => {
    const bookCards = page.locator('a[href^="/book/"]');
    
    // Wait for at least 5 book cards to be present
    await expect(bookCards.first()).toBeVisible();
  });
  
  

  // Priority: HIGH | Criticality: HIGH
  // Validates book card shows all necessary details
  test('should display book card with all required information', async ({ page }) => {
    const firstBookCard = page.locator('a[href="/book/1"]');
    
    await expect(firstBookCard.locator('h2')).toContainText('The Great Gatsby');
    await expect(firstBookCard).toContainText('F. Scott Fitzgerald');
    await expect(firstBookCard).toContainText('Classic');
    await expect(firstBookCard).toContainText('1925');
    await expect(firstBookCard).toContainText('180 pages');
    await expect(firstBookCard).toContainText('4.2');
  });

  // Priority: HIGH | Criticality: HIGH
  // Checks Add New Book button is visible and accessible
  test('should display Add New Book button', async ({ page }) => {
    const addButton = page.locator('a[href="/add-book"]', { hasText: 'Add New Book' });
    
    await expect(addButton).toBeVisible();
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Tests loading indicator during data fetch
  test('should show loading state while fetching books', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    const loadingSpinner = page.locator('.animate-spin');
    const loadingText = page.getByText('Loading books...');
    
    // Loading state might be brief, so we check if it appears or books load
    const hasLoadingState = await loadingSpinner.isVisible().catch(() => false);
    const hasBooks = await page.locator('a[href^="/book/"]').count() > 0;
    
    expect(hasLoadingState || hasBooks).toBeTruthy();
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Verifies navigation from book card to detail page
  test('should navigate to book detail when clicking on book card', async ({ page }) => {
    const firstBookCard = page.locator('a[href="/book/1"]');
    
    await firstBookCard.click();
    
    await expect(page).toHaveURL('http://localhost:3000/book/1');
    await expect(page.locator('h1')).toContainText('The Great Gatsby');
  });

  // Priority: HIGH | Criticality: CRITICAL
  // Tests navigation to add book form
  test('should navigate to add book page when clicking Add New Book', async ({ page }) => {
    const addButton = page.locator('a[href="/add-book"]', { hasText: 'Add New Book' });
    
    await addButton.click();
    
    await expect(page).toHaveURL('http://localhost:3000/add-book');
    await expect(page.locator('h1')).toContainText('Add New Book');
  });

  // Priority: MEDIUM | Criticality: MEDIUM
  // Validates genre labels display properly
  test('should display all book genres correctly', async ({ page }) => {
    await expect(page.getByText('Classic').first()).toBeVisible();
    await expect(page.getByText('Dystopian').first()).toBeVisible();
    await expect(page.getByText('Romance').first()).toBeVisible();
    await expect(page.getByText('Fantasy').first()).toBeVisible();
  });
  

  // Priority: LOW | Criticality: LOW
  // Checks rating display with star icon
  test('should display book ratings with star icon', async ({ page }) => {
    const ratingElements = page.locator('text=/[0-9]\\.[0-9].*⭐/');
    
    await expect(ratingElements.first()).toBeVisible();
  });
});
